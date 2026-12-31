# A quadratic raw-clock lower bound on typical balanced seven-adic rays

Extend the [physical balanced-address construction and raw dimension collapse](https://github.com/eliottcassidy2000/each-problem/commit/5bb19fba40e6452de86f88550b226f76244fa70b). No Plasma arrival estimate is used here; the bound is on all coherent lifts of a typical target, with no synchronized clocks, prescribed height intervals, fixed seed, or common odd frequency.

Give z=Σ d_i 7^i the equal independent digit law on d_i∈{−1,0,1}, and set D=log_7 3, C=max(2^(1+D),1+3^D), c*=log(3)/log(C)≈1.013031. For almost every z, every positive-integer inverse Collatz lift y_h≡z mod 7^h satisfies liminf t_h/h≥c*, where t_h≥1 is the number of shortcut steps from y_(h+1) to y_h. Hence the raw depth through level H has liminf relative to H² at least c*/2. The exceptional set does not depend on the choice of lift.

For a fixed binary parity word of length t with j odds, the affine equation is 3^j y_(h+1)=2^t y_h−B. Both endpoints agree with z mod 7^h, so (2^t−3^j)z≡B mod 7^h. Its nonzero scalar has valuation v≤log_7(max(2^t,3^j)). If v<h, the congruence is impossible or prescribes one class mod 7^(h−v), whose balanced measure is at most 3^(−h+v). This bound also holds when v≥h because then its right side is at least 1. Thus all words of length t have total possible mass at most
    3^(−h) Σ_j binom(t,j) max(2^t,3^j)^D
    ≤ 3^(−h) [(2^(1+D))^t+(1+3^D)^t].
The geometric sum for t≤ch with c<c* decays exponentially in h. Borel–Cantelli over h and then countably many c↑c* gives the claim, simultaneously over lifts. Summing the eventual linear step bound gives the quadratic cumulative lower bound.

There is also a Hausdorff bound in the native 7-adic metric. For c<1/log_7(3), the targets admitting t≤ch at infinitely many levels have dimension at most c·log_7(2)/(1−c·log_7(3)): for each h there are at most 2^(ch+1) words, each imposing one cylinder of depth at least h−ch log_7(3). This coarse dimension bound need not match the sharper measure cutoff. No optimal constant or global descent theorem is claimed.
