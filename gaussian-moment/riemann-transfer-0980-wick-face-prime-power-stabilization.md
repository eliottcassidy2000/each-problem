# Transfer 980 — S96: the Wick face survives to prime-power precision, not only mod p

Archive stable ID death-star:2026-07-21:S96, historical log line 215; actual final arithmetic-engine commit [161b0cf17d85aa2571bf61016eaa8b3677e311d3](https://github.com/eliottcassidy2000/math/commit/161b0cf17d85aa2571bf61016eaa8b3677e311d3). Personally read [GMC2Reduction.lean 184–483](https://github.com/eliottcassidy2000/math/blob/161b0cf17d85aa2571bf61016eaa8b3677e311d3/04-computation/lean/TournamentH7/GMC2Reduction.lean#L184-L483), including NC2At/GMC2 logical interface, multinomial Lucas, non-dilated vanishing, factorial_dilate_dvd, face Frobenius, and wick_expansion_balanced. The source includes #print axioms commands and claims kernel purity of the listed arithmetic lemmas; no independent Lean rebuild here. NC2 itself is a separate hypothesis of gmc2_of_nc2; the local arithmetic engine does not alone prove the full classification.

## 1. A sharp all-depth carry bound

For prime p, positive m=p^h m0, and parts k_i summing to m, let r=min(h,min_{k_i>0}v_p(k_i)). Then

    v_p(multinomial(m;k_i)) >= h-r.

Legendre gives the valuation as the sum over j≥1 of floor(m/p^j)-Σ_i floor(k_i/p^j). Each summand is nonnegative. For r<j≤h, m is divisible by p^j but some part is not; the sum of their remainders is a positive multiple of p^j. Thus that summand is at least one. Sharp even with two positive parts: k_1=p^r,k_2=p^h-p^r,m0=1,r<h, since the floor-defect sum is exactly h-r. This generalizes the source's single-layer carry vanishing without any restriction m0<p.

## 2. Every off-face channel is zero modulo p^h after normalization

Write P=Σ_i c_i X^{a_i}Y^{b_i} with coefficients in Z (or p-integral rationals) and nonnegative integer exponents. In balanced multiplicity vectors k summing to m, charge Σ k_i(a_i-b_i)=0 and radial A(k)=Σ k_i a_i=Σ k_i b_i. Assume a rational minimal balanced radial per step A0/m0, realized at mass m0, so at all masses p^h m0 the minimal radial is p^h A0, and every balanced channel is at least this high. This follows, for example, from the supporting face of the convex hull at the charge-zero slice; it is the source's marked lowest face hypothesis.

Define the integral-at-p normalized moment W_h=E(P^{p^h m0})/(p^h A0)!, and B_h=the sum of coefficient monomials with multinomial weights over ONLY balanced channels at radial p^h A0. Then for every h≥1,

    W_h ≡ B_h (mod p^h).

Proof. Let Δ=A(k)-p^h A0>0 for an off-face channel. With r as section 1, Δ is divisible by p^r. If r=0, the multinomial already supplies p^h. If r≥1, the factorial ratio (p^h A0+Δ)!/(p^h A0)! contains at least p^{r-1} multiples of p, because its initial argument is divisible by p^r and its length is at least p^r. The total valuation is at least h-r+p^{r-1}≥h, using p≥2. Coefficients contribute no negative valuation. The on-face factorial ratio is one. This proves simultaneous isolation of the entire tied face to h digits, even if intermediate channels carry only partially divisible counts. Sharp termwise: P=1+XY, m0=1,A0=0 and one off-face occurrence has weight p^h exactly.

A related finite precision read: modulo p^k with 1≤k≤h, all channels except those whose every count is divisible by p^{h-k+1} vanish already by section 1. Together with the face isolation this compresses the channel search to mass p^{k-1}m0. The factorial weights at that face are exactly one.

## 3. The tied face itself has Gauss congruences

For p-integral integer Laurent coefficients, any specified charge AND radial combination scaling with mass has the colored-word cyclic proof

    B_h ≡ B_(h-1) (mod p^h), h≥1.

First let coefficients be nonnegative integers. Color copies of each monomial according to its coefficient, so B_h counts words of length p^h m0 satisfying the two exact total-exponent constraints. Divide the word into p^h consecutive blocks of length m0 and let the cyclic group of order p^h rotate these blocks. A nontrivial stabilizer contains its unique subgroup of order p. Thus every word not fixed by that subgroup contributes in a free orbit of length p^h. Fixed words are precisely p-fold repetitions of a word of length p^{h-1}m0; scaling divides the target exponent sums by p. Their number is B_(h-1). For signed integer or p-integral rational coefficients replace them by nonnegative integer residues modulo p^h and apply the same congruence; polynomial evaluation respects congruence. There is no random-cancellation assumption.

Combining sections 2 and 3 gives W_(h+1)≡W_h mod p^h. The normalized moments converge p-adically, to the same limit as the isolated-face sequence. More concretely, if a single finite B_h is nonzero modulo p^h, then for EVERY j≥h the normalized W_j has exactly valuation v_p(B_h)<h. Such a prime may have B_0=0 mod p, so a one-digit test cannot witness it.

Example: P=X+Y+XY, m0=2,A0=1,p=2. The only lowest balanced channels use X,Y equally. B_h=binom(2^{h+1},2^h), of valuation exactly one by Legendre. Hence for every h≥2, v_2(E(P^{2^{h+1}})/(2^h)!)=1, despite the first mod-2 face layer being zero. This is a genuine bad-prime recovery, not a new unidentified generic proof. If the p-adic limit vanishes, this test may not decide it.

## 4. Exact replay

Independent integer arithmetic on P=aX²+bY²+cXY+dX²Y² with five coefficient quadruples (1,1,1,1),(1,-1,2,1),(2,3,-1,-2),(1,1,0,2),(3,-2,-3,1), m0=A0=1; primes 2,3,5 and h=1,2,3, prime 7 and h=1,2. For every m=p^h, enumerate off≥0 and k≥0, z=m-off-2k≥0; coefficient weight m!/(k!² z! off!) (ab)^k c^z d^off, radial m+off. Exact factorial division and modular sums give 5,041 termwise divisibility checks, 55 face-isolation comparisons, 55 Gauss congruence checks, 35 consecutive normalized stability checks. All pass. Exact two-term Kummer formula handles every h and the proof applies to arbitrary finite supports in the stated lowest-face setup.

## 5. Cross-archive connections and scope

[Spatial necklace versus temporal order](https://github.com/eliottcassidy2000/math/commit/64268abfdf3a51a81183c5ab73248420201429f9) keeps the genuine rotation action rather than exchanging unrelated states. [Kummer Bockstein carry fiber](https://github.com/eliottcassidy2000/math/commit/8d3b8b22c40dd66086a33d4f75a040364b91b101) retains the full divisibility depth. [Factorial port divisibility](https://github.com/eliottcassidy2000/math/commit/6644dd557c3a129269b3782b1304efebbc154472) isolates a named factorial register, rather than global shape alone. The peer's [Gaussian four-term insertion classifier](https://github.com/eliottcassidy2000/each-problem/commit/a00b5aaea558b01af097dd23bba3c5dbb9648a82) treats the independent question of fixed-degree insertions and a finite rank quotient. Here the fixed residue depth selects a smaller channel bank and the tied balanced layer itself converges. This supplies an all-depth improvement within the source formal arithmetic engine. It does not claim arbitrary complex coefficients admit a common p-integral specialization, nor that any nonzero tied face has a nonzero p-adic limit at a specified prime, nor that the full Gaussian Mathieu conjecture in arbitrary dimension follows.
