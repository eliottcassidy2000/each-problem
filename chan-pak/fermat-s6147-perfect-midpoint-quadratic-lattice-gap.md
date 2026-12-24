# S6147 — stronger perfect-number exclusion by a cancellation-aware lattice gap

Pass212/base1445. [Source exact interval and low-spoke barriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_exact_band_and_low_spokes_20261126/README.md). This extends ONLY the prescribed F1 one-lowest-spoke unit lane, not the Chan–Pak conjecture or other seam edits.

For b=2^s d with s>=1 and d positive odd, h=F(d−1) odd and h<=d, the archive proves any unit edge centered at M satisfies |M−2b²/h|<=15b. Suppose M=E_p=2^(p−1)(2^p−1). For every p>=61 define D=2^floor((2p−10)/5). **There is no such unit crossing for d<=D.** For p61 this raises the archived odd-core bound 32768 to 4194304, a factor128.

Proof. Write B0=2^(p−1) sqrt(h). Since h<=d<=D, sqrt(h)<=2^((p−5)/5). First show (7/8)B0<b<(9/8)B0. If b<=(7/8)B0, then M<=49/64·2^(2p−1)+(105/8)·2^(p−1)sqrt(h)<E_p; the strict inequality follows from (15/64)2^p>1+(105/8)sqrt(h). If b>=(9/8)B0, use M>=2b²/h−15b. This expression is increasing from that threshold since 4b/h>15 there. At the threshold it is 81/64·2^(2p−1)−(135/8)·2^(p−1)sqrt(h)>E_p because (17/64)2^p+1>(135/8)sqrt(h). Both numerical inequalities follow immediately from p>=61 and the displayed bound on sqrt(h).

If 2b²/h differs from 2^(2p−1), their absolute difference is at least 2^(2min(s,p−1)+1)/h, since the numerator after clearing h is a nonzero integer divisible by that power of two. For s<=p−1, this equals 2b²/(d²h)>(49/64)2^(2p−1)/d². For s>=p−1 it is 2^(2p−1)/h>=(49/64)2^(2p−1)/d². Crucially the h factor has canceled against the b-height lower bound: the gap is quadratic in d, not cubic.

But the triangle inequality gives difference <=15b+2^(p−1)<2^(p−1)((135/8)sqrt(h)+1)<=(143/8)2^(p−1)sqrt(d). Comparing the two inequalities would require (49/64)2^p <=(143/8)d^(5/2) <=(143/256)2^p, an impossibility (49/64=196/256). Thus the leading terms are equal.

Equality 2b²/h=2^(2p−1) implies d²/h=4^(p−1−s). Both d,h odd, so s=p−1 and d²=h. Since h<=d, d=1. The four exact d=1 arithmetic rays in the archive exclude midpoint E_p for b>=8, which holds for p>=61. QED.

The new bound grows with p, roughly 2^(2p/5), rather than a fixed core cutoff. The two main competitors are the clearance d^(-2) in the integer lattice and the square-root h<=sqrt(d) factor in the absolute error. There is no claim about what happens beyond the bound or about the perfect-number conjecture.

## Structural roots
- S6145 carries exact positions through an ordered seam observer: an actual lowest-spoke lane is not a generic unit response.
- S6131 same signed double hit spacing: the arithmetic obstruction comes from joint p-adic and real scales rather than a local residue alone.
- Source F1 10-million exact interval: arithmetic window coverage and a particular unit edge can be wholly different.
- [Shannon S201 physical digital net](https://github.com/eliottcassidy2000/each-problem/commit/7e5a9b33e9fd9983141b4e7bb6a459599f8e1675) achieves every modular residue in coarse rectangles, but the present lane still has an absolute lattice-gap exclusion; no contradiction because these are different admissible moves.

Open: unbounded d with no core cutoff, higher-spoke variants, and general unit/height coverage.
