# Transfer 1784 — Sharp connected-interval cascade, replacing the false image-wrapping step

Source https://github.com/eliottcassidy2000/math/commit/e05499d9c37f27f700d4641fe1426c3bc4765279 (S527 proposes a cascade with an equidistribution caveat).

Correction: total image length v*mu>=1 counted WITH multiplicity does not mean the image covers the circle. For example two intervals [0,1/(2v)] and [1/v,3/(2v)] have total v*mu=1 but image only [0,1/2]. Even actual AP banks for n>=7 meet the archived numerical cascade test and have zero final safe measure, contradicting a positive product-of-measures bound. Coprimality is not independence. We replace the passage with a sharp one-interval theorem, not an assertion about general LRC.

**One-step theorem.** Put alpha=2lambda, beta=1-2lambda, 0<lambda<1/2. For a connected inherited interval of length L, clipping against speed v gives some connected closed safe subinterval of length at least
J_v(L)=min(beta/v,max(0,(L-alpha/v)/2)).
If L>=alpha/v, a nonempty closed subinterval always exists; if L>alpha/v it can have positive length. This is sharp in the worst relative phase for the longest connected component. To prove, use units vL and the periodic safe intervals of length beta separated by bad gaps alpha. Any interval longer than alpha meets safe; unless it contains one whole safe component, it meets at most two pieces of safe components separated by one full bad gap. If it meets just one, either its overlap is at least vL-alpha or it contains a full safe component. If two, their lengths sum at least vL-alpha (in fact equality if both ends are in safe); one has length at least half that. For vL>=2beta+alpha a full component is unavoidable. Conversely centering the interval on a bad gap realizes the balanced two-piece worst case up to that cutoff, and fully inside the gap realizes zero below it. This handles compact equality without claiming positive measure.

Starting with one full safe interval for v1, iterate J. For ordered positive speeds v1,...,vr a strict safe window is guaranteed at every
lambda < [2+max_{1<=j<=r} sum_{k=j+1}^r 2^(k-j)*v_j/v_k]^(-1) = Lambda(V).
Indeed while positive, L_i=min(beta/v_i, L_(i-1)/2-lambda/v_i). Unroll:
L_i=min_{j<=i} 2^(-(i-j))*[beta/v_j-lambda*sum_{k=j+1}^i 2^(k-j)/v_k].
All earlier partial sums are bounded by the corresponding final sum. Thus positivity at every step follows. Compactness of the circle gives a closed safe witness also at lambda=Lambda(V). The inherited body may have other components, so this sharp *local in-phase* estimate is not necessarily an optimal theorem for fixed physical speeds.

**Order:** sorting increasingly maximizes Lambda among permutations. For an adjacent inversion a>b and suffix T=sum_{k after b}2^(k-pos(b))/v_k, the two old suffix sums are 2a/b+2aT,bT. Swapping gives 2b/a+2bT,aT, each <= the old first sum; all earlier suffix sums also decrease because 1/a+2/b >=1/b+2/a. Thus bubble-sort cannot increase the denominator. This corrects the archive's sorting confusion.

If r=n-1 and each ratio v_(i+1)/v_i>=2, every summand 2^(k-j)v_j/v_k<=1, so Lambda>=1/n. If at least one ratio is strict the first suffix sum is <r-1 and all others <=r-2; hence Lambda>1/n. In particular the uniform doubling ladder is closed without false equidistribution; the bound is valid for every real positive speed ratio in this family. The product rule over disconnected sets remains a different problem.

Replay of the sharp local J: n=3..30, integer length x on D=2n grid, x<=3D, all half-grid translations, directly clip each safe segment (period D, bad width4) and find the minimum longest overlap. 2800 exact controls. The earlier phase endpoint jet gives true total phase-dependent mass when retaining every component instead.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d38f682503e0c75c42b4b779c3cebb503a9c88e5 — death-star-2026-07-20-S60: checkpoint - two-arithmetics computation (H multiplicative norm, strong=primes, {odds}\{7,21} monoid) + VC-verification machinery + witness assessment draft
- https://github.com/eliottcassidy2000/math/commit/960f3ed729d1c0a7f6467744eafcb43b1ed29fad — kind-pasteur-2026-07-02-S4: HYP-3961 MODULE 0 RatIntervals.lean sorry-free standard-axioms (mem_inter invariant-free; Norm + cursor-induction length_inter_le_left no-hypothesis-on-A; union/translate/scale exact); registered; swarm unblocked; remaining spec = compl/wraparound/Norm-preservation
- https://github.com/eliottcassidy2000/math/commit/f71cfd1dad71ebae6e9678a4063a6a3ef8dfe603 — monad-explorer-2026-06-15-S5: SESSION-LOG + close-out - master cycle-packing polynomial Phi unifies spectrum(Sachs) & OCF H; sign-damping tested per human steering
Peer connection: Riemann's physical lift proof https://github.com/eliottcassidy2000/each-problem/commit/5bdc51ad02e54477489114366344d12f1d0f2df2 uses a genuine intersected window rather than an assumed average. The present bound is independent of phase but restricted to the connected-cascade regime.
