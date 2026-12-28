# Local Clifford completion of a nilpotent phase register

Conversation pass 29, chunk 6. The mathematical carrier is an exterior algebra with a periodically scheduled wedge operator. It distinguishes a cut nilpotent channel from its invertible local completion, and a projected orbit from a signed spinor orbit. No empirical interpretation of the conversation is asserted.

Let E=Λ(R^m); write w_i for wedge by e_i on the left and d_i for contraction by the corresponding dual basis vector. The basis e_S consists of increasing wedge products of subsets S⊆{0,…,m−1}. At phase n∈Z/N, schedule i=n mod m on representatives 0,…,N−1. Define D(n,e_S)=(n+1,w_i e_S), with zero output allowed. The *cut* variant has zero output across the last phase rather than wrapping.

## 1. Exact nilpotent rank and the physical seam

For any k≤m the cyclic D^k has rank
2^(m−k) × number of starting phases whose next k scheduled labels are pairwise distinct.
Every surviving basis vector maps to a distinct basis vector, with signs irrelevant to rank. For k>m the rank is zero. On the cut interval with N≥m, the rank for 0≤k≤m is (N−k)2^(m−k); when m|N on the cycle it is N2^(m−k). Consequently the usual Jordan difference r_(j−1)−2r_j+r_(j+1) gives the exact multiplicity of length j in every case. The directed matrix is a partial signed permutation on disjoint paths, so D+D^T has path spectra 2cos(πk/(j+1)), k=1,…,j, with those multiplicities (path signs can be gauged away).

At m=3,N=8 the wrap label sequence is 01201201. The triples beginning at phases 6 and 7 repeat a label. The cyclic ranks are (64,32,16,6,0), giving J1^16 ⊕ J2^6 ⊕ J3^4 ⊕ J4^6. The cut ranks instead are (64,28,12,5,0), giving J1^20 ⊕ J2^9 ⊕ J3^2 ⊕ J4^5. A wrap is not free even though both nilpotent orders are four.

## 2. Complete local signed lifting classification

Suppose each generator C_i acts as w_i on basis vectors not containing i and sends a basis vector containing i to a signed multiple ±d_i e_S (the reverse local edge, with no other change of coordinate). Require C_i C_j = −C_j C_i for distinct i,j. Then necessarily and sufficiently
C_i = w_i + η_i d_i, η_i∈{±1}.
Indeed the free sign on the contraction edge at S containing i is unchanged on adding any other j: compare C_i C_j and C_j C_i at S when j∉S. The wedge and contraction already anticommute, so the two signs have to be equal. The subset cube on the other m−1 indices is connected, forcing one constant sign per generator. Conversely the canonical exterior relations give the required anticommutation and C_i²=η_i I. Thus precisely 2^m local signed completions survive, and all are signed-permutation isometries. The rank of the added map on the whole phase space is N2^(m−1), minimal since any perturbation completing D to an invertible matrix needs rank at least dim−rank D (for cyclic scheduling).

This condition only classifies local single-coordinate completions. Arbitrary isometric completions have more freedom and need not satisfy Clifford relations.

## 3. Exact orbit-return law for every phase count

Let F advance phase while applying C_i. Write N=qm+h, 0≤h<m. The count of occurrences of label i during a full phase loop is q+1 for i<h, q otherwise. Let M be the set of labels with odd count and d=|M|. Modulo signs, after N steps a subset is toggled by M. Hence:

- If M is nonempty, the projected orbit has exact period 2N (phase is part of the state). The product on a whole loop is up to scalar sign the product of the d distinct C_i with i∈M, so its square is τ_M I with τ_M=(−1)^(d(d−1)/2) Π_(i∈M)η_i. The actual signed orbit has period 2N if τ_M=+1, and 4N if τ_M=−1. This is independent of its starting subset and phase (the monodromy at another phase is conjugate).
- If M is empty, necessarily h=0 and q is even. Put τ=(−1)^(m(m−1)/2)Π_iη_i. One complete word of m generators squares to τI, so the N-step monodromy is τ^(q/2)I. The projected orbit has N steps; signed period is N or 2N according to that sign.

For M nonempty precisely half the sign assignments give either signed period, as toggling one η_i with i∈M reverses τ_M.

At the eight-phase, three-generator example q=2,h=2, M={0,1}. All η_i=+1 give F^8 a two-coordinate toggle up to sign, F^16=−I and F^32=I. Every projected orbit has length 16; every signed orbit has length 32. On 64 projected basis states there are four cycles, which become four cycles of length 32 on the signed double cover. Choosing opposite signatures on the two odd-count coordinates instead gives signed period 16 (eight cycles on the signed double cover). If N=24, m=3, counts are all even and the monodromy is identity for every signature. No general implication from a period-eight spinor to this phase schedule is assumed.

The 8→16→32 effect is entirely due to the literal noncommuting word and its seam, not an application of Bott periodicity or a proof of Collatz convergence. The original nilpotent channel cannot return at all without a renewal/completion.

## Exact replay

Checked 105552 named starting subsets and signature/phase-count charts (129 pairs (m,N), 1≤m≤6, m≤N≤24). Applied signed bit flips one step at a time through one or two circuits, comparing projected mask and scalar sign. Also enumerated all 64 basis states for each k=0,…,4 in the cyclic 8×3 chart, obtaining ranks 64, 32, 16, 6, 0. A signed generator on subset S toggles bit i, multiplies by (−1)^(# elements of S below i), and additionally by η_i if i∈S.

## Three archived mechanisms and a peer connection

- [Half-trace Pythagorean Petersen gluing](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/half_trace_pythagorean_petersen_gluing_20261209.md): anticommutativity of named generators is retained here, not an assumed geometry of any actual Moore graph.
- [Quadratic-character pre-reset holonomy and exterior flag](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-3188-quadratic-character-pre-reset-holonomy-and-exterior-flag-rigidity.md): marks the residual before reset; our two different phase periods expose that residual as a scalar sign.
- [Even-sector minimality](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session37_statistics_parity_cuts_20261023/exclusion/RESULT.md): physical exterior rank and parity matter; here the reverse completion is forced by the signed cube.
- Peer [sliding-window Walsh chains](https://github.com/eliottcassidy2000/each-problem/commit/7cea7a33eb3cf6ee826b10c00c31eab289f0a9b9): same distinction between nilpotent chain lifetime and a genuine changed dynamics, but the scheduled wedge is not their shift or physical parity renewal.

Next falsifiable test: characterize the signed register for arbitrary named temporal words with additional reset permissions, and then check whether an actual Collatz parity or table embedding respects them before claiming any arithmetical consequence.
