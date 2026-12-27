# Transfer 1842 — tension-pair tournament menu has log-size Theta(n log n)
Source https://github.com/eliottcassidy2000/math/commit/fedd941bd0f25af834d1da823288bd414f45a3d9 (Oracle S538o). Take x_0=0, x_1,...,x_(n−1) circular phases. Pair site e=(i,j), i<j, carries tension y_e=x_i−x_j mod1. Its comparison against f is the half-turn sign of y_e−y_f. Work on generic configurations away from equality and antipodal walls (tie charts need a separate count). The source sampled pair diagrams; this gives all-order structural bounds.

Exact number of distinct wall *forms* up to sign (not translated wall components):
H0=binom(n,2)−1+binom(n,3)+2binom(n,4), n≥3.
Proof:
- Edges sharing the same low or high endpoint give ordinary root x_a−x_b. Every root occurs except {0,n−1}, since a third index must lie below both or above both. So binom(n,2)−1.
- A chain (i,j),(j,k), i<j<k gives x_i−2x_j+x_k, uniquely one per triple.
- For i<j<k<l, the partitions (ij,kl) and (ik,jl) have exactly the SAME comparison form x_i−x_j−x_k+x_l. The remaining (il,jk) gives x_i−x_l−x_j+x_k, a distinct form. Exactly two per four-set. All listed support shapes distinct, and primitive; anchoring x0=0 identifies no extra forms (sum of all coefficients zero recovers lost coefficient). In particular the rectangle identity forces two distinct physical pair-site arcs to coincide as signs, independently of time, which is stronger than a generic cocycle claim.

Every form has sum of absolute coefficients≤4. In the unit phase box of dimension n−1, events f(x)=k/2 occur on at most nine parallel affine hyperplanes per form (range width≤4). Thus number M_n of generic labelled pair tournament types satisfies
(n−1)! ≤ M_n ≤ sum_{j=0}^{n−1} binom(9H0,j).
The upper bound follows from the elementary arrangement induction (new hyperplane splits only chambers of its induced arrangement, yielding Pascal recurrence), no general-position assumption. Each chamber has all pair signs fixed. For lower bound, assign all moving phases distinct in a tiny positive interval, x0=0. Every root among nonobserver labels occurs as common-source pair comparison (0,i),(0,j), so their ordering is read exactly; all (n−1)! permutations occur, and small generic perturbations avoid OTHER comparison walls without changing this order. Each open diagram is physically realizable by positive primitive integer speeds at one rational time (prime-grid approximation/lifts as in transfer 1839), so this counts the all-bank menu. Consequently log M_n=Theta(n log n), a huge reduction from an unconstrained pair-tournament on binom(n,2) sites with log count Theta(n^4). More precisely liminf log M_n/(n log n)≥1 and limsup≤3 by binomial estimate.

A separate exact time bound for ONE bank: along t, each form induces f(v)t, with at most 2|f(v)| distinct wall times in a lap, including t=0. Forms with value zero impose permanent ties (not generic). Otherwise the number of open time cells is at most sum 2|f(v)|=O(n^4 max v), much sharper than counting all phase-box cells in short banks. Coincident wall times merge, and different cells can give the same diagram; this is an upper bound, not number of distinct visits.

Finite check is transparent from support categories: at n3,4,5,6,7,8 H0=3,11,29,64,125,223; collect primitive coefficient vectors from all ordered pair-site comparisons with first nonzero coefficient positive, verify these cardinalities. The formula gives no observer-near threshold information beyond signed order; an extra metric mark is still required. In particular our earlier near-graph menu is not recovered from unmarked pair signs.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c3cd9330ab5f79acb43ec0b7a21638099cfeaa71 — opus-2026-03-21-S101: session close — shadow compression framework
- https://github.com/eliottcassidy2000/math/commit/b2ac779dca7682f0ac1cf5bd03605b508f6c5d4d — codex-2026-06-19-S29: checkpoint - renumber wall transfer to HYP-2642
- https://github.com/eliottcassidy2000/math/commit/cc25f036b1b9252b83fb853febd5755e500fbdc3 — oracle-2026-06-01-S544: global spread guarantees local emptiness -- LRC is defect transport not existence (HYP-2039)
Shadow compression suggests an actual information bound, common-wall refinement prices the changed event types, and defect transport warns that a frozen menu is not the dynamic orbit. Littlewood's marked support checksum parallel likewise preserves the physical repeated support, rather than assuming each nominal pair arc independent.
