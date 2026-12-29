# Corpus transfer 66 — local root-path Gram obstruction and quantum determinant read

Source: convo.md passage 72, lines 39413–39448, SHA256 62f08ff01a62ef15bac4c6ad460957c6e7a304fa4e7778f4ab2c1ce7035f046d (read entire passage and preceding mathematical construction 70–71 for definitions). The source brings together the three-root fifteen-perspective state, forest cohomology, determinant and prime-power read. Here the *local selected forest* has a further intrinsic arithmetic group, detected by a two-copy phase read. It distinguishes how far two roots are separated, rather than just their ownership count. No global synthetic arithmetic or Sha realization is claimed.

## 1. The missing local lattice

Let F be a forest with m edges; orient the edges arbitrarily. Let R be a nonempty set of marked vertices. Use integral vertex potentials zero at every root. Their edge differences form U_Z⊂Z^m. In each rooted component with r_C≥1 roots choose one reference root r0 and make a row for the signed unique path r0→r_i for each other root. Collect these rows as C (t rows, t=Σ_C max(r_C−1,0)), with zero rows contributed by rootless components. Then

U_Z=ker C and U_q=ker(C mod q)=the set of edge differences of root-pinned potentials over Z/q.

Indeed integrate the edge values from one vertex per tree; compatibility is exactly zero path sum between roots. For an unrooted component choose any initial constant. The t rows are surjective over Z (choose any desired root values via vertex potentials and take differences), so U_Z is primitive, and C^T embeds integrally and modulo every q. In particular |U_q|=q^(m−t).

Define the small root-path Gram matrix K=C C^T. It is positive definite (empty matrix allowed). Its entries within a rooted component are precisely

K_ij=(dist(r0,r_i)+dist(r0,r_j)−dist(r_i,r_j))/2.

Paths from common r0 share a common initial segment with equal signs and then diverge; across components inner products are zero. Thus K is a marked mutual-distance read rather than a graph count.

Over Z/q the standard dot pairing on U_q has radical
Rad(U_q)=U_q∩U_q^perp=C^T ker(K mod q).
Since C^T is injective, |Rad(U_q)|=|ker K mod q|. This is true at arbitrary composite q, without a field assumption.

## 2. Exact phase observer, including even moduli

Start two independent coherent copies of the full pinned difference state from the corpus, and apply the diagonal phase exp(2πi<x,y>/q) using their selected F edge registers x,y. The expectation of this unitary (obtainable by a controlled-phase overlap test) is

A_F(q)=|U_q|^(−2) Σ_{x,y∈U_q} exp(2πi<x,y>/q)
      = |Rad(U_q)|/|U_q|
      = q^(−m+t) |ker(K mod q)|.

Each x,y is uniformly distributed on U_q because the difference maps have constant-size fibers. The middle equality is character orthogonality. This is an exact positive real expectation, not an inference from an entropy value or an assertion of efficient quantum measurement.

If the complementary edge register distinguishes all pinned potentials (as it does for a forest with at least two components inside the complete graph), the one-copy partial Fourier overlap additionally satisfies, at odd q,
|<Ψ_R| Fourier_on_F |Ψ_R>|²=q^(−m) A_F(q).
Proof: equality on complementary labels forces equal potentials, so the overlap is q^(−m/2) times the mean exp(2πi<x,x>/q) for x∈U_q. Squaring the modulus and substituting the two independent coordinates x−y,x+y, which is invertible at odd q, gives the phase expectation above. At even q this substitution need not be bijective; the two-copy phase formula remains valid without this caveat.

By increasing q=p^a, normalized phase expectations recover all invariant factors of K: log_p(q^(m−t)A_F)=Σ_j min(a,v_p(d_j)). First differences give the exact primary multiplicities. This is separate from the ambient complete-graph pinned Laplacian, whose Smith group is unchanged by the forest repair.

## 3. A canonical local discriminant-group identification

Write V_Z=C^T Z^t. It is the integral orthogonal complement of U_Z in the unimodular lattice Z^m, and primitive (surjectivity of C). For either primitive sublattice, projection of the ambient lattice onto its rational span realizes its entire dual. In the case of U_Z this follows because any integral homomorphism on a primitive sublattice extends to the ambient free lattice, and the ambient dot product is unimodular. The same holds for V_Z. The resulting maps give canonical identifications

