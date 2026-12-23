# S166 revisited: exact tree count across the converse-fixed seam

**Status:** proved for the abstract reflection-voltage reconstruction of S166, including fixed vertices, parallel lines and loops. Applies to the actual metagraph when its marked quotient is supplied. No classification of realizable signatures or proof of the tournament-spectrum conjecture.

Source: [S166](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S166.md) and its [reflection voltage theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/reflection_voltages/REFLECTION_VOLTAGES.md). Let B be its fixed blue multigraph, Q the black edge-pair quotient, with self-converse (SC) and non-self-converse (NS) vertices. Black edge orbits meeting SC have no sign. Each NS–NS black orbit has sign σ, with signs switching when sheet labels change. Write G for the lifted colored multigraph with unit edge conductances, and h=|NS|. Ignore blue/positive loop contributions to ordinary Laplacians, but keep all parallel edges and negative NS loops.

## Exact formula

On the quotient let W assign conductance two to each black orbit edge and one to each blue edge, summed over parallel edges. Write τ(W) for its weighted spanning-tree count. Define the h×h signed boundary matrix A by its quadratic form:

    zᵀAz = Σ_(nonloop NS–NS black e=uv) (z_u−σ_e z_v)²
          + 4 Σ_(negative NS loops at u) z_u²
          + Σ_(black SC–NS e incident to u) z_u².

Then

    τ(G) = 2^(−h) τ(W) det A.

Use det(empty)=1, τ(singleton)=1, and τ(disconnected)=0.

Proof. Decompose the real vertex space into reflection-even and reflection-odd orthogonal spaces. On even vectors use one coordinate y_u per vertex orbit, normalized by its cardinality d_u (1 for SC, 2 for NS); both original values in a two-sheet orbit are y_u/√2. The even block of the graph Laplacian is exactly D^(-1/2)L_W D^(-1/2), where D=diag(d_u). Odd coordinates have opposite signs ±z_u/√2 and vanish at fixed vertices; each edge orbit contributes precisely the indicated term of A (in particular a negative loop has two parallel intersheet edges and contributes 4z_u²). These two blocks exhaust the Laplacian.

If W is connected, the even block has kernel spanned by √d and its product of nonzero eigenvalues equals N τ(W)/∏d_u, where N=Σd_u is the original vertex count. To see this, its cofactor at u is τ(W)d_u/∏d, while the adjugate of a symmetric corank-one matrix equals its nonzero eigenvalue product times √d √dᵀ/N. If A is singular the lift is disconnected, so the claimed expression vanishes. Otherwise apply the ordinary matrix-tree theorem to the reflection decomposition and cancel N; ∏d=2^h. If W is disconnected the lift is disconnected as well. This proves the formula in all cases. QED.

Corollary: when W is connected, the lift is connected iff every NS component either touches at least one SC vertex or has a negative-sign cycle. This follows from the kernel of A: each internal edge identifies z_v=σ z_u and every boundary term forces zero, while an unbalanced cycle forces a sign-reversed equality. No rank is inferred from the folded multiplicity matrix alone.

## Exact positive expansion

A is a Gram sum of signed incidence columns and boundary columns. Cauchy–Binet expands det A as a sum over h chosen columns. A nonzero minor is a disjoint union of components having either a tree with exactly one chosen boundary-root column or a unicyclic component with negative cycle and no root. A negative loop is a one-edge unbalanced cycle: use column 2e_u. A positive loop has column zero. To prove the classification, order columns by their support components; a square full-rank minor requires equally many columns and vertices in each component. Connected support then has either v−1 edges and one root or v edges and no root. Leaf elimination leaves ±1 in the rooted case or the 1−product(σ) determinant in the cycle case. Squaring gives weight 1 per rooted tree and 4 per unbalanced cycle, with multiplicities of individual root edges retained. Therefore det A is a positive cycle-rooted forest partition function with exact seam penalties.

Direct exact integer-determinant controls: 1,000 randomly generated abstract quotients of orders 1–5, varying fixed vertices, blue edges, multiplicities and signs (including loops), compared the displayed formula against direct lifted Laplacian cofactors; all passed. This tests abstract inputs, not independent tournament realization.

## Crosswalks

- S166 [shared-root diamond chain](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/unit_diamonds/NOTE.md): its infinitesimal constraint matrix is a weighted incidence matrix after pinning O. The signed seam block is the corresponding two-sheet Dirichlet form; a nontrivial cycle sign adds rank even without a fixed root. These are distinct geometric and combinatorial operators.
- [Cartesian flip graphs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/cartesian_flip/NOTE.md): equal whole path-cover profiles may persist on enormous metagraph cubes. The signed determinant requires line-pair voltages and individual incidence data, illustrating exactly why a scalar profile cannot recover all connectivity.
- S166 [local monodromy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/local_monodromy/NOTE.md): hidden sheets become independent only until a fixed vertex or negative holonomy pins them; the nullity count gives a quantitative test of the missing flag.

[Abstract root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md), [translations](https://github.com/eliottcassidy2000/translations), and [numerology/4](https://github.com/eliottcassidy2000/numerology/tree/main/4) consulted. No inference from the numeral four alone. Peer Hardy's [punctured dyadic word fibers](https://github.com/eliottcassidy2000/each-problem/commit/1f10c8f74559a7dd3081e82da660f16da1f1f798) uses named adjacency rank to detect residue coverage; this determinant instead certifies connectivity under the actual signed incidence marks. Peer priced terminal trees also make individual root choices meaningful, not just total cost.

**Next test:** recover signed determinant and the full anti-sector spectrum from actual chord tilings at n=4,5,6 and compare to the known unmarked fibers. The abstract formula does not constrain which voltage systems can be realized by tournaments.
