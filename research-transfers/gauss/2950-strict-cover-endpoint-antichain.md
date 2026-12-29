# S2950 — finite exact endpoint antichain for strict cover search
Source https://github.com/eliottcassidy2000/math/commit/fa887b14119e9bc855e7da2b9d1a53f2e630d4bd (S72). Lazy cuts are valid but an ILP solver report alone is not a verified all-height proof.

Fix rational T=A/B with 0<T<1/2 and integer height V. Define E as 0,1/2 and all points (Bj±A)/(Bv) in [0,1/2], 1<=v<=V and integer j. For S subset [1,V], M(S)<T iff S meets every strict danger row D(t)={v:||vt||<T} for t in E. Necessity immediate. Sufficiency: between consecutive endpoints membership of each v is constant. If the left endpoint is strictly covered by some speed, continuity gives an open interval to its right; with no intervening transition that speed covers the full open cell. Hence every point is strictly covered, and compactness with continuity yields M<T. Reflection handles the other half circle. Using <= instead of < would not certify a strict beater.

Deduplicate rows then delete any proper superset of a retained row; this yields an inclusion-minimal antichain with exactly equivalent feasible supports. In a covering-set problem discard rows containing the prescribed divisibility bank {v:d|v}, for d<=n. For T=n/(n(n−1)+1), V=n(n−1), the exact counts are:
n=12: 8726 endpoints, 6076 distinct rows, 2621 minimal rows; with divisibility bank 2611 minimal.
n=13: 12170,8466,3665; with bank 3647.
n=14: 16595,11510,4991; with bank 4978.
These smaller fixed banks remove repeated lazy-witness recomputation; cardinality n−1 and primitivity remain separate. They do not claim unsatisfiability.

Replay (all bit masks BigInt, all comparisons exact integer):
```js
for(let n of [12,13,14]){
  let V=n*(n-1),B=V+1,A=n,gcd=(x,y)=>y?gcd(y,x%y):x,pts=new Map;
  function add(a,d){if(a<0||2*a>d)return;let g=gcd(a,d);a/=g;d/=g;pts.set(a+"/"+d,[a,d])}
  add(0,1);add(1,2);
  for(let v=1;v<=V;v++)for(let j=0;j<=Math.ceil(v/2);j++){add(B*j-A,B*v);add(B*j+A,B*v)}
  let masks=new Map,req=[];
  for(let d=2;d<=n;d++){let m=0n;for(let v=d;v<=V;v+=d)m|=1n<<BigInt(v-1);req.push(m)}
  for(let [a,d] of pts.values()){let m=0n,c=0;for(let v=1;v<=V;v++){let u=a*v%d;if(Math.min(u,d-u)*B<A*d){m|=1n<<BigInt(v-1);c++}}masks.set(m,c)}
  function antichain(entries){let S=entries.sort((a,b)=>a[1]-b[1]),F=[];for(let [m,c] of S)if(!F.some(v=>(v&m)===v))F.push(m);return F}
  print(n,pts.size,masks.size,antichain([...masks]).length,antichain([...masks].filter(([m])=>!req.some(r=>(r&m)===r))).length)
}
```
This exact finite-height compiler is a combinatorial certificate bank, not a Positivstellensatz dual or evidence that Lorentzian polynomials solve LRC.
