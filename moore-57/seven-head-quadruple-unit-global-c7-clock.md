# Quadruple-seam extension: all unit seams preserve one cyclic seven-head clock

This follows from the [named Fano quadruple-seam classification](https://github.com/eliottcassidy2000/each-problem/commit/14c5a487a38110486037eba47f0f7e51b55dc6c9). Conditional on a seven-head equitable leaf component of cell row type (4,1,1). Each cell X has two sites in each of seven branches, one quadruple partner and two unit neighbors. Its *residual* permitted branch transitions for the unit edges are R_X=g_X+g_X^3, where g_X is one named seven-cycle permutation. At the quadruple partner Y, R_Y=R_X^t and hence g_Y=g_X^{-1}. We prove global branch-clock coherence, not existence/nonexistence of physical charts.

## Exact dichotomy for a unit seam

Let X--Z be a unit contact, physical perfect matching of the cells. Its interbranch matrix P has integer entries 0,1,2, row and column sums 2, support contained in R_X and transposed support in R_Z. The bipartite support graph of g_X+g_X^3 is a single alternating 14-cycle: following one permutation and reversing the other rotates by g_X^2, a seven-cycle. At each support vertex, incident P values sum to two, so the two values must alternate c and 2-c around this single cycle. There are exactly three possibilities:
- P=2g_X;
- P=2g_X^3;
- P=g_X+g_X^3.
In the first two, all seven branch pairs are coherent; in the last all fourteen are split. The other unit contact at X must be the exact complement 2R_X-P, since every remaining branch neighbor occurs once from each physical vertex. Therefore *both unit seams have the same mode at every cell*; the mode is constant along an entire unit cycle.

At a split seam P^t=R_Z=R_X^t; uniqueness of the generator in the unordered pair of permutation factors (g vs g³; 3²=2 mod7, not 1) gives g_Z=g_X^-1. Thus **every split-mode unit cycle is even**. The branch clock inverts at every step.

At a coherent seam, for some a,b∈{1,3}, g_X^a=P/2 and g_Z^b=P^t/2=g_X^{-a}. Since a,b are units mod7, g_X and g_Z generate the same cyclic subgroup of S_7. The split and quadruple edges also preserve that subgroup. By connectedness, **the entire (4,1,1) cell component is supported on one common named C7 branch clock**. This follows from local geometry, not from an assumed automorphism of the original graph. No assertion that the physical switches preserve a global C7 action is made.

Fix one generator g of that subgroup, and write g_X=g^{e_X}, e_X in F7*. For a coherent unit cycle of length l, orient it once; let a_i∈{1,3} record which branch permutation is used by the outgoing unit edge at i. Its incoming edge uses the other exponent b_i=4-a_i. Hence e_{i+1} b_{i+1}=-e_i a_i (mod7). Multiplying all l equations gives 1=(-1)^l 3^{2r-l}, r=#i with a_i=3. As 3 has order six and -1=3³, the necessary and sufficient arithmetic condition on these choices for a consistent branch clock is **l+r≡0 mod3** (choose any initial e, propagate uniquely). Quadruple pair constraints e_Y=-e_X remain additional.

This collapses the remaining branch-level gluing to six phase labels, one mode per unit cycle, and one choice bit per coherent cell. It does not test physical double-cover switches, nonoverlap of all two-step routes, or the fifty external branches. A future proof can search these named phases without choosing unrelated Fano incidence matrices at each quadruple seam. In particular odd (4,1,1) unit cycles are not globally excluded, only all-split ones.

Archive bridges: cyclic branch matchings, the prior odd triple-cycle split closure, and exact common residue clocks in Collatz; all are different marked-lift settings.
