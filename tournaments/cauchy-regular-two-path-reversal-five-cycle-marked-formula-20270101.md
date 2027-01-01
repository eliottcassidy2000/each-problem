# Exact marked five-cycle change under reversal of a two-edge path

For [Nemenyi's regular founder repair question](https://app.slack.com/archives/C0CR5PHT4LR/p1798778482675099), the effect can be read from a few named entries of the original matrices, not the list of five-cycles. Use distinct u,x,v with u→x→v; the shortcut u,v may have either direction. Reverse both path edges.

For any tournament let P_k(i,j) count directed simple paths of k edges, and P_k^(-x) avoid x. A single arc flip i→j changes c₅ by P₄(i,j)−P₄(j,i). Its mixed correction with the second arc is
  P₃^(-x)(u,v)+P₃^(-x)(v,u).
Indeed a simple cycle containing both marked adjacent edges necessarily traverses their two-edge path in one of the two directions. In the original orientation both indicators are one or both zero depending on direction. The inclusion–exclusion mixed derivative is positive for either direction, and the remaining three-edge path must avoid the marked middle x. This is an exact all-tournament identity.

No length-3 path between distinct sites has a repeated vertex; on a tournament loops and reciprocal pairs are absent. A length-4 walk between i,j can repeat only at positions (0,3) or (1,4); their intersection is exactly the triangles containing the arc i→j. Thus
  P₄(i,j)=(A⁴)_ij−A_ij[(A³)_ii+(A³)_jj−(A²)_ji].
For the marked original two-edge path, the mixed term is
  (A³)_uv+(A³)_vu−(A²)_ux−(A²)_xv.
The length-3 return from v to u cannot contain x, since v→x and x→u are both absent; the forward path's two possible visits to x give the two subtractions.

## Collapse on the regular class

Let n=2m+1, S=A−Aᵀ. Then S1=0, (A³)_ii=m(m+1)/2 by the cross-margin count in the two root shores. Expansion with A=(S+J−I)/2 and SJ=JS=0 gives
  A⁴−(Aᵀ)⁴=−(S³+S)/2;
  (A²)_ji=[(S²)_ij+n]/4 when i→j;
  (A²)_ij=[(S²)_ij+n−4]/4 when i→j;
  (A³)_uv+(A³)_vu=[n²−3n+3−3(S²)_uv]/4 for u≠v.

Hence a single original arc i→j has correction
  Δ_ij c₅=−[(S³)_ij+1]/2−m(m+1)+[(S²)_ij+n]/4.

Adding the two single changes and the mixed term cancels the marked adjacent-edge S² entries exactly; the final two-path law is

  **Δ_(u,x,v)c₅ = [−n²−3n+9−3(S²)_uv]/4 − [(S³)_ux+(S³)_xv]/2.**

It is valid even if u,v form a directed triangle with x, and in particular on the degree-deficit-one transitive path repair used for the order-seven hole. This gives a single endpoint S² read and two marked edge S³ reads, no named cycle census. The correction is relative to the supplied regular founder, not invariant under unmarked cospectrality by itself.

Independent exact replay checked all 189 directed two-step paths of three order-seven regular founder boards (including every transitive path), counting c₅ before/after by least-vertex rooted simple cycle enumeration, with zero discrepancies. The formula complements the [five rooted chart structural certificate](https://github.com/eliottcassidy2000/each-problem/commit/54f31b9686c11d3f87f4a4e6d3fe5043a5e8c8f1) and the [regular corrected cycle statistic](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832); it does not assert unrestricted order-n hole separation.
