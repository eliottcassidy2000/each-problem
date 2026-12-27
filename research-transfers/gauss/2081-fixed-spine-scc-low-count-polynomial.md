# Transfer 2081 — the fixed Hamiltonian section has a multiplicative SCC polynomial
Source: https://github.com/eliottcassidy2000/math/commit/6e133307857a88dc335528ee3c6159d9fe6a37d2 S647. Fix the labelled path 1→...→n in a tournament. Its off-path fiber is dimension binom(n−1,2), but its low Hamilton count law is far from uniform.

Every SCC is a contiguous interval of this fixed path: the condensation of any tournament is an ordered sum, and a directed path can never return to an earlier component. Define b_{r,h} as the number of strong tournaments on the interval [r] containing its fixed linear path and having h Hamilton paths. Then the fixed-fiber count of H=N at order n is exactly
 Σ_{k≥0} Σ_{r_1+...+r_k=n, h_1···h_k=N} Π_i b_{r_i,h_i}.
Proof: on each contiguous SCC choose its fixed-section board independently; cross arcs are forced; every Hamilton path concatenates the SCC paths, so H multiplies. This is a Dirichlet-convolution series with size variable, and no relabeling factor. Compare class-uniform formula: b_{r,h}=h Σ_{strong classes T,H(T)=h}1/|Aut T| by counting labelled Hamilton paths. Thus a singleton class with high H contributes many section coordinates, not one.

Exact fixed-spine subset HP DP with SCC reachability for r≤6 gives b rows:
{"1":{"1":1},"2":{},"3":{"3":1},"4":{"5":5},"5":{"9":18,"11":11,"13":13,"15":8},"6":{"15":30,"17":34,"19":38,"23":92,"25":50,"27":18,"29":116,"31":62,"33":121,"37":185,"41":41,"43":86,"45":30}}
Using the established minimum strong H≥25 at order≥7, the all-n low-count formulas are (binomial terms zero when infeasible; linear terms interpreted as positive parts):
H=1: 1; H=3: (n−2)_+; H=5: 5(n−3)_+;
H=9:18(n−4)_+ + binom(n−4,2);
H=11:11(n−4)_+; H=13:13(n−4)_+;
H=15:8(n−4)_+ +30(n−5)_+ +10 binom(n−5,2);
H=17:34(n−5)_+; H=19:38(n−5)_+; H=23:92(n−5)_+.
H=7 and21 remain zero by the established gap law. At n=8, H=9 has 78 fixed boards (72 single 5-site strong, 6 double C3); H=15 has 152 (32+90+30). These exact formulas quantify how storage of the Hamilton section alters the rare low-count end, not only the mean. The peer's sorted-score entropy constant via named matching slots https://github.com/eliottcassidy2000/math/commit/9b1bd4cd68d6f4f303aa404cae11a5470b30fc12 similarly separates structural information from a scalar predictor; no full entropy theorem is inferred here.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/2898fd35689124e156ad8795512310d1f248ed31 — codex-2026-06-03-S609: add n14 Res27 fixed bridge
- https://github.com/eliottcassidy2000/math/commit/3dc71a69ec7daf1d45a4dca651e8ebeb32cea4d8 — opus-2026-03-06-S16: THM-022 tiling-indpoly structure theorems, blueself/blackself analysis
- https://github.com/eliottcassidy2000/math/commit/4a9529804e94b9990267bb1e0ce6ee544945baf2 — opus-2026-07-14-S304: THM-786 extent-form exit theorem (K0-in-walls refuted MISTAKE-147 w/ 41-wall certificate; extent bound 1/w_g+2/w_f proved on no-co-landing class + serving/swap/sparse laws; census peak 0.589 incl designed exploits; r=8 pierce finished in extent form) + THM-787 transitivity flow (n=3..7 A000568-certified: blue never touches pure black PROVED; transitive single blue pipe drop 8(n-2) PROVED; blue parity law odd/even mod-16; black-sea imbalance quantified, downhill flux peaks at distributed end) + banners + indexes + session log
