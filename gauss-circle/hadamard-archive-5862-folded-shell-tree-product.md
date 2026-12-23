# Archive pass 5 (5862): exact spanning-tree product of the Gaussian prime-transport folded shell

**Status:** all-order graph theorem in the named Gaussian divisor-address box; not a bound on the Gauss circle error. Source [two metagraphs for circular grid](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/gauss_disk_two_metagraphs_20261208/README.md), preceding [power sensors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourth_power_budgets_20261208/POWER-SENSORS.md), next [marked shell transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/gauss_vitali_marked_shell_transport_20261208/README.md).

For a nonempty norm shell with split-prime exponents e_i, the native graph B=Cartesian product of paths on {0,…,e_i} has P=∏(e_i+1) vertices, involution J(j)=e−j. Use the quotient multigraph Q with one edge per J-orbit of edges, retaining parallel colors but ignoring loops in tree counts. Write f=1 if all e_i are even, else 0. The quotient has V=(P+f)/2 vertices.

## Exact formula

For k=(k_i) with 0≤k_i≤e_i, let
λ_k=Σ_i [2−2 cos(π k_i/(e_i+1))].
Then
τ(Q) = (2^(1−f)/P) ∏_{k≠0, Σ k_i even} λ_k.

Moreover
τ(B)/τ(Q)=2^(f−1) ∏_{Σ k_i odd} λ_k.
The factor 2^(1−f) is essential: it is the fixed-wall (axis/diagonal) register. These are spanning trees of the *actual folded multigraph*, not a claim that the invariant spectrum alone is the ordinary unweighted Laplacian at a fixed vertex.

## Proof in one marked mass frame

The original box Laplacian is the sum of the individual path Laplacians. The tensor eigenvectors have eigenvalues λ_k and J-sign (−1)^(Σk_i). Thus its restriction to J-invariant functions has all even-sign eigenvalues listed above. Let m_v be the mass of a quotient orbit, 1 for the fixed vertex if present and 2 otherwise, and D=diag(m_v).

For an invariant function with value g_v on orbit v, its original squared norm is gᵀDg. Every nonloop quotient edge orbit consists of two original edges; a fixed original edge has exchanged endpoints, hence projects to a loop and contributes zero energy. Therefore original energy on invariant functions is 2gᵀL_Qg, and in orthonormal mass coordinates the matrix is K=2D^(−1/2)L_QD^(−1/2).

The null vector is D^(1/2)1, squared norm P. For a symmetric connected Laplacian with one-dimensional kernel, delete vertex v from K. The determinant of the minor is both (m_v/P) times the product of nonzero eigenvalues (adjugate identity) and 2^(V−1)τ(Q)/∏_{u≠v}m_u (Kirchhoff). Hence
τ(Q)=∏ m_u/(P 2^(V−1))∏ λ_k.
Since ∏m_u=2^(V−f), this yields the formula. Ordinary Kirchhoff on B gives τ(B)=P^(−1)∏_{k≠0}λ_k; cancel the even factors to obtain the ratio.

## Exact squarefree shell examples

For b distinct primes at exponent1 the graph is a b-cube folded by global complement. The spectrum is λ=2k with even k and multiplicity binom(b,k), and thus
τ(Q_b)=2^(1−b) ∏_{2≤k≤b, even} (2k)^binom(b,k).
b=3 gives K4 and τ=16; b=4 gives K4,4 and τ=4096; b=5 gives τ=2^31. At n=65 the two colored parallel edges give τ=2, exactly as the formula predicts; at n=25 the fixed vertex and single edge give τ=1. General boxes: e=(2,2) gives τ=12, e=(2,3) gives 35, e=(3,3) gives 256. Angular order alone always gives a polygon and cannot detect these named prime transfers.

Independent verification: Bareiss integer determinants of folded multigraph Laplacian minors on 120 boxes (up to 150 unfolded sites) matched the even-spectrum formula to numerical log precision; the determinant itself was exact integer. The proof handles arbitrary dimensions/exponents.

## Relation to the current interface and next test

The [circular-order fixed triangle and Möbius cut obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/circular-order-fixed-triangles-and-mobius-cut-obstruction.md) makes the signless angular quotient a different observable. The preceding [CRT power sensor theorem](../absolute-shtuka/hadamard-archive-5861-all-prime-power-sensor-mark.md) separates true torsion orientation from prime-power precision; here J fixes an orbit mass or exchanges an edge, not an arbitrary extra orientation. The [projective quadratic read translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md) likewise retains normalization in the coefficient frame. [Numerology 65](https://github.com/eliottcassidy2000/numerology/tree/main/65) recalls two Pythagorean orientations but the present tree-count formula uses actual Gaussian factor colors, not a shared number.

The next source's transport constraint requires preserving a named prime bank when coupling surplus to virtual deficit mass. Exact folded tree weights allow a uniform spanning tree coupling across *identical* named boxes. Changing the prime roster or erasing a wall mark changes the physical tree law; no radial cancellation is inferred. Next test: determine the cost of deleting prime labels before radial transport, under a joint typed box projection rather than a scalar tree count.
