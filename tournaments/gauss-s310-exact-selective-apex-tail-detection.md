# S310: exact selective-apex read costs for full-profile neutral tails

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session310_positive_clocks_20261113/NEUTRAL_TAILS.md) gives strong B on 8 vertices and strong A on 7 vertices with Q_B=tQ_A. Their ordinal powers give equal unmarked cover polynomials but expose different tail sites. We determine the exact cost of detecting this physical difference in two specified selective-apex observation models.

## Neutral masks are terminal component cuts

Let x be a new vertex and let S be exactly the old vertices beaten by x. The inherited [weighted cut formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S192.md) follows by inserting x into a Hamilton path: the number of legal insertions is 1 plus its consecutive arcs from S to the complement. Consequently H(T+x)-H(T) sums directed path-incidence weights over that cut. Equivalently by the positive odd-cycle packing polynomial, Q_(T+x)(t)-tQ_T(t) has nonnegative coefficients, and its degree |T|-1 coefficient is exactly twice the number of arcs from S to the complement (each makes a directed triangle containing x). If the cut is empty in this direction, no directed cycle can contain x; then the entire polynomial difference vanishes. If nonempty, both the scalar and polynomial differences are strictly positive at positive t.

Thus neutral masks are exactly unions of terminal consecutive strongly connected components, including empty and full masks. The converse follows either from the cut condition or from the fact that a nontrivial split of a strong component has arcs both directions. There is at most one neutral mask of any given cardinality.

## Binary neutral-versus-nonneutral read: exact n

Let n=8r, r≥1. The unknown labeled input is promised to be either the source's B^r (ordinal powers) or A^r→TT_r, with arbitrary relabeling. In both cases H=95^r and Q equals the same polynomial. An oracle lets us choose any proper nonempty mask S and tells us only whether the new apex preserves H, or equivalently whether its extension preserves tQ.

Claim: precisely n probes are necessary and sufficient in the deterministic worst case, even adaptively. Sufficiency: query each singleton until a neutral one appears. B^r has no singleton neutral suffix since its terminal component has size 8. A^r→TT_r has exactly one singleton neutral suffix, its final sink.

For necessity, consider the all-negative transcript of any adaptive strategy making fewer than n queries. For a uniformly relabeled input in either family, any specific proper mask of size k has neutrality probability either zero or 1/binom(n,k), at most 1/n. The union bound shows that in EACH family there exists a relabeling for which every mask on the all-negative branch is nonneutral. Therefore this transcript cannot distinguish the two families. Adaptivity cannot help, because all queried sets on this branch are determined before choosing those labelings. This proof does not need independent masks or a distributional approximation, and is valid even if r changes.

## Integer read on singleton masks: exactly n−7

Now restrict to masks S={v}, but give the actual new Hamilton count instead of its binary neutrality flag. Put E(v)=# old Hamilton paths ending at v. The weighted-cut insertion formula gives
H(T+x)=2H(T)−E(v),
because if v is not the final vertex, the path contributes exactly one S-to-complement transition.

Under the B^r promise, E(v)>0 exactly on its final strong eight-vertex block, and each positive E(v) is strictly below H. This follows from the Hamilton cycle in that block: every vertex is the end of some Hamilton path, and all old paths concatenate ordinal blocks. Under the A^r→TT_r promise, E(v)=H for the final singleton and zero everywhere else. Thus any nonzero read of E(v) distinguishes: E(v)=H means the tail, 0<E(v)<H means B^r. Reading n−7 distinct singletons guarantees hitting the last B-block (there are only n−8 zeros in that family), so suffices. Conversely up to n−8 singleton reads can all give E=0 under a relabeling of either family: put the B terminal eight or the tail's terminal vertex off the tested set. Hence n−7 is sharp even adaptively. For r=1 this is one integer read versus eight binary neutrality reads. We do not assert optimality if integer-valued reads of arbitrary nonsingleton masks are allowed.

For the explicit source B, exact endpoint counts by vertex are (46,1,24,12,2,3,1,6), summing to H=95. For C=A→TT1 they are (0,0,0,0,0,0,0,95). The standard subset recurrence D(S,v)=sum_{u∈S\{v}, u→v} D(S\{v},u), D({v},v)=1 verifies both arrays. Its singleton extension counts are 190−E(v), disjoint for the two possible inputs despite full unmarked polynomial equality.

## Cross-index
- [S145 pooled endpoint carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S145.md): named endpoints are a separate register from unmarked profile.
- [S170 holonomy reset rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S170.md): a scalar guard may forget a physical reentry site.
- [S235 reciprocal pair semantics](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S235.md): complete deletion data and scalar values are different read types.
- [Parmenides's integer/binary checkerboard split](https://github.com/eliottcassidy2000/each-problem/commit/00b082533f73ca72e5dc1afacc732f38e950337d) gives a complementary read-budget distinction. Here full context-neutrality hides the sink, the scalar integer apex count exposes it with a different worst-case tariff. This does not provide a repeatable Chan–Pak return or solve prime target coverage.
