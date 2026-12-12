function parse(text) {
  const rows=[]
  let row=[], value='', quoted=false, closed=false
  text=text.replace(/^\uFEFF/,'')
  for(let i=0;i<=text.length;i++){
    const c=text[i]
    if(quoted){
      if(c===undefined) throw Error('Unclosed quoted field')
      if(c!=='"') value+=c
      else if(text[i+1]==='"'){ value+='"'; i++ }
      else { quoted=false; closed=true }
    } else if(c===',' || c==='\r' || c==='\n' || c===undefined){
      if(row.length || value || closed || c===',') row.push(value)
      if(c!==','){
        if(row.length) rows.push(row)
        row=[]
        if(c==='\r' && text[i+1]==='\n') i++
      }
      value=''; closed=false
    } else if(closed || (c==='"' && value)) throw Error('Invalid CSV quoting')
    else if(c==='"') quoted=true
    else value+=c
  }
  const headers=rows.shift()?.map(s=>s.trim())
  if(!headers || headers.includes('') || new Set(headers).size!==headers.length)
    throw Error('Provide a header row with unique, nonempty names.')
  rows.forEach((r,i)=>{
    if(r.length!==headers.length) throw Error('Wrong field count in record '+(i+1))
  })
  return {headers,rows}
}

function compare(left,right,key,normalize=s=>s){
  function index(file,label){
    const map=new Map(), k=file.headers.indexOf(key)
    file.rows.forEach((r,i)=>{
      const id=r[k]
      if(!id?.trim()) throw Error(label+' file has a missing ID at record '+(i+1))
      if(map.has(id)) throw Error(label+' file has duplicate ID '+id)
      map.set(id,r)
    })
    return map
  }
  const a=index(left,'Old'), b=index(right,'New')
  const cols=[...new Set([...left.headers,...right.headers])].filter(h=>h!==key)
    .map(h=>[h,left.headers.indexOf(h),right.headers.indexOf(h)])
  const counts={Changed:0,Added:0,Removed:0,Unchanged:0}, details=[]
  for(const id of new Set([...a.keys(),...b.keys()])){
    const old=a.get(id), next=b.get(id)
    const fields=cols.map(([h,i,j])=>[h,old?.[i],next?.[j]])
    const changes=fields.filter(([,x,y])=>x===undefined || y===undefined || normalize(x)!==normalize(y))
    const status=!old?'Added':!next?'Removed':changes.length?'Changed':'Unchanged'
    counts[status]++
    const data=status==='Changed'?changes:fields
    if(!data.length) data.push([key,old?id:undefined,next?id:undefined])
    for(const field of data) details.push([status,id,...field])
  }
  return {counts,details}
}
if(typeof module!=='undefined') module.exports={parse,compare}
