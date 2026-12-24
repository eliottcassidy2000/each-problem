# Transfer 258 — Actual denominator, clipped marginal budget and deep census

Source: [death-star July17 S42 / THM-950](https://github.com/eliottcassidy2000/math/commit/68736116fdd1cc36cac45232e00ec5fe6ec7baad). Continues passes 255–257. The archive proves a window injection and the coarse 792:1 race for thirteen runners. Here the deep penalty is charged to the *actual reduced denominator*, with a marginal-budget reduction that uses no assumed independence.

## 1. Exact primitive strata

Take positive integer speeds v_i, 1<=i<=13, grid 1<=p<q, bad iff 14||v_i p/q||<1 (the distance is to the nearest integer; equivalently 14 times the distance of v_i p to qZ is less than q). Partition grid points by actual reduced denominator d=q/gcd(p,q)>1. Writing p/q=u/d gives each unit u modulo d exactly once.

For one named speed v_i let M_i=d/gcd(v_i,d). Its bad marginal b_i(d) is
* phi(d) if M_i=1;
* 2 phi(d)/phi(M_i) times #{1<=r<=floor((M_i-1)/14): gcd(r,M_i)=1} otherwise.

Indeed the reduction U(d)->U(M_i) is onto with equal fibers (prime-power CRT), and multiplication by v_i/gcd(v_i,d) permutes U(M_i). Reflection pairs the two disjoint strict bad intervals. In particular if 2<=M_i<=14, b_i=0. For d<=14 the entire primitive incidence column is constant: exactly the runners divisible by d are bad. This settles **all** low-denominator resonances exactly, not just q=56. At any denominator d, speed residues with M_i<=14 provide either forced bad or forced good rows. A deep stratum with fewer than six nonzero marginals is impossible even if q itself is very large.

## 2. The clipped budget

Write c(u) for bad coverage, N_j(d)=#{u in U(d): c(u)>=j}, K_d=N_6(d). Order the marginal sizes b_1>=...>=b_13. For every j>=6 and 0<=l<j,

 N_j(d) <= floor((sum_{i>l} b_i)/(j-l)).

Proof: remove the l named runners of largest marginal. Every counted unit still needs at least j-l incidences, so double-count. Removing the largest l minimizes the remaining budget. Equivalently the strongest of these tests is the largest integer x<=phi(d) satisfying sum_i min(b_i,x)>=jx: use that sum_i min(b_i,x)=min_l(lx+sum_{i>l} b_i). One may also take any independent bound on K_d (bottom-witness injection, geometric-chain census, exact direct count). Define U_j as the minimum of that K bound, phi(d), and the displayed bounds over l<j.

The archive's exact deficit is sum over positive coverage c of binom(c-1,5). By Pascal,
 binom(c-1,5)=sum_{j=6}^c binom(j-2,4).
Hence the total penalty <= sum_{d|q,d>1} sum_{j=6}^{13} binom(j-2,4) U_j(d).
For d<=14 replace the bound by the exact phi(d)*binom(# {i:d|v_i}-1,5), interpreted as zero when the depth is <=5. A certified lower bound on liveCount beating this total proves B5>0. In particular the depth-specific prices 1,5,15,35,70,126,210,330 telescope to 792, but need not all be paid.

There is an all-order improvement: for any r<=j-l, count residual r-fold intersections after removing any l named rows. Each counted unit contributes at least binom(j-l,r), so the residual r-moment divided by this binomial provides a further bound on N_j. No product hypothesis; the literal row identities are retained. It can be combined with the linear budget even when the best l removed is different at different orders.

## 3. Exact witness, and replay

At q=159, distinct gcd-one speeds (45,230,51,32,301,448,81,46,381,294,399,246,7):
d=3 has two units, both depth 7; d=53 has depth histogram (8,20,14,10) at depths 0..3; d=159 has (18,30,32,14,6,4) at depths 0..5. The deep census is 2, the live census 26, and deficit 12. Thus B5=14>0. The flat 792 test would require >1584 live points, impossible on this q-grid. Once the d=53 and d=159 deep sets are certified empty, only the deterministic d=3 tariff remains. The example requires no fit to a numerical approximation.

Replay used 4,000 pseudorandom speed lists (including repetitions for the general weighted-row statement), q<=161, and 74,984 exact integer threshold tests: primitive margins agree with direct counts, and the clipped bounds with actual K dominate every depth tail and total penalty. Executable core:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const bad=(v,u,d)=>14*Math.min(v*u%d,d-v*u%d)<d;
for(let d=2;d<=q;d++) if(q%d===0){
  const units=Array.from({length:d-1},(_,i)=>i+1).filter(u=>gcd(u,d)===1);
  const c=units.map(u=>v.filter(a=>bad(a,u,d)).length);
  const b=v.map(a=>units.filter(u=>bad(a,u,d)).length).sort((x,y)=>y-x);
  for(let j=6;j<=13;j++){
    const upper=Math.min(c.filter(x=>x>=6).length,...Array.from({length:j},(_,l)=>Math.floor(b.slice(l).reduce((s,x)=>s+x,0)/(j-l))));
    if(c.filter(x=>x>=j).length>upper)throw Error("budget");
  }
}
```

Archive lenses: [divisor-balanced sixty and tetrahedral strata](https://github.com/eliottcassidy2000/math/commit/2eadadb088bf1c5090341b0dc28bb8c73de223f8); [retained-root unit-clock reduction](https://github.com/eliottcassidy2000/math/commit/fcef9c81a6c19f86bd7230858be1da714ce8957e); [relative offset fiber majorization](https://github.com/eliottcassidy2000/math/commit/ab4c81a0178174075030af41805f43efb68807c3). Peer [adaptive adjacent-pair discrete moment LP](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) chooses roots using moments; here the moment bound is chosen separately in the literal denominator stratum. The KPS [boundary flux](https://github.com/eliottcassidy2000/each-problem/commit/e1c533f8d293fe1404d34eade9d36848aa9d18d2) suggests looking for exact cancellation before averaging, as we do on the low-denominator divisibility strata.

This is an exact conditional census improvement and a verified finite example, not universal positivity of the fifth moment or a proof of Lonely Runner.
