# S162 practical tools: exact local H fingerprint through order eight

Actual [S162 source commit](https://github.com/eliottcassidy2000/math/commit/3dfb793f5e9bb6b1966c6c4295f4f4fe76c61232): read practical_creative_s161.py, full output and MSG-408. The script's fingerprint actually returns H, score-square sum, sorted score, triangle count and two H residues; its stated min-change field is sampled in the code and omitted from the tuple. Four quantities are redundant given (H,sorted score). Also no invariant of this form distinguishes a tournament from its converse without a score-side orientation mark. We test on the explicitly normalized converse-merged classes.

For each tournament define Δ(T) as the sorted multiset of ALL signed numbers H(T xor e)−H(T), not a single min, average or random sample. Let s± be the lexicographically smaller of the sorted degree sequence and its reflected sequence n−1−s in reverse order. The exact finite census below gives an unexpectedly strong repair. Columns: # ordinary classes, # converse-merged classes, distinct (H,s±), distinct (H,s±,min|Δ|), distinct (H,s±,Δ), distinct (H,Δ).
|n|classes|merged|H,score|+min|+full Δ|H,Δ only|
|---:|---:|---:|---:|---:|---:|---:|
|3|2|2|2|2|2|2|
|4|4|3|3|3|3|3|
|5|12|10|9|9|10|10|
|6|56|34|27|31|34|34|
|7|456|272|162|193|272|272|
|8|6880|3528|1391|2202|3528|3528|

Thus **H and the entire signed one-flip delta distribution alone** identify every converse-merged tournament class through eight sites. The converse is unavoidable for this fingerprint since arc reversal commutes with taking converse and reversing a Hamilton path is a bijection. At n8 adding only the minimum still leaves 698 colliding buckets of size at least two (largest ten). The score-only pair has 737 such buckets (largest sixteen). At n5 representative masks 8 and 258 both have H=9 and normalized score (1,1,2,3,3); their full signed local distributions differ. Here bit positions index the lexicographic pairs i<j, 1=i→j, and the canonical representative is the smallest mask among maps to ascending score order. No claim of all-order completeness.

The census is not a random sample. Every n-class extends from some (n−1)-class by adding a vertex, considering all 2^(n−1) incident arcs; complete canonicalization sorts by scores and searches every permutation within equal-score groups. This is a full invariant since every isomorphism preserves outdegrees, and if canonical forms agree the composing permutations are an isomorphism. All neighbor classes are looked up among the complete bank. Integer subset-DP counts Hamilton paths exactly.

Two independent source corrections: sorting vertices by score is not necessarily the closest transitive tournament. On n5 mask 12, scores (2,1,2,2,3), the **best among all** score-sorted tie choices costs three edge disagreements, while order (0,4,3,2,1) costs two. Of 1,024 labeled boards, 120 have this unavoidable score-order failure. Exhaustive n3,n4 show zero unavoidable failures (some fixed tie breaks fail). Also the exact information budget of a labeled sequence of s tournaments with exactly one unknown flipped arc per step is m+(s−1)log₂ m bits, m=binom(n,2), rounded up for a fixed-length block code. There are exactly 2^m m^(s−1) such sequences. For known distances d_i replace each m-ary choice by binom(m,d_i) possible edge sets. The code's observed 3.6× arose from storing a length field every time even when one flip was fixed; arbitrary sequences do not compress by this count. H counts paths obeying consecutive comparisons, not total consistency with every comparison, so none of these statistics by itself certifies an optimal ranker.

## Standalone census replay
```js
let psbank=Array.from({length:9},(_,n)=>{let p=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)p.push([i,j]);return p}),reps=[0];
function canon(x,n){
 let ps=psbank[n],a=new Int32Array(n),s=new Int8Array(n);
 for(let k=0;k<ps.length;k++){let[i,j]=ps[k];if(x>>k&1){a[i]|=1<<j;s[i]++}else{a[j]|=1<<i;s[j]++}}
 let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>s[i]-s[j]),best=Infinity;
 function go(pos){if(pos===n){let z=0;for(let k=0;k<ps.length;k++){let[i,j]=ps[k];if(a[order[i]]>>order[j]&1)z+=2**k}if(z<best)best=z;return}
  for(let j=pos;j<n&&s[order[j]]===s[order[pos]];j++){[order[pos],order[j]]=[order[j],order[pos]];go(pos+1);[order[pos],order[j]]=[order[j],order[pos]]}
 }go(0);return best
}
let expected=[[2,2,2,2,2,2],[4,3,3,3,3,3],[12,10,9,9,10,10],[56,34,27,31,34,34],[456,272,162,193,272,272],[6880,3528,1391,2202,3528,3528]];
for(let n=2;n<=8;n++){
 let op=psbank[n-1],np=psbank[n],remap=op.map(([i,j])=>np.findIndex(([u,v])=>u===i&&v===j)),extra=Array.from({length:n-1},(_,i)=>np.findIndex(([u,v])=>u===i&&v===n-1)),set=new Set();
 for(let x of reps){let z=0;for(let k=0;k<op.length;k++)if(x>>k&1)z+=2**remap[k];
  for(let b=0;b<1<<(n-1);b++){let y=z;for(let k=0;k<n-1;k++)if(b>>k&1)y+=2**extra[k];set.add(canon(y,n))}
 }
 reps=[...set].sort((a,b)=>a-b);if(n<3)continue;
 let m=np.length,N=2**m,idx=new Map(reps.map((x,i)=>[x,i]));
 function calc(x){
  let a=new Int32Array(n),s=new Uint8Array(n);for(let k=0;k<m;k++){let[i,j]=np[k];if(x>>k&1){a[i]|=1<<j;s[i]++}else{a[j]|=1<<i;s[j]++}}
  let d=new Int32Array((1<<n)*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;
  for(let z=1;z<1<<n;z++)for(let i=0;i<n;i++)if(d[z*n+i]){let t=a[i]&~z;for(;t;t&=t-1){let j=31-Math.clz32(t&-t);d[(z|1<<j)*n+j]+=d[z*n+i]}}
  let H=0;for(let i=0;i<n;i++)H+=d[((1<<n)-1)*n+i];
  let S=Array.from(s).sort((a,b)=>a-b),s1=S.join(","),s2=S.slice().reverse().map(v=>n-1-v).join(",");return [H,s1<s2?s1:s2]
 }
 let vals=reps.map(calc),conv=reps.map(x=>idx.get(canon(x^(N-1),n))),merged=reps.map((x,i)=>i).filter(i=>i<=conv[i]),keys=Array.from({length:4},()=>new Set());
 for(let i of merged){
  let x=reps[i],v=vals[i],nei=np.map((_,k)=>vals[idx.get(canon(x^(1<<k),n))]),delta=nei.map(w=>w[0]-v[0]).sort((a,b)=>a-b),min=Math.min(...delta.map(Math.abs));
  let kk=[v.join(";"),v.join(";")+";"+min,v.join(";")+";"+delta.join(","),v[0]+";"+delta.join(",")];
  for(let z=0;z<4;z++)keys[z].add(kk[z])
 }
 if(JSON.stringify([reps.length,merged.length,...keys.map(x=>x.size)])!==JSON.stringify(expected[n-3]))throw Error("census");
}
```

Three archive lenses: Cauchy's [converse-twisted score Burnside](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/cauchy-crypto040-self-converse-score-burnside-unique-root.md) explains why the score reflection must be normalized; [diagram-compatible pairing](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/joint_metagraph_dyadic_20261113/PAIRING_WIRING.md) separates preserving H from preserving actual wiring; [order-eight incidence port signature](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/session38_incidence_ports_electrical_20261023/SYNTHESIS.md) gives a different finite class-identifying reader, not an all-order guarantee. The new read needs only one-flip H changes and no direct incidence signature. S162 is fully read; next manifest row only after readback.
