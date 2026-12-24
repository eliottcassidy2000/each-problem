# Five fixed, four adaptive: exact scalar residue budget for the twelve paired ports

**Status:** exact all-length reduction and finite exhaustive proof for the 4096 binary choices of [S291 paired-port observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/PROOF.md). The observed slopes are formal aggregates of actual physical port slopes, not one constructed tournament count.

S291 proves the complete exponential coefficient profile modulo13 distinguishes all 4096 choices. A scalar observation at scale m reads the aggregate F_epsilon(m) mod13. The known all-zero choice contribution can be subtracted; the variable read is

 V_m(epsilon)=sum_b b^m (D epsilon)_b mod13,

where bases B=(1,2,3,4,6,8,9,12), D the actual 8-by-12 difference matrix in its [receipt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/receipt.json).

**Theorem.** Five fixed scale reads are necessary and sufficient to recover every binary choice. Four adaptive scalar reads are necessary and sufficient. Thus adaptation buys exactly one mod13 read, attaining the information lower bound. This holds over all physical positive m; since every base is a 13-unit, only m mod12 matters, so the finite search exhausts every possible fixed or adaptive scalar scale choice.

## Fixed optimum

Read at scales 12,2,3,4,6: the tuples are all distinct. Among the 495 four-element subsets of the twelve residue scales, the largest image size is 4064, attained by scales 3,4,5,7. Thus no four fixed reads distinguish all states. Duplicate scales cannot help. Exactly 225 of the 792 five-scale banks are injective.

## Adaptive optimum

Use three fixed scales 2,3,10. They create 2066 buckets of cardinalities

 |size|1|2|3|4|5|
 |---:|---:|---:|---:|---:|---:|
 |buckets|648|890|446|80|2|

For every nonsingleton bucket, there exists an unused scale whose scalar residues are pairwise distinct on that bucket. Pick the smallest such residue scale, with 0 interpreted as physical m=12. The numbers of buckets resolved by the fourth read at m=12,4,5,6,7 are 1238,156,12,4,8 respectively. This defines a complete decoder: enumerate the 4096 candidates, retain the bucket from the first three observations, then choose its resolving read. A singleton can stop after three.

Three adaptive reads cannot suffice in the worst case because a depth-three 13-ary decision tree has at most 13^3=2197 leaves. Hence four is sharp, without assuming linear adaptivity. Among the 220 three-scale subsets, 82 admit a final adaptive resolving read for every nonempty bucket.

## Self-contained exact replay

This reads only the pinned finite difference coefficients. All arithmetic is modulo13; the finite domain is proven exhaustive by Fermat period12. The integer encodings of read tuples have at most five digits and are exact in ordinary JS numbers.

```js
const B=[1,2,3,4,6,8,9,12];
const D=[[-176,-252,-24,-54,-12,-22,20,-130,-38,12,24,-8],[664,978,-364,-525,258,389,378,531,-279,-378,-572,-612],[-400,-600,400,600,-240,-356,-408,-336,336,240,356,408],[-588,-876,188,276,-108,-150,52,-485,149,348,514,404],[400,600,-200,-300,630,926,784,336,-168,-930,-1378,-1336],[0,0,0,0,-540,-810,-972,0,0,540,810,972],[0,0,0,0,-348,-516,-496,0,0,708,1056,1144],[0,0,0,0,360,540,648,0,0,-540,-810,-972]];
const p=13;
function power(a,m){let x=1;while(m--)x=x*a%p;return x;}
const V=Array.from({length:12},(_,m)=>{
  const row=Array.from({length:12},(_,i)=>
    ((D.reduce((s,r,j)=>s+r[i]*power(B[j],m),0)%p)+p)%p);
  const v=new Uint8Array(4096);
  for(let e=1;e<4096;e++){let bit=e&-e,i=31-Math.clz32(bit);
    v[e]=(v[e^bit]+row[i])%p;}
  return v;
});
function bins(scales){
  const G=new Map();
  for(let e=0;e<4096;e++){
    let t=0;for(let m of scales)t=13*t+V[m][e];
    if(!G.has(t))G.set(t,[]);G.get(t).push(e);
  }return G;
}
let best4=0,good5=0,goodAdaptive=0;
for(let mask=0;mask<4096;mask++){
  const S=[];for(let m=0;m<12;m++)if(mask>>m&1)S.push(m);
  if(S.length===4)best4=Math.max(best4,bins(S).size);
  if(S.length===5&&bins(S).size===4096)good5++;
  if(S.length===3&&[...bins(S).values()].every(g=>g.length===1||
       V.some((v,m)=>!S.includes(m)&&new Set(g.map(e=>v[e])).size===g.length)))
    goodAdaptive++;
}
if(best4!==4064||good5!==225||goodAdaptive!==82)throw Error("bank census");
if(bins([0,2,3,4,6]).size!==4096)throw Error("fixed certificate");
const G=bins([2,3,10]), counts={}, choices={};
for(let g of G.values()){
  counts[g.length]=(counts[g.length]||0)+1;
  if(g.length>1){let m=V.findIndex((v,m)=>![2,3,10].includes(m)&&new Set(g.map(e=>v[e])).size===g.length);
    if(m<0)throw Error("adaptive certificate");choices[m]=(choices[m]||0)+1;}
}
console.log({best4,good5,goodAdaptive,counts,choices});
```

## Three archive lenses and peer bridge

- [S70](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S70.md): exact named legality oracle versus one-step collision. The new observer explicitly changes its final measurement according to retained candidates.
- [S150](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S150.md): finite factor certificates give literal ownership, not just membership in a residue class.
- [S267](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S267.md): marked observer recursion and fixed-sheet wreath law; the final question depends on the actual restricted fiber, not the ambient linear rank.
- [Peer prime-sized coefficient classification](https://github.com/eliottcassidy2000/each-problem/commit/1a561e200c32169812be7116f0f68d89ee1bc76d): exact residue blindness across a finite coefficient bank can be classified completely. Here the whole physical-scale period is finite, so we can similarly prove the minimum read count; unlike its universal zeros, our decoder targets a finite binary fiber and includes adaptive branches.

Next: quantify a single read modulo 13^a or noisy residue reads of the same bank. Modular precision, number of evaluations and final adaptive branch are different costs. No formal aggregate has yet been compiled as a single tournament count.
