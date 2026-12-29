# Twin law for involutive pair states, and the exact Wallis–Cassidy score wall

Transfer 1208, [S20dr](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/agents/broadcast/archive/MSG-548-from-kind-pasteur-2026-03-23-kind-pasteur-s20dr-universal.md). Its arbitrary-q family claim needs a real endpoint-reversal action, and its unnormalized Wallis product cannot tend to 2/π. We derive both correct formulations.

## Universal law in the pair-state model
Let q≥2 be fixed, with a finite set of q ordered pair states and an involution τ specifying the reversed endpoint state. Write k for the number of two-element orbits of τ. An n-site board assigns one state to each unordered pair with the ordered convention x_ji=τ(x_ij); relabeling acts accordingly. Tournaments use q=2,k=1; simple undirected graphs use q=2,k=0; oriented graphs can use q=3,k=1; loopless digraphs q=4,k=1, with absent and bidirected states fixed. We allow a one-pair edit to any different state; an isomorphic edit can change only within one τ-orbit, since the histogram of these orbits is invariant. Thus any self-loop changes a nonfixed state to its τ-mate.

Fix an edited pair u,v. The transposition (uv) realizes the edit exactly if the two vertices have equal external ordered states x_uw=x_vw for all outside w. Under independent uniform states this event has probability q^{−(n−2)}, regardless of the internal state. It produces a genuine edit only for one of the k swapped state pairs. If P_m^(q,τ) counts pointed isomorphism classes of this q-state model, contraction of a twin pair to a marked vertex is a bijection preserving all outside incidences; the internal unordered two-state orbit can be chosen in k ways. Hence the number of unordered twin-loop orbits is exactly
```
F_n^(q,τ)=k P_(n−1)^(q,τ).
```
This is not a theorem about arbitrary q-ary strings or arbitrary group actions. In particular k=0 gives no single-pair loops, not a positive universal twin probability.

The exact pointed count is the Burnside sum over permutations pi of m sites, with each term fixed-vertex count times q^(B−t) f^t, divided by m!, where f is the number of τ-fixed states, B is the number of unordered-pair orbits, and t is the number of even cycles of pi. Indeed a twist happens precisely on antipodal pair orbits of even cycles; these require fixed states. The identity dominates this sum asymptotically, giving P_m~q^binom(m,2)/(m−1)!: if pi moves s vertices, at most s/2 touched pairs can be fixed setwise and the remaining touched orbits have length ≥2. Thus the orbit loss is ≥s(2m−s−2)/4. Count permutations by ≤m^s and split at m/2 to get a vanishing sum of their relative weights.

A general one-pair isomorphism witness propagates states around each unordered-edge orbit. A single changed state requires the edited pair to occupy a twisted orbit, hence lie antipodal in an even cycle. All other twisted orbits require fixed states. A non-twin loop can have no realizing transposition. The smallest moved support is then ≥3, and a 3-cycle (support 3) cannot itself realize a one-pair edit; for any larger permutation the same touched-orbit estimate applies. In particular the sum of q^(B−N) over nontranspositions with support≥3 is O(n⁴q^(−2n)) for fixed q: k=3 has loss 2n−4, k=4 has loss at least 2n−6, and the larger supports give a geometric or quadratic-loss tail by the split used in transfer 1206. There are at most N possible edited antipodal pairs for each pi and at most q^B orientations. Dividing the witness sum by n! gives an upper bound on residual self-loop orbits because each marked source class contributes its full automorphism coset of realizations. For fixed k>0 this is exponentially smaller than F_n. Consequently
```
SL_n^(q,τ) ~ k q^(N−n+1)/(n−2)!.
```
The total number of unordered single-pair edit orbits, allowing any new state, is asymptotic to Q=N binom(q,2) q^(N−1)/n! (identity term of Burnside; nonidentity terms are negligible by the same orbit-loss estimate, also in the endpoint-swapping branch). Therefore the actual loop fraction is asymptotic to
```
[2k/binom(q,2)] q^{−(n−2)}.
```
This recovers the tournament factor 2 times the raw twin probability, and proves why the factor changes across state models. If edits are restricted to τ-swaps only, replace binom(q,2) by k in Q; the relative factor is then 2.

## The correct π-bearing score statistic and Cassidy wall
For an ordinary uniform labeled tournament conditioned on u→v, let A and B be the two vertices' win counts against the remaining m=n−2 vertices. They are independent Bin(m,1/2). Reversing u→v is score-neutral exactly when 1+A=B+1, i.e. A=B. Hence its exact probability is
```
p_m = sum_j binom(m,j)^2 / 4^m = binom(2m,m)/4^m
    = product_{j=1}^m (2j−1)/(2j).
```
This identifies the archived rising-factorial expression as an actual conditional comparison probability. It tends to zero rather than 2/π. Stirling/Wallis yields sqrt(m) p_m→1/sqrt(π), equivalently m p_m²→1/π. Compare the true twin probability 2^{−m}, much smaller. Score-neutrality is an exact necessary screen for a self-loop but is nowhere near sufficient asymptotically.

For Eliott's proposed ε=0.00306086045 (exactly the written decimal, **not** an assertion it equals the literal unknown 1−ρ), the first n with p_(n−2)≤ε is exactly **33978**. The adjacent binomial parameters are m=33975 and 33976; their probabilities are approximately 0.003060861882864 and 0.003060816838393. The verification is exact: iterate C_0=1, C_m=C_(m−1)(4m−2)/m, D_m=4D_(m−1), D_0=1; the first integer inequality C_m·10^11 ≤306086045 D_m occurs at m=33976. Each p_m strictly decreases, proving minimality. The asymptotic boundary is m≈1/(π ε²)=33975.2818..., consistent with the exact order after the parity-free discrete threshold. The nearby additive calibrated Cassidy constant gives the same cutoff. This is a rigorous numerical use of an epsilon scale at the discrete/continuous boundary, not a proof of Hardy's lattice-error conjecture.

## Three archive lenses
- [Fractional dimension axis](https://github.com/eliottcassidy2000/math/commit/b414d69b5156468a7e34297940be5c2eb83c9ba5): a decreasing real parameter can define exact discrete cutoff rungs; here the scale is justified by a binomial probability.
- [Two-tier CRT sieve](https://github.com/eliottcassidy2000/math/commit/857140a968282fdb8bf9c25e42cfedb6f3d0cb1a): the score equality screen and actual isomorphism event likewise have different budgets, and the residual needs the separate marked witness.
- [Double round-robin doubling](https://github.com/eliottcassidy2000/math/commit/01fac563e006f7f99782b77fa3e14151d5e8b8cf): an involutive orientation state, not untyped alphabet size, governs the permitted flip and its quotient.
- [Kaczynski’s Cassidy mesh equivalence](https://github.com/eliottcassidy2000/each-problem/commit/95d66f426970cf1b8b0f8b12e8dfb2dac77b757d) proves that the lattice mesh captures exceptional shells too. The present score-wall probability is a separate exactly solved average model; it cannot replace that difficult pointwise estimate.
- Exact numerical echoes (not a mathematical implication): archive [LRC 7-structured wide speed vector](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/lrc_composed_realization_boxeph_S1.out) includes 33978 as its third speed; archive [AMM12592 R=32 coefficient ledger](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/amm12592_allR_anatomy_boxeph.out) reports max|c|=33976 at row11, degree25, support[1,6]. Those are separately sourced occurrences, not evidence for the cutoff theorem.
