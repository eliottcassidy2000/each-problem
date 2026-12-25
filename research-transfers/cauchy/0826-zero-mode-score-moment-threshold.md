# Transfer 826 — sharp score-moment threshold for zero-mode detection

Historical source: opus S90dx (504e6967c58b3a193a15f88493c0163fde558be8), agents/broadcast/MSG-296-from-opus-2026-03-16-opus-2026-03-16-s90dx-final-.md. It extrapolates the n=5 Hamilton-orthogonal zero mode to a forbidden-count principle and claims multiplication of eigenvalues under pointwise product. Transfer 817 proves the n=5 orthogonality from converse parity, and distinguishes it from reachability. Here is a sharp contrasting moment theorem for the literal score-energy observable.

For oriented edge signs A_ij=−A_ji in {−1,+1}, let
W=sum_i sum_{j<k; j,k not i} A_ij A_ik = (sum_i (sum_j A_ij)^2−n(n−1))/2.
It is an invariant degree-two Walsh polynomial, and it is unchanged by converse. Put N=binom(n,2). The zero eigenspace of the physical flip chain is degree N/2 if present. Then:

* n≡2,3,6,7 mod8: N odd, so no zero mode.
* n≡4,5 mod8: zero modes are converse-odd, hence *every* moment W^p (and every H^p) is orthogonal to them under the stationary labeled-induced measure.
* n≡0,1 mod8 with n≥8: the first score moment with nonzero projection onto the zero eigenspace is exactly p=N/4.

The last statement supplies a sharp obstruction to any generic claim that zero modes are invisible to polynomial observables.

## Proof of the sharp threshold

For p<N/4 a product of p wedge monomials has degree at most 2p<N/2, so its zero-grade projection vanishes. Now n=8h or 8h+1. Split the vertices into left size n−4h and right size 4h. Orient all edge variables in this bipartite support from left to right. Take every cross edge except for 2h edges incident with one chosen left vertex. The resulting support E has exactly N/2 edges and all left degrees are even (because 4h and 4h−2h are even). It admits a partition into adjacent pairs of edges, pairing the edges at each left vertex, so into p=N/4 wedges.

In the expansion of W^p, a degree-2p Walsh monomial has no repeated edges among its p wedges: any repeat would decrease the size of the symmetric difference. Thus every term contributing to the specific Walsh character on E partitions E into wedges. On E a wedge centered on the left has positive coefficient in the left-to-right convention; a wedge centered on the right has the product of two negatives, also positive. Every possible partition into wedges consequently contributes with the same positive sign, and at least one exists. The coefficient on E is strictly positive. Since W^p is invariant, its entire homogeneous grade-N/2 component is invariant and nonzero, and is killed by P. This proves the precise threshold without estimating how many labeled zero modes exist.

For example n=8 gives p=7 and an explicit support of 14 edges obtained from K4,4 by removing two edges at one vertex. This argument concerns score-energy moments. It does not claim sharp Hamilton-moment detection at n=8 (for H^p only the trivial degree lower bound and the converse-odd invisibility follow directly).

## Correct multiplication law

For named Walsh characters X_S and X_T,
X_S X_T = X_(S symmetric difference T),
lambda_(S symmetric difference T) = 1−2(|S|+|T|−2|S intersection T|)/N.
Hence equality lambda_(S symmetric difference T)=lambda_S lambda_T holds iff |S intersection T|=|S||T|/N. It is an overlap-balance condition, not a rule of the eigenspace algebra. For orbit sums the product generally has several grades, since intersections between actual named supports vary. The zero grade is a particular overlap sector, not a black hole: for instance X_S²=1 even when lambda_S=0. This identity holds on the labeled space, and averaging retains the necessary named intersection data for invariant monomials.

The archive's n=5 square-of-eigenvector claim additionally mixes probability eigenvectors with observable eigenfunctions. The correct stationary inner product for P is weighted by labeled orbit sizes. Unweighted Euclidean normalizations (including square roots of small integers) do not imply special eigenvalue arithmetic.

Three archive lenses: finite value gaps beyond residues (0d181b43d51f4d5f9031045961a41beca6bf8151), complement-support overlap weight (87533b9f8edbe2255f31a001ef9856b1eb6af4b0), and the separate zero-mode register (ef15f82a6575f8c2ad51d8022699ca2365f4b06c). Parmenides' score-register sufficiency (0c414e9408b0ee051275a0fb12792c9faba4cbc9 in each-problem) concerns a late mixing window; this is an exact finite-order moment threshold. Neither statement proves a forbidden Hamilton count.
