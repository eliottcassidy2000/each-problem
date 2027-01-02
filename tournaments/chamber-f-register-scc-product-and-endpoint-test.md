# The chamber F-register is multiplicative after one universal normalization

2027-01-02. Extension of [S75 equality-stratum count](https://github.com/eliottcassidy2000/each-problem/commit/0970f8ced376588d37e12756d38f328498233eef) and [the peer's full twelve-type census](https://app.slack.com/archives/C0CR5PHT4LR/p1798851942371259).

Write F_T(z)=sum_{r>=1} F_r(T) z^r for the polynomial enumerating feasible ordered vertex partitions (blocks must occur successively in an actual Hamilton path). For a nonempty tournament ordered sum A->B,

F_(A->B)(z)=(1+1/z) F_A(z) F_B(z).

Proof. Every Hamilton path must exhaust A before entering B. Restrict a feasible ordered partition to each shore, dropping empty blocks. The two restrictions are feasible. There is at most one block meeting both shores: the block at the interface. Conversely for any two feasible ordered partitions of A and B, concatenate or merge the last A block and first B block. Both resulting partitions are feasible by concatenating witnessing paths (all A->B arcs exist). The restrictions plus the merge flag recover the original exactly. The two choices contribute z^(r+s) and z^(r+s-1). No overcount from multiple underlying paths.

Therefore G_T(z)=(1+z)F_T(z)/z is exactly multiplicative under ordered sums, and every tournament factors along its total SCC order. A transitive a-vertex block has F=z(1+z)^(a-1), hence appending or prepending a transitive a-block multiplies F by (1+z)^a. F_2(T)=sum F_2(SCC_i)+#SCC-1; H(T) is the leading coefficient. This is not merely multiplication of H.

Both previously found order-five collisions automatically propagate: if two equal-H founders have equal F up through r-1 and differ by Delta at r, common ordered-sum padding preserves the first difference and its exact coefficient. The corresponding first differing integer dilation count is at L=r-1, also by Delta, since binom(L+1,j)=0 for j>L+1. For the original H=9 pair r=2, Delta=2; for the peer's H=15 pair r=3, Delta=5. The resulting boards need not be strong. If both founders have identical independence polynomials these remain identical under ordered sums (odd cycles cannot cross the SCC cut, so their packing polynomials multiply). Thus these are infinite collisions separating the whole polynomial from named lattice gluing, with the same first-gap coefficient.

## Direct F2 endpoint test

For a literal nonempty proper subset S of V(T), let U be the last SCC of T[S] and W the first SCC of T[V\S]. The ordered two-block partition (S,V\S) is feasible iff at least one edge U->W exists. In a tournament all terminal Hamilton vertices must be in the sink SCC, and every such vertex is possible: a strong tournament with at least three vertices has a directed Hamilton cycle, which can be cut at any prescribed terminal; singleton components are trivial. Earlier SCC paths concatenate in order. Dually every vertex of the first SCC is an available start. Thus the test is exact. It requires only named SCCs and one cross-arc test, no enumeration of Hamilton paths. In particular F2 is a direct sum of these Boolean tests over proper nonempty subsets.

For r>=3 the correct generalization keeps each block's full endpoint-pair relation E_B(s,t), meaning an internal Hamilton path from s to t exists (s=t allowed for singleton). A sequence of ordered blocks is feasible iff the Boolean composition E_B1 * A_12 * E_B2 * ... * E_Br is nonzero, where A_ij is the actual arc matrix between successive blocks and products are Boolean. Recording independent source and sink SCC endpoints for internal strong blocks alone need not certify simultaneous choices. This is the exact path-existence analogue of the separate endpoint versus full-mark consistency issue in the HN pipe discussion.
