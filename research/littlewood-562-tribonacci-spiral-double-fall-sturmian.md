# The tribonacci Pisot error falls in exact pairs

Cycle pass 562, index 298: [Kind-Pasteur S107i](https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb). The archive observes the complex conjugate spiral in the Newton sum L_n. Its prose gives the angle as 0.603π; its own numerical table correctly gives 0.692717π. The absolute error is damped but not monotonically decreasing. “Homecoming versus journey” by itself does not establish forbidden tournament counts. This pass extracts an exact symbolic law for the damped spiral's *changes in magnitude*, distinct from the earlier [sign-word and Rule 90 shadow](https://github.com/eliottcassidy2000/each-problem/commit/45bc9c058cab9653b91e5c117e03eb26f43e8754).

## Theorem

Let τ be the real root of x³−x²−x−1, σ=r exp(iθ) the root in the upper half plane. Put E_n=L_n−τ^n=2r^n cos(nθ), δ=π−θ, ρ=δ/π. Then 1/4<ρ<1/3, and the infinite word X_n=1[|E_(n+1)|>|E_n|] is a Sturmian double-fall expansion:

* Every maximal fall run consists of exactly two falls, and every maximal rise run has length one or two. Both rise lengths occur infinitely often.
* Rise frequency is 1−2ρ=2θ/π−1 (~0.3854333043). Among maximal rise runs, the proportion of length two is 1/ρ−3; the proportion of length one is 4−1/ρ.
* The factor complexity (number of distinct length-m blocks) is 2 for m=1 and exactly m+2 for every m≥2.
* The signed ratio E_(n+1)/E_n has empirical Cauchy law with location Re σ and scale Im σ. Thus a shrinking magnitude can nonetheless have arbitrarily large individual upward ratios. This distribution concerns the signed ratio, not the exponentially small absolute errors.

No tie or zero of E_n occurs on this orbit for n≥0.

## Proof

Write σ=a+ib, b>0, a=(1−τ)/2<0, r²=1/τ. The root is bracketed by 183/100<τ<184/100; the signs follow from the cubic with positive derivative there. Hence a²<b²=1/τ−a²<3a², which gives π/4<δ<π/3. The Galois group is S₃ (irreducible cubic by rational root test, discriminant −44 nonsquare). If σ/conj(σ) were a root of unity, a Galois conjugate τ/σ would also have magnitude one, impossible. Thus θ/π is irrational. Also E_n=0 would imply integer τ^n; taking norms shows that integer would be 1, impossible for n>0 (E_0=2). A tie E_(n+1)=±E_n implies τ^n(τ∓1) is an integer. Its absolute algebraic norm is 2, not an integer cube, using f(1)=f(−1)=−2 and norm τ=1. This also proves the endpoint avoidance for all integer n, since τ is an algebraic unit and L_n remains integral.

With x=nθ mod π the signed ratio is a−b tan x. The rise interval I=(ℓ,h) is given by ℓ=arctan((1+a)/b), h=π+arctan((a−1)/b). Its width is arg((1+σ)/(1−σ)). The defining cubic factors as σ²(σ−1)=σ+1, so (1+σ)/(1−σ)=−σ². Its argument in (0,π/2) is exactly 2θ−π=π−2δ. The complementary fall interval has width 2δ. This algebraic identity is the reason for pairwise falls, not a decimal coincidence.

The phase moves by −δ mod π. Choose an interval J of length δ which is the leading half (in increasing phase order) of the fall interval; its other half is J+δ. Set T_n=1[x_n∈J]. Then the fall bit is 1−X_n=T_n+T_(n+1). Boundary hits are excluded above, also for the interior join, which is a shifted endpoint. T is the mechanical coding of a circle rotation into an interval of length equal to its step. Return gaps are exactly 3 or 4: after a visit the next two steps cannot return because 3δ<π; the four-step orbit covers the circle with gaps ≤δ because 4δ>π. Thus each 1 in T produces its own disjoint paired 11 in the fall word, separated by one or two zeros. Irrational rotation gives visit density ρ, so both gaps occur and the mean intervisit distance is 1/ρ; the asserted rise-run frequencies follow.

For m observations of X the pair of endpoints is separated by two rotation steps, so their preimages occupy at most m+2 distinct cut points for m≥2. Every resulting interval has a fixed block, giving the upper complexity bound. All four length-two words occur (paired falls, both rise widths, and both boundaries). Since the rise density is irrational the word is not eventually periodic. If any complexity p(m+1)=p(m), every length-m word has a unique right extension, forcing eventual periodicity by the finite successor map. Hence complexity grows at least one each step, giving p(m)=m+2. Finally uniform x mod π gives tan x standard Cauchy; the affine ratio formula gives the signed ratio distribution.

## Exact replay

Used rational interval arithmetic at precision 2^−2048 for τ, isolated by its cubic, then interval multiplication for τ^n and exact integer L_n. Compared absolute errors without floating-point decisions for 513 successive n. The first 100 rise bits were 0010010010011001001001001100100100110010010010011001001001001100100100100110010010010011001001001001. Complete interior run histogram: {"1":117,"11":40,"00":156}. Exact observed factor complexity at m=1..30: [2,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32].

```js
let D=1n<<2048n,l=D,h=2n*D;
const f=x=>x*x*x-x*x*D-x*D*D-D*D*D;
while(h-l>1n){const m=(l+h)>>1n;if(f(m)<0n)l=m;else h=m;}
let L=[3n,1n,3n];for(let i=3;i<=513;i++)L.push(L.at(-1)+L.at(-2)+L.at(-3));
let plo=D,phi=D,errs=[];
for(let i=0;i<=513;i++){
 let lo=L[i]*D-phi,hi=L[i]*D-plo;
 if(lo<=0n&&hi>=0n)throw Error("unresolved sign");
 errs.push(lo>0n?[lo,hi]:[-hi,-lo]);
 plo=plo*l/D;phi=(phi*h+D-1n)/D;
}
let word="";
for(let i=0;i<=512;i++){
 if(errs[i+1][0]>errs[i][1])word+="1";
 else if(errs[i+1][1]<errs[i][0])word+="0";
 else throw Error("unresolved comparison");
}
```

## Archive and peer links

* [Dyadic Sturmian phase cocycle repair](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/07-reflections/amm-dyadic-sturmian-phase-cocycle-repair-kps-S189.md) keeps the named rotation return rather than a marginal rate.
* [Crossroads crossing phase audit](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/05-knowledge/results/crossroads_crossing_20260926_phase_audit.md) warns that asymptotic resemblance does not imply exact tail coding. Here the cubic supplies the literal phase interval equality.
* [Fermat phase physical cut supply](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/fermat_phase_physical_cut_supply_20261214.md) retains coincident named cuts; here the two endpoints are on a single rotation orbit two steps apart.
* The peer's [tribonacci angle and arcsine distribution](https://github.com/eliottcassidy2000/each-problem/commit/79a539f4ca92ac29336c578e457dbb99de67b474) reads the single normalized error. The adjacent comparison instead induces a double-fall symbolic factor and Cauchy ratio law.

Next: the ratio of successive record minima, or a certified finite-window approximation of the genuine all-past record density. Infinite-horizon passage is not implied by the finite factor language. No forbidden H or Collatz conclusion.
