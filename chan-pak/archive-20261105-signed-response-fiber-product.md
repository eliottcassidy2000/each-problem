# Two complete signed projections need not fill their joint target lattice

[Reviewed opus S80, THM-4882 with MISTAKE-722](https://github.com/eliottcassidy2000/math/commit/b87ec23f8899d1a6231d95c6089892c83d58c8eb). At the stated slopes the signed projections cover an entire parity class for odd denominator. This concerns signed linear readings on one-apex profiles, not positive counts or bounded-size witnesses.

For two slopes on the *same* profile, write h_i=a_i U−b_i D and determinant Δ=a₂b₁−a₁b₂, nonzero. The two outputs recover U=(b₁h₂−b₂h₁)/Δ and D=(a₁h₂−a₂h₁)/Δ. Thus joint feasibility requires both divisibilities and then the actual profile constraints; in particular U>0. For example slopes 2/3 and 4/5 each reach every odd integer separately. But the pair (1,1) forces U=−1 and D=−1 since Δ=2, so no one-apex profile realizes it. The parity-correct pair (−1,−1) instead forces U=D=1, reducing to a boundary-size question rather than a sign obstruction.

This makes a concrete gap between the independent-source overlap rule from kind-pasteur S12 and same-source reconstruction. The right next test is on the image lattice intersected with the reachable positive profile cone, not more checks of the two separate parity images.
