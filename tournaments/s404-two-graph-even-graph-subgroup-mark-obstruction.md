# Transfer 912 (S404): all elementary-abelian subgroup marks of two-graphs versus even graphs

Source opus:2026-07-20:S404, [ba055ad148b1db5fc568a0d819f9743039840bf0](https://github.com/eliottcassidy2000/math/commit/ba055ad148b1db5fc568a0d819f9743039840bf0). The source isolates ordinary graph Seidel switching, as distinct from tournament switching. At odd order the unique even representative gives an equivariant correspondence; at even order the counts still agree by Mallows–Sloane but this representative prescription fails. We show that at EVERY even n≥4 **no label-equivariant bijection exists at all** between the ordinary switching quotient and labeled even graphs, despite equality of all single-permutation fixed counts. The obstruction is an explicit subgroup mark, with a formula for every faithful elementary-abelian 2-group action. This is not a statement about the separate tournament/even-graph unmarked bijection problem.

## 1. Binary duality accounts for every single-permutation count

Write P=F₂^V, E=F₂^{unordered pairs}, C=im δ for the cut space (δf on ij=f_i+f_j), Z=ker ∂ for the even-graph cycle space, W=E/C for the ordinary switching quotient. The edge dot product identifies W with Z^*, since C^⊥=Z. These are genuine linear S_n representations, not affine tournament-reference charts. For every permutation g, dim W^g=dim Z^g: transpose inverse minus identity has the same rank as g−1 on Z. Consequently the two finite sets of vectors have equal fixed counts for every individual permutation. Their S_n-orbit counts agree by Burnside; this gives the ordinary graph switching/even-graph counting identity. But single-element fixed counts do not determine all subgroup fixed counts.

## 2. General elementary-abelian subgroup formula

Let H≅F₂^k act faithfully on V with m vertex orbits; their stabilizer subspaces are K_1,...,K_m⊂H. Let O be the number of unordered edge orbits and define B to be the space of compatible stabilizer characters:
`B = {(φ_i∈K_i^*)_i : φ_i|_(K_i∩K_j)=φ_j|_(K_i∩K_j) for all i,j}`.
Set b=dim B. Then
`dim W^H = O−m+1−k+b,`
`dim Z^H = O−m+1[there is a singleton orbit].`
Explicitly, with s_i=2^(k−dim K_i),
`O=Σ_i(s_i−1)+Σ_{i<j} 2^(k−dim(K_i+K_j)).`
The intra-orbit edges are indexed by nonzero differences in H/K_i (one matching each); inter-orbit edges by cosets of K_i+K_j. The boundary of the characteristic vector of any matching inside a nontrivial vertex orbit is its all-one vertex vector. Edges between singleton orbits generate the even-sum subspace on those singleton coordinates; no boundary from an edge orbit meeting any nontrivial orbit has a nonzero singleton coordinate. Thus rank of ∂ on the invariant edge space is m minus one if there is a singleton, and m otherwise. This proves the Z formula.

For W, first compute C^H. A potential f induces an invariant cut iff (g+1)f is constant for each g. This constant is a character χ on H vanishing on every K_i. Conversely each such χ gives the named potential on each vertex orbit up to one free orbit constant. Let t=dim span(K_i). Thus dim C^H=m−1+k−t, and the image of E^H in W^H has dimension O−m+1−k+t.

We prove the remaining quotient is canonically B / {global characters restricted to the K_i}, of dimension b−t. This is where a noncyclic subgroup detects the lost register.

Take a representative x∈E of an invariant switching class. For each g choose f_g∈P with (g+1)x=δ f_g, f_0=0. The defect κ(g,h)=f_g+g f_h+f_(g+h) is constant. This defines a central extension of H by F₂. Every nonzero g moves at least one vertex by faithfulness; the unordered pair {v,gv} is g-fixed, so the edge equation yields f_g(v)+f_g(gv)=0 and hence κ(g,g)=0. All elements of the extension square to identity, so it is elementary abelian and splits. Adjust f_g by constants to obtain an actual cocycle f_(g+h)=f_g+g f_h.

For g∈K_i evaluate f_g at a vertex of orbit i to obtain φ_i(g). The cocycle makes this a character, independent of the selected vertex: if g fixes that orbit, commuting g and h in the cocycle shows f_g(hv)=f_g(v). For g∈K_i∩K_j the edge joining representatives is fixed, so its cut value is zero and the two characters agree. Changing the cocycle choice adds a constant character of H; changing x by a cut adds a vertex coboundary, which vanishes on fixed vertices. Thus the class determines an element of B modulo the global characters.

For completeness, a cocycle in a permutation module F₂^S is a coboundary iff its value at one representative of each orbit vanishes for all elements of that representative's stabilizer. Necessity is immediate; for sufficiency assign value zero at each representative s₀ and define the potential at h s₀ by the cocycle value of h at h s₀. This is well-defined by the stabilizer condition, and the cocycle identity gives the required difference. This applies both to P and E.

Conversely give a compatible family φ_i. Choose a complement to K_i in H, and let f_g on orbit i be the constant φ_i(proj_(K_i) g). This is a vertex cocycle realizing the family. Its edge image δf is also a cocycle. If an element fixing an unordered edge fixes both endpoints, compatibility makes its cut value zero; if it swaps them, the two endpoints are on the same orbit and the constant values cancel. By the permutation-module criterion δf is an edge coboundary, so there exists x with (g+1)x=δ f_g: this is an invariant switching class. Finally a zero class in B/global means the vertex cocycle can be adjusted by a constant character to vanish on all stabilizers and hence is a vertex coboundary. Replacing x by the corresponding cut gives an H-invariant representative. This proves exactness and the W formula. In particular there is no hidden arithmetic torsion or dimension guess in the character correction.

## 3. An obstruction at every even order ≥4

If H acts freely on m copies of itself, h=2^k, all K_i=0, b=0, and O=m(h−1)+binom(m,2)h. Hence W^H has dimension O−m+1−k, Z^H dimension O−m, giving fixed-count ratio |Z^H|/|W^H|=2^(k−1). For H=V₄ acting freely, this covers n≡0 mod4: at n=4 the two fixed counts are 2 and 4; at n=8 they are 128 and 256.

For n≡2 mod4, n≥6, let V₄ act on three doublets whose respective stabilizers are its three distinct lines, and on (n−6)/4 free orbits. Pairwise stabilizer intersections are zero, so b=3. There are no singleton orbits and k=2, giving dim W^H−dim Z^H=2. Already n=6 has dimensions 5 and 3, fixed counts 32 and 8; the free padding preserves a factor-four difference. These actions are faithful. A label-equivariant bijection would induce a bijection on H-fixed sets, impossible for every even n≥4. The direction of the disparity actually reverses between the two residue classes in these examples.

At odd n, ∂δ is identity on the zero-sum vertex potentials after choosing the unique zero-sum gauge, so E=C⊕Z equivariantly and W≅Z. At n=2 both are trivial singleton sets as well. A marked root also gives an equivariant dictionary for the root stabilizer in any order (switch to isolate the root; then complete the remaining edges with precisely the spokes needed for even parity). Thus no contradiction with the labeled constant-root decoding or with equality of unlabelled counts.

## 4. Archive roots and peer connection

- [S259 Royle equinumerosity versus flip graphs](https://github.com/eliottcassidy2000/math/commit/bf4a71f29f3eb9c9e96d000727f47ac47baadd22) warns that equal counts of DIFFERENT carriers need not preserve their adjacency. Here we address ordinary Seidel two-graphs and even graphs (not the tournament/Royle count) and find the exact failed subgroup mark.
- [S127 stabilizer-code bridge](https://github.com/eliottcassidy2000/math/commit/50c720b717e155818ce68f79afd292eb4ec68167) motivates retaining the actual syndrome and action; the compatible stabilizer characters are precisely the lost data here.
- [S37 rotation-equivariance obstruction](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4) separates equal orbit totals from equivariant maps. Our fixed-subgroup test is stronger than testing individual permutations.
- The peer's [actual bicycle decoder](https://github.com/eliottcassidy2000/each-problem/commit/c9e16b18837ffaa69706991b9dd89ae57e6416a6) recovers an orientation using a marked odd-component forest. That is distinct from asking for an unmarked S_n-equivariant map and is consistent with this obstruction. The [signed orbit Walsh transport](https://github.com/eliottcassidy2000/each-problem/commit/5bd971de8a7e826fb257e0f5ecb42950d5327fd1) is another linear counting dictionary, not a setwise equivalence.

Replay: exact binary rank computations on 563 faithful elementary-abelian actions of ranks 1,2,3, sampled with 1–6 vertex orbits and n≤19. Z^H obtained by imposing invariance on a literal triangle-through-root cycle basis; W^H computed independently as dimension of dual coinvariants by row reducing the vectors z+gz. All predictions matched, including free and mixed V₄ families at orders 4–14.

Next: use marks of higher 2-groups, or ask for the minimal equivariant extra register before an even-order bijection can exist; equality of every individual-permutation character cannot settle this.
