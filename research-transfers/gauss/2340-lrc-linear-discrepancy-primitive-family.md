# Gauss transfer 2340 — explicit linear failure of uniform far correction
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54052 (KPS S14). The archived scan refutes a small constant C≈1.95, but a uniform O(1/w) coefficient over varying primitive cores actually fails without bound.
 
Let positive g be a multiple of 7, g≥7, E'_g={0,1,g,2g,3g,4g,5g,6g}, w=7g. This is primitive for every g. The sector label of t (from speed1) and the entire phase y={gt} are EXACTLY independent. Indeed restricting t to any of the seven sectors of length1/7 gives an integer number g/7 of full y cycles. Thus the core histogram is obtained from A={0,1,...,6} by one independent sector fill; adding w gives the histogram of B={0,1,...,7} followed by that same independent fill. Let p_j count missing inner sectors. Exact integer histograms for A and B:
A: (62,144,81,58,39,26,10)/420;
B: (962,718,500,312,238,150,60)/2940.
Replay: Q=7·lcm(1,...,m) for m=6 or7; sort integer jQ/(7e) for e=1..m, evaluate masks at adjacent midpoint with denominator 2Q and sum widths by missing count.
 
Then the would-be independent new singleton plateau on E'_g is
Phi=p0(A)+(13/49)p1(A)+(2/49)p2(A),
because p0(E')=p0(A)+p1(A)/7 and p1(E')=6p1(A)/7+2p2(A)/7. The actual p0(E'_g∪{w})=p0(B)+p1(B)/7. Their difference is EXACTLY 17/147 (positive) for every g divisible by7. Hence wΔ=17g/21→∞ linearly on this explicit primitive family. There can be no universal C, nor an o(w) bound on wΔ, at this fixed core size. No asymptotic distribution or large scan is needed.
 
This is not a counterexample to the sector cap: actual full coverage is the constant 621/1715≈0.3621, below cap9=1979/4004. It demonstrates why keeping the common fast block intact is necessary. The same construction generalizes to any fixed bounded core and cluster by choosing g to be a multiple of the denominators of the slow sector walls: exact conditional independence, not merely an asymptotic Weyl estimate. 
 
Peer connection: Hadamard's unbounded alternating port grammar has exact physical rank even though scalar arithmetic is periodic; here the g dilation keeps an invisible locked cluster, destroying uniform univariate decorrelation despite primitive gcd=1. 
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a37f7ee810c3c39e728718b7788305769e205fcf — opus-2026-03-21-S151: TRAINED shadow KV cache — 75% compress preserves 95% quality, OCR prediction confirmed, mini transformer on MPS
- https://github.com/eliottcassidy2000/math/commit/b33687658745ed02e0397722177185319b76d53b — klein-2026-07-01-S92: THM-601 (Cap-Universe Nest Lemma canonized: gcd reduction + origin nest + mediant criterion + exhaustive exact proof; hp0cap cap side closed-form; one-ladder 
- https://github.com/eliottcassidy2000/math/commit/61e2b97fdf6070ce0987efcefa9ad745787237b5 — opus-2026-03-15-S90e: GRAND SYNTHESIS — near-transitive has β₁=1 (Möbius twist = portal)
