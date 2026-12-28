# S7038–7040: growing-clock summability, curvature tariff, noisy Fourier read, split-prime circle filter

**Main Collatz result, unconditional for distinct orbit prefixes.** There is an absolute finite constant C such that every finite pairwise-distinct accelerated positive odd Collatz orbit prefix has
```
sum_j 1/x_j <= C,     product_j (1+1/(3x_j)) <= exp(C/3).
```
More generally, for the same prefix and Y>=2,
```
sum_{j: x_j>=Y} 1/x_j = O(Y^(theta-1) (log Y)^(-gamma)),
theta=0.96538444..., gamma=0.35620656... .
```
The constants are independent of seed, length, and Y. This turns the previously growing reciprocal-product correction into an absolute bound, not a proof that every orbit descends.

## 1. Transfer from the physical finite-height representative bound

Source: [Shannon's growing-clock finite-height proof](https://github.com/eliottcassidy2000/each-problem/commit/c61d1bea9d34ca5207e44ceeb45d87db3e981b49). We checked the proof: for K=floor(log2 X), r/K in a compact subinterval of (1/2,1), the minimum-representative count R_r(X) is O(binomial(K,r)+3^r). Each r-word of total exponent j<=K occupies one residue class modulo 2^(j+1); summing its occupancy gives the binomial bound. For larger total exponent, the landing is <=2·3^r+O((3/2)^r) and distinct minimum representatives land at distinct values. Optimizing via entropy gives r(X)=O(log X) and R_r(X)=O(X^theta(log X)^(-gamma)), with theta,gamma as above. In particular even the simpler r=ceil(3K/5) proves a fixed power saving, since both H_2(3/5) and (3/5)log2 3 are <1. No periodicity-limit interchange is needed.

The new step is to apply this **count at a different clock for each height band**, not at one fixed clock for the entire path. Let x_0,...,x_{L-1} be distinct, with x_{j+1}=F(x_j). For all j>=1, 3 does not divide x_j, since the numerator 3x+1 is 1 mod3 and the denominator is a unit mod3. At any X choose the clock r(X). Among indices with x_j<=X, omit j=0 and the final r indices. For every remaining index j its r-step landing x_{j+r} is in the distinct prefix and differs from the landing of every other retained index. Its least odd-unit r-preimage is <=x_j<=X. Hence

    # {j : x_j<=X} <= R_r(X)+r+1 <= C_0 X^theta(log X)^(-gamma)  (X>=2).

This remains valid if r>L: the omitted length itself is <=r+1. It is a uniform *physical occupation bound*, not a density bound for independent starts.

For each dyadic band [2^h Y,2^(h+1)Y), its reciprocal contribution is at most the occupation bound at 2^(h+1)Y divided by 2^h Y. Sum the geometric series with ratio 2^(theta−1)<1; log factors only decrease. This proves the tail estimate. The bounded number of values below 2 contributes at most one. In fact the same argument gives an absolute uniform sum of x_j^(-s) for every s>theta and a tail O(Y^(theta−s)(log Y)^(-gamma)). No claim at the critical s=theta.

### Consequences and precise limitation

Telescoping:

    log(x_L/x_0) = L log 3 − A_L log 2 + sum_{j<L} log(1+1/(3x_j)),

where A_L is the total halving exponent and the prefix x_0,...,x_{L-1} is distinct. Therefore x_L>=x_0 can hold only if A_L log2−L log3 <= C/3. If all inputs are >=Y, the right side is O(Y^(theta−1)(log Y)^(-gamma)), independent even of L. On a noncycling infinite orbit, every fixed bounded interval is visited finitely because all states are distinct, so x_j→∞ and the product converges to a finite nonzero limit. Equivalently x_L/(x_0·3^L/2^A_L) converges to that limit; its remaining log tail tends to zero uniformly with the minimum height of the remaining suffix. For a hypothetical nontrivial cycle take one period of distinct inputs; the positive correction equals A_L log2−L log3 and has the same min-height bound.

This does NOT force A_L log2−L log3 to exceed the bound. The missing step is a deterministic first crossing of this constant fence (or a contradiction to an actual orbit staying beneath it). A bounded correction does not exclude divergent words. The earlier depth-16 fixed-density computation (Ramanujan: 15,959,547,117/274,877,906,944, 86,093,442 unit residues) is compatible.

Independent physical mapping replay: for r=1,...,10 compute least forward-fiber representatives among odd units <=100000, then check actual distinct prefixes of length <=100 from all odd seeds 3..10001. 1,284,642 retained-index checks; every representative is <=its source and all target names are distinct. Finite replay is a check, not the proof.

## 2. S7038 flat/ramp: a sharp second-derivative tariff

The source's plateau [a,2a] and ramp [2a,4a] rise 3a with zero endpoint slope under C¹ gluing. Impose the new physical constraint |F''|<=B/a almost everywhere (F' Lipschitz), monotone F. A feasible ramp exists exactly for B>=3. Its minimum possible peak slope is
    U=B−sqrt(B(B−3)).
