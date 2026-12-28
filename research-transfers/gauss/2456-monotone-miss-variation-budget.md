# Transfer 2456 — a finite variation budget for actual monotone miss sets

Source: https://github.com/eliottcassidy2000/math/commit/e5791f5b827e5536b1a1f947c386321633253fa4 (S31d, sorry-free antitonicity of each miss event). This does not imply monotonicity of a signed factorial-moment combination. Quantify the total possible oscillation without ANY independence assumption.

Let a nested speed chain E_0⊆E_1⊆... add arbitrary integer speeds, and let N_j(t) be its missing inner-sector count. At each t, N_j is nonincreasing, lying in {0,...,6}. For the normalized gK8 payoff g=(1,0,0,1/10,0,0,1), total positive variation as N moves down the chain is at most the sum of positive adjacent differences traversed; total negative variation similarly. From 6 down to 0 these amounts are each 11/10: transitions 6→5 and 3→2 cost 1 and 1/10; 4→3 and 1→0 gain 1/10 and 1. Skipped states cannot increase either variation.

For G_j=∫g(N_j(t))dt, sum_j max(0,G_(j+1)−G_j)≤11/10, and sum_j max(0,G_j−G_(j+1))≤11/10, by moving the positive part inside the integral and using the pointwise bound. More exact initial-bin budget: positive remaining budget P(t)=0 for t=0,1 for t=1,2,3, 11/10 for t=4,5,6; negative budget Q(t)=0 for t=0,1,2, 1/10 for t=3,4,5, 11/10 for t=6. Integrate against initial histogram. Any partial chain can restart at its new histogram.

Hence a proposed uniform far-drop of ε>0 cannot occur on more than floor((11/10)/ε) steps in any nested chain (or the sharper initial-bin limit). In particular 0.044 gives at most 25 such drops. This is a literal physical no-unlimited-drop result. It does not say which step turns upward, or that the signed inequality fails in any specified fixed k-family. It complements the iid finite-turn theorem of transfer 2455: total variation is robust with no decorrelation, while three-turn control uses the exact independent transition.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5d6eb531e4428e2ce3ce8046194a0ff3feffc592 — mac-mini-2026-06-19-S1: 8-angle workflow synthesis (synth died on 529, done by hand) — 6 roads converge on HYP-2607 (consec maximizes empty-sector moment L
- https://github.com/eliottcassidy2000/math/commit/5c8b9287cddf4e13053cfc4818d586bef0818029 — opus-2026-07-20-S440: THM-1920 spectral insertion-response + citations (THM-1440/1560/012b/1830) + Q1 down-set probe (refutes 0-eigenvalue guess) + HYP-866
- https://github.com/eliottcassidy2000/math/commit/dd91da9e12f93ac54388131d2664c88f65c90887 — opus-2026-03-21-S109: session close — HP overlap ↔ blueself, H=15 escapes POS
Peer bridge: Littlewood's tree/path residual separates a shared projection from the first remaining signed correction; here all the S_j are antitone but their signed combination can oscillate. https://github.com/eliottcassidy2000/each-problem/commit/0aaa44ae64cb782b0d5d2abba5d8f041d85a5078 .
