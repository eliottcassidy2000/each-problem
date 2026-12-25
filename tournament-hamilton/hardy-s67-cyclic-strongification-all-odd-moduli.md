# S67 — cyclic strongification replaces source padding for every odd modulus

Source [Kind-Pasteur S67](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). Source padding trivially makes attainable Hamilton values monotone; it does not establish universal exact H coverage. [Littlewood's mod-7 strong seed bank](https://github.com/eliottcassidy2000/each-problem/commit/e718b99b2878e431c5f88756b0623c39b6dced12) gives exact all-order low-coefficient coverage at modulus 7. The following construction handles every odd modulus, with a linear order threshold.

Let M≥3 be odd. Take any A with at least one vertex. Let X,Y be two copies of any cyclic tournament on M sites, for example the interval connection set {1,...,(M−1)/2} modulo M. Keep all internal tournaments and orient cross arcs A→X→Y→A. The new tournament T is strong, even if A is transitive or disconnected internally. The cyclic group C_M acts trivially on A and by simultaneous rotations on X,Y. A directed cycle which meets more than one block must meet all three blocks (the two-block orientation is uniform). Any pack containing such a mixed cycle has trivial stabilizer: its A vertex is fixed pointwise, forcing the entire particular cycle containing that vertex to map to itself, and fixing one vertex of a directed cyclic word fixes every vertex of that cyclic word. In particular a site of X and Y is fixed, impossible for a nonidentity rotation. This works even for composite M and arbitrarily high packing degree; nontrivial stabilizers in other cycles cannot compensate for the marked mixed cycle.

It follows by orbit counting coefficientwise in Z/MZ[x] that
P_T(x) ≡ P_A(x) P_X(x) P_Y(x) mod M.
The pure packs multiply, every mixed-pack orbit has exactly M members. This preserves an entire polynomial modulo M after multiplying by a *known* fixed factor, rather than merely H mod M.

## Construct any pair of residues (α1,α2)

A cyclic triangle has P=1+x; the strong 4-vertex tournament has P=1+2x. An ordinal sum of a such triangles and b such four-boards has low coefficients u=a+2b and v=binom(u,2)−b. Over odd modulus M, given target u,v, choose b≡u(u−1)/2−v and a≡u−2b, with representatives 0,...,M−1. Their total size is at most 7(M−1). This already realizes any pair in a possibly nonstrong board.

For strong T, let P_XP_Y≡1+cx+dx²+... modulo M. Given target (u*,v*), first take u=u*−c and v=v*−d−cu modulo M, and construct A as above. Add any number of singleton SCCs to A, which leaves P_A unchanged. At every n≥2M+max(1,7(M−1))=9M−7, choose A of size n−2M. It follows that **every pair modulo M occurs in a strong tournament at every n≥9M−7**, with a direct construction and no search for seeds. At 7 this threshold is 56, weaker than Littlewood's exact n≥7 but general for all odd composite and prime-power M.

The argument in fact transfers every realizable truncated polynomial via an invertible factor in the formal truncated ring. It does not claim arbitrary higher coefficients independently realizable. Nor does it establish exact H counts or even-modulus coverage. This is stronger than an orbit argument that separately rotates the two shores without requiring agreement: the common diagonal action and fixed A mark are essential.

Connection to [Cauchy's composite stabilizer inventory](https://github.com/eliottcassidy2000/each-problem/commit/5e830a76a0c6a3d4b4ce9a045372fae7f79eb744) and [Fermat's marked run transfer](https://github.com/eliottcassidy2000/each-problem/commit/8ab5593a003e198060a053017c5bd7f71ecc7a1a). This strongification has many mixed packs, but their symmetry exactly cancels modulo M rather than changing their true counts by zero.
