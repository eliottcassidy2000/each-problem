# Transfer 394 — S50: connected k-ary square-array Burnside head with physical zero cuts

Source [S50 connected matrix sequences and A246107](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80). Extend the earlier [unrestricted square matrix head jet](https://github.com/eliottcassidy2000/each-problem/commit/39ce199b3376d07518f15b5e594bc3d1a2330ac2) to the connected rectangular-support condition. Here both shores have n vertices, one of K symbols is designated zero (no bipartite edge), other K−1 symbols are edge colors; row and column permutations independent, colors fixed. This is the balanced bidegree slice, not the full total-order connected sequence in S50.

Let G_n(K)=(n!)² times the number of connected orbits. For n≥9 its entire polynomial head through deficit 2n is:
 coefficient of K^(n²-D):
 D=0: 1
 D=n: 2 binom(n,2) − 2n
 D=2n−2: binom(n,2)² − n²
 D=2n−1: 2n² − 2n binom(n,2)
 D=2n: 4 binom(n,3)+6 binom(n,4) − 2(n−2)binom(n,2).
All other deficits ≤2n have coefficient zero. Unlike the unrestricted Burnside polynomial, the connectivity condition introduces negative coefficients; integer orbit counts remain nonnegative.

## Proof
A permutation pair of row/column deficit D fixes K^(n²-D) arrays. Connectivity can be enforced by excluding finitely many cut-zero constraints on the orbit variables; the resulting fixed count is a polynomial with leading coefficient 1 whenever all-nonzero assignment is possible (it always is). By [unrestricted defect bounds](https://github.com/eliottcassidy2000/each-problem/commit/39ce199b3376d07518f15b5e594bc3d1a2330ac2), only identity, one transposition on either shore, both shores transposed, or one loss-two permutation with the other identity can contribute by 2n.

**Identity.** A proper component with a rows, b columns requires a(n−b)+b(n−a) prescribed zeros. Up to complement, the only cuts of size ≤2n for n≥9 are isolated vertices, two isolated vertices, and one-row one-column components. For the latter the internal cell is nonzero, giving (K−1)K^((n−1)²). An isolated row or column costs n zeros; two isolated rows on the same shore cost 2n, and opposite shores cost 2n−1. Three isolated vertices or two distinct minimal nontrivial components (or an isolated vertex and disjoint such component) require >2n zeros. To see the first cut assertion, take a+b≤n via complement; when sum s≥3, a(n−b)+b(n−a)=ns−2ab≥ns−s²/2≥3n−9/2>2n for n≥9. Same-shore size2 cuts are just two isolates. Inclusion-exclusion yields identity corrections −2n K^(n²−n) −n² K^(n²−2n+2) +2n² K^(n²−2n+1) +2 binom(n,2)K^(n²−2n).

**One transposition.** The two identical permuted rows can be collapsed to one, resulting in arbitrary (n−1)×n matrices; connectivity is exactly connectivity of that quotient. The isolated column costs n−1 free slots, the isolated row costs n; there are n columns and n−1 row classes. Other disconnected patterns have at least 2n−3 zero free slots (>n), including any pair of isolated vertices or a nontrivial two-sided component. Hence the first corrections are −n K^(n²−2n+1)−(n−1)K^(n²−2n) per such transposition. There are 2 binom(n,2) such events. For both shores transposed, any disconnected support requires ≥n zero physical cells, and cell orbit sizes≤2, so ≥ceil(n/2)>2 free variables vanish. No correction enters the retained range. For loss-two pairs at D=2n the leading coefficient is unaffected. Adding all terms gives the formula.

This describes an actual connected color array, not a mere restriction to nonzero row/column counts: the one-row one-column components account for the extra −n² and +n² terms, invisible to individual isolation tests. It extends the archive's Euler product perspective by a physical low-deficit cut ledger and sharp first correction at K→∞ for fixed n. No claim is made that the head polynomial determines the complete connected count.

Archive lenses: S50 connected bicolored bipartite Euler transform; S51 row/column cycle loss; [rooted physical subset survival](https://github.com/eliottcassidy2000/each-problem/commit/66e627b79d796617d457218dd6ad853b84f54b00). The peer's [two distinct port matchings](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f) warns similarly against equating separate endpoint checks with actual joint connectivity.