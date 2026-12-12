const $=s=>document.querySelector(s)
const files=[null,null], versions=[0,0], key=$('#key'), search=$('[type=search]')
let result, filter, visible, offset

function invalidate(){
  $('section').hidden=true
  $('#msg').textContent=''
  result=visible=null
}
function prepare(){
  invalidate()
  key.replaceChildren()
  if(files.every(Boolean)){
    const common=files[0].headers.filter(h=>files[1].headers.includes(h))
    for(const h of common) key.add(new Option(h,h))
    key.value=common.find(h=>/id$|^sku$/i.test(h)) || common[0] || ''
    if(!common.length) $('#msg').textContent='No shared column names.'
  }
  $('#run').disabled=!key.value
}
async function load(i,file){
  if(!file) return
  const version=++versions[i], title=document.querySelectorAll('.pair b')[i]
  files[i]=null
  prepare()
  title.textContent='Reading…'
  try{
    const text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer())
    if(version!==versions[i]) return
    files[i]=parse(text)
    title.textContent=file.name+' · '+files[i].rows.length+' records'
    prepare()
  }catch(e){
    if(version===versions[i]) title.textContent=file.name+' — '+e.message
  }
}
document.querySelectorAll('.pair input').forEach((input,i)=>{
  input.onchange=()=>{load(i,input.files[0]);input.value=''}
  input.parentNode.ondragover=e=>e.preventDefault()
  input.parentNode.ondrop=e=>{
    e.preventDefault()
    const list=e.dataTransfer.files
    if(list.length===2){ load(0,list[0]);load(1,list[1]) }
    else load(i,list[0])
  }
})
for(const el of [key,$('#trim'),$('#fold')]) el.onchange=invalidate
$('#clear').onclick=()=>location.reload()
$('#demo').onclick=async()=>{
  const head='Product ID,Product,Price,Stock\n'
  await Promise.all([
    '101,Laptop,50000,20\n102,Mouse,500,100\n103,Keyboard,1200,50\n104,Monitor,12000,15\n105,Headphone,2000,30',
    '101,Laptop,48000,18\n102,Mouse,500,100\n103,Keyboard,1500,40\n105,Headphone,2000,30\n106,Webcam,2500,25'
  ].map((data,i)=>load(i,new File([head,data],i?'new.csv':'old.csv'))))
  $('#run').click()
}
$('#run').onclick=()=>{
  invalidate()
  try{
    const trim=$('#trim').checked, fold=$('#fold').checked
    result=compare(...files,key.value,s=>{
      if(trim) s=s.trim()
      return fold?s.toLowerCase():s
    })
    $('#heading').textContent=key.value
    $('section').hidden=false
    $('#stats').replaceChildren()
    search.value=''
    filter='Differences'
    const {Unchanged,...counts}=result.counts
    for(const [name,count] of Object.entries({Differences:Object.values(counts).reduce((a,b)=>a+b,0),...counts,Unchanged})){
      const button=document.createElement('button')
      button.dataset.name=name
      button.textContent=name
      button.appendChild(document.createElement('b')).textContent=count
      button.onclick=()=>{filter=name; refresh()}
      $('#stats').append(button)
    }
    refresh()
  }catch(e){ $('#msg').textContent=e.message }
}
function refresh(){
  for(const b of $('#stats').children) b.setAttribute('aria-pressed',b.dataset.name===filter)
  const q=search.value.toLowerCase()
  visible=result.details.filter(r=>(filter==='Differences'?r[0]!=='Unchanged':r[0]===filter)
    && (!q || r.some(v=>v?.toLowerCase().includes(q))))
  offset=0
  render()
}
function render(){
  const body=$('tbody')
  body.replaceChildren()
  for(const row of visible.slice(offset,offset+100)){
    const tr=body.insertRow()
    tr.className=row[0]
    for(const v of row) tr.insertCell().textContent=v===undefined?'—':v===''?'(empty)':v
  }
  $('#page').textContent=visible.length?(offset+1)+'–'+Math.min(offset+100,visible.length)+' of '+visible.length+' fields':'No matching fields'
  $('#prev').disabled=!offset
  $('#next').disabled=offset+100>=visible.length
  $('#save').disabled=!visible.length
}
search.oninput=refresh
$('#prev').onclick=()=>{offset-=100;render()}
$('#next').onclick=()=>{offset+=100;render()}
$('#save').onclick=()=>{
  function escapeField(v=''){
    if(/^\s*[=+@-]|^[\t\r\n]/.test(v)) v="'"+v
    return '"'+v.replaceAll('"','""')+'"'
  }
  const csv=[['Status',key.value,'Column','Old value','New value','Old present','New present'],
    ...visible.map(r=>[...r,String(r[3]!==undefined),String(r[4]!==undefined)])]
    .map(r=>r.map(escapeField).join(',')).join('\r\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}))
  a.download='comparison.csv'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
if(location.hash==='#demo') document.querySelector('#demo').click()
