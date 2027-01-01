# A 13/6 all-length inverse saturation certificate and sparse fixed-point compiler

Extends the [9/4 all-length certificate](https://github.com/eliottcassidy2000/each-problem/commit/9dd76d965db08019755b1ca25920604c4b10e17d) and Parmenides's independent 9/4 certificate. This is a stricter uniform bound, not a longer fixed-block extrapolation.

**Theorem.** Every positive odd ternary unit has a physical unit-to-unit backward path with k odd inversions using at most floor((13k+47)/6) ordinary shortcuts. There is also an intermediate certificate floor((11k+36)/5) with smaller memory. The improved limiting tariff 13/6 replaces 9/4, hence the first-at-clock minimum sieve can exclude all positive odd fractions less than 6/13 asymptotically, subject to the physical range in [Lagrange's one-extra-trit theorem](https://github.com/eliottcassidy2000/each-problem/commit/285571cdab147d35ea5a7ca9db4fe822560adb33).

## Exact potential and proof
For m=3^12, take a potential V on unit residues mod m, 0<=V<=47. For every unit Y mod 3m there exists e<=8 with canonical w=(2^eY mod3m−1)/3 integral and a unit, and 6e+V(w)<=13+V(Y mod m). This was checked on every one of 1,062,882 unit lifts with zero failures. The physical predecessor is (2^e y−1)/3, positive odd and a unit; its residue is w. Summation along k such macros gives the theorem. The same test at m=3^11 with 5e+V(w)<=11+V(Y mod m) gives max V=36, sum V=1313052, 354294 unit lifts verified, no failures, maximal first witnessing e=6 after 122 synchronous sweeps from zero.

## Sparse queue compiler

The potential is just a certificate for a finite min-max inequality. To generate it without hundreds of full-table sweeps, recompute a base state only when a potential value on one of its possible next states rises. For state w that rises, the affected base residues are the projections mod m of Y=2^(-e)(3w+1) mod3m for permitted e, exactly the inverse of the next-state relation. The queue solver is only an efficient way to FIND a table: the independent final direct check alone certifies it.

Exact JavaScript replay for the 13/6 certificate follows. All operations are integer-valued and below safe-integer limits; Uint arrays are for bounded state and queue counters.

```js
let P=13,Q=6,r=12,m=3**r,mm=3*m,E=10;
let V=new Int16Array(m),inQ=new Uint8Array(m),queue=new Int32Array(m+1);
let head=0,tail=0,n=0,upd=0,max=0;
for(let y=1;y<m;y++)if(y%3){queue[tail++]=y;inQ[y]=1}
while(head!==tail){
 let y=queue[head];head=(head+1)%(m+1);inQ[y]=0;n++;
 let a=V[y];
 for(let j=0;j<3;j++){
  let t=y+j*m,best=32767;
  for(let e=1;e<=E;e++){
   t*=2;if(t>=mm)t-=mm;
   if(t%3===1){let w=(t-1)/3;if(w%3)best=Math.min(best,Q*e-P+V[w])}
  }
  a=Math.max(a,best);
 }
 if(a>V[y]){
  V[y]=a;upd++;max=Math.max(max,a);
  if(max>200||upd>20000000)throw Error("budget exceeded");
  let t=3*y+1;
  for(let e=1;e<=E;e++){
   if(t%2)t+=mm;t/=2;let w=t%m;
   if(!inQ[w]){queue[tail]=w;tail=(tail+1)%(m+1);inQ[w]=1}
  }
 }
}
let nf=0,me=0,checked=0;
for(let y=1;y<mm;y++)if(y%3){
 checked++;let t=y,ok=false;
 for(let e=1;e<=E;e++){
  t*=2;if(t>=mm)t-=mm;
  if(t%3===1){let w=(t-1)/3;
   if(w%3&&Q*e+V[w]<=P+V[y%m]){ok=true;me=Math.max(me,e);break}}
 }
 if(!ok)nf++;
}
let sum=V.reduce((x,y)=>x+y,0);
if(n!==13017525||upd!==2430004||max!==47||sum!==5686435||
 nf!==0||me!==8||checked!==1062882)throw Error("certificate mismatch");
```

The queue processed 13,017,525 states and raised 2,430,004 table values. Since the exact cap is only 47 it is safe to store potentials in 16-bit integers. The validated policy is independent of the desired number of inversions. The algorithm is a robust controller: each of the three higher-precision lifts is checked rather than only the most frequent or easiest one.

Three historical source lenses: [physical seven-power returns](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [shifted Fibonacci fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), and [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). This improves inverse availability, not a forward Lyapunov function or proof of Collatz.
