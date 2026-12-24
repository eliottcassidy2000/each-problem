# S6091 — partial cycle-cover correlation recovers overlapping matching rows

**Proved at all even orders.** Let P,Q be any perfect matchings on n labelled vertices, allowed to overlap. Let μ have r_j cycles of even length j≥4, the cycles of their symmetric difference, and m=Σj r_j (the number of active vertices). Set r=Σr_j. Plant a uniform permutation of type λ, allowing singleton fixed points but no 2-cycles, orient its nontrivial cycles, and orient every unplanted edge independently fairly. If λ has a_j cycles of length j, then
E_λ(p_P p_Q)= ε · 2^r/(n)_m · ∏_j j^(r_j) (a_j)_(r_j).
Here (x)_k is the falling factorial; ε is the product of the reference signs along the even cycles of the symmetric difference, independent of their traversal directions. This extends the archived disjoint two-row test to every possible overlap. In particular the nonzero support detects μ as the unique smallest planted nontrivial cycle partition able to see this statistic, when arbitrary singleton counts are allowed. It does not locate the active cycles or the canceled common edges.

Source: [November 22 cycle-type correspondence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_switching_divided_powers_20261122/LATIN-CYCLE-TYPE.md).

## Proof

Every common edge cancels in p_P p_Q, leaving precisely the even cycles of P△Q. If any active edge is not planted, its fair independent sign makes the mean zero conditional on the planted permutation. If all are planted, each active vertex already has its two distinct planted cycle neighbors specified; each entire active undirected cycle must thus be one planted cycle, with two possible directions. Every fitting orientation contributes the same sign ε because lengths even. After choosing the active cycles' directions, permutations on the n−m unused labels have the residual type λ−μ. There are (n−m)!/z_(λ−μ) such permutations (or zero when there are not enough cycles of any required length). Divide 2^r times that count by n!/z_λ, giving the stated product. The formula includes identical rows (m=r=0, mean one). A fixed point is just an unplanted vertex; by permitting it we avoid artificially making a pair with only two inactive vertices invisible to all ordinary full cycle-cover probes.

## A weighted multitype probe

Let allowed lengths j≠2 have nonnegative weights w_j and set Z_n=Σ_(permutations without 2-cycles) ∏_(cycles c) w_|c|. Draw the planted permutation with probability proportional to its weight (assume Z_n>0). Then
E(p_Pp_Q)=ε·2^r · (∏ w_j^(r_j)) · Z_(n−m)/Z_n.
This follows by the identical cancellation and residual counting, now weighted. For all strictly positive weights, multiplying the correlation by Z_n/Z_(n−m) exposes a monomial in the cycle weights, recovering the full type if m is known. Taking logarithmic derivatives of that monomial gives the r_j. Unlike an equal-weight signal, this retains each separate cycle-length multiplicity. This is a deliberately controlled probe, not a polynomial identity for unweighted tournaments.

## Replay

Fixed the natural perfect matching P on eight vertices; enumerated all 105 Q, and all 24,465 permutations without 2-cycles, in 11 conjugacy types. For each type and Q, the exact signed sum agreed with the formula (1,155 comparisons). To reproduce, compute the symmetric difference mask and its alternating-cycle lengths; for each permutation with no 2-cycle, form mask/sign of its nontrivial directed cycles, sum signed contributions only when all active mask edges are planted. Compare with the integer residual-type count.

Three archive hooks: Latin two-symbol reflection, fixed-shore cycle-cover type, and middle Berggren branch's all-seed chamber. [Heraclitus's all-center local multiplicity](https://github.com/eliottcassidy2000/absolute-shtuka/commit/b8254d22e3e4b0d7d24ef2c1fe341b7aad05ec5a) likewise separates monodromy from a factorial collision register; our quotient of z-weights counts residual cycle types exactly, including unplanted singleton labels. This is a finite combinatorial observer and not an identification with shtuka fibre degrees or a proof of Chan–Pak.
