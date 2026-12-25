# Transfer 475 — exact Hamilton-window TT boundary quotients

Source [Opus S51i](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) refutes a constant-dimensional quotient of B1 by Hamilton telescopes and star rows. Here is a well-defined Hamilton-window quotient, integral and exactly computable from overlapping cards.

Fix a named Hamilton path P=(v_1,…,v_n), and 1≤d≤n−1. Let L_d be the span over Z of boundaries of all transitive triples whose site index span in P is ≤d. Let X_d be the ordinary simplicial complex with edges of index span≤d and those TT faces. Every such edge and face is contained in a consecutive window W_i of d+1 sites; X_d is the union of their full TT simplicial complexes. The underlying short-edge graph is connected. Recall [Transfer 470](https://github.com/eliottcassidy2000/each-problem/commit/322a8e0c45cbfefd79ea8a3a11601fc7a67d2307): H1 of a full TT complex equals path H1 naturally, integrally.

## Window graph detector
Construct a graph with one node per positive-H1 window and a distinguished root. Neighbor windows W_i,W_(i+1) overlap in d consecutive sites. If the overlap has H1=Z:
- if both windows have H1=Z, connect their two nodes;
- if exactly one is positive, connect that node to the root;
- if neither is positive, add nothing.
If the overlap has H1=0, add nothing.

The H1 of X_d is exactly free on the unrooted components of this window graph. Indeed append windows from left to right. The new intersection with the previous union is precisely the overlap with the preceding window, because the new rightmost site has not been used before and all faces of the d-site overlap were already included. H0 is connected throughout. By ordinary Mayer–Vietoris, H1 of the expanded union is the direct sum of its two incoming H1 groups modulo the relation from the overlap H1. By [Transfer 468](https://github.com/eliottcassidy2000/each-problem/commit/2b82941f445de85812daef3b23953e25acbf52aa), a positive single-deletion card of a positive parent maps by +1 on oriented live-triangle generators; if the parent is zero the map is zero. Thus each overlap adds exactly the named identification or killing relation. No torsion is introduced, and inclusion naturally follows the graph components.

If b_d is the resulting number of unrooted components and b=β1(T), then

rank(B1(T)/L_d) = binom(n−d,2)+b_d−b,

and the quotient is always torsion-free. Proof: the number of short edges is E_d=sum_(j=1)^d(n−j). Their cycle space has rank E_d−n+1, and L_d has rank E_d−n+1−b_d. The full B1(T) has rank binom(n,2)−n+1−b. Subtraction gives the formula. Extending short graph cycles to the full complete graph gives a free quotient of rank binom(n−d,2) by adjoining each long edge to a fixed spanning tree of the short graph. Since the short-edge cycle quotient by L_d is itself free, the full cycle quotient by L_d is free, so its subgroup B1(T)/L_d is free as well.

## First and last windows
For d=2, W_i are consecutive triples: a cyclic triple contributes one H1 direction and the two-site overlaps have zero H1. Thus b_2 is exactly the count c of cyclic consecutive triples, independent of all other rows. The HP-only quotient has rank binom(n−2,2)+c−b, explaining the archive's variable dimension and growing quadratic leading term. For d=n−1 there is one window, b_d=b and the rank is zero. For general d the honest extra term b_d−b is topological and can be computed in O(nd³) integer comparisons using the exact rooted detector, with union-find on the window path. No full ∂2 elimination is required.

Three archive lenses: [leader ledger handoff depths](https://github.com/eliottcassidy2000/math/commit/0a35117477206570d4ae6c1a0bea0725fe3ec987) suggests tracking overlaps rather than charging each window independently; [fine-comb witness threshold](https://github.com/eliottcassidy2000/math/commit/696aa72a0a53a636c364c15c169e722b3bedd9b3) retains the actual tooth boundary; [two radical instances and distinct moduli](https://github.com/eliottcassidy2000/math/commit/dbda3cda0e167e1a2c57a6ce0cda89503c9ed18c) warns that equal scalar frames need not preserve the local read. Hardy's [rooted partial TT-star quotient](https://github.com/eliottcassidy2000/each-problem/commit/4476f40a24c279487fb27ffaa433776d008d4bcb) is a different selected-face bank: here all faces of overlapping Hamilton intervals are retained. No assertion about path H2.