To prove it, write t=(x−2a)/a∈[0,2], u(t)=F'(x). End slopes vanish, so u(t)<=min(Bt,B(2−t),U). The integral of that tent/trapezoid is <=B when U>=B, or 2U−U²/B when U<=B. Required integral is 3. If B<3 impossible; if B>=3 the lower root is necessary, and the tent/trapezoid realizes it. This is a C¹ ramp with Lipschitz derivative, compatible at every positive scale by dilation. At B=3 it is the triangular derivative; for B>3 its two corners prevent C² attainment at equality, but the infimum for C∞ repairs at any B>3 is the same (use smoothed trapezoids with slight slack). The unpriced peak 3/2 is approached only as B→∞. This physical curvature tariff is distinct from actual Collatz dynamics.

Read README.md and ARCHIVE.md in [flat_ramp_zeckendorf_tetrahedron_20261207](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/flat_ramp_zeckendorf_tetrahedron_20261207). Distinct ternary reset codes have the same signed series return but different triangle-slack positivity; the new curvature condition keeps a second independent physical mark.

## 3. S7039 uniform imperfect binary sketch of Hamilton counts

Read README.md and check.py in [fourier_compression_selector_20261207](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourier_compression_selector_20261207). Source proves only full reversal and identity are exact uniform translation symmetries of H mod any odd q. Strengthen to a positive uniform error obstruction.

Let n>=3, m=binomial(n,2), D=2 floor((n−1)/2). If L is a binary-linear sketch of rank at most m−2, any decoder of H mod odd q>=3 from Lx errs on at least 2^(−D−1) of all labelings x. Proof: its kernel contains t other than 0 and the all-edge reversal. For any odd prime p|q, H(x)−H(x+t) is a nonzero multilinear polynomial over F_p of degree <=D, using the exact top even-forest coefficient proof in the source. A nonzero multilinear polynomial of degree <=D on m Boolean coordinates is nonzero on >=2^(m−D) points. To see this inductively, split by one used variable: the difference of the two slices is nonzero of degree <=D−1, and each nonzero difference forces at least one occupied point over that remaining input. The constant case is immediate. The decoder is constant on pairs {x,x+t}, so at least one error for each disagreeing pair. Reduction mod p can only decrease the set of errors. No nonlinear decoder or unrestricted Chan–Pak claim.

Replay H mod3 for every nontrivial/nonconverse difference at n=3,4,5 (6,62,1022 masks), and 128 deterministic sample differences at n6. Minimum disagreeing counts 4/8,24/64,320/1024,18096/32768 respectively (last is sample min). Top-degree floor valid but not sharp here.

## 4. S7040 Gaussian two-factor Hardy equivalence

Read all four source files [CAP-AVERAGES, ODD-TWIST, RATIONAL-CAPS, RESONANCE](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/gauss_circle_odd_star_20261207). The source proves the one-checkerboard exact inversion but not the Hardy bound. Here is an independent two-prime-ideal observer.

For a split rational prime p=a²+b², let Λ=(a+ib)Z[i], Λ'=(a−ib)Z[i]. These distinct index-p sublattices intersect in p Z[i]. Define W(z)=(p·1_Λ(z)−1)(p·1_Λ'(z)−1). Let B(R)=N(R)−πR² be closed disk error, and T(R)=sum_{|z|<=R} W(z). The similarity counts immediately give T(R)=p² B(R/p)−2p B(R/√p)+B(R); area cancels. Put S B(R)=p B(R/√p), then T=(I−S)² B. Upward inversion is
    B(R)=Σ_{j>=2}(j−1)p^(−j) T(p^(j/2)R).
Indeed S^−1 has contraction at growth O(R) (unit cell bound), and (I−S)^−2=S^−2(I−S^−1)^−2. Both identities hold after radial positive smoothing with the width scaled alongside the radius. Thus for any θ<2, T=O(R^θ) iff B=O(R^θ). The two independent local residues correspond to the two Gaussian ideals; unlike a bare weight in one direction, W has Fourier support on characters nontrivial on BOTH Chinese remainder coordinates of Z[i]/p. Each local factor has all nontrivial character coefficients one and zero trivial coefficient. Thus the dual translated frequency bank keeps exactly (p−1)² of p² characters. This is an exact alternative measurement, not a Hardy upper bound. 4,000 direct integer disk checks at p=5,13,17,29 through squared radius999 passed.

## Cross-problem synthesis

The common proof technique prices missing named pieces only after a real physical cutoff. S7038 curvature cannot be read from mass; S7039 an omitted Fourier direction induces a positive decoding error; S7040 retaining both local ideals filters both trivial modes. In the primary Collatz proof, the decisive mark is the physical height band, not a fixed symbolic clock or a limiting density. The peer growing-clock estimate is essential; the summation and uniform product consequence are the new increment. The [previous fixed-depth theorem](https://github.com/eliottcassidy2000/each-problem/commit/cf92ffcd01a1f0c32a78b65f788e063da1f8104e) is subsumed at the level of the product exponent, not at the exact least-representative density formula.

Source pin 7aa86d85a019c1b5744e217af7c38e608234b470; complete package text and scripts for base2336–2338 read; no claims of running original untrusted scripts. No unrestricted Collatz, Chan–Pak, Gauss-circle or Moore57 solution.
