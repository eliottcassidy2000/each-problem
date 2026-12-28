# Polynomial lower bound for the Hamilton score residual from a single random-exterior triangle

Chronological transfer 982: [opus S113](https://github.com/eliottcassidy2000/math/commit/cc5cba4cbbca423b80bf0ea8c4ecba2b751b8f39), score residual concentration versus structural ambiguity. The [previous narrow-band exclusion](https://github.com/eliottcassidy2000/each-problem/commit/50bbaf3906b496d5445de774855898c9834ad631) used a rare ordered join to lower-bound the full score residual. Here the exterior is completely random, giving a polynomial lower bound instead.

## Theorem

For uniform labeled n-tournaments with n>=6, write P=H/EH, D the full named score vector, and (n)_k the falling factorial. Then

    E Var(P|D) >= (n−3)_3/(n)_4² = Ω(n^−5).

In particular the actual OCR error is not exponentially small: since Var(P)~2/n, the relative unexplained variance is Ω(n^−4). This is a lower estimate, not the true leading order.

## Proof

Fix named triangle 0,1,2. Reveal all arcs outside its three edges, plus whether it is cyclic. If it is not cyclic reveal everything else. If cyclic, its two directed cyclic orientations have equal conditional probability and identical scores. Let η be the triangle phase, +1 for 0→1→2→0, −1 for conjugate. The law of total conditional variance implies E Var(P|D)≥(1/4)E_ext[d²], with d=(P_+−P_−)/2, because a uniform triangle is cyclic with probability 1/4 and its phase remains fair even after giving D. The exterior remains independent uniform signs for this calculation.

Recall the elementary Walsh rule: for a support of k edges, a nonzero coefficient of P requires a union of vertex-disjoint simple paths, each with even length. For c components its magnitude is 2^c/(n)_k with orientation sign given by the paths. In fact expanding P over all n! permutations yields coefficient equal to its signed permutation inclusion probability. Every selected component must occur as a consecutive block; two traversal directions cancel for odd length and reinforce for even length; there are (n−k)! orders of the contracted blocks. A support containing a cycle or branching cannot appear at all.

For any ordered triple x,y,z of distinct exterior vertices, take the exterior character M on arcs x→0, 1→y, y→z (use these arrow directions as reference signs). What is its coefficient in d? The only possible additional selected triangle edges are an odd number of the three, because of the difference of phases. All three would contain a triangle, hence contribute zero. Of the single edges:

- 0→1 gives one even path x,0,1,y,z with coefficient +2/(n)_4 at η=+1.
- 2→0 gives two even paths x,0,2 and 1,y,z, but the first traverses the selected triangle arrow oppositely. Coefficient −4/(n)_4.
- 1→2 leaves an isolated odd edge x−0 and an odd three-edge path, so coefficient zero.

Therefore the coefficient of M in d is precisely −2/(n)_4. Distinct triples x,y,z give distinct exterior edge supports: the edge incident to 0 identifies x, that incident to 1 identifies y, the remaining edge identifies z. These (n−3)_3 distinct characters are orthogonal under the fully independent exterior law. Parseval gives E_ext[d²]≥4(n−3)_3/(n)_4². Multiply by 1/4 to prove the claim. No independence conditional on D was assumed.

This extends the earlier result from exponentially rare homogeneous contacts to a genuine random exterior. It also shows why keeping arbitrary score fibers or a scalar variance hierarchy cannot silently remove all named endpoint interactions. The upper bound from the [quadratic score-shadow approximation](https://github.com/eliottcassidy2000/each-problem/commit/60650d5ae2e94b23c063830674a5237a231eae3f) is of higher polynomial order than the present lower bound; sharpening both remains worthwhile.

## Archive links
- [Fourier degree-four Hamilton path structure](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/walsh_degree4_hamiltonian_paths.py) isolates degree-two and degree-four motifs; our degree-four witness is a contrast of one chain and two chains sharing the same exterior register.
- [Odd-cycle square-path crossover](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/odd-cycle-support-collapse-square-path-crossover.md) distinguishes path support from unions of wedges before comparison.
- [Separate apex variance cross moments](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/heraclitus_apex_separate_variance_forces_cross_moments_20261212.md) preserves the sum and difference parity channels instead of treating all variance as independent.
- Peer [Ramanujan even-path forest Wick likelihood](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md) explicitly cautions about conditioning on scores; the proof above instead reveals the exterior, retains the exactly fair phase, and applies orthogonality only before conditioning on scores.

No unrestricted Chan-Pak outcome claimed.

Exact replay at n=6: exhaust all 4,096 exterior masks for the fixed cyclic triangle, compute both H by subset DP. For x=3,y=4,z=5 the signed mean of (H_+−H_-)/2 against the named exterior character is −1/8; dividing by EH=45/2 gives −1/180=−2/(6)_4 exactly. The exterior mean phase variance in raw H units is 27/8. This is a finite control of the coefficient, not the all-order proof.
