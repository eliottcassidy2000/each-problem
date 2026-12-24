# S298: exact conductor of a renewable legal repair graph

Source [S298 finite legal repair geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/LATTICE.md). Its theorem asserts eventual coverage of a residue class for an already verified, guard-closed additive repair graph. Here is a sharp finite decoder for the last hole, not simply a bound from a chosen numerical-semigroup submonoid.

Let G be a strongly connected finite directed graph with N vertices, integer weights between 0 and M, and a seed v. Every edge represents a repeatable physical addition to the target, preserving the declared interface guards. Assume a positive closed walk at v of weight W; d is the gcd of directed cycle weights, hence d|W. For a terminal t, let q_t be any path weight from v to t. Build the finite residue graph on (u,r), r mod W, with edges (u,r)→(z,r+w) of cost w. Let A(t,r) be the shortest distance from (v,0), infinity if unreachable.

**Exact membership:** a nonnegative integer x is a terminal increment iff x≥A(t,x mod W). Necessity follows from the lifted walk. Sufficiency: take a minimizing walk and prepend (x−A)/W copies of the chosen closed walk at v. These are genuine legal repairs because the guards are closed, not merely congruence calculations.

**Exact cutoff:** reachable residues are exactly r≡q_t mod d. The archived cycle-gcd proof gives eventual coverage in this class; alternatively the reachable return residues form a subgroup of Z/W and the routed-cycle differences generate d. The largest missing nonnegative increment *in the permissible class* is
```
max_{r≡q_t (mod d)} (A(t,r)−W)
```
if this maximum is nonnegative; otherwise the class has no holes. All other classes are impossible, so no unconditional full cutoff unless d=1. This is a graph-valued Apéry set with a literal minimizing witness in each residue.

**Uniform bound:** only W/d residues at each vertex are reachable. A shortest walk can be chosen simple in the residue graph (remove nonnegative-cost repeated-state circuits). Thus A≤(NW/d−1)M and the largest admissible missing increment is ≤(NW/d−1)M−W. The bound is attained in the one-vertex two-loop example with coprime weights W and M>W: the residues first occur at jM, 0≤j<W, and last hole is (W−1)M−W. In particular the quadratic scale in the edge budget cannot be removed in general (choose W=M−1). Zero-cost cycles pose no issue. If different seed closed walks are available, each computes the same last hole, so the smallest positive W reduces the state count.

## Replay
All 728 positive complete directed three-vertex edge weightings with weights 0,1,2: shortest residue distances compared to direct forward reachability through height 80 including zero-cost closures. 176,904 Boolean comparisons. The ordinary two-loop case recovers the Frobenius formula explicitly.

## Three old roots and two current links
S298 THM-4739 Kirchhoff port ledgers distinguish actual closed path increments from telescoping scalar differences; THM-2230 planar Jacobian exact-target shear quotient distinguishes an invisible interface from a physical witness; S297 trimmed failure automata turn exact acceptance into a finite last-hole calculation. Cauchy's S282 finite numerical-semigroup digit gaps now admit an analogous residue shortest-path decoder if the physical bank can be made renewal-closed. Kaczynski's S221 thin congruence-complete crossing-matching gate is precisely a negative control: modular completeness is not repeatable additive closure. The R^kNR family in S298 is not itself such a closed additive graph. Chan–Pak remains open.
