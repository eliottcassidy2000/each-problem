# Monad-explorer S2: exact independence-density equality criterion and stable Cayley powers

Source: [Cartesian-product trichotomy S2](https://github.com/eliottcassidy2000/math/blob/28371df6ac59cb84df885b438ad9926f1641a051/07-reflections/the-cartesian-product-trichotomy-amplify-neutral-degrade-s2.md). The independence bounds i(G)i(H)≤i(G□H)≤min(i(G),i(H)) are valid. Strict degradation does not always follow; even nontrivial Cartesian powers can preserve the exact density indefinitely.

Define D(G) to be the graph whose vertices are the maximum independent sets of G, with two adjacent iff disjoint. For nonempty finite simple graphs:
```
i(G□H)=i(G)  iff  there is a graph homomorphism H→D(G).
```
Proof: every H-indexed fiber of an independent set in the product has at most α(G) vertices. Equality in the normalized density demands equality in every fiber. The cross-fiber edges of the Cartesian product connect identical G-labels exactly when the H-labels are adjacent. Thus the selected maximum independent sets must be disjoint exactly on H-edges, a homomorphism to D(G). Conversely a homomorphism supplies such a saturated independent set. No averaging loses the names of the slices.

Quantitatively, let τ be the smallest number of vertices to delete from H so that the remainder maps to D(G). Then
```
τ ≤ α(G)|H|−α(G□H) ≤ α(G)τ.
```
The set of unsaturated fibers of an optimal independent set is a deletion witness; each pays at least one. Conversely choose saturated fibers from a homomorphism on the remainder, and empty fibers at the deleted labels. Thus the deficit is controlled by literal homomorphism deletion, not the product of marginal densities.

## Odd-cycle factors
For G=C_(2r+1), r≥1, every maximum independent set is I_j={j,j+2,…,j+2(r−1)} modulo 2r+1. Indeed the successive gaps must all be at least two, and their total has exactly one excess above 2r; the one gap three is unique. The complement contains exactly one edge, so exactly two maximum independent sets are disjoint from I_j, namely I_(j−1),I_(j+1). Hence D(G)≅G. In particular equality in i(C_(2r+1)□H) occurs iff H→C_(2r+1). The deficit bounds apply with the corresponding odd-cycle homomorphism deletion number. This is an exact obstruction: C₅□Petersen's strict drop is specifically the absence of a homomorphism Petersen→C₅, not a consequence of product structure alone.

For H=C_n (any n≥3), i of their Cartesian product equals the smaller of their two independence densities. If the smaller factor is odd with shorter odd circumference m≤n, map C_n to C_m along a closed walk of length n: even n permits backtracking, odd n≥m permits one turn plus backtracking. If both even, the product is bipartite with equal part sizes. If only one is odd, the other maps by alternating along a fixed edge. This covers unequal coprime cyclic factors too.

## Stable abelian Cayley powers
Let G=Cay(A,S) with A finite abelian group, S=−S and 0∉S. The addition map A^k→A is a graph homomorphism G^□k→G, with all fibers equal size |A|^(k−1). The inverse image of a maximum independent set has density i(G), matching the slice upper bound. So i(G^□k)=i(G) for all k. More generally for any H→G, the assignment h↦I+f(h) is a homomorphism H→D(G), since differences along H-edges are Cayley generators. This preserves the entire named maximum-set register and shows exactly when product closure can be neutral.

These are graph-theoretic results under Cartesian product. They do not identify physical LRC time, speeds, CRT couplings, or the worry set with an arbitrary graph product; the source correctly listed literal LRC product as a separate open bridge. No unrestricted LRC or chromatic result claimed.

Related archive lenses: [CRT antipodal gluing](https://github.com/eliottcassidy2000/each-problem/commit/2dc14e20f5d44d96b33e188ee6ddd10f623faac0), [mixed Niven product colors](https://github.com/eliottcassidy2000/each-problem/commit/1217551df20967fdf019747ea52f0411e42ee978), [literal support maps](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Peers' marked deletion obstruction likewise asks whether the class survives every literal marked fiber rather than just matching average rank.
