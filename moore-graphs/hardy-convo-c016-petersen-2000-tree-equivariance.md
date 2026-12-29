# C016: Petersen's 2000-tree factorization loses symmetry, not orbit count

Full authorized transcript chunk lines 7501–8000 read, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The chunk's proposed spanning-tree correspondence has a precise obstruction.

Let P=KG(5,2), with vertices unordered pairs of five labels and edges between disjoint pairs. For the 5-by-10 unsigned vertex-edge incidence matrix B of K5, adjacency is J+I−B^T B, Laplacian L=2I+B^T B−J. Since BB^T=3I+J, spectrum is 0,2 (multiplicity5),5 (multiplicity4). Kirchhoff yields τ(P)=2^5·5^4/10=2000=16·125=τ(K4)τ(K5).

## Critical groups
The zero-sum lattice Λ satisfies (L−2I)(L−5I)x=0. So 10x=L(7I−L)x on Λ; K(P)=Λ/L Z^10 has exponent dividing 10. Order 2000 forces K(P)≅(Z/2)^4 ⊕ (Z/5)^3, equivalently Z/2 ⊕ (Z/10)^3. K(K4)⊕K(K5)≅(Z/4)^2 ⊕ (Z/5)^3. The primary 5-parts agree but 2-parts do not. Exact Smith replay on reduced P Laplacian: (1,1,1,1,1,2,10,10,10).

## Natural S4 action, fixing fifth label
Under a transposition of labels 1,2, any invariant tree on K5 must contain a connected subtree on the three fixed vertices (unique paths between fixed vertices fixed pointwise). Swapped vertices must attach to the same one of the fixed three, not each other. This gives 3·3=9 trees; K4 similarly 2. Product 18.

P has four fixed vertices {12},{34},{35},{45}. They form a forced star. Other vertices are three swapped pairs {1i,2i}, i=3,4,5, with no internal edges. There is exactly one edge orbit between any two swapped pairs and one from each pair to fixed star. Contract star: quotient K4. Each invariant tree uses precisely three nonfixed edge orbits; choosing a quotient tree gives a connected lift by attaching each pair to a previously connected subtree. Thus 16 fixed P trees. No natural S4-equivariant bijection can exist.

Full exact census (all 5005 nine-edge subsets of P, 20 three-edge subsets K4, 210 four-edge subsets K5; union-find reject cycles; then count retained edge sets fixed by each permutation of the labels):
```json
[
  {
    "label": "1",
    "P": 2000,
    "K4": 16,
    "K5": 125,
    "product": 2000
  },
  {
    "label": "2",
    "P": 16,
    "K4": 2,
    "K5": 9,
    "product": 18
  },
  {
    "label": "2²",
    "P": 12,
    "K4": 4,
    "K5": 5,
    "product": 20
  },
  {
    "label": "3",
    "P": 5,
    "K4": 1,
    "K5": 2,
    "product": 2
  },
  {
    "label": "4",
    "P": 2,
    "K4": 0,
    "K5": 1,
    "product": 0
  }
]
```
Despite every nonidentity class differing, Burnside gives 2184/24=91 orbits on BOTH sides. A purely non-equivariant set bijection is of course possible. The permutation character difference (0,−2,−8,3,2) is twice the sign-twisted standard character minus three times the 2-dimensional irreducible character of S4. No trivial component, explaining equal unmarked orbit counts.

## Proof-linked archive lenses
* [Marked Smith boundary](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9): integral splitting demands more than scalar determinant.
* [S71p Clifford grading obstruction](https://github.com/eliottcassidy2000/each-problem/commit/01d6c8cfdb498b1185c3a31d3e930b71f4d4e448): ungraded character can agree while marked parity differs. Here just the trivial multiplicity agrees.
* [Fano renewal line optimizer](https://github.com/eliottcassidy2000/math/blob/main/04-ongoing-research/fano-renewal-cubic-global-line-optimizer-2026-12-23.md): Fano 3+4 incidence simplex and the Petersen 4+5 eigenspace split are different exact Gram decompositions.
* [Metagraph stabilizer weight gcd](https://github.com/eliottcassidy2000/proven-conjectures/commit/fbaf21444640c9e31c29e29910b2f844a41d18db): unmarked counts can match while stabilizer data differ.

Next: find a correspondence preserving the common 5-primary structure via B, pricing the dyadic defect. Does not establish a new Moore graph or Chan–Pak. The other C016 lenses (84/89 Fibonacci and signed hinge) remain available for later synthesis.

## Exact natural 5-primary transport (follow-up)
The answer to the final question is positive. Let L5=5I−J5. Direct incidence multiplication gives BL=L5B (both equal 5B−2J5×10) and by transpose LB^T=B^T L5. Both incidence maps preserve the respective zero-sum lattices, as column/row sums are constant. Therefore B and B^T induce S5-equivariant homomorphisms on critical groups. On K(K5), BB^T=3I+J5 acts as multiplication by 3, an automorphism of its 5-primary group. Since K(P) and K(K5) have 5-primary groups of equal order 125, B restricts to a genuine equivariant isomorphism there, inverse 2B^T (3·2≡1 mod5). Its kernel is exactly the dyadic group (Z/2)^4. Thus the spectral factor admits a *natural integral odd-primary transport* even though neither the full group nor the full tree set splits equivariantly.
