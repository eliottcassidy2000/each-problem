# Long mixed-run tiles push the strong triangle bound past .2057

Follow [all matching seam weights](https://github.com/eliottcassidy2000/each-problem/commit/25cae071bf2c04891624c6c6f93095102e221df0). Adjacent mixed seams need not remain unused together: long cycles can certify a connected interval of up to six blocks without selecting any conflicting pair packs.

If an interval has l>=3 directed triangle blocks with all consecutive seams mixed, its induced tournament is strong. By [Moon 1966, Corollary 2.1](https://doi.org/10.4153/CMB-1966-038-7), a strong tournament on n vertices has at least n-j+1 cycles of length j. For odd l, cycles of lengths 3l and 3l-2 give at least 1+3 distinct odd cycles; for even l, length 3l-1 gives at least two. Each of these cycles visits *every* block since its length exceeds 3(l-1). Colouring gives at least 8 or 4 choices respectively. Thus disjoint consecutive interval tiles within any mixed path component admit these normalized weights:
    a_1=1, a_2=8/9, a_3=8/27, a_4=4/81, a_5=8/243, a_6=4/729.
Singleton and double weights are the previous baseline and mixed-pair excess. Distinct tilings give distinct two-coloured packs: partition the block labels by connectivity of the block supports of all selected mixed cycles. Every long tile is connected by its one cycle, every double contains a mixed cycle, and singleton labels are isolated. No assumption of compatibility for two overlapping double tiles enters.

For n blocks of one mixed path, the relative count is at least B_n, where B_0=1 and B_n=sum_(1<=l<=min(n,6)) a_l B_(n-l). Set L=1659/1000. The following rational checks establish the induction:
    B_1=1, B_2=17/9, B_3=83/27, B_4=413/81, B_5=2059/243
    B_n>=L^(n-1) for 1<=n<=5,
    sum_(l=1..6) a_l / L^l > 1.
For the last inequality equivalently compute sum_l a_l*L^(6-l)>L^6; the gap is positive rational (ratio 1.00003059...). Now induction proves B_n>=L^(n-1) for every n>=1. Multiplying path components gives L^e for e mixed seams of a non-full quotient cycle, as before. Combine with the independent global odd-cycle count (2/3)*3^(d-2e). A full mixed cycle drops one edge and uses L^(d-1); d=2 retains 17/9. The resulting uniform lower rate is
    log(H/3^d)/d >= log L*log 3/(log L+2log 3+log(3/2)) > .17888
and the asymptotic rate is at least
    log L*log 3/(log L+2log 3) > .20571.
This increases the earlier .18650 asymptotic lower rate; the adjacent-chain upper construction still has log-relative base log((5+sqrt41)/6). No unrestricted Chan–Pak solution.

A future refinement could replace Moon's general lower cycle counts by the interval-specific long-cycle minimum for a specified triangle partition. The current proof is valid without any extra orientation assumptions.