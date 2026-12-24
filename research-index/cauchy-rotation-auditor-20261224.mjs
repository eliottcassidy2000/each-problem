export function verifyRotation(tsv,cursor){
  const errors=[];
  const raw=tsv.trimEnd().split(/\r?\n/).slice(1).map(line=>{
    const [index,id,date,origin,source]=line.split("\t");
    return {index:Number(index),id,date,origin,source};
  });
  const exclude=new Set(cursor.excluded_ids??[]);
  const ids=new Set(raw.map(r=>r.id));
  for(const id of exclude)if(!ids.has(id))errors.push("unknown exclusion: "+id);
  if(raw.some((r,i)=>r.index!==i))errors.push("raw index misalignment");
  const rows=raw.filter(r=>!exclude.has(r.id));
  if(new Set(rows.map(r=>r.id)).size!==rows.length)errors.push("duplicate filtered session ID");
  if(rows.length!==cursor.count)errors.push("wrong filtered length");
  const n=rows.length,start=cursor.start_index,k=cursor.completed.length;
  if(n===0||!Number.isInteger(start)||start<0||start>=n)return {ok:false,errors:[...errors,"invalid anchor"]};
  if(rows[start].id!==cursor.start_id)errors.push("wrong start ID");
  if(k>n)errors.push("more than a full cycle");
  let prefix=0;
  for(let i=0;i<k;i++){
    let got=cursor.completed[i],want=rows[(start+i)%n];
    if(got.id!==want.id)errors.push("wrong ID at completed index "+i+": "+got.id+" instead of "+want.id);
    if(!/^[0-9a-f]{40}$/.test(got.commit))errors.push("invalid commit hash at "+i);
    if(prefix===i&&got.id===want.id&&/^[0-9a-f]{40}$/.test(got.commit))prefix++;
  }
  const j=(start+k)%n,next=rows[j];
  if(k<n&&(cursor.next_index!==j||cursor.next_id!==next.id||cursor.next_source!==next.source))
    errors.push("next pointer mismatch: "+JSON.stringify(next));
  return {ok:errors.length===0,errors,n,completed:k,prefix,nextIndex:j,nextId:next.id,fullWrap:k===n};
}
