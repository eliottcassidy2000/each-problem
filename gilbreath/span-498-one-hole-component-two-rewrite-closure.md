# Two-coordinate rewrites do not leave the original one-hole component

For the fixed span-498 mod-seven blocker assignment at ceiling 149, the [direct jump from the original one-hole component to offset 302 costs three changes](https://github.com/eliottcassidy2000/math/blob/2e4e0487546efb2d2ae9aa72456721cc604f3768/research/gilbreath-span-498-ceiling-149-minimum-direct-jump-to-302.md). The remaining reachability question has a negative answer: **arbitrary chains of up-to-two simultaneous rewrites preserving one hole still cannot leave that component**. Starting from the published residues, the two-rewrite graph closes on exactly **1,160 states** and the same nine hole locations (actual offsets 80,86,116,158,170,212,308,350,440).

This is not because all simultaneous rewrites serialize. Besides 2,561 single-coordinate undirected edges, the component has **13,439 genuine two-coordinate edges**. Of those, **4,403** cannot be executed as the two named single rewrites in either order without temporarily opening a second hole. For example, start at hole 80 and change `83:43,113:85`: the two independent intermediate hole sets are {80,170} and {80,86}, but the simultaneous update leaves only 80. (Residues are in half-offset convention.) Thus the larger move set changes the metric even though it does not change reachability. The maximum distance *from this start* drops from 9 to 4, and reaching hole 212 takes two rounds instead of four.

Allowing a triple batch changes the answer. First change `107:40,89:58` together to leave hole 158. Then change `47:32,97:43,113:10` together to leave hole 302. The maximum batch size three is therefore optimal for reachability, and the two rounds are shortest under that cap by the [Hamming-radius five census](https://github.com/eliottcassidy2000/math/blob/fc7b9b6f4cf9e8297ce678b10c238c526bb659e4/research/gilbreath-span-498-ceiling-149-holes-radius-five.md).

## Complete neighbor rule

Fix two guard coordinates i,j. Let R be the sites not covered by the retained guards, including the old hole. Try each safe replacement for i (including its old residue, to include single changes). Let S be the residual uncovered set. If |S|≥2, at least one of any first two elements of S must be covered by j to leave only one hole, so at most two residues for j need testing. If |S|=1, check every safe j choice. Empty S would mean full coverage at ceiling 149 and is rejected by assertion; every emitted neighbor is independently checked to leave exactly one hole. All residues tested are safe on the marked positions. Breadth-first search closes the component. A two-coordinate edge is nonserializable in place precisely when changing either coordinate alone would leave more than one hole; this is checked on the same residual bitset, restoring the other old guard. All directed edge counts are halved to get the undirected counts.

No claim is made about the other components of the ceiling-149 graph, or about prime occurrence.

```js
const R=[[3,2],[5,2],[7,6],[11,4],[13,3],[17,12],[19,12],[23,6],[29,22],[31,11],[37,19],[41,33],[43,21],[47,10],[53,25],[59,49],[61,30],[67,28],[71,1],[73,32],[79,45],[83,2],[89,79],[97,26],[101,53],[103,60],[107,58],[109,99],[113,43],[127,48],[131,100],[137,106],[139,66],[149,61],[151,40]];
const O=[0,9,18,24,36,39,54,84,96,129,141,171,186,189,201,219,234,249];

function search(max=200000){
 const rs=R.slice(0,-1),U=Array.from({length:250},(_,i)=>i).filter(x=>!O.includes(x));
 const bit=U.map((x,i)=>1n<<BigInt(i)), loc=new Map(bit.map((m,i)=>[m,U[i]]));
 const full=(1n<<BigInt(U.length))-1n,target=bit[U.indexOf(151)];
 const M=rs.map(([p])=>Array.from({length:p},(_,a)=>O.some(x=>x%p===a)?null:U.reduce((z,x,i)=>x%p===a?z|bit[i]:z,0n)));
 const S=M.map(row=>row.flatMap((b,i)=>b===null?[]:[[i,b]]));
 const le=x=>x&&!(x&(x-1n));
 const key=xs=>String.fromCharCode(...xs);
 const start=key(rs.map(([,r])=>r)),Q=[{s:start,prev:-1,depth:0,hole:40}];
 const seen=new Set([start]);const holes=new Map();
 let active,cur=0,doubleArcs=0,atomicArcs=0,example=null,path212=null;
 const add=(s,h)=>{if(seen.has(s))return;seen.add(s);Q.push({s,prev:cur,depth:active.depth+1,hole:loc.get(h)});};
 function reconstruct(end){const out=[];while(Q[end].prev>=0){const a=Q[end],b=Q[a.prev];out.push([a.hole*2,Array.from(a.s, (c,j)=>c===b.s[j]?null:[rs[j][0],c.charCodeAt(0)]).filter(Boolean)]);end=a.prev;}return out.reverse();}
 for(;cur<Q.length&&cur<max;cur++){
  active=Q[cur];const s=active.s,a=Array.from(s,c=>c.charCodeAt(0)),v=a.map((x,i)=>M[i][x]),m=v.length;
  const pre=[0n],suf=Array(m+1).fill(0n);
  for(let i=0;i<m;i++)pre.push(pre[i]|v[i]);for(let i=m-1;i>=0;i--)suf[i]=suf[i+1]|v[i];
  const h=full^pre[m];if(!le(h))throw Error("vertex");
  if(!holes.has(active.hole))holes.set(active.hole,active.depth);
  if(active.hole===106&&!path212)path212=reconstruct(cur);
  if(h===target)return {found:true,n:Q.length,cur,len:active.depth,path:reconstruct(cur),holes:[...holes]};
  for(let i=0;i<m;i++){
   let mid=0n;
   for(let j=i+1;j<m;j++){
    const miss=full^(pre[i]|mid|suf[j+1]);mid|=v[j];
    for(const [ri,mi] of S[i]){
     const rest=miss&~mi;
     if(!rest)throw Error("cover at 149");
     const w=rest&-rest, tail=rest^w;
     let candidates=S[j];
     if(tail){const p=rs[j][0],u=loc.get(w)%p,b=loc.get(tail&-tail)%p;candidates=u===b?[[u,M[j][u]]]:[[u,M[j][u]],[b,M[j][b]]];}
     for(const [rj,mj] of candidates){
      if(mj===null||ri===a[i]&&rj===a[j])continue;
      const hole=rest&~mj;
      if(!hole)throw Error("cover at 149");
      if(!le(hole))continue;
      const k=s.slice(0,i)+String.fromCharCode(ri)+s.slice(i+1,j)+String.fromCharCode(rj)+s.slice(j+1);
      if(hole===target){add(k,hole); const end=Q.length-1;return {found:true,n:Q.length,cur,len:active.depth+1,path:reconstruct(end),holes:[...holes]};}
      if(ri!==a[i]&&rj!==a[j]){
       doubleArcs++;
       if(!le(miss&~(mi|v[j]))&&!le(miss&~(v[i]|mj))){
         atomicArcs++;
         if(!example)example={toSource:reconstruct(cur),from:active.hole*2,to:loc.get(hole)*2,changes:[[rs[i][0],ri],[rs[j][0],rj]],afterI:U.filter((_,n)=>!!(bit[n]&(miss&~(mi|v[j])))).map(x=>2*x),afterJ:U.filter((_,n)=>!!(bit[n]&(miss&~(v[i]|mj)))).map(x=>2*x)};
       }
      }
      add(k,hole);
     }
    }
   }
  }
 }
 return {found:false,n:Q.length,cur,complete:cur===Q.length,holes:[...holes].sort((a,b)=>a[0]-b[0]),lastDepth:Q.at(-1).depth,doubleArcs,atomicArcs,example,path212};
}

const r=search();
if(r.found||!r.complete||r.n!==1160||r.lastDepth!==4||r.doubleArcs!==26878||r.atomicArcs!==8806||
 String(r.holes.map(x=>x[0]))!=="40,43,58,79,85,106,154,175,220")throw Error(JSON.stringify(r));
const s=R.slice(0,-1).map(t=>t.slice());
const holes=()=>Array.from({length:250},(_,i)=>i).filter(i=>!O.includes(i)&&s.every(([p,a])=>i%p!==a)).map(x=>2*x);
for(const [round,expect] of [[[[107,40],[89,58]],[158]],[[[47,32],[97,43],[113,10]],[302]]]){
 for(const [p,a] of round)s.find(z=>z[0]===p)[1]=a;
 if(String(holes())!==String(expect)||O.some(x=>s.some(([p,a])=>x%p===a)))throw Error("route");
}
console.log(r);
```
