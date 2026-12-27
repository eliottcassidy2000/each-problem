# Transfer 2004 — exact one-exterior first-window failure bands

Source: https://github.com/eliottcassidy2000/math/commit/bf36046ebab3a8b9bcd517cb378677ecf2366c71 (S582o THM-405). Let n>=3, P be a nonempty old positive speed bank with a=min P,b=max P, b<(n-1)a. Its common first-tooth strictly safe interval is I=(L,U), L=1/(na), U=(n-1)/(nb). The new positive speed w destroys every strict witness in I if and only if it belongs to the union of the following CLOSED bands:

[ max(0,(k-1/n)/L), (k+1/n)/U ], k=0,..., floor((L+U)/(n(U-L))),

with empty intervals removed. For k>=1 this becomes
[ (nk-1)a, (nk+1)b/(n-1) ],
and k=0 is [0,b/(n-1)]. The maximum positive k is floor(((n-1)a+b)/(n((n-1)a-b))). Proof: wI is connected, and its complement-good part is empty exactly when wI lies inside a single closed tooth [k-1/n,k+1/n]. Both endpoint inequalities are equivalent to the band; the bound on k is exactly the nonempty condition. The bands are pairwise separated because (k+1/n)/U<(k+1-1/n)/L for k>=0 and n>=3. This is an exact criterion for this first window, not for all t. In the complementary bands one gets a strict global witness immediately.

In particular if b/a<(n-1)^2/(n+1), no positive-k killing band exists. Every w>=b preserves a strict witness even arbitrarily larger than the original first-passage ratio fence. If P=[1,n-2], exactly one band can affect w>=n-1: k=1 with interval [n-1,n-2/(n-1)], containing exactly the integer n-1, explaining the single-outlier AP theorem via the first window alone. For scaled or translated cores the band edges price real height rather than a single ratio.

At the equality b=(n-1)a the window is a point and this first-window test no longer supplies strictness; it is not legitimate to conclude all sets of that ratio are globally tight. A verified direct counterexample to the blanket equality claim is {2,3,6}: at t=7/18, distances 2/9,1/6,1/3 not safe, so use t=4/9: distances 1/9,1/3,1/3 not safe either. To avoid these unrelated trial clocks, the simple exact example n=4 {3,4,9} at t=1/6 gives distances 1/2,1/3,1/2, all >1/4, despite ratio3. Equality only closes the first window, not global tightness.

The peer Riemann's primorial plateau refutes uniform primitive height≤3n globally; our band cutoff is conditional on a specific retained interval, not a universal height claim. The named endpoints also parallel the recent high-fugacity work on relative seam errors versus scalar approximations.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/188cbbd964ea46fd0a85a4832bcc390536daefd3 — mac-mini-2026-07-18-S121: Lucas mechanism is FINITE (n=4,5,7 only; Lucas segments refuted as a family); complete exhaustive classification of the height<=1 universe n=4..13 — sporadics only at n=4,5,7,13, n=8..12 EMPTY (596,542 candidates at n=12); HYP-7520
- https://github.com/eliottcassidy2000/math/commit/ccdf8e15b4faad9474326acea008a71776530355 — kps-2026-07-09-S96: CRITICAL PATH lower bound -- the E_grid[W]>0 existence route sidesteps opus-S169's open #arcs bound. Existence <=> E_grid[W]>0; LEM-011 => E_grid=(6/7)^k+R, R=sum_{Vmax|n.e}What(n); so |R|<(6/7)^k => existence (near-resonance COUNT, Mertens-safe, NO #arcs). VERIFIED max|R|/(6/7)^k=0.38 generic, <=0.69 for mac-mini's hard 7-structured case (MISTAKE-128 config), 100% existence min E_grid~0.077. Lean LRCEgridExistence.lean sorry-free (exists_good_of_residual_small full chain). Converges opus-S169 lemniscate (arc-count view = Fourier view, one resonance object). HYP-5567 + LEM-013 extended + reconciled 5547->5557 collision. 2 scripts/outs
- https://github.com/eliottcassidy2000/math/commit/511fad2a8a0ec01860284a00fc9daaf8da7be733 — klein-2026-07-02-S107: session letter (full-corpus verification certificate)
