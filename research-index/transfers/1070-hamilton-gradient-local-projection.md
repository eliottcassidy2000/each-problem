# Pass 1070: exact two-star conditional Hamilton gradient, and its unavoidable error

Source: [Kind-Pasteur 2026-03-22 S20aq](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197), pinned manifest index 806, raw 807. The source's n=5 experiment found that supporters/opponents do not determine the flip response. The stronger result below determines their *optimal mean-square predictor*, at every order, and its exact variance ratio. It concerns independent fair comparisons, not fixed-path tiling weighting.

## Exact conditional projection

Let H count directed Hamilton paths, μ=n!/2^(n−1), and e=a→b, conditioned to have this direction. Let D=H(T^e)−H(T), and let the two-star observation consist of all arcs incident with either a or b. Write u=#(a→v→b), w=#(b→v→a). Then

    E[D | two-star] = 8 μ (u−w)/(n(n−1)).

In particular even the entire named two-star cannot improve the squared-loss predictor using only u−w. Knowing the remaining endpoint score details adds no predictive power in this model.

Proof: take independent Rademacher orientations x_ij relative to i<j. Expand H/μ by summing the path monomials of the n! orderings. A subset F of edges contributes zero unless it is a linear forest and every nontrivial path component has an even number of edges: reverse one odd-length component to cancel. For d=|F| and r nontrivial components of even length, its coefficient is ±2^r/(n)_d (falling factorial), by contracting each path and choosing its two orientations. The signed coefficient of a length-two wedge is −2/(n)_2 when both edges point out of its center, with the corresponding signed product for other reference orientations. Flipping e negates precisely the monomials containing e. Conditional expectation on the two-star discards every monomial using an unobserved edge. A linear forest containing e and entirely contained in the two-star has at most three edges: all edges touch a or b and e already uses one degree at both; thus the only contributing nonconstant forest has two edges. Summing the wedges gives precisely the displayed answer. Equivalently the degree-two part of H/μ is −(||s||²−n(n−1))/(n)_2 for skew score vector s; flipping changes ||s||² by −8(u−w). The projection property of conditional expectation proves optimality.

At a fixed incident assignment, the result is a conditional expectation over the entire outside tournament, not a deterministic reconstruction.

## Exact relative mean square, all orders

For even d=2j≥2, write

    V_d = sum over 1≤r≤min(j,n−d) of
          (n)_(d+r) 2^r binom(j−1,r−1) / (r! (n)_d²).

This is the degree-d energy of H/μ: choose an ordered positive composition of j into r summands, order d+r distinct vertices, divide by 2^r r! for reversing and permuting the components, then multiply by the squared coefficient. Odd energies vanish. Exchangeability of edge labels implies that the share of degree-d energy using a fixed edge is d/binom(n,2). Even after conditioning e to point forward, the remaining distinct monomials are orthogonal. Hence the exact explained variance of the optimal two-star predictor is

    R² = 2 V_2 / sum_(d even ≥2) d V_d.

The numerator and denominator are nonzero when n≥3. At n=5, R²=9/10, *not* the source's 18/19 for predicting H itself. At n=6 it is 6/7. For large n, V₂=2(n−2)/(n(n−1)), V₄=2/n²+O(n⁻³), and sum_(d≥6) dV_d=O(n⁻³). Indeed (n)_(d+r)/(n)_d² ≤ n^r/(n)_d ≤ e^d n^(r−d), since the geometric mean of the largest d factors of n! is at least n/e. Combine r≤d/2 with the composition bound and 2^r/r!≤2^r to get V_d≤C^d n^(−d/2), with absolute C. Summing the geometric tail yields R²=1−2/n+O(n⁻²). The asymptotic prediction quality does not imply pointwise local determinacy.

## A sharp obstruction family with the same entire two-star

All outside vertices B have a→v→b, and a→b. The original path count is H(B), because a is a source, b a sink. After reversal, every additional Hamilton path uses b→a consecutively, since otherwise the pre-existing paths are unchanged; a path using that edge is uniquely split into an initial path on U⊆B, b,a, and a final path on B\U. Thus

    D = sum_(U⊆B) H(B[U]) H(B[B\U]), with H(empty)=1.

For |B|=m, D≥2^m, equality exactly when B is transitive. Each term is at least one (Hamilton path existence by insertion), and a directed triangle gives H(B[U])=3 for U its three vertices, so every nontransitive B makes the inequality strict. This proves the archived ambiguity for *every n≥5*, even with labeled entire two-star fixed. In fact the ratio between the largest and smallest response on this single fixed two-star tends to infinity: fair B has E[D]=m·m!/2^(m−2) for m≥1 by summing the independent path means of complementary induced subboards; at least one B attains at least that mean. The ratio is at least 4m·m!/4^m, diverging. Hence the typical near-quadratic property cannot be a uniform multiplicative guarantee. (The pre-flip source/sink example is not itself strongly connected.)

## Exact replay

Independent subset-DP on every labeled board n=3,4,5,6; fixing the edge 0→1, aggregate by every named two-star and verify its mean; also perform FWHT on the complete board to check the energy fraction.

| n | boards | contexts | local R² | all-supporter min,max |
|---:|---:|---:|---:|---:|
| 3 | 8 | 4 | 1 | 2, 2 |
| 4 | 64 | 16 | 1 | 4, 4 |
| 5 | 1024 | 64 | 0.9 | 8, 12 |
| 6 | 32768 | 256 | 0.8571428571428572 | 16, 32 |

Reproduce by enumerating masks over lexicographic unordered pairs. Subset DP starts dp[1<<i,i]=1, adds dp[S,i] into dp[S∪{j},j] whenever j∉S and i→j, and sums the full-set states. For each odd mask x, D=H(x xor 1)−H(x); group by bits incident to 0 or 1 and compare sum D with count times the displayed predictor. FWHT pairs (a,b)→(a+b,a−b) across each bit; sum squares at each subset size and apply the formula (normalization cancels).

## Archive audit and links

- The source's full-cube n=5 linear model has zero explained variance by converse symmetry, cubic adds nothing to quadratic. The 18/19 is a variance fraction, not a classification accuracy, and does not transfer automatically to another sample distribution.
- Its fraud proposal confuses consistency with authenticity. Computing H exactly from an actual valid tournament cannot produce a forbidden H, even if the input is invented. A reported impossible statistic can reveal an inconsistent report (or error), not establish the cause; reachability by arbitrary edge flips is automatic. Missing values at a finite n must not automatically be asserted permanently.
- [Labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md): keeping the marked cut before averaging makes the conditional observation literal.
- [Fixed-path Hamilton observer](https://github.com/eliottcassidy2000/each-problem/commit/39bf05fbccfc03d44a8da688c5de6088ce003ee4): exposure changes the Walsh degrees; here exposing two stars rather than a complete path is exactly tractable.
- [Cycle reversal relative degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203): a change of a few arcs may have global response; the two-star family prices the missed exterior information.
- [Mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179): the first missed gradient energy is weighted by degree, hence differs from the scalar regression variance.
- [Peer's pair-first Hamilton finder](https://github.com/eliottcassidy2000/each-problem/commit/6b7911eaf3ca18372f704834cde05d271487ebba): the expected-query problem likewise distinguishes untouched independent cross edges from already exposed comparisons. The conditional law here is about H counts and edge gradients, not finding one path. Next question: how many additional outside edges, queried adaptively, are needed to recover a fixed fraction of the residual gradient variance?

Repository cross-searches (abstract-structures, numerology, translations, each-problem) attempted; no indexed hit on the combined conditional-gradient query. No claim of a solution of Chan–Pak or an external fraud-detection guarantee.
