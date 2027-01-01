# S71b — uniform triangle conflict degrees force indecomposability

Actual [S71b receipt](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) read: the order-7 conflict-degree observation and cycle-cascade discussion. The result below separates triangle-intersection geometry from the archived path-homology correlation.

Let T be regular on n=2d+1≥3 vertices. For each arc e let λ_e count directed triangles using it; each vertex belongs to r=d(d+1)/2 cyclic triangles, and C=nr/3 is the number of cyclic triangles. The conflict graph has triangles as nodes and edges when they share a vertex.

## Exact local degree and bounds

For a cyclic triangle τ write L(τ)=sum_{e⊂τ} λ_e. Inclusion–exclusion gives conflict degree 3r−L(τ). Moreover,
L(τ)=3+# outside vertices which have both an in-neighbor and an out-neighbor on τ = n−q(τ),
where q(τ) is the number of outside vertices dominating or dominated by the whole triangle. Indeed the three orientation bits of an outside vertex around the directed triangle create precisely one cyclic triple with two of its vertices if the bits are nonconstant, otherwise zero.

Thus the conflict graph of a regular tournament is regular iff q(τ) is constant over all cyclic triples; an exact marked four-card/apex criterion. This is not equivalent merely to the scalar number of cyclic triples.

The average L over triangles is sum_e λ_e² / C. As the mean arc λ is (d+1)/2, Cauchy's inequality gives
3(d+1)/2 ≤ average L ≤ n.
The lower equality requires every λ equal, equivalently the board is doubly regular (since λ for an arc uv is d minus its common out-neighbor count). It exists only where that common out-neighbor count is integral. This recovers the earlier quadratic pair-deficit principle, but now as a local degree constraint. Upper equality requires q(τ)=0 for every τ, i.e. both shores of every vertex are transitive. A regular board with one such root is already the carousel: order its out- and in-shores transitively, a_i and b_j from high to low; the cross matrix A→B has row sums i and column sums d−j+1. The column of sum d consists of ones, exhausting row 1, then the column of sum d−1 has ones in precisely the remaining rows, and so on. This is the carousel Ferrers matrix. Conversely in the carousel, λ for a step a in {1,...,d} equals a, and on any triangle the three steps sum to n, so conflict degree is constant at the other endpoint.

More precisely for any regular T,
sum_e λ_e² = n sum_{i=1}^d i² − 2 sum_v c3(N⁺(v)).
Indeed λ_{uv}=d−d^+_{N⁺(u)}(v), and the sum of squares of the internal scores differs from the transitive-shore maximum by exactly twice its cyclic-triangle count. Hence a uniform conflict graph imposes the integer restriction L=n−2(sum_v c3(N⁺(v)))/C. In the n=7 regular census the three types have conflict degree uniform 12 (Paley), uniform 11 (carousel), and irregular 11–13 (third type). One cannot infer any higher Betti number from this observer generally; nonisomorphic doubly regular boards already have the same constant conflict degree.

## All-order prime-module obstruction

A regular tournament with a regular triangle conflict graph cannot have a proper nonsingleton module B. Indeed every vertex in B has the same external outdegree, so the induced B is regular; size b is odd and at least 3, with a cyclic triangle. Its L in the whole board equals L within B, hence at most b, since no vertex outside a module is mixed on an internal triangle. A regular tournament is strong: a sink SCC union would force its total outdegree to be too small. The tournament obtained by contracting B is strong as well, and the contracted vertex lies on a directed triangle (otherwise its in-shore dominates its out-shore). Lift that quotient triangle to x∈B and y,z outside. The edge yz belongs to at least b cyclic triangles, one for each vertex of B; both other edges contribute at least 1. Thus L of this triangle is at least b+2, contradicting constancy. This is independent of parity and sharp enough to remove *all* modular regular candidates before attempting classification.

## Exact circulant census through 23

For each odd n≤23 enumerate all 2^d skew connection sets S, choose one representative of each opposite pair. For a∈S, compute λ_a=number of b∈S with −a−b mod n in S. A constant conflict degree is then equivalent to a constant λ_a+λ_b+λ_c over all a,b,c∈S with a+b+c=0 mod n (allow repeated differences; the three actual vertices are distinct). Exact enumeration of 4094 connection sets gave only interval-carousels up to unit scaling, and doubly regular where present.

    n       3  5  7  9 11 13 15 17 19 21 23
    uniform 2  4  8  6 12 12  8 16 20 12 24
    carousel2  4  6  6 10 12  8 16 18 12 22
    extra   0  0  2  0  2  0  0  0  2  0  2
All extras at 7,11,19,23 have constant λ=(d+1)/2 and are the two Paley connection sets. The 3-case is counted once in carousel. More explicitly, each uniform board's λ-multiset is either {1,...,d} with L=n or the constant vector with L=3(d+1)/2. The latter forces DRT; the former forces carousel as above. The full circulant selection count is the number of unit-scaled interval sets plus the two Paley sets in the four listed primes. No extension beyond the cutoff is claimed, and the all-order module lemma alone does not classify prime boards.

This complements the prior regular quadratic disjoint-pair deficit (average observer) and keeps the actual local four-card/apex incidence. Three archive lenses: [cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4), [rooted triangle deficit](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98), [neighbor-specific repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a). The latest peer geometric rim discussion is another case in which a marked local condition is stronger than an aggregate histogram.
