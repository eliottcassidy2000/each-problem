# March 5 S11: the correct rooted extension law for tiling classes

[Historical class analysis](https://github.com/eliottcassidy2000/math/blob/0d9376b78be7b9581444509d0615551f3757a67f/03-artifacts/drafts/tiling-class-structure.md) finds that summing vertex orbits at order n agrees with the unrooted count at order n+1 twice, then fails. There is an exact replacement: an existing vertex orbit is a mark on the current graph, whereas a new vertex chooses an entire subset of outgoing neighbors.

Let a(T) be the order of Aut(T), and b(g) the number of vertex orbits of g. The number R_(n+1) of isomorphism classes of tournaments on n+1 vertices with a distinguished vertex is exactly

    R_(n+1) = Σ_[T], |T|=n [ (1/a(T)) Σ_(g∈Aut(T)) 2^b(g) ].

Deleting the mark recovers T, and the extension data are its subset of vertices beaten by the mark. Mark-preserving isomorphisms act exactly by Aut(T) on this subset, and ordinary orbit counting gives the formula. On the other hand R_(n+1) is also Σ_[U], |U|=n+1 number of vertex orbits of Aut(U). Therefore

    R_(n+1)/(n+1) ≤ A000568(n+1) ≤ R_(n+1).

Equality on the left means every automorphism group at that order fixes its vertices individually; equality on the right means each class is vertex-transitive. The extension numbers do not coincide with the vertex-orbit count one order earlier; the accidental equalities in the old table compare different quantities.

**Marked refinement.** The rooted extensions above T with the new root of outdegree exactly d are

    [z^d] (1/a(T)) Σ_g ∏_(vertex cycles C of g)(1+z^|C|).

Deleting leaves the old graph; the polynomial remembers the new root's local score without enumerating all subsets. The involution taking the complement subset exchanges d and n−d in this fibre even when T is not self-converse. This complement is a change only at the named root and must not be confused with the full-tile complement or ordinary tournament converse. At n=3, the transitive base contributes (1+z)^3, and the triangle contributes 1+z+z²+z³; in total R₄=12, but there are only four unrooted classes.

This gives a rigorous replacement for the old vertex-orbit child guess and a small exact grammar for marked score distribution. It links the March Paley pair quotient, S333's functional-carrier Burnside formula, and the peer's two-insertion observable: a labelled neighborhood subset is the extension datum even when one scalar read cannot detect it.
