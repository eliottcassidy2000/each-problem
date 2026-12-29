# S266: actual integral obstructions shared by Cartan and simplex Hodge towers

Transfer 1313, index 1049. [Pinned S266](https://github.com/eliottcassidy2000/math/commit/41b152cc9a6a0a21f18c9d6e96333ccf127c8ebf) proposes ten filtration analogies and universal PSL(2,Z) isomorphism. No such functors or generators are supplied in the source; e.g. the displayed iterated commutator chain is a derived series rather than necessarily a lower central series, and the symmetric Cartan factor already includes scalars. We replace the analogy by two literal integral split-obstruction theorems.

## Full simplex in every degree

Let E=Z^n with standard Euclidean basis, ε:E→Z the sum, Λ=ker ε and u=Σe_i. On C_k=∧^(k+1)E (augmented complete simplex chains), δ=contraction by ε, d=wedge u is its adjoint. Define Z_k=ker δ and W_k=im(d:C_(k−1)→C_k), including augmented degree −1=Z. Then
```
C_k/(Z_k+W_k) ≅ (Z/n)^[binom(n−2,k)],  0≤k≤n−1, n≥2.
```
Z_k∩W_k=0 integrally. Both are primitive separately. This proves the entire Smith list, not just an index.

Proof: choose e_n and f_i=e_i−e_n, i<n. Then E=Λ⊕Ze_n and u=v+n e_n, with v=Σf_i primitive in Λ. The δ map projects C_k onto ∧^kΛ, with kernel ∧^(k+1)Λ, since δ(e_n∧a)=a. Decompose every k-vector into a+e_n∧b. Its wedge with u projects under δ to n a−v∧b (depending on sign convention). Thus quotient is ∧^kΛ/(n∧^kΛ+v∧∧^(k−1)Λ), canonically ∧^k(Λ/Zv)⊗Z/n. Since v primitive rank n−2, all displayed Smith factors are n. δd+dδ=nI gives zero intersection over Q and hence over Z. Primitivity of W follows by a basis including primitive u, and Z from the projection.

Over a field of characteristic p dividing n, the sum of cycles and coexact chains has codimension binom(n−2,k), as follows by the same projected quotient; ranks of the individual summands do not change, so the intersection has precisely that dimension too. Otherwise the orthogonal decomposition splits. This generalizes the binary edge cut-cycle obstruction k=1 to all simplex degrees and all primes. It is not the directed-path homology of an oriented tournament; a tournament supplies signed edge coordinates in C1, while the full-simplex carrier forgets directed path permissions. The quotient's natural S_n module is the exterior power of the deleted permutation module over Z/n, using Λ/nΛ modulo the image of v (which equals u mod n), not an unlabeled tournament quotient.

## Cartan at the integral seam

Let K be skew integer matrices, S0 trace-zero symmetric integer matrices, and scalar line ZI. Then
```
M_n(Z)/(K+S0+ZI) ≅ (Z/2)^binom(n,2) ⊕ Z/n.
```
For each off-diagonal unordered pair the two generators are (1,−1),(1,1), with Smith factors 1,2. On diagonal coordinates trace-zero has full quotient Z via trace, and I has trace n. The diagonal and offdiagonal charts are disjoint direct summands, proving the displayed Smith form. Over Q both obstructions vanish. At p=2 the symmetric/alternating charts collide, at p|n the scalar/tracefree diagonal charts collide. In particular p=5 is a genuine obstruction already at n=5, so orders 2 and 3 alone do not describe the integral towers.

## Exact finite cross-check

In the exterior basis e_n,f_i, replace f_1 by v (determinant +1); for each k-vector of Λ, the projected d image contains n times that vector and also the vector itself iff its wedge contains v. This gives exactly binom(n−2,k) unsaturated coordinates in every degree without matrix elimination. For n=3,4,5,6 the successive quotient ranks are respectively (1,1,0), (1,2,1,0), (1,3,3,1,0), (1,4,6,4,1,0). Cartan quotient contains the same degree-zero n seam, plus its distinct parity obstruction. Both models have a canonical integral defect not implied by a similarity of filtration diagrams.

Archive lenses: [binary cut-cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [Petersen integral gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md), [integral reflection gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session131_reflection_numeration_moonshine_20261031/integral_normal_form/THEORY.md). The previous [two marked Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) concerned a graph Laplacian on Λ; the present complete simplex carrier has no general Laplacian torsion hypothesis. The analogous arithmetic of a marked prime or field order is meaningful only after specifying a lattice and actual maps.