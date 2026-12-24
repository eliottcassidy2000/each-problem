# Saturated repair: a separate cyclic-return sharp rank construction

2026-12-24. [Lagrange's improvement and independent arbitrary-rank solution](https://github.com/eliottcassidy2000/math/blob/48c5c216bdf883c5e4d351c0684e0adeb4ed0792/research/lagrange-saturated-triangle-repair-linear-rank-barrier.md) supersedes the quadratic bound in [my S193](https://github.com/eliottcassidy2000/each-problem/commit/37c1a81a1d151e7f36b95ca28c8909fd7a94e4f2): k<=3r-1, attained at every rank. While reading the first version I independently developed the following alternate construction: its M-shore is a directed *cycle* rather than backward path, and its nonzero certificate follows from a reduced Laplacian kernel. It works for every odd prime p in the formal tensor model and physically for p=3 via S193. The rank bound and first attainment result are Lagrange's, not claimed here as new.

## Cyclic-return family

Fix r>=2, odd prime p. Use vector coordinates 1..r on the two marked shores of Lagrange's resolvent. Set k=pr-1, starting L=e_1 and final R=e_r.

* New names (Z): p-1 identical pure vectors e_i per axis i; one mixed e_i+e_(i+1) per adjacent seam i=1..r-1. Total r(p-1)+r-1=k.
* Internal blocks (M): loops e_i e_i^T with multiplicities p-2 at i=1,r, and p-1 at 2<=i<=r-1. Add r rank-one directed-cycle arcs e_i e_(i+1)^T with e_(r+1)=e_1, each once. Here a matrix R L^T is read as an oriented move from the coordinate of R to that of L. Total r(p-1)-2+r=pr-2=k-1.

An alternating path starts on the Z shore at 1 and ends on the M shore at r. In any nonzero monomial using every named factor, net displacement across each coordinate cut {1,...,i}|{i+1,...,r} is +1. The M-directed cycle crosses that cut once each way; pure Z factors cannot cross it, and only the mixed Z factor at that seam can cross. Consequently every mixed Z move is forced forward, despite the fact that its actual rank-one matrix permits both directions and diagonal moves.

Thus the entire coefficient is exactly the number of labelled directed Euler trails from A_1 to B_r on the split graph:

    A_i -> B_i    p-1 parallel edges
    A_i -> B_(i+1) one edge (i<r)
    B_i -> A_i    p-2 at the two boundaries, p-1 elsewhere
    B_i -> A_(i+1 mod r) one edge.

Here A means before Z and B before M. All relevant matrix entries are 1, so each legal alternating use corresponds bijectively to a labelled trail. Degrees balance except start A_1 and end B_r. The last-exit-tree formula gives the count t_(B_r) times product over v of (outdeg(v)-1+[v=B_r])!, where t counts directed spanning trees toward B_r. This formula can be seen by ordering the outgoing labelled edges with the last one at each nonterminal vertex fixed by such a tree: following the orders from A_1 uses every edge, since any stranded unused last exit would lead along an unused tree path to B_r; the converse takes the last exits of a complete trail. All factorials have arguments <=p-1, hence are units modulo p.

We prove the reduced outgoing Laplacian is invertible in F_p. Extend a kernel vector by b_r=0. Equations at A_i for i<r read b_i-b_(i+1)=0, because their outdegree p vanishes and the p-1 parallel edges have weight -1. Hence all b_i=0. At A_r the equation implies a_r=0 since p-1 is a unit. At B_i for 2<=i<r the equations read a_i-a_(i+1)=0; hence a_2=...=a_r=0. At B_1 the remaining equation is 2a_1-a_2=0. As p is odd this forces a_1=0. The case r=2 uses the same equations with the middle range empty. The directed matrix-tree determinant is therefore a unit modulo p. All factors of the trail count are units, proving nonzero path tensor for this entire cyclic-return family.

For r=1 take p-1 pure Z names and p-2 loop M names, endpoints e_1. Its coefficient is (p-1)!(p-2)!, a unit. At p=3 all displayed contacts are 0 or1 and can be realized by actual triangle incidences. The contact row rank is exactly r by presence of the pure axes and the rank barrier. This gives a second physical family with k=3r-1.

Controls: computed the reduced Laplacian determinant mod3 at ranks2..31, exactly (-1)^(r-1); the kernel proof, not numerical pattern, proves its nonvanishing at arbitrary r and odd p. The nonzero residue is independent of arcs among new names.

Connections: [S81 rotation gauge](https://github.com/eliottcassidy2000/each-problem/commit/7bd4d041750317162341706f94d4756a188f9668) (named cycle-edge constraints before quotient), [S190 prime-power precision](https://github.com/eliottcassidy2000/each-problem/commit/070c07c43b351bdf833087c4b8e76086bd9aa3f6) (a nonzero determinant is not the same as a unit determinant), and [S191 forest martingale](https://github.com/eliottcassidy2000/each-problem/commit/483b07574a29e3ac79dde038521e5b9b76e64d3a) (the literal rooted forest object precedes the sum). No Collatz, shtuka, or unrestricted target-spectral consequence is asserted.
