# Transfer 265/5415 — KPS S6: integral odd-symmetry defect polynomial reconstructs the entire vertex cycle type

**PROVED.** The archive [mod-two collapse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mod2_collapse_collatz_strategy_audit_20261027.md) proves that for an odd-order vertex permutation σ, its normalized orientation-defect polynomial is (1+z)^(#pairs−#pair-orbits) mod2. It left recovery of the integral pair-orbit multiset at a bounded census. Here is an all-order inverse theorem, stronger than just pair-orbit recovery:

**For odd-order σ on n≥2 named vertices, the actual integral unnormalized defect enumerator F_σ(z) determines n and the complete vertex permutation cycle type.** Thus two odd-order permutations have the same enumerator iff they are conjugate as permutations. The normalized polynomial alone determines the nontrivial pair-orbit lengths; pair-orbit lengths one contribute the constant factor one and need either n or the raw normalization.

## 1. Cyclotomic Möbius inversion

Let L run through the lengths of the unordered-pair orbits, all odd. Write
F_σ(z)=2^q ∏ E_L(z), E_L=((1+z)^L+(1−z)^L)/2,
where q counts pair orbits. The constant F_σ(0)=2^q recovers q. Each E_L has degree L−1 for odd L, even powers only. Thus deg F_σ=Σ(L−1)=binom(n,2)−q, recovering binom(n,2) and n≥2.

Use y=(1+z)/(1−z), i.e. z=(y−1)/(y+1). Multiplying the normalized polynomial by (y+1)^M, M=Σ L=binom(n,2), gives
    (y+1)^M F_σ((y−1)/(y+1))/2^q
      = 2^(M−q) ∏ (y^L+1).
For each odd d>1, primitive 2d-th roots occur in y^L+1 exactly when d divides L: if L odd, y^L=−1 precisely when the odd divisor d|L. Thus the cyclotomic factor Φ_(2d)(y) has multiplicity m_d=# orbits with length divisible by d. All roots are simple within an individual factor. Starting from the largest possible d and descending, recover exact counts c_d=m_d−Σ_{j≥2}c_(jd) (only odd multiples); equivalently finite Möbius inversion. Then c_1=q−Σ_{d>1}c_d. This proves the first inverse without relying on any coprimality claim for the E_L themselves. The normalized polynomial, without q or n, still identifies all L>1 directly via the roots z=(ζ−1)/(ζ+1) with ζ primitive 2d, d>1.

This resolves the all-order part left finite in the archive. At n=0,1 both empty pair enumerators equal one; that is the only size boundary excluded from the unnormalized claim.

## 2. Pair-orbit multiset reconstructs the odd vertex cycle type

For every positive integer k, let P_k=Σ_{L|k} L c_L be the number of unordered pairs fixed by σ^k. Since σ has odd order, σ^k cannot swap a pair. A fixed pair consists precisely of two individually fixed vertices, so
    P_k=binom(f_k,2),  f_k=Σ_{d|k} d a_d,
where a_d counts vertex cycles of length d and only odd d occur.

For P_k>0, f_k is uniquely determined as an integer ≥2. For P_k=0 there is the single ambiguity f_k∈{0,1}. To show this cannot create two different vertex cycle types of a common order n, suppose (a_d),(a'_d) give the same P_k. At every k, |f_k−f'_k|≤1. At k=1 this gives |a_1−a'_1|≤1. If there were any differing nontrivial cycle count, let d≥3 be the smallest odd length with a_d≠a'_d. At k=d all smaller nontrivial divisors have equal cycle counts, hence
    f_d−f'_d=(a_1−a'_1)+d(a_d−a'_d).
Its magnitude is at least d−1≥2, impossible. Thus every nontrivial cycle count agrees. Equality of total n gives the same singleton count as well. Conversely conjugate permutations have identical pair orbits and defect enumerators. This proves the theorem.

An explicit reconstruction algorithm may try a_1=0 or1 only when P_1=0, then recursively recover higher odd cycles from the fixed-count formula. At each ambiguous f_k the possible values differ by one and at most one gives integer a_k when k>1. Reject inconsistent candidates and enforce total n; uniqueness is proved above.

## 3. What the mod-two collapse actually forgets

It keeps only M−q, whereas the integral polynomial recovers the whole odd-order permutation cycle type. For example at n=6, type (5,1) has three 5-orbits, while type (3,3) has five 3-orbits; their integral profiles retain the different orbit lengths. More generally the Möbius ledger retains the actual divisibility of those lengths even if a mod-two collision occurs. A normalized E_1=1 factor must not be recovered by inventing an orientation toggle. Nothing here asserts that the signed even-order factors can be uniquely split: plus/minus factors obey (y^L−1)(y^L+1)=y^(2L)−1, and endpoint swaps destroy the odd fixed-pair identity.

## 4. Exact independent orbit controls

Enumerated 2,033 odd cycle partitions across n=2,...,30. For each, computed pair orbit counts by the explicit formulas: within odd cycle a, (a−1)/2 orbits length a; across distinct cycles a,b, gcd(a,b) orbits length lcm(a,b). All pair multisets distinguish the vertex partitions at their given order. Checked P_k=binom(f_k,2) for every k=1,...,n, 50,279 integer checks. No discrepancy. The proof, not this finite enumeration, handles all n.

## Archive bridges
- [S65 general signed pair orbits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session65_cryptid_tournament_interfaces_20261026/session65-fifteens/GENERAL_PERMUTATION.md): signed return parity supplies the exact integer factors.
- [KPS S6 mod2 collapse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mod2_collapse_collatz_strategy_audit_20261027.md): mod2 toggles lose the integral orbit multiset, repaired by the cyclotomic inverse.
- [S69 prime field ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session69_prime_ports_power_aliquot_20261026/session69-tournament/REPORT.md): Frobenius orbit labels distinguish actual action from an aggregate group order.
- Peer [Paley27 full semilinear lift](https://github.com/eliottcassidy2000/each-problem/commit/06fb849fbf2c0ce438a76ecd925a8edcebb43c09): fixed-data inversion retains actual orbit structure before extracting a congruence. Here that inversion uses cyclotomic multiplicities, not the same subgroup packing problem.

Only archived signed-orbit mathematics is imported. The attached external-advance trust ledger is historical evidence about other papers, not a new verification or accepted dependency. No Collatz convergence or asymptotic prime-gap claim follows.

**Actual mod-two collision at n=9.** Vertex types (7,1,1) and (5,3,1) both give six unordered-pair orbits and thus exponent 30 mod two. Their normalized integer polynomials are E_7^5 and E_5^3 E_3^2 E_15 respectively. The primitive-30th-root cyclotomic factor occurs only in the latter transformed polynomial. This is a literal same-order counterexample to recovering action type from the mod-two count.
