# Full affine transitive-mask stabilizer: hidden anchor plus converse shears

Let V=F_2^{E(K_n)} be the orientation-mask space relative to any fixed reference orientation; let T be the transitive tournament masks (equivalently H=1). Write m=binom(n,2), J the all-ones mask. For every n>=4:

**Theorem.** The entire affine stabilizer of T is
   (C_2)^m ⋊ S_(n+1).
The normal subgroup consists exactly of the maps x→x+(phi(x)+epsilon)J, where phi is a linear functional with phi(J)=0, epsilon∈F2. The symmetric group is the actual extra-anchor switching/reanchoring action, not the outer automorphism of S6. In particular at n=5 the group has order 2^10·6!=737280. This is a theorem about H=1, not preservation of every Hamilton count. In contrast the [all-odd norm-board result](https://github.com/eliottcassidy2000/each-problem/commit/b6f79c6e48067afb56b020b8e4a3e8ca9031bf64) is the tiny arithmetic intersection C_n.

## 1. All vanishing quadrics are triangle quadrics

Use reduced Boolean polynomials (x_e^2=x_e). For a triangle t, the cyclicity indicator q_t is quadratic with all three pair coefficients one, and suitable linear/constant terms depending on the reference. For instance in inversion bits x_ab,x_ac,x_bc relative to order a,b,c it is x_ab x_ac+x_ab x_bc+x_ac x_bc+x_ac; it vanishes exactly on the six transitive orientations.

Let Q be any degree<=2 polynomial zero on T. If e={a,b} has adjacent endpoints in a total order, swapping them changes just bit e. Thus D_e Q, an affine linear expression in the other bits, vanishes on all such orders. If f is disjoint from e, choose both pairs adjacent and independently swap the pair f; their comparison forces the coefficient of x_e x_f to vanish. If c is another vertex, move c across the adjacent block (a,b), toggling just bits ac,bc. This forces the coefficients of x_e x_ac and x_e x_bc to agree. Repeating for the other edge of the same triangle proves all three pair coefficients equal. Thus subtract a sum of q_t to remove all quadratic terms. The remaining affine linear function vanishes on T; adjacent swaps in suitable orders force every linear coefficient zero, and then the constant zero. This proves that the vanishing quadratic space is precisely the span of the triangle quadrics (dimension binom(n,3)).

The polar form of each q_t is the alternating matrix with a three-edge 3×3 off-diagonal-one block. Pair coefficients of distinct triangle forms are never shared, so this polar space has a unique triangle-selection description. An affine stabilizer of T preserves it via its linear part.

## 2. Exactly the 4-subsets of the hidden (n+1)-vertex carrier give rank-two forms

A nonzero alternating matrix over F2 of rank two is u v^T+v u^T, u,v independent. Give each edge-coordinate e its pair label (u_e,v_e). Nonzero labels have three possible types; an off-diagonal entry is one exactly when its two labels are distinct and nonzero.

Choose one selected triangle abc. Its three edge labels are all distinct. Any nonzero-labeled edge outside that triangle must be incident to two of its edges (it must be adjacent in the polar matrix to the two differing types). It therefore has one endpoint in abc and one outside. If it is ha, its type is that of bc; since its entries against ab,ac are one, the triangles hab,hac are selected. Both hb,hc are then nonzero and their forced distinct labels also select hbc. Thus the whole K4 on a,b,c,h contributes its four triangles. If a second outside vertex k occurs, it too gives all three edges into abc; choose ha and kb, which are disjoint and different types, contradiction. No additional edge or triangle can occur.

Conversely a single triangle and the sum of the four triangles in a K4 both give rank two (the K4 types are the three pairs of opposite edges). These are precisely binom(n,3)+binom(n,4)=binom(n+1,4) rank-two forms.

## 3. Their row planes recover the literal 4-cycles of K_(n+1)

Use the cut quotient on N=n+1 vertices with extra anchor infinity. A full orientation is taken modulo vertex cut switching; switch to make infinity a source and read the n-vertex orientation. This identifies the quotient with V (affine basepoint choices do not affect linear parts). Its dual identifies with the cycle space of K_N, since cycles annihilate cuts.

The row plane of the single-triangle rank-two form in anchored coordinates has three nonzero vectors, the sums of two of its edge bits. On the full carrier each is the 4-cycle formed by adding the edges to infinity to close the two-edge path. In the K4 case its three nonzero row vectors are the three 4-cycles on the four vertices (one checks the opposite-edge label description above). Thus each 4-subset A has a plane W_A whose three nonzero vectors are exactly its three 4-cycles.

For distinct A,B, there are nonzero vectors a∈W_A,b∈W_B with a+b in some W_C iff |A∩B|=3. Necessity: XOR of two 4-edge sets has 4 edges only when they share two edges, requiring three common vertices. Sufficiency: choose the same two-edge path on the common triple, with middle vertex t; there is one cycle in each 4-set containing that path. Their symmetric difference is a 4-cycle on C=A∪B\{t}. More precisely these are the ONLY such sums: for each of the three possible t there is one unique ordered pair of cycle vectors giving the resulting W_C. This also records the individual cycle inside each plane.

It follows that the induced permutations of rank-two planes preserve the Johnson graph J(N,4), adjacency intersection three, together with this triple-plane sum relation.

For completeness, the automorphism group of this marked family is S_N. For N=5 the graph is complete on the complementary singletons. For N>=6 maximal cliques of the Johnson graph are the stars (4-sets containing a given 3-set) and tops (4-sets inside a given 5-set): two adjacent 4-sets share a triple, and any common neighbor either contains that triple or lies within their union; if a clique contains a neighbor of each exclusive type these cannot be adjacent. Stars have size N−3, tops size5. If N≠8 their sizes distinguish them. If N=8, the graph of maximal cliques joined when their intersection has size two is the connected bipartite incidence graph between stars and tops (3-set⊂5-set); an automorphism preserves the two types or swaps all of them. Complementing 4-sets swaps types. In every type-preserving case the star incidences recover the 3-sets with their Johnson adjacency (intersection size one of the corresponding stars). Moreover each 4-set's included four 3-sets is a top and maps to a top. Iterating this star/top reconstruction on 3-sets and then 2-sets, with the tops already marked by the previous larger sets, recovers individual vertices. Hence the only graph automorphisms are vertex permutations, plus possible complementation at N=8.

The marked triple-plane relation excludes this last complement exception: if W_C contains the sum for A,B, then C=A∪B\{t}, t∈A∩B. Its complementary C^c contains t and is not even contained in A^c∪B^c, so it cannot support a sum in the complementary pair. Thus any induced plane action is an honest vertex permutation even at the exceptional middle layer N=8.

## 4. Exact kernel and splitting

Compose the affine stabilizer with a reanchoring vertex permutation to fix every plane label. Its dual action must fix every 4-cycle vector: for any A choose a B with three vertices in A and one outside (N>=5). The three possible partner planes C above distinguish the three individual nonzero vectors of W_A. Since the plane labels are fixed and each pair of vectors giving C is unique, each cycle is fixed.

The 4-cycles span the even-coordinate-weight subspace in anchored dual coordinates. Indeed the cycles through infinity give e_f+e_g for every two incident edges f,g of K_n; the line graph is connected, and these pair sums generate every even vector. All 4-cycles lie in this subspace. Its annihilator in V is precisely span J.

Consequently the primal linear part fixing all planes is I+J phi, with phi any linear functional. It is invertible exactly when phi(J)=0. These shears preserve T because they send each mask either to itself or its converse. An extra translation preserving T is exactly 0 or J: any mixed flip pattern has a triangle with one or two flipped edges, and some total order becomes cyclic on that triangle. This gives the whole kernel and its elementary abelian order 2^m.

Finally S_N acts genuinely by relabeling the full switched orientation then making infinity a source again. A transitive n-vertex order with infinity first represents a cyclic order on N vertices; reanchoring rotates the cut of this cyclic order, preserving T. The action induces the natural vertex permutation on dual cycles and hence on the 4-subset planes. It is faithful there, so splits the extension. This completes the classification.

## Relation to S6 and tournament count

The ten-dimensional five-vertex register has this ordinary hidden S6 action, with the additional 1024 converse shears/translations. It is not an implementation of an outer S6 automorphism: the marked rank-two planes are indexed by the complementary pairs of the six vertices, i.e. the usual edge action; the reconstruction identifies the actual vertex stars, not a second arbitrary action. The unavoidable distinction between genuine hidden-anchor changes and all-count preservation remains: the normal converse kernel preserves all H, while reanchoring generally need not. The full H-preserving affine subgroup can also be classified.

## 5. Exact full Hamilton-count stabilizer

**Corollary.** For n>=4 the full affine stabilizer of the numerical count H is precisely (C_2)^m ⋊ S_n, with S_n the ordinary relabelings fixing infinity. Its order at n=5 is 2^10·5!=122880.

Every converse shear preserves all H (reversing a Hamilton path is a bijection in the converse), as does every ordinary vertex relabeling. Any H-preserver must preserve the set H=1, hence belongs to the group just classified. Its quotient in S_(n+1) contains the point stabilizer S_n, which is maximal: any subgroup containing S_n and moving infinity acts transitively and has size at least (n+1)n!, the whole S_(n+1). It suffices to exhibit one reanchoring not preserving H.

Take the directed triangle 0→1→2→0 followed by a transitive tail t_1→...→t_(n−3), with every triangle vertex dominating every tail vertex. H=3, since all triangle vertices must precede the tail, which has only one Hamilton path. In the full carrier put infinity first. Reanchor at 0 by switching the two incoming vertices {infinity,2}; remove 0. The resulting n-tournament contains the directed Hamilton cycle
   1→t_1→...→t_(n−3)→infinity→2→1.
All displayed orientations follow from the two-vertex cut, and its n cyclic rotations are distinct Hamilton paths. Thus H>=n>3. This excludes the larger quotient, completing the exact classification. It also shows the hidden anchor can create strong connectivity from a nonstrong tournament, without any change to the transitive-set stabilizer.
