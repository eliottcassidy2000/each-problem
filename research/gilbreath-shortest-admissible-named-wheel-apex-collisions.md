# Minimum-span prime-admissible named-wheel apex collisions

This extends the [actual paired consecutive-prime slabs](https://app.slack.com/archives/C0CR5PHT4LR/p1798245445122709). A half-gap word is a vector of positive integers. Give it the register consisting of the ordered endpoints, the gap multiset, the absolute-jump multiset, and the coordinatewise parity tape. The parity tape determines all absolute-difference rows modulo two and is itself included in the full binary triangle. Compare words with the same register but different literal integer apex. To retain compatibility with one named wheel phase at any fixed wheel, require the union of their doubled cumulative offset sets to be prime-admissible.

For at most four half-gaps, the register determines the apex without any admissibility assumption. Up to three gaps, the endpoint marks and the multiset determine the word. With four gaps, the only alternative is \(a,b,c,d\leftrightarrow a,c,b,d\). Equality of the jump multisets implies equality of their sums of squares, giving \(2(c-b)(a-d)=0\). If the words differ, \(a=d\) and the pair is a pair of reversals. Reversal preserves the apex.

For five through eight half-gaps the exact minimum physical spans are respectively **30,32,32,36**. At these spans the unordered collision counts are respectively **2,6,2,2**, keeping reflection distinct. In particular the first six-prime collision is unique up to reflection: half-gap words 13263 and 13623. These minimum-span words are realized by the peer's two certified actual consecutive blocks at a common phase through 17. The replay independently checks the two full intervals, rather than inferring prime adjacency from admissibility.

The proof at five through eight gaps is exhaustive over positive compositions up to the displayed half-spans. The largest offset union contains at most 18 positions, so checking primes through 17 suffices; modulo two every doubled offset is zero. Larger primes cannot be filled. This is a finite sharp theorem for the specified lengths and register, not a claim about other lengths, actual realization of every listed pair, or Gilbreath's red boundary.

\`\`\`js
function* compositions(sum,n,p=[]){
 if(n===1){yield [...p,sum];return;}
 for(let x=1;x<=sum-n+1;x++)yield* compositions(sum-x,n-1,[...p,x]);
}
function apex(w){while(w.length>1)w=w.slice(1).map((v,i)=>Math.abs(v-w[i]));return w[0];}
function offsets(w){const p=[0];for(const x of w)p.push(p.at(-1)+2*x);return p;}
function admissible(p){return [3,5,7,11,13,17].every(q=>new Set(p.map(x=>x%q)).size<q);}
const sort=a=>a.slice().sort((a,b)=>a-b).join(",");
function key(w){return [w[0],w.at(-1),w.map(x=>x%2).join(""),sort(w),sort(w.slice(1).map((x,i)=>Math.abs(x-w[i])))].join("|");}
for(const [n,stop,wanted] of [[5,15,2],[6,16,6],[7,16,2],[8,18,2]]){
 for(let s=n;s<=stop;s++){
  const seen=new Map();let hits=[];
  for(const w of compositions(s,n)){
   const k=key(w),a=apex(w),p=offsets(w);
   if(!admissible(p))continue;
   const old=seen.get(k)||[];
   for(const v of old)if(v.a!==a&&admissible([...p,...v.p]))hits.push([v.w,w]);
   old.push({p,a,w});seen.set(k,old);
  }
  if(hits.length!==(s===stop?wanted:0))throw Error("wrong collision count");
  if(hits.length)console.log(n,s,hits);
 }
}
const prime=n=>{for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>1;};
for(const a of [61956989,95650649]){
 const p=Array.from({length:31},(_,i)=>i).filter(i=>prime(a+i));
 console.log(a,a%255255,p);
}
```
