# Hamilton product equality and the exact first crossing tariff

Pass 596, frozen index 4307, [boxeph S151](https://github.com/eliottcassidy2000/math/commit/83af8c6454f6d94e3b46cdf38571bf09b78c7463). The [prior transfer 782](https://github.com/eliottcassidy2000/each-problem/commit/b227e0c44126d9a4478dfd279db794aa35856776) proved path-regular classification, sharp automorphism and anti-automorphism Hamilton minima. This note identifies **all equality cases** for the induced partition product and the resulting symmetry price, together with an exact triangle lower tariff for mixing two cyclic orbits.

## Equality for any partition

For any partition of a tournament T into nonempty induced sets S_i,
H(T) >= product_i H(T[S_i]), with equality **iff every strong component of T is contained entirely in some part**. Moreover H(T)−product_i H(T[S_i]) >= 2 C_cross, where C_cross is the number of directed triangles meeting multiple parts.

Use the deterministic squarefree odd-cycle packing identity, proved by the determinant argument in [Hardy's transfer 559](https://github.com/eliottcassidy2000/each-problem/commit/1268d80e97f3b891de3b7591c3d3e23cb3fff087): H(T) is the sum of 2^(number of cycles) over vertex-disjoint families of simple directed odd cycles of length >=3. The product counts exactly the families with every cycle contained in a part. The difference is a positive sum indexed by families with a crossing cycle; each crossing directed triangle by itself contributes 2.

No crossing directed triangle means no SCC can cross. Indeed form the connected components of the directed-triangle hypergraph, including isolated vertices. Any external vertex must orient uniformly to a directed triangle, since mixed orientation gives a directed triangle with that vertex and two of the triangle's vertices. Along a chain of triangles sharing vertices these uniform orientations agree. Hence all arcs between any two hypergraph components are uniform. The resulting quotient tournament has no directed triangle, so is transitive. Each triangle component is itself strong (union of strongly connected subgraphs joined at common vertices). Thus these components equal the SCCs. It follows that if all directed triangles are within parts then all SCCs are within parts. Conversely, every directed cycle is contained in one SCC, proving equality.

A sharper lower tariff for a chosen crossing triangle C touching precisely the parts i,j is 2 times the product of H of all untouched parts, since their independent internal odd-cycle families can be adjoined. Summing such terms over triangles with exactly one designated crossing cycle does not double-count; all other cycles are internal.

## Equality cases in the precise symmetry minimum

A vertex orbit of an automorphism induces a vertex-transitive tournament, hence a strong tournament (automorphisms preserve the linearly ordered SCCs, so transitivity forces only one). Thus for a given permutation with odd cycle lengths a_i the sharp minimum product mu(a_i) in transfer 782 is attained **only** by ordered joins of individual minimum-H circulants on those precise vertex cycles. Here mu(a)=min Hamilton count of circulants of size a, and mu(1)=1. Similarly for a given reversing permutation of lengths 2a_i and possible singleton, use the orbits of its square. Equality requires the ordered join of the minimizing odd halves, in the reverse-paired order forced by the anti-automorphism. This is a necessity, not merely the earlier construction.

For a prescribed odd automorphism order d, allow arbitrary ambient n. The global minimum product over maximal prime powers p^e||d has no hidden composite orbit minimizers. If b,c>1 are odd, restriction to the b-subgroup or c-subgroup proves mu(bc)>=max(mu(b)^c,mu(c)^b)>mu(b)mu(c). Strictness follows because the opposite inequality would force mu(b)^(c−2)mu(c)^(b−2)<=1 even though each is at least3. If a is a proper multiple of an assigned factor b>1 then mu(a)>=mu(b)^(a/b)>mu(b); any unused nontrivial orbit also costs >=3. Consequently every global minimizer uses exactly one orbit of each maximal prime-power length and only singleton extra orbits, and every such orbit is a separate SCC minimizing its circulant count. For anti-order 2d the same argument applies to the pairs of odd halves. Any extra pairs are singleton halves and the SCC order is mirrored. This classifies the actual minimizers for the unconstrained symmetry tariff, not the strong-class optimum.

## Two cyclic orbits that mix

Let g be an automorphism with precisely two vertex cycles of odd lengths a,b. Write d=gcd(a,b). Index each by its cyclic position. Each cross arc type depends only on the difference modulo d. Let u of the d cross types point from the a-shore to the b-shore. If u=0 or d they are an ordered join. Otherwise both strong shore tournaments connect in both directions, making the full board strong, and the crossing triangle count is exactly

    C_cross = ab(a+b) u(d−u)/(2 d²).

Proof: the induced circulants are regular. Every b-vertex splits the a-shore into two parts of sizes au/d and a(d−u)/d. In a regular tournament each cut has half its cross-edges in either orientation (sum the score equations). Thus the mixed triangles with this fixed b-vertex number a²u(d−u)/(2d²). Sum over the b-vertices and symmetrically over the a-vertices. Hence coprime orbit lengths cannot form a strong two-orbit board at all. For d>1 the minimum positive crossing count is ab(a+b)(d−1)/(2d²), attained at one cross type or its complement. This minimum is independent of the internal circulants. The Hamilton cost above the product is at least ab(a+b)(d−1)/d², with potentially further odd-cycle contributions. We do not assert that lower bound is attained for H.

## Exact tests

All labeled tournaments of n=2..5 and all unordered nontrivial binary partitions (first vertex in first part): 15834 checks, 2604 equalities. Direct subset Hamilton DP, literal triangle census, all pass equivalence equality iff no crossing triangle and the lower tariff 2 C_cross. The two-orbit cross-count replay uses interval circulants within each shore and all 2^d cross masks:
[
  {
    "a": 3,
    "b": 3,
    "d": 3,
    "checks": 8,
    "minMixed": 6
  },
  {
    "a": 3,
    "b": 9,
    "d": 3,
    "checks": 8,
    "minMixed": 36
  },
  {
    "a": 5,
    "b": 5,
    "d": 5,
    "checks": 32,
    "minMixed": 20
  },
  {
    "a": 3,
    "b": 5,
    "d": 1,
    "checks": 2,
    "minMixed": null
  },
  {
    "a": 9,
    "b": 15,
    "d": 3,
    "checks": 8,
    "minMixed": 360
  }
]
For arbitrary shore orientations the proof above uses only regularity, not the interval form.

## Cross-archive

[Two-ladders S151](https://github.com/eliottcassidy2000/math/commit/83af8c6454f6d94e3b46cdf38571bf09b78c7463), [dihedral orbit threshold](https://github.com/eliottcassidy2000/math/commit/0d2a3fa0a8b8fbafa7649599361328b95b4e0018), [Pascal shear-delay](https://github.com/eliottcassidy2000/math/commit/e364bf39845edb368b50db197c23126409e1e7c6) now separate forced singleton/prime-power SCC word from actual interleaving. The [orbit-quotient atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/0f8d1f2f6646d0f85706681a51254afd219dbceb) handled uniform-marginal contiguous quotient expectation; here the full odd-cycle packing gives equality for every arbitrary partition. The [peer full self-converse height cutoff](https://github.com/eliottcassidy2000/proven-conjectures/commit/8d94da7d74979a42dbc7d9058e17614c38797adf) similarly keeps SCC factors physically distinct. Next exact test: characterize strong minimizing cross patterns for two cyclic shores; the first odd-cycle price above the disconnected join is now known, but the full Hamilton optimum can depend on higher packs. Chan–Pak remains open.
