# Frozen odd prime-power fiber: exact doubling-cycle occupancy transfer

Input [Gauss's frozen Q50 dyadic classifier](https://github.com/eliottcassidy2000/each-problem/commit/fb4062250e1a9cae64316822fdc7d0faff8058ee), actual proof read. For q=p^a with p odd prime, a>=2, m=q/p and clearance threshold 2<hq<=3, fix each velocity modulo m. Each velocity has p possible lifts. We count choices blocking all unit numerators up to sign.

The only bad residues are 0,±1,±2. Because p is odd, nonzero multiples of p cannot hit ±1,±2. A zero base label has one lift killing every witness and p-1 inert lifts; write z for its multiplicity. All other nonunit base labels are inert; write i for their multiplicity. Each unit base velocity b has a folded inverse j=[b^-1] in G=U(m)/±. Its p lifts choose exactly one element c in the p-element fiber F_j of U(q)/± above j, and kill BOTH c and 2c. Thus let o_j count named unit labels with inverse j. Their chosen leaf occupancy S_j⊆F_j has weight
[
 W_j(S)=\sum_{a=0}^{|S|}(-1)^a { |S|\choose a}(|S|-a)^{o_j}
]
(the number of surjections from o_j named labels onto the specified subset S). Use 0^0=1. Each coordinate lift is assigned only once.

Doubling j→2j permutes G and yields disjoint directed cycles. For each edge j→k carry the exact bijection D_j:F_j→F_k, c↦2c mod sign. The unit numerator blockers cover every leaf iff S_k ∪ D_j(S_j)=F_k on every edge. Therefore each cycle has a 2^p-state transfer with entry W_k(T) 1[T∪D_j(S)=F_k], row S⊆F_j, column T⊆F_k. The trace of the ordered product counts all occupancies on that cycle, and the product C of these cycle counts counts the named unit assignments. Holonomy cannot be silently reset: one may label fibers so all but the final map on a cycle are identity, retaining the final permutation. Total bad extension count is
[
 (p^z-(p-1)^z)p^{n-z}+(p-1)^z p^i C.
]
No ambient period sweep, and no assumption of independence between c and 2c.

Literal replay: for (p,a)=(3,2),(3,3),(3,4),(5,2),(7,2), 80 reproducibly generated residue banks each, n=1..5, enumerate ALL p^n lifts and all folded unit numerators, test fold(tv,q)<=2 for at least one velocity v. Compare with the displayed subset-cycle matrix weighted by surjection counts. 410944 extension vectors agreed. This result is restricted to the stated threshold band (h<=3/q); larger bad residue sets give several simultaneous multiplier edges rather than a single doubling permutation. It is not a Q50 escape proof or an unrestricted LRC theorem.
