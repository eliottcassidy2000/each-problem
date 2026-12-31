# Transfer 1882 — S569 closure compiler as a lattice-to-zonotope distance

Source [S569 actual atlas](https://github.com/eliottcassidy2000/math/blob/6d693deb7f292d9b6c0cc036262bceb3a5f5b62e/07-reflections/lrc-safe-box-connection-atlas-s569.md), especially closure/rank triage, dual Lee code and joint protected endpoints. This realizes the closure branch exactly, not the general integer LRC conclusion.

Let v∈R^m and let A have as rows an integral basis of the saturated annihilator {a∈Z^m:a·v=0}; r=rank A. The closure in T^m of real times tv is H={x mod Z^m:Ax∈Z^r}, by the character form of Kronecker's theorem. Define c=A1/2, Z=A[-1,1]^m and its Minkowski gauge g_Z. Then

sup_t min_i ||t v_i|| = 1/2 − min_{z∈Z^r} g_Z(c−z).

Indeed clearance h means x∈[h,1−h]^m, so x=1/2+y with |y_i|≤1/2−h. The condition Ax=z is exactly z∈c+(1/2−h)Z. The gauge is even. Compact H gives a maximum for the closure; density gives the supremum for the physical orbit. Strict slack yields a physical witness, but a boundary-only point need not be attained for nonclosed orbits. The r=0 answer is 1/2; integer-normalized rank-one speed orbits are closed.

## Exact finite arithmetic compiler

At radius g≤1/2 the integer candidates satisfy min row sum of negative entries ≤ z_j ≤ sum of positive entries, since z=A x, x∈[0,1]^m. Each candidate has exact gauge

g_Z(c−z)=max_u |u·(c−z)| / Σ_i |u·A_i|,

where A_i are columns and u runs over normals to r−1 independent columns (for r=1 use u=1). Indeed a face exposed by u is translated span of the columns u annihilates, hence all facets are captured, and the displayed bounds are exactly the facet inequalities. Nullspace vectors can be found by integer minors. Thus a minimizer gives a finite feasibility certificate; a strict failure has an explicit violated facet for each integer z. This is finite arithmetic in A, not a claim of bit polynomial complexity with unbounded rank. The actual certificate of A for irrational input must itself be supplied or established.

For r=1 the exact answer is 1/2 when Σa_i is even, otherwise 1/2−1/(2||a||_1). For ANY integer relation a, checking this one-row relaxation is necessary but not sufficient for the joint target. Example v=(1,2,3): every relation with odd coefficient sum has odd L1 norm at least 3 (norm 1 impossible). Every individual relation passes clearance 1/3, but the physical maximum is 1/4: by reflection take t∈[0,1/2]; the first two constraints at h>1/4 force t∈(1/4,3/8), where ||3t||<1/4 for t below 1/3 or is at most 1/8 above it. At t=1/4 all clear 1/4. The common integer z, not separate nearest integers in each facet, is the missing register.

For v=(1,b,c) the annihilator A=[(-b,1,0);(-c,0,1)] is a basis (solve first coordinate). The three facet normal directions are (1,0),(0,1),(c,−b). Independent exact check against all pair-sum pinch points, including doubled-speed peaks, for 396 positive triples 2≤b≤25,b<c≤30:

```js
let n=0;const less=(x,y)=>x[0]*y[1]<y[0]*x[1],mx=(x,y)=>less(x,y)?y:x;
for(let b=2;b<=25;b++)for(let c=b+1;c<=30;c++){
 let g=[1,1];for(let i=-b;i<=1;i++)for(let j=-c;j<=1;j++){
  let x=1-b-2*i,y=1-c-2*j;
  let h=mx(mx([Math.abs(x),2*(b+1)],[Math.abs(y),2*(c+1)]),[Math.abs(c*x-b*y),2*(b+c)]);
  if(less(h,g))g=h
 }
 let best=[0,1],v=[1,b,c];for(let i=0;i<3;i++)for(let j=i;j<3;j++){
  let d=v[i]+v[j];for(let k=0;k<d;k++){
   let num=Math.min(...v.map(w=>Math.min((w*k)%d,d-(w*k)%d)));best=mx(best,[num,d])
  }
 }
 if((g[1]-2*g[0])*best[1]!==2*g[1]*best[0])throw Error([b,c,g,best]);n++
}
console.log(n)
```

The pinch comparator is complete: between integer zeros and half-integer peaks each distance is affine with slope ±v_i; a positive interior maximum of their minimum must have either a peak or slopes of opposite signs meeting, giving (v_i+v_j)t integer. This proves the comparator, not merely a grid approximation.

Archive lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) illustrate that independent-looking rows need not split; [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) retains the actual image; [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) retains the physical interval rather than a single average. Erdős's [simultaneous primitive walls](https://github.com/eliottcassidy2000/each-problem/commit/8bd846694639b37d537f364c12119daada9fac7d) similarly needs a joint occupancy deficit, not pairwise feasibility.
