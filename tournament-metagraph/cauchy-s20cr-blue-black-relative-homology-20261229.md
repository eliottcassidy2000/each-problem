# Exact rib attachment in the merged eight-metagraph

Transfer 1185. [S20cr](https://github.com/eliottcassidy2000/math/commit/5f34fe224e005b81c6c37dc9d700604a84bd05e6) already recognizes the SC spine fragments at 8; our preceding independent census quantified that. Blue means same SC status, black means different status. We now calculate the integral relative homology of attaching the black ribs to the disjoint blue complexes.

Let X be the full clique complex, Y=Y_SC ⊔ Y_NS the union of the two monochromatic induced clique complexes. In order 8 the f-vectors (vertices through 4-simplices), boundary ranks, and integral Betti ranks are:

sc: f=(176,319,0,0,0), boundary ranks=(169,0,0,0), beta=(7,150,0,0,0)
ns: f=(3352,43337,13299,426,2), boundary ranks=(3351,12803,424,2), beta=(1,27183,72,0,0)
rel: f=(0,1894,885,27,0), boundary ranks=(0,783,27,0), beta=(0,1111,75,0,0)

All groups are free abelian: the highest-row integral elimination in transfer 1183 has unit pivots on each of these three chain systems, including the relative chain system (omit pure faces). Maximum intermediate magnitudes at most 2. In particular H_1(Y)=Z^27333, H_2(Y)=Z^72, H_0(Y)=Z^8; H_1(X,Y)=Z^1111, H_2(X,Y)=Z^75, H_3(X,Y)=0.

## What the ribs do, integrally

The long exact sequence and unit-pivot results imply:
- H_2(Y) embeds primitively in H_2(X): 72 old classes survive, exactly 33 independent new classes appear.
- The H_2(X,Y) connecting map into H_1(Y) has primitive image of rank 42. Precisely 42 old first homology directions die after adding mixed cliques.
- H_1(Y)→H_1(X) has image rank 27291 and free cokernel rank 1104. The 1111 relative first directions split into 7 reconnecting the eight blue components and 1104 new absolute first directions.

Proof: H_3(X,Y)=0 gives the first injection. Exactness at H_2(X,Y) leaves 75−(105−72)=42 connecting directions. Exactness at H_1(X) and the absolute dimensions then gives 28395−(27333−42)=1104. The respective quotient groups embed in free next groups, so the images are primitive and these rank decompositions are valid integrally, with noncanonical splittings. None asserts each H_2 direction is represented by a sphere.

The archive's bipartite-black parity is exact, but blue is not approaching a complete graph as an edge-density statement. Maximum degree ≤2M, M=binom(n,2) (an orbit has at most two original class shores, each with ≤M flips; in fact the merge has ≤M by converse symmetry). With ≥2^M/(2n!) merged vertices, density tends to zero. "Almost every existing edge is blue" and "almost every vertex pair is adjacent" are different limits. For n=8 the exact blue fraction is 43656/45550; black has 1894 edges. Each mixed triangle has exactly two black edges. There are 885 mixed triangles, 27 mixed tetrahedra, and zero mixed 4-simplices.

## Replay

Start with the sorted clique lists of transfer 1183. For each vertex mark SC iff its mask and converse have identical degree-marked deletion signature. Run its signed elimination separately on the two homogeneous clique banks, and on the mixed-clique bank. In the latter omit a boundary face iff it is pure (its row is absent), i.e. form `new Map(c.map(...).filter(([row])=>row!==undefined))`. This computes the literal relative chain complex since pure cliques form a subcomplex. The listed ranks are the resulting integral unit-minor certificates. No field-specific equality is assumed.

## Three archive lenses
- [Vacuum carries unit, not a forbidden-value rule](https://github.com/eliottcassidy2000/math/commit/a1a27d0b4890a851f48727cae879446af8957871): relative degree-zero chain space is genuinely zero, unlike the augmented empty configuration.
- [Anchored-gap subset reduction](https://github.com/eliottcassidy2000/math/commit/c25c3a62ac35235b96577575c48e9a70df1a53b3): preserve the actual subset and distinguish the omitted remainder; here the exact relative sequence prices it.
- [Blue triangular grid](https://github.com/eliottcassidy2000/math/commit/6694aab138f5443087a26e1d64bf0868157b6c0c): 13299 monochromatic triangles exactly reproduced, but the full mixed topology needs the omitted 885.
- Compare the [relative good-vertex transfer](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece): matching homology ranks alone cannot read the inclusion map. Here the relative ranks and exact sequence recover image ranks and primitivity.
