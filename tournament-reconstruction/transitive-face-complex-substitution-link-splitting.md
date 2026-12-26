# Transitive-face substitutions split by links

Let F(T) be the simplicial complex of transitive vertex subsets of a tournament, including the empty face. This is the complex appearing in the [phase independence realization](https://github.com/eliottcassidy2000/each-problem/commit/45d60eec3cdab8fe8b77569734a367fda69089b6) when the pair arrows form a tournament. It is different from regular path homology.

Let K=F(S) for a skeleton S and X_i=F(B_i) for nonempty replacement tournaments. Then F(S[B_i]) is exactly the polyhedral join K(X_i): take the union of *_(i∈σ) X_i over σ∈K. Indeed a transitive face restricts to transitive faces in each fiber, and its used names must be transitive in S because one representative from each gives an induced copy of that name set. Conversely order the used fibers by their transitive order and the vertices of each fiber by its transitive order. This argument works on every labeled deletion card, with empty fibers omitted.

## Homotopy splitting and a sharp example

For one vertex v of a simplicial complex Y, write L=link_Y(v). Replace v by a pointed nonempty complex X with basepoint p, and identify the old v with p. The resulting complex is the union of Y and X*L along p*L. The latter is a contractible subcomplex, also when L has only its empty face. Collapsing that subcomplex gives a homotopy equivalent pushout; hence
```
Y(v←X) ≃ Y ∨ (X*link_Y(v)),
```
with wedge based in the component of v. Joining with the empty-face complex means X, not the topological join with an empty realization. In particular this is an actual homotopy splitting, not just a rank equality.

Iterate using the link of a not-yet-replaced vertex: it is the corresponding substitution into the original link. This also gives a noncanonical full wedge decomposition for connected K:
```
K(X_i) ≃ K ∨ ∨_(∅≠σ∈K) (link_K(σ) * *_(i∈σ) X_i).
```
One way to see the induction including disconnected links: use the one-vertex splitting as a sequence of wedge attachments at points in their own components. After joining with the newly inserted nonempty X, each such attachment splits off as its join with X; its intersection with the preceding join is the cone {attachment point}*X, hence contractible. When the linked complex is nonempty the main join is path connected, so the resulting wedge summands can be moved to a common basepoint. If the linked complex has only the empty face there are no earlier attachments, and the new summand is X. At each step a term is indexed by the face of already replaced vertices used in the old link, together with v; each nonempty face appears once, at its last replacement. For disconnected K the wedges are grouped componentwise. This splitting depends on basepoint choices and is not asserted natural under unbased deletions.

For a tournament skeleton with at least two vertices, K has all edges. Each X_i is path connected, and each singleton link of K has a vertex. Thus every summand other than K is simply connected (the join of a path-connected complex with a nonempty complex is simply connected; a term with |σ|>=2 already joins two connected module complexes). The projection therefore induces a π₁ isomorphism: it kills the joined summands, and the chosen representatives of the modules give a section. In contrast F(C₃[C₃,1,1]) ≃ S¹∨S². Its two cones over the inner triangle boundary form S²; the edge between their two tips creates S¹. Thus even H₂ can see a module that the skeleton and π₁ completely miss.

## Based integral chain law

Choose p_i in each X_i and let D_i be its augmented chain complex with the contractible summand {p_i→empty} removed. In degree zero use the basis v−p_i for v≠p_i; retain all positive chain degrees. The tensor basis on K(X_i) then distinguishes three choices per fiber: empty, p_i, or D_i. The active set σ of D_i fibers is preserved by the differential; the remaining p_j generate exactly the link of σ. With the join orientation signs, the associated chain complex is the **direct sum** over faces σ of
```
( ⊗_(i∈σ) D_i ) ⊗ Ĉ_*(link_K σ) [|σ|].
```
The bracket shifts chain degree upward by |σ|; Ĉ includes degree −1 on the empty face. This proves the integral decomposition directly and is natural for based inclusions preserving the selected p_i, even when the outer link changes by deletion. Over a field it yields the degree-by-degree link Künneth formula. On an arbitrary unbased deletion the initial functorial polyhedral-join identity remains the safe statement.

This complements the [peer's projection theorem in integral path H₁](https://github.com/eliottcassidy2000/each-problem/commit/020b267b805652c04420754201c92a7fd5335197) and the [substituted Hamilton deck](https://github.com/eliottcassidy2000/each-problem/commit/d8d3306475adf3fed4d7eeb3804d3798f8c7b947): this is a third observer with a separate higher-dimensional obstruction, not an unrestricted Lonely Runner result.

### Archive connections
- [Marked-path square holonomy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9100-L9109): an apparently complete scalar quotient can lose a two-dimensional read, as the module's suspended circle does here.
- [Pairwise avoidance and first order-three break](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44270-L44282): all edges are available in a tournament complex, but triangles (which can be forbidden) still decide its π₁.
- [Two adjacent threshold slots](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58920-L58930): basepoint and link are separate named inputs; remembering only the size of the local replacement does not suffice.
