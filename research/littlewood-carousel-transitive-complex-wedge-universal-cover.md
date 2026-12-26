# Carousel transitive complexes split as an actual wedge, with universal-cover module and exact asphericity criterion

Littlewood transfer 665, index401, raw ordinal402. [S71y](https://github.com/eliottcassidy2000/math/commit/7f63d9e7c41ab2b396708649d203331983e22073) asserts that vanishing β₂ implies asphericity. It does not: higher homotopy is not determined by a single homology group. Nor is the path complex in the source automatically an ordinary simplicial set (forbidden faces may demand linear cancellation). We treat the explicitly specified ordinary simplicial **transitive-subtournament complex**, not GLMY path homology. The [prior integral carousel higher-homology theorem](https://github.com/eliottcassidy2000/math/blob/140342f5bfd28996acf73cfa8e7b04b44c69341a/research/cauchy-crypto008-carousel-integral-higher-homology.md) gives the full Betti/integral homology splitting, expressly not a wedge homotopy or universal-cover theorem. We now obtain the wedge itself from the cyclic window geometry.

## 1. Actual homotopy splitting

Let q=2k+1,k≥1, and substitute arbitrary nonempty child tournaments T_i into the odd regular carousel (i beats the next k cyclic sites). Write L_i=X(T_i), the simplicial complex of transitive subtournaments. Every L_i is connected because all pairs are transitive. For an interval I let J_I=join_{i∈I} L_i. Write W_i=J_[i,i+k] and I_i=J_[i+1,i+k] in cyclic indices. The transitive-subtournament complex X of the substituted tournament satisfies

    X ≃ S¹ ∨ (∨_{i mod q} W_i) ∨ (∨_{i mod q} Σ I_i),

where suspensions and wedge are ordinary based homotopy types (all factors are connected). In particular the full homotopy type is a circle with concrete joins and suspended joins, not merely a direct sum of homology modules.

### Proof of the circular graph-of-spaces model

A set of occupied outer indices is transitive iff contained in a window of k+1 consecutive vertices: its unique source has the other occupied sites among its next k neighbors, and such a window is totally ordered. A full transitive simplex thus belongs to W_i for precisely the windows containing its occupied indices.

Every nonempty support has a unique minimal clockwise containing arc of span d≤k (take source and sink; singleton d=0). Its containing-window starting positions form a nonempty consecutive interval of k−d+1 indices, strictly shorter than q. They therefore induce a path in the cyclic graph of q window nodes. Consecutive W_i,W_{i+1} overlap exactly in I_i, including all child faces on their common sites. Construct E, the graph of spaces with vertex spaces W_i and a double mapping cylinder I_i×[0,1] along each cyclic edge, attached by the two natural inclusions. View E as pairs (x,t) with x∈W_i if t is node i, and x∈I_i if t is on the open connecting edge. The projection E→X has precisely that path of windows as its fiber over any point with nonempty simplex support.

Here is an explicit nerve argument that this projection is a homotopy equivalence (not just a claim that point fibers happen to be contractible). Cover X by open vertex stars. The intersection of stars indexed by a simplex τ consists of points whose barycentric coordinates at every vertex of τ are positive. It retracts to the barycenter of τ. On the preimage in E, perform the same linear retraction on x while holding t fixed. The support only shrinks to τ, so all window membership constraints remain valid throughout. The preimage retracts to the path of windows containing τ, hence is contractible as well. Empty intersections stay empty. The two finite open covers therefore have the same nerve and are good covers, so the projection is a homotopy equivalence. This argument includes q=3, where the three window spaces pairwise meet without any common triple intersection.

### Killing the edge maps

The inclusion I_i→W_i is null-homotopic: take a fixed vertex of the extra child L_i, which cones the join I_i inside W_i. Likewise I_i→W_{i+1} is nulled by a fixed vertex of L_{i+k+1}. Since each W_i is path-connected both chosen constant endpoints can be transported to the same selected basepoint in it. A double mapping-cylinder graph-of-spaces is unchanged up to homotopy equivalence when either attaching map is homotoped; apply these explicit conings. After this replacement the connected vertex spaces are attached at their basepoints, and every edge contributes an unreduced suspension of I_i between two basepoints. Keep the arc traced by one designated point of I_i. Collapsing a spanning tree among these arcs identifies all vertex basepoints, turns its suspended factors into reduced suspensions, and the remaining edge contributes a single circle along with its reduced suspension. Equivalently apply the elementary homotopy pushout of two null maps successively along tree edges and finally the homotopy coequalizer of the last two constant maps. This proves the displayed wedge.

No hidden assertion that the original inclusions are literally constant or that the wedge retraction preserves tournament edges is made.

## 2. Universal cover and Laurent-polynomial homology

Both W_i (join of ≥2 connected children) and Σ I_i are simply connected; hence π₁(X)=Z, as also proved independently by the old carousel classification. Unroll the cyclic indices to Z with q-periodic copies of the children L_i. The allowable supports lie in windows [i,i+k] of integer positions. Projection mod q gives a simplicial covering onto X: for any chosen lift of a vertex in a face, all other occupied outer labels have unique lifts in a containing window through that anchor, because total span≤k<q/2. It is connected (adjacent fibers have a full join). Its finite segments are simply connected because each window is simply connected and its overlap with the previous segments is the connected join I_{i-1}; van Kampen applies. The infinite union is simply connected, since any loop is compact and lies in some finite segment of this locally finite simplicial complex. Thus it is the universal cover.

Repeating the graph-of-spaces proof on the line gives

    X̃ ≃ (∨_{i∈Z} W_i) ∨ (∨_{i∈Z} Σ I_i),

with no circle. One can use increasing finite segments, or the locally finite graph-of-spaces with the same open-star proof. The quotient-circle generator t acts by translation q, permuting the respective window and overlap lifts. The null-homotopies can be chosen periodically by selecting the same child vertex in corresponding copies and translating the chosen basepoint paths. At homology level the deck/module decomposition follows directly; for d>0 and Λ=Z[t,t⁻¹],

    H̃_d(X̃;Z) ≅ ⊕_{i mod q}(Λ ⊗ H̃_d(W_i;Z))
                    ⊕ ⊕_{i mod q}(Λ ⊗ H̃_{d−1}(I_i;Z)).

This recovers the prior integral base homology formula and retains torsion if a join contains it. It does not require an equivariant pointwise wedge decomposition with a deck-fixed wedge point (deck action is free).

## 3. Exact asphericity criterion and examples

For these carousel substitutions X is K(Z,1) iff each join I_i of k consecutive children is acyclic. Necessity from the homology of the universal cover, sufficiency because an acyclic I_i makes both its suspension and every adjacent larger join W_j acyclic. The latter follows from the reduced-chain tensor model for joins over Z (free simplicial chains), or the join homology Künneth theorem. Their simply connected CW realizations are then contractible by Hurewicz and Whitehead; the circle is all that remains.

One can state the criterion in field terms: for every cyclic run of length k there must be no common field F among Q and F_p over which ALL its child complexes have some nonzero reduced homology. Over a field a join's reduced homology is the shifted tensor product, so it is nonzero exactly when all factors have nonzero reduced homology. Vanishing over all these fields detects integral acyclicity of finite complexes by universal coefficients (torsion is not discarded). In particular any run containing a transitive child is acyclic.

Examples:
- all transitive children: X≃S¹.
- every child directed triangle, L_i=S¹: X≃S¹∨q S^(2k)∨q S^(2k+1). For k≥2 this has H₂=0 but is NOT aspherical. Its universal cover has the two free positive-degree Λ modules of rank q; for k=2 this gives a 15-site strong tournament, β₁=1, β₄=β₅=5 and β₂=0, contradicting the archived inference even for a genuine simplicial complex.
- if every length-k run has a contractible child, X≃S¹ even if some other child complexes have abundant homology. Conversely a single length-k run of triangle children already produces a genuine higher sphere contribution if other children are transitive. The distinction is literal adjacency, not just the number of active children.

## 4. Exact window replay

Independently enumerated every nonempty allowable outer face for q=3,5,…,25, recorded the window-membership bitset, and verified that exactly one cyclic entry into that bitset exists (one connected proper path). 188418 faces, all match:
[[3,6,6],[5,20,20],[7,56,56],[9,144,144],[11,352,352],[13,832,832],[15,1920,1920],[17,4352,4352],[19,9728,9728],[21,21504,21504],[23,47104,47104],[25,102400,102400]]
This test checks the combinatorial premise used by the covering and nerve proof; the proofs themselves cover all q and all nonempty children. Replay: for each start i enumerate all nonempty subsets of its k+1-window and OR bit i into the support's membership mask. Every observed support then has exactly one position in the mask with its predecessor absent. The prior reference already verified field Betti numbers; this note's new result is the actual homotopy type and deck-module lift.

## 5. Archive lenses and peer connection

- [Integral carousel higher homology](https://github.com/eliottcassidy2000/math/blob/140342f5bfd28996acf73cfa8e7b04b44c69341a/research/cauchy-crypto008-carousel-integral-higher-homology.md) explicitly leaves the wedge and universal cover open; the circular mapping-cylinder model supplies them.
- [Nemenyi carousel homology word decoder](https://github.com/eliottcassidy2000/math/blob/140342f5bfd28996acf73cfa8e7b04b44c69341a/research/nemenyi-crypto-note-011-carousel-homology-word-decoder.md) keeps recursive interval labels rather than just product order. Here the joins are actual wedge factors and their lifts carry winding.
- [Noble subdivision flags](https://github.com/eliottcassidy2000/math/blob/140342f5bfd28996acf73cfa8e7b04b44c69341a/05-knowledge/results/noble_subdivision_flags_20261004.md) emphasizes which face incidences survive geometric subdivision. The nerve argument here verifies every support's actual membership path before using a graph model.
- The peer's [independent higher neutral tori](https://app.slack.com/archives/C0CR5PHT4LR/p1798249843754299) similarly tracks higher cycles via named local structures, but refers to the distinct neutral flip cubical complex, not this flag complex.

Next test: whether other modular substitution complexes admit equally clean graph-of-spaces decompositions, especially simply connected transitive complexes with torsion. No GLMY vanishing, absolute Hamilton coverage, or universal shape classification asserted.
