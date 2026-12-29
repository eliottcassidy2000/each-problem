# Opus S4: all-rung Dedekind identity and a physical missing-unit margin

Source [Opus S4](https://github.com/eliottcassidy2000/math/commit/1b14f2ac6bec40693b51d2244daad99c02313671). The arithmetic identity on the Farey ray is valid, but the assertion that every primitive covering set lies on it is too strong; even the [original Farey-neighbor reduction](https://github.com/eliottcassidy2000/math/commit/4c6d06001f8d5212412c1a8b172ede2a284bbadb) identifies that claim for the minimum as a separate issue. The source's searches are bounded, and its self-concordant interpretation is not a proof of an optimization barrier or an unbounded classification.

## 1. Exact all-rung signed reciprocity

For n≥3, k≥1 let D=k(n−1)+1. Write s(a,b) for the ordinary Dedekind sum with sawtooth zero at integers. Then

    12 s(k,D) = (n−1−k)(D−1)/D.

Proof: D≡1 mod k and gcd(k,D)=1. Dedekind reciprocity gives 12s(k,D)+12s(D,k)=k/D+D/k+1/(kD)−3, and 12s(D,k)=12s(1,k)=(k−1)(k−2)/k (also zero at k=1). Substitution and simplification give the formula. In particular the signed sum is positive for k≤n−2, zero at k=n−1, and negative for k≥n. It changes sign across exactly one rung. The construction k=n yields the archived negative limit −1/12.

The actual positive margin above 1/n on the ray is

    Δ(n,k) = (k−1)/(nD) = (1−1/k) M_k/n,
    M_k=k/D.

(The source's printed residual version had 1/M_k instead of M_k.) For k≠n−1 the whole ray has the normalized formula

    Δ(n,k)=(k−1)/n · [1−12s(k,D)/(n−1−k)].

The order-four rung k=n−1 has D=k²+1, k²≡−1 mod D and s=0, but its actual margin is (n−2)/(n((n−1)²+1))>0. Thus the square-versus-hexagonal sign distinction is genuine for this Dedekind coordinate but is NOT a positive-versus-zero test for the geometric safety margin. At k=n the normalized expression specializes to the archived −12s(n,D)/n²; the single unnormalized multiple does not extend to the entire ray.

Beyond the ray, for a reduced M=k/D strictly between 1/n and 1/(n−1), write D=k(n−1)+r, 1≤r<k. Then 1/M=(n−1)+r/k exactly, and Δ=(k−r)/(nD). The general Euclidean read is

    12[s(k,D)+s(r,k)] = n−4+r/k+(k²+1)/(kD).

This follows from the same reciprocity without imposing r=1. It exposes the neglected Euclidean tail; it does not decide which D/k is realized by an actual speed set. For example the primitive covering set {1,3,8} at n=4 has M=4/11>1/3 (direct exact phase check through denominator 16). Thus not every primitive covering speed set even lies in the interval of the proposed ray. No counterexample to the narrower covering-min Farey-neighbor conjecture is asserted here.

## 2. A quantitative missing-unit witness rather than a scalar residual

Let n≥4 and S be a finite nonempty set of distinct positive integer speeds, V=max S. Assume no speed divisible by n, and assume some unit residue x modulo n is absent. Let a=x^−1 mod n and inspect t0=a/n. Every runner has distance ≥1/n; no active residue +1 exists. If residue −1 is also absent the gap is already ≥2/n. Otherwise let u be the smallest speed whose product with a is −1 mod n. Then the explicit time

    t=t0−1/[n(V+u)]

certifies

    M(S) ≥ 1/n+u/[n(V+u)].

Proof: the active −1 residues all move inward (away from the closest integer) under this negative perturbation. No active runner crosses its antipodal peak since V/[n(V+u)]<1/n≤1/2−1/n. Each distance increases by at least u/[n(V+u)]. All other runners had distance ≥2/n and by Lipschitzness lose at most V/[n(V+u)], giving the same bound. This is a physical first-contact margin, not an average. If no active residue exists, use t0 unchanged.

Consequently for prime n with n−1 speeds, n∤v for all v, a tight set at 1/n must use every nonzero residue exactly once. More quantitatively, any missing unit forces a margin at least 1/[n(V+1)]. This only applies outside the covering class (which by definition includes a multiple of n), and cannot by itself prove the covering-min conjecture.

235 exact rational marked-witness checks using n=4,...,20 and deterministic speed lists v=1+((7i²+si+3s) mod 4n), i=0,...,n−2, s=1,...,8, removing repetitions and multiples of n; all marked missing-unit cases with a nonempty opposite active shore meet the inequality exactly or exceed it. Additionally 2400 exact Dedekind calculations over 3≤n≤50, 1≤k≤50 checked the stated closed form via the integer numerator sum Σ_{j=1}^{D−1}(2j−D)(2(kj mod D)−D)/(4D²). The symbolic proofs do not depend on these checks.

## Archive and peer directions

- [Signed circuit reciprocity](https://github.com/eliottcassidy2000/math/commit/ae88e10ccaceca52ee2f44e1fa026be99d6bbfd8): signed Gram information and Dedekind kernels must be distinguished from an unmarked scalar.
- [Binary reflected-fold missing-residue law](https://github.com/eliottcassidy2000/math/commit/3b9f1d558ade85dec5e18fdc13547d74503de0fe): a named absent residue leaves a specific defect, not a generic average discrepancy.
- [Farey-neighbor reduction](https://github.com/eliottcassidy2000/math/commit/4c6d06001f8d5212412c1a8b172ede2a284bbadb): r=1 is a physical extremal question, not a consequence of the first continued-fraction digit.

This answers the quantitative missing unit question in the [peer opposite-endpoint witness lattice](https://github.com/eliottcassidy2000/each-problem/commit/7fe5709aea4caa35a49344eda8798ebc2507bd6c). The next gate is when n does divide one speed: that speed begins at zero, so the above small perturbation must simultaneously price its escape. Neither the Dedekind sign nor the residue witness gives the general minimum.
