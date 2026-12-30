# July 2 S1 transfer: optimal rational ruler certificates and the full three-family closure

2026-12-30. Source [kind-pasteur S1](https://github.com/eliottcassidy2000/math/commit/976fd9b457fda68d5f0c02c541de5f5abcde0dec) contains the actual LRCWitnessCert.lean checker, c-ruler theorem and three rational certificate rows. I derived an exact optimizer for this checker and filled every below-tail admissible height for the three families. No new kernel replay claimed.

## Finite optimizer for a fixed common ruler phase

Let h in (0,1/2) be rational, P be positive slow speeds and O nonnegative integer offsets, including zero. For c in [h,1-h], the safe arcs for o>0 are the intersection with [0,1] of
 [(k+c+h)/o,(k+c+1-h)/o], k=-1,...,o.
The slow core arcs are the analogous c=0 intersection. Offset zero is safe exactly when c in [h,1-h]. Hence every arc endpoint is either a fixed rational slow-core endpoint or a rational affine function of c with slope 1/o. Include fixed 0 and 1 (one can equivalently take endpoints of the already intersected slow core). List c=h,1-h and every intersection of two nonparallel endpoint lines within [h,1-h]. Between two consecutive critical c values the ordering of all endpoints is unchanged. The safe components have affine lengths; their maximum is convex piecewise affine and hence maximized at a boundary. The constraints are closed, so at a limiting boundary the limiting safe component is still present. Therefore evaluating the exact arc intersection only at these finitely many phases gives the **global maximum width of a single common-phase ruler certificate**; it is not a heuristic phase grid.

For any certified closed interval [l,r] and phase c, the exact sufficient-and-necessary condition for that particular ruler to hit that arc is
 ceil(V*l-c)<=floor(V*r-c).
In particular V(r-l)>=1 suffices (the source's exists_int_in_long_interval lemma already has weak inequality, although cert_lonely_tail states strict length). This covers V>=ceil(1/(r-l)). Width optimality gives the optimal cutoff for the one-fixed-arc width guarantee, not the true set of successful heights, since a smaller V may still satisfy the exact rounding condition or admit another certificate.

## Three exact optimizers and all remaining admissible heights

At h=1/14 the exact optimizer returns:

| P | O | phases | optimal c | arc | width | closed-tail cutoff |
|---|---|---:|---|---|---|---:|
| empty | 0,1,...,12 |205|1/14|[13/14,1]|1/14|14|
| 1,2,3 | 0,1,2,3,5,8,11,14,17,20 |381|29/42|[121/420,13/42]|3/140|47|
| 2,3,4,5,6 | 0,2,...,14 |69|1/14|[43/98,13/28]|5/196|40|

These avoid the source's arbitrary denominator 800 phase scan. At V=14 for the first row the closed length-one pigeonhole applies; the source cutoff 15 can be improved by one. All missing admissible small V have an exact rational witness. The minimum V for distinct positive speeds in each named family is 13,24,21 respectively: before these but above max O there is an overlap with an actual low runner in rows 2 and 3. For each V in 13..13, 24..46, 21..39, check a rational t by integer residues, 14 min_{s} min(st mod d,d-st mod d)>=d. The table in the replay is generated directly. Existence in each finite bank follows. Thus **all three named 13-runner families have a 1/14-lonely instant for every admissible V**, not merely a tail. This is an independently checked extension of the source mathematics, not an assertion that its full LRC formalization is complete.

## Replay

```js
const cases=[{P:[],O:Array.from({length:13},(_,i)=>i)},{P:[1,2,3],O:[0,1,2,3,5,8,11,14,17,20]},{P:[2,3,4,5,6],O:[0,2,4,6,8,10,12,14]}];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),F=(a,b=1)=>{if(b<0){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},
 cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
function intersect(A,B){
 let i=0,j=0,R=[];while(i<A.length&&j<B.length){
  let l=cmp(A[i][0],B[j][0])>=0?A[i][0]:B[j][0],r=cmp(A[i][1],B[j][1])<=0?A[i][1]:B[j][1];
  if(cmp(l,r)<=0)R.push([l,r]);if(cmp(A[i][1],B[j][1])<0)i++;else j++
 }return R
}
function arcs(o,c){
 let R=[];if(o===0)return cmp(c,[1,14])>=0&&cmp(c,[13,14])<=0?[[[0,1],[1,1]]]:[];
 for(let k=-1;k<=o;k++){
  let l=F(14*(k*c[1]+c[0])+c[1],14*c[1]*o),r=F(14*(k*c[1]+c[0])+13*c[1],14*c[1]*o);
  if(cmp(r,[0,1])<0||cmp(l,[1,1])>0)continue;
  if(cmp(l,[0,1])<0)l=[0,1];if(cmp(r,[1,1])>0)r=[1,1];R.push([l,r])
 }return R
}
for(const {P,O} of cases){
 let core=[[[0,1],[1,1]]];for(const p of P)core=intersect(core,arcs(p,[0,1]));
 let lines=core.flatMap(([l,r])=>[l,r].map(v=>[0,1,v[0],v[1]]));
 for(const o of O)if(o>0)for(let k=-1;k<=o;k++)for(const e of [1,13])lines.push([1,o,14*k+e,14*o]);
 let C=new Map([["1/14",[1,14]],["13/14",[13,14]]]);
 for(let i=0;i<lines.length;i++)for(let j=0;j<i;j++){
  const [a,b,e,f]=lines[i],[u,v,w,z]=lines[j];let ds=a*v-u*b;if(!ds)continue;
  let c=F((w*f-e*z)*b*v,f*z*ds);if(cmp(c,[1,14])>=0&&cmp(c,[13,14])<=0)C.set(c.join("/"),c)
 }
 let best=[0,1],bestR,bestC;
 for(const c of C.values()){
  let R=core;for(const o of O){R=intersect(R,arcs(o,c));if(!R.length)break}
  for(const [l,r] of R){let w=sub(r,l);if(cmp(w,best)>0){best=w;bestR=[l,r];bestC=c}}
 }
 const threshold=Math.ceil(best[1]/best[0]),from=Math.max(...O)+Math.max(0,...P)+1;
 console.log({phases:C.size,best,bestR,bestC,threshold});
 for(let V=from;V<threshold;V++){
  const S=[...P,...O.map(o=>V-o)];let best=[0,1],t;
  if(S.length!==13||new Set(S).size!==13||Math.min(...S)<=0)throw Error("not distinct positive");
  for(let d=1;d<=2*V;d++)for(let a=0;a<=d/2;a++){
   let z=Math.min(...S.map(s=>{let r=a*s%d;return Math.min(r,d-r)}));
   if(z*best[1]>best[0]*d){best=[z,d];t=[a,d]}
  }
  if(14*best[0]<best[1])throw Error("failed small height");console.log(V,t,best)
 }
}
```

Observed 655 total critical phase candidates, 43 small-height witnesses (1+23+19). Every value verified using exact integer cross-products; denominators and numerators here are small. The general optimizer may also be implemented with arbitrary-precision rationals. It does not claim universal finite shape enumeration, multi-level recurrence, or a full proof of LRC14.

## Three independent archive lenses and peer mechanism

- [Exact alternating envelope for affine word tests](https://github.com/eliottcassidy2000/math/commit/0ca727dd00c8e56232ab866579401fe33798f311): bound a literal feasible envelope rather than the sampled value bank.
- [Marked parity tetrahedron to Ferrers pyramid](https://github.com/eliottcassidy2000/math/commit/ce3cb8ef59b5c7dbddf2d0aafac3e44568954319): explicit piecewise-affine chambers retain a marked seam and need not retain unrelated metric data.
- [Sparse endpoints by antipodal sweep](https://github.com/eliottcassidy2000/math/commit/1d94d8695d8ad904fdc423e6360674b00b71e557): endpoint constraints recover a physical witness with a finite bank instead of sampling all possible positions.
- Gauss's [named Farey half-cell peak deck](https://github.com/eliottcassidy2000/each-problem/commit/a93e0d5703d4802bf3c6c563244fd0bf06a74e09) is analogous to this exact optimization over marked affine cells; maxima must be tied to their cells before transport. Here we optimize one certifiable arc for all V, rather than the best payoff at any one height.
