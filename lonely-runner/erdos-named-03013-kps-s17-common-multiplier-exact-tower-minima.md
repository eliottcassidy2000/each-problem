# Transfer 731 — sharp tower minima over every common multiplier

Chronological source 3013 [KPS July 5 S17 actual Lean commit](https://github.com/eliottcassidy2000/math/commit/811daf82e1712eb402047f757afea2d6850bb920). Read the complete added LRCMultiFoldRows.lean and its rational_point_margin dependency in [LRCHarmonicGate.lean](https://github.com/eliottcassidy2000/math/blob/811daf82e1712eb402047f757afea2d6850bb920/04-computation/lean/TournamentH7/TournamentH7/LRCHarmonicGate.lean). The integer certificate correctly proves lower margins at named rational times for the five fixed rows, not upper bounds or monotonicity in a multiplier. MISTAKE-112 corrects the fourth and fifth rung values. Independent exact replay of all six fixed top blocks was already given in [transfer 729](https://github.com/eliottcassidy2000/each-problem/commit/8a871bc1f4517bd7a284e414c9666bdfd1608802). No new Lean kernel replay is claimed.

## The new all-height theorem

For 6<=k<=11 and integer b>=2 take the consecutive split tower
D(k,b)={1,...,k} ∪ b{k+1,...,12}.
Let M denote its maximum over real times of the minimum distance to an integer. The complete sharp table follows. In each cell the given multiplier is the UNIQUE equality case within that column's scope.

| k | min over b>=2 (multiplier) | min over b>=14 (multiplier) | min over b=1 mod 13,b>=14 (multiplier) |
|---:|---|---|---|
|11|2/25 (2)|14/169 (14)|14/169 (14)|
|10|2/23 (2)|26/289 (24)|14/155 (14)|
|9|2/21 (2)|19/193 (16)|14/141 (14)|
|8|2/19 (2)|4/37 (20)|17/155 (14)|
|7|5/43 (5)|26/217 (18)|19/155 (14)|
|6|2/17 (2)|13/97 (16)|19/137 (27)|

This proves the full gap and equality statement within this unbounded common-factor tower class. In particular the actual fourteen-fold source domain allows b=1+13m with positive integer m. Its sixth rung is LESS tight at b=14 (14/99) than at b=27 (19/137), so even the true same-residue uniform lifted family is not monotone in the multiplier. The archived floor survives, and the deep well k=11,b=14 is indeed the unique global minimum over the legal uniform-lift subfamily. The unrestricted independent-shift/crossed-label result remains unproved. No conclusion for arbitrary 12-sets.

## Proof: two phase slices with exact projection

Use x=t mod1, y=b t mod1. For r=p/q, put
I_k(r)={x in [0,1]: ||ix||>=r for i=1..k},
J_k(r)={y in [0,1]: ||iy||>=r for i=k+1..12}.
These are finite unions of closed rational intervals, INCLUDING singleton points; compute them by successive rational endpoint intersection of the exact intervals [(j+r)/w,(j+1-r)/w] for j=0,...,w-1 for each speed w (all w<=12 in the two coordinates). A physical witness exists iff at least one projected interval
[b x_left - y_right, b x_right - y_left]
over all component pairs contains an integer. Proof: y=b x mod1 iff b x-y is an integer. For any rectangle the displayed interval is the exact image of that linear form. Strict clearance exists iff both components have positive length and an integer occurs strictly inside that projected interval. Interior points avoid every boundary of every constituent constraint; finite intersections of positive-margin intervals have positive measure, so a strict witness cannot be hidden in a singleton. Thus empty means below r, equality-only means M=r, and an interior integer means M>r. The test keeps endpoint equality and all actual cells, not the convex hull.

For each r in the table there is also a particularly simple safe rectangle:
x in [r,(1-r)/k], y in [r/(k+1),(1-r)/12].
Indeed every ix and jy is inside [r,1-r]. Its projected width is
b(1-(k+1)r)/k + (1-r)/12 - r/(k+1).
Every tested r is strictly below 1/(k+1) and below (k+1)/(k+13), so both lengths are positive. Once the width is >1, an interior integer exists and clearance is strictly greater than r, uniformly for **all** larger b. The first such b for each table row:
|k|b>=2 column|b>=14 column|legal b≡1 column|
|---:|---:|---:|---:|
|11|256|1730|1730|
|10|215|899|1446|
|9|177|542|1187|
|8|143|278|582|
|7|95|159|341|
|6|33|92|195|
Below those cutoffs exact rational projection checks give precisely the table's equality multipliers and no failures (4,941 multiplier/threshold comparisons). Independent physical interval intersection on the original twelve speeds at every b<=100 for the two unrestricted integer columns reproduces all 1,033 corresponding decisions. No approximate optimization or finite height assumption remains in this restricted theorem. The original source's five fixed-time certificates are compatible, but they do not supply this all-height proof.

## Exact replay

All products are safe integers at the displayed finite bounds. The projection test is sufficient and necessary, not a statistic.

```js
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function safe(S,p,q){
 let I=[[[0,1],[1,1]]];
 for(let w of S){
  let J=[];for(let j=0;j<w;j++)J.push([[j*q+p,q*w],[(j+1)*q-p,q*w]]);
  let K=[],i=0,j=0;
  while(i<I.length&&j<J.length){
   let [a,b]=I[i],[c,d]=J[j],x=cmp(a,c)>0?a:c,y=cmp(b,d)<0?b:d;
   if(cmp(x,y)<=0)K.push([x,y]);
   let z=cmp(b,d);if(z<=0)i++;if(z>=0)j++
  }I=K
 }return I
}
function projection(I,J,b){
 let eq=false;
 for(let [x,y] of I)for(let [a,d] of J){
  let A=b*x[0]*d[1]-d[0]*x[1],B=x[1]*d[1],
      C=b*y[0]*a[1]-a[0]*y[1],D=y[1]*a[1];
  let h=Math.ceil(A/B);
  if(h*D<=C){
   eq=true;
   if(cmp(x,y)<0&&cmp(a,d)<0&&((h*B>A&&h*D<C)||((h+1)*D<C)))return 2
  }
 }return eq?1:0
}
let count=0,direct=0;
for(let [mode,B0,step,targets] of [
 [0,2,1,[[2,25,2],[2,23,2],[2,21,2],[2,19,2],[5,43,5],[2,17,2]]],
 [1,14,1,[[14,169,14],[26,289,24],[19,193,16],[4,37,20],[26,217,18],[13,97,16]]],
 [2,14,13,[[14,169,14],[14,155,14],[14,141,14],[17,155,14],[19,155,14],[19,137,27]]]
]){
 for(let l=1;l<=6;l++){
  let k=12-l,[p,q,want]=targets[l-1],
      U=Array.from({length:k},(_,i)=>i+1),
      V=Array.from({length:l},(_,i)=>k+1+i),I=safe(U,p,q),J=safe(V,p,q);
  let B=B0;
  while(B*(q-p*(k+1))*12*(k+1)+k*((q-p)*(k+1)-12*p)<=q*k*12*(k+1))B++;
  let ties=[];
  for(let b=B0;b<B;b+=step){
   let v=projection(I,J,b);count++;
   if(v===0)throw Error('failure');
   if(v===1)ties.push(b);
   if(mode<2&&b<=100){
    let K=safe([...U,...V.map(v=>v*b)],p,q),
      z=K.some(([a,b])=>cmp(a,b)<0)?2:K.length?1:0;
    direct++;
    if(z!==v)throw Error('physical check')
   }
  }
  if(ties.join()!=String(want))throw Error('wrong ties '+[k,mode,ties]);
  console.log({mode,k,p,q,B,ties})
 }
}
console.log({count,direct})
```

## Connections
- [Previous marked two-AP torus result](https://github.com/eliottcassidy2000/each-problem/commit/6730d014d531395459b1ef7e6923ad037baf76e4) used widths for two separately anchored APs. Here the second block is consecutive but shifted and the full interval projection reads actual relative spectrum decisions.
- The [mixed-radix phase coupling](https://github.com/eliottcassidy2000/each-problem/commit/b5b3adbc9971b924b6f66484aa00b99af1b56c67) gives quantitative separation of named laws rather than an abstract rank. This two-clock proof supplies exact finite fiber feasibility instead of only a TV coupling.
- Three archive lenses: [Patch-tuning GW vs covering-min](https://github.com/eliottcassidy2000/math/commit/b5653ad8b4985378bd9a350d05d2a5a3899ef9ad), [LCM last-stage covering prune](https://github.com/eliottcassidy2000/math/commit/e9abf5124c3b909bce924ab95f925244953739e3), and [relative quotient spectral lead](https://github.com/eliottcassidy2000/math/commit/1c7baf5797bbe59e6a5b7bc31e62c584b051e250). The first two price actual inserted integer marks; the last motivates a relative-torus problem instead of claiming a universal gap from a fixed chart.
- The physical width-14 sector-cap result [Littlewood 2363](https://github.com/eliottcassidy2000/each-problem/commit/afbe04db29b777c0d8c76e78069b8dbc4af17437) preserves distinct ports at arbitrary heights, but concerns sector-cover mass rather than max-min. Here the next challenge is independently varying two or three block multipliers, where the scalar projection width becomes a genuine higher-dimensional lattice coverage problem.
