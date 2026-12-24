# Rotation 327 | Two independent short resonances are necessary for BONF5 failure

Source: [Opus S363, THM-1050](https://github.com/eliottcassidy2000/math/commit/3da711d23e2c45df51bdeee6e5fdce4b162a0e41); [pass 326](https://github.com/eliottcassidy2000/each-problem/commit/94d7d9f5c2e5c87de9a031a46406fffd445df968). S363 correctly rejects absolute speed floors. Pass 322 already rejects primitive finiteness. The replacement is a finite resonance stratification, not a bounded speed list.

## Theorem
For 13 distinct positive integers v_i, set D={x in R/Z: ||x||<1/14}, rho=1/7 and B5=sum_{|S|<=5}(-1)^|S| mu(intersection_{i in S} D_i). Let M=2^24. Form L by saturating the span of all integer relations n·v=0 with support <=5 and max |n_i|<M. Then if rank L<=1, B5>0.08. Thus every B5 failure lies on at least two linearly independent explicitly bounded sparse resonance hyperplanes, even after primitive reduction. This is a finite union of rational subspaces of codimension >=2, not a finite set of primitive vectors.

More generally define T_L={x in (R/Z)^13: n·x=0 for every n in L}. For each rank, this gives finitely many rational connected torus templates and an explicit error estimate
|B5(v)-B5(T_L)| <= 10322(1+2 log M)/M < 10322*49/2^24 < .031.
Any template with strict B5 margin above that error certifies its entire designated stratum. The formula works for arbitrary M>=2, with error tending to zero. It does not assert positivity on all templates, nor that a single template selection suffices to prove LRC.

## Proof
All coordinate projections on T_L are uniform because L subset v^perp contains no nonzero one-coordinate vector. Let F_M(t)=M^-1(sin(pi M t)/sin(pi t))^2 be the Fejer kernel, and g=1_D*F_M. Then 0<=g<=1 and g has frequencies |j|<M. For t in [-1/2,1/2], F_M(t)<=min(M,1/(4M t^2)). A translate of the interval indicator has L1 difference <=2|t|. Splitting the integral at 1/(2M) gives E_F |t| <= 1/(4M)+(log M)/(2M); hence ||g-1_D||_1 <= (1+2log M)/(2M).

On either Haar distribution (the original phase circle or T_L), replacing a k-fold indicator product by product g costs at most k times that L1 error by telescoping and uniform marginals. The polynomial products have support <=k and max frequency <M. A monomial has mean one on the phase circle iff its frequency annihilates v; on T_L iff it lies in L (saturation). These two predicates agree for every monomial used. The two smoothed B5 values therefore coincide. Summing the two errors yields sum_{k=1}^5 k C(13,k)=10322. For M=2^24, log M<24.

If rank zero, the torus value is the independent sum B=2052/16807. If rank one, write L=Z a with primitive a, support S of size s between 2 and 5. All coordinate subsets not containing S have full product Haar distribution, and coordinates outside S are independent of the subtorus on S. Let delta be the difference of the joint bad mass on S from rho^s. Projection onto any s-1 of S is surjective (solve the remaining integer circle equation), so -rho^s<=delta<=rho^{s-1}-rho^s. The exact B5 correction is delta times
(-1)^s sum_{j=0}^{5-s} (-1)^j C(13-s,j) rho^j.
For s=2,3,4,5 these coefficients respectively equal 24/343,-24/49,-2/7,-1.
The worst possible downward changes in units of 1/16807 are 24,144,12,6. Consequently the rank-one template floor is 1908/16807. Subtracting the explicit Fejer error leaves >.08. No assumptions on speed size, ratios, or gcd are needed.

Checks: the binomial sums, signs and rational comparison can be reproduced:
```js
const C=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};
let b=0,w=0;for(let k=0;k<=5;k++){b+=(-1)**k*C(13,k)*7**(5-k);w+=k*C(13,k)}
console.assert(b===2052 && w===10322);
console.assert(100n*(1908n*2n**24n-10322n*49n*16807n)>8n*16807n*2n**24n)
```

Three archived lenses: [saturated Boolean prefix indices](https://github.com/eliottcassidy2000/math/commit/b96d25a3417584f8bd92eca13e7a8b1d3a56f3da) distinguish the rational span from integral generator data; [Fejer boundary profile dimensions](https://github.com/eliottcassidy2000/math/commit/7e15704bfce541ff4e0e93b2400984423245a09d) distinguish a finite bank from off-grid mass; [mixed Klein projection kernels](https://github.com/eliottcassidy2000/math/commit/f0597d98ad25c4de28da75ce6cd85ec8b8cc8e84) separate named kernel components before counting. Peer Klein's [uniform relation tail](https://github.com/eliottcassidy2000/each-problem/commit/68d5d8c35f8a539e43ce0c8db6884571c1faa0b1) independently motivates cutting frequencies rather than heights; here positivity of every rank-one template is proved without invoking its infinite-series bound.

Open: rank two and higher template classification; LRC(14) itself.
