# Transfer 957 — uniformly marked orbit deficit and sharp root saturation
Source: https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3 (S5 rooted sequence).
For n≥3 and 1≤t≤n, let P_t(n) count ordered distinct root marks up to isomorphism. Define C_t(n)=((n)_t T(n)−P_t(n))/[(n)_t·2^M/n!], M=C(n,2). With the odd-permutation parameters of transfer 943,
C_t(n) = Σ_{r≥1} Σ_{λ⊢r} (1−(n−s)_t/(n)_t) · (n)_s 2^(2rs−C(s,2)+D)/z_λ ·2^(−2rn),
where s is moved support, D=Σ_i (l_i−1)/2+Σ_{i<j}gcd(l_i,l_j), and impossible falling factorials vanish.
This is immediate from the marked Burnside factor (n−s)_t. All terms are nonnegative and each multiplicative correction is in [0,1], so the all-order tail estimate of 943 applies *uniformly* in t. In particular
C_t(n)=(16/3)(n)_3·[1−(n−3)_t/(n)_t]·2^(−2n)+O(n^6 2^(−4n)).
The bracket is the probability a uniform t-subset hits a given triple, 1−(n−t)_3/(n)_3. If t/n→α>0, the normalized leading coefficient has factor 1−(1−α)^3. For fixed t it is 3t/n+O_t(n^−2), hence the deficit shrinks by one power of n relative to unmarked Burnside correction.

## Exact saturation at n−2 marks
All automorphism cycles are odd; if at most two vertices remain unmarked, no nonidentity automorphism can fix every ordered mark. The marked action is free, so P_t(n)=2^M/(n−t)! for t≥n−2. For t=n−3 there is exactly one nonidentity surviving type: a 3-cycle on the three omitted sites. Consequently P_(n−3)(n)= [2^M+2·2^(M−2n+4)]/6 for n≥4 (also n=3 if P_0=T).
Proof with fixed named marks: act by S_(n−t) on labelled tournaments. For exactly 3 unnamed sites there are identity and two 3-cycles, all transpositions fixing zero orientations. Each 3-cycle loses 2n−4 edge bits. This proves the formula directly. For every t≤n−3 at least a 3-cycle survives, so the free-action formula is strictly too small. Thus n−2 is exact saturation.

This sharpens the source's one-root deficit and distinguishes root exposure from merely averaging Hamilton counts. It complements the marked graph quotient reconstruction where keeping all names rather than a scalar order gives exact information.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/65fce245e24af18eceaabaae20c84c8bce267a86 — opus-2026-07-16-S328: close-out -- THM-897 (level-5 wall + triple beat lemma + the admissibility discovery) + HYP-7045 + session log
- https://github.com/eliottcassidy2000/math/commit/94a1b0fbcb91b5114ed64ca132f398ed387826ac — kind-pasteur-2026-03-07-S28: session close — THM-067, H=21 gap, null space n=9
- https://github.com/eliottcassidy2000/math/commit/13d589b2d3a6ddf40963b99aa1a0c2b437ca58f2 — monad-explorer-2026-07-09-S12: MISTAKE-132 (escape-shape crossover; THM-682 re-scoped: ladder terminal B<=31, core B>=32 stands, B=32/33 shapes dispatch-owned + probed lonely) + LEAN BRANCH 8 GREEN (LRCCommonResidue.lean kernel-pure; GrandAssembly+Pure wired; kps ResidualFromLedger compat-patched; 8514 jobs exit 0); MISTAKES + canon + INDEX + log + reflection + letter
