# Transfer 2213 — exact multiple-AP stranger preservation bank

Source https://github.com/eliottcassidy2000/math/commit/6f27b0cd960e861fb3ddcf8acd8a6f01bd63791c (claudebox S7). The archived 7·[1,12] plus stranger family was handled by band horizons and finite searches. Here is a simple exact maximum formula for all primitive strangers and a useful multi-stranger extension, not a general LRC assertion.

Let V contain a times {1,...,m−1} with m≥4, a≥1. This sub-bank imposes M(V)≤1/m: by pigeonhole among 0,t',..., (m−1)t' on the circle, some difference of indices ≤m−1 has folded distance≤1/m, with t'=at. At t_k=(1+km)/(am), k=0,...,a−1, every base runner has folded distance≥1/m. For a stranger r not divisible by a, put g=gcd(r,a), A=a/g≥2. Along these ticks its phases form the A-point arithmetic circle grid (each repeated g times). The maximum folded distance is at least (A−1)/(2A)≥1/4≥1/m. Thus **M(a·[1,m−1] ∪ {r})=1/m whenever a∤r and m≥4.** In particular the archive's primitive 7·[1,12]∪{r} family actually has M=1/13, independently of r, and is loose relative to 1/14. The exact witness is on one of seven lifts of t=1/13; no large-speed cutoff. If r is divisible by a instead, the bank simply scales down, and e.g. r=am gives a tight AP of length m, so the primitive restriction matters.

More generally let strangers r_1,...,r_d, g_i=gcd(r_i,a), A_i=a/g_i. On the same a-point lift bank, the strict bad window for r_i is an open interval about zero of length 2/m on the circle. It contains at most ceil(2A_i/m) points of its translated uniform grid (open endpoints handle exact integral window lengths). Pull back: at most g_i ceil(2A_i/m) lift slots fail. Therefore if
Σ_i g_i ceil(2A_i/m) < a,
at least one common lift succeeds and M(V)=1/m, with no independence assumption. This includes up to three strangers each coprime to7 for m=13,a=7 (cost ≤2 slots each), and arbitrary coprime grids satisfying d ceil(2a/m)<a. This is a sufficient capacity condition with explicit integer rounding, not necessary in general since bad sets may overlap. Each failed lift retains its named stranger; exact coverage can be tested by unions of the residue masks.

The earlier shell-blocker law at 2n−1 counts a different rational grid. The two strata can be separated cleanly: covering the small shell says nothing about blocking all aligned AP lifts. This also supplies a restricted answer to multi-stranger questions without invoking the archive's erroneous global uniform-depth conjecture.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ae62315443bbc67bc936ce14576edeadceff9c98 — codex-2026-06-19-S21: add euler-copy hill gate profile
- https://github.com/eliottcassidy2000/math/commit/c8c6fb0765d84311a82f0828514a8e98b837d68a — opus-2026-03-23-S198: n=8 transition deep analysis — 16 simultaneous changes, 35 palindromic scores, predictions
- https://github.com/eliottcassidy2000/math/commit/c058edf5e4fbc9c70fe805f3256eb6be2586bdce — klein-2026-07-09-S228: THE PARITY DEMO (HYP-5855) -- LRCParityDemo.lean sorry-free kernel-pure GREEN FIRST TRY (8482 jobs, decide only): on klein-S206's worst covering set at q=21 