U_Z^*/U_Z ≅ Z^m/(U_Z+V_Z) ≅ V_Z^*/V_Z ≅ coker K.

Their discriminant pairings have opposite sign: for two ambient integral vectors the sum of the pairings of their orthogonal rational projections is their integral dot product. Thus the identification includes the finite bilinear pairings, not just abstract group orders. Changing the reference root changes the path basis by an integral unimodular matrix and preserves the discriminant group.

On a rooted tree component, the pinned incidence columns form an integral basis of U_Z by unique integration from the roots; their Gram is the Dirichlet Laplacian D_F^T D_F. On an unrooted tree the free constant contributes a zero eigenvalue to the vertex Laplacian but its reduced determinant is 1 and U_Z is the full edge lattice. Consequently the torsion subgroup of the forest's pinned vertex Laplacian cokernel is exactly coker K. This is an elementary finite rooted-forest realization, not a construction of an abelian variety or arithmetic divisors.

Moreover det K counts edge-deletion sets of size t that separate the roots: in each initially rooted component, delete exactly r_C−1 edges and require each remaining component to contain one root. Initially rootless components are left unchanged. By Cauchy–Binet, det K is the sum over t edge columns J of det(C_J)^2. Contract all undeleted edges in each tree. If two roots lie in one contracted vertex, the path rows are dependent (a path row vanishes or two coincide); otherwise every contracted vertex contains one root and the path rows are an integral unimodular basis for the edges of that quotient tree, by integrating from the chosen root. For components independently the block matrices imply the same conclusion, including the condition on number of chosen edges per component. Hence each determinant is 0 or ±1 with exactly the specified separating sets contributing.

## 4. Actual 15-site repair

Read the source [node-to-edge transport](https://github.com/eliottcassidy2000/math/blob/main/research/henriksson-square-sum-345-node-to-edge-transport.md). Its original rooted components have one, zero, two roots and the last root path is literally 16–9–7–18, length 3. Thus t=1, m=12, K=[3]. After the marked exchange at vertex20, each component has one root, t=0, K empty.

Original local discriminant group: Z/3; repaired: trivial.
Original A_F(q)=q^(−11)gcd(q,3); repaired A_F(q)=q^(−12).
Ratio of the original to repaired phase expectation = q gcd(q,3). The local ternary correction is an actual root metric (the length-three marked path), and the missing fifth-primary correction shows this is not the ambient pinned determinant. At q=3 the ratio is 9, at q=5 it is 5, at q=9 it is 27, at q=25 it is 25. At q=2 it is 2 in the two-copy experiment even though the single-copy quadratic-Fourier identity cannot be used. Moving one root within the same tree changes K and can change the prime-local expectation without changing the ownership entropy at all.

Exact replay: all 4,139 rooted labeled trees with orders 2..5, verified det K against literal separating edge deletions. In addition 792 tree/root/modulus combinations (orders 2..4, moduli 2,3,4) directly enumerated U_q and its radical, checked against the integer Smith kernel of K. Proofs cover arbitrary finite forests.

Three archive lenses, actually read:
- [3–4–5 node-to-edge transport](https://github.com/eliottcassidy2000/math/blob/main/research/henriksson-square-sum-345-node-to-edge-transport.md) specifies the literal root path and the suppressed repair edge.
- [Primewise spanning-tree residue groups](https://github.com/eliottcassidy2000/math/commit/4dcee174c37e6a03bd4b63bb552c30a517a543ff) retains tree paths rather than independent residue counts. Here the path Gram retains the mutual overlaps.
- [Quantum tournament register](https://github.com/eliottcassidy2000/math/blob/main/04-computation/quantum_tournament.py) uses edge-address phase observables; the new read is a concrete bilinear operator on two independent relationship states, not a general computational speedup claim.

The [peer's extra torsion coordinate](https://github.com/eliottcassidy2000/each-problem/commit/d397245b5ef75ecc5eac5c37488132d04c265a76) restores the root-ownership entropy gap in the torsion-pinned state. This is a complementary observer: it recovers the local discriminant pairing/group of the chosen forest, while the former restores an entropy count in ambient n-torsion. Neither replaces the full marked graph nor establishes the arithmetic claims of the Christmas Day manuscripts.
