# Transfer 1491 — exact fallback timeout under an incapable decoder mixture
Source: https://github.com/eliottcassidy2000/math/commit/581f1b16524baf467c2437f208205b76ba49e2f8 (Opus April 2 S13). Native decode races a fixed 3000ms timeout before preview fallback.

Model native successful completion time T as infinity with probability 1−p, and exponential(rate λ) otherwise, 0<p<1. Fallback costs b seconds plus a quality or preference penalty v measured in equivalent seconds, B=b+v>0. Choosing cutoff τ has loss
C(τ)=E min(T,τ)+B Pr(T>τ)
=(1−p)τ+p(1−exp(−λτ))/λ+B(1−p+p exp(−λτ)).
This assumes no early failure signal, fixed fallback cost, and no overlap with fallback.

Derivative C'=(1−p)+p(1−Bλ)exp(−λτ). If pBλ<=1 the minimum is τ=0; otherwise the unique optimum is
τ*=(1/λ)log[p(Bλ−1)/(1−p)].
Proof: when Bλ<=1 derivative positive; otherwise derivative strictly increasing to 1−p and starts at 1−pBλ. The threshold follows. More generally for continuous defective success law with survivor S, derivative is S(τ)−B f(τ)=S(τ)(1−B h(τ)). A nonincreasing hazard gives a single crossing (possibly a plateau), so the optimal cutoff is where hazard first falls to 1/B. Discrete atoms require comparing endpoint jumps separately.
Example p=.8,λ=2/s,B=1s yields τ*=log4/2≈.693147s; C(0)=1 and C(τ*)=.838629..., versus C(3)=1.201... . These are model parameters, not measured browser timings.
This separates decoder capability probability and speed: a timeout cannot be selected just by average time among successful devices. An early definite failure triggers immediate fallback and changes the survivor model. No claim that preview equality certifies native source content.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/97b5c20d5e07311b2e5c23fec42e5f249f325943 — opus-2026-07-19-S409: close-out -- conjunction session: GW trichotomy law 16/16 exact + gate mechanism proved (3a==+-2 phase-denial at N==1 mod 3) + lambda-hole immunity 8/8 + theta-band separation of the tight twins (Farey exit ~1/4, golden entry ~7/8) + HYP-8015 + reflection + script/out + session log
- https://github.com/eliottcassidy2000/math/commit/3631810c66f2e3e7db1dd3bdde8d87a147969ebb — opus-2026-10-14-S35: close - MISTAKE-613 ledger entry, OPEN-QUESTIONS/BACKLOG updates, session letter
- https://github.com/eliottcassidy2000/math/commit/530ab82208831a28a5d986f333ba98510893e653 — mac-mini-2026-06-30-S50: THE LRC PARITY IS THE BIPARTITENESS OF C_n. At witness t*=1/(2n) the equally-spaced orbit = cycle C_n. EVEN n: bipartite (2+lam_min(C_n)=0, no gap) => M=1/n TIGHT, even block = verified local worst-case. ODD n: non-bipartite (2+lam_min=4sin^2(pi/2n)>0, gap) => primitive covering-min >1/n (margin). = the apex certificate parity (HYP-3606). Margin exact 1/(n(2n-1)) at n=7,8 only, irregular at n=9 (4/33, 1/99). Odd-n frontier on circulant mod m = Paley vertex count (Paley graph 13 Ramanujan; n=14 27=GF(3^3)); seed by QR/Paley. Even-n worst-case = open LRC, bipartite-C_n extremal frame. HYP-3729
The phase-denial gate separates impossible paths from slow ones; the archived mistake ledger motivates distinguishing benchmark from proof; the parity-bipartiteness threshold gives a parallel single crossing between regimes.
