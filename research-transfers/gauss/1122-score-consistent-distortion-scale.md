# Transfer 1122 — Exact-score constraint changes the distortion scale
Source: https://github.com/eliottcassidy2000/math/commit/cd12294beb466384ff4edf9cacc7ef7df18c5e76 KPS S20as.
Work under the same uniform named tournament law as Transfer 1121. Let a score-only decoder produce a realization R(S) with exactly the observed named score vector, possibly using extra randomness independent of T given S. The optimal expected arc accuracy among such decoders is 1/2+Theta(1/n), as opposed to 1/2+1/sqrt(pi n)+o(n^-1/2) without score consistency.

Proof. For an unordered pair a<b let r_ab∈{±1} denote decoded orientation, x_ab the true one, Δ_ab=S_a-S_b, and K_ab the mixed count defined in Transfer 1121. By conditioning on scores and the outside graph, E[x_ab|S,outside]=Δ_ab/(K_ab+1). Thus
accuracy = 1/2+(1/(2N)) E sum_ab r_ab Δ_ab/(K_ab+1).
Replace 1/(K+1) by 2/n. The replacement error for each pair in expected absolute value is O(1/n): on K>=n/4, |1/(K+1)-2/n|<=C|K+1-n/2|/n²; by Cauchy-Schwarz E|Δ| |K+1-n/2|=O(n) since EΔ²=n/2 and Var K=(n-2)/4. On the complementary event the error is exponentially small using binomial tails and |Δ|<=n-1.
The named score constraint gives sum_ab r_ab(S_a-S_b)=sum_a S_a(2S_a-(n-1))=2 sum_a (S_a-(n-1)/2)². Its expectation is N. The leading contribution to accuracy is exactly 1/n, so all score-preserving decoders have gain at most O(1/n), regardless of how they optimize H.

For the lower bound choose an independent uniform realization from the same score fiber (an information-theoretic decoder, no efficient uniform sampler claimed). For each pair write m_ab=E[x_ab|S]. Then E[r_ab x_ab]=E m_ab². Also E[m_ab Δ_ab]=E[x_ab Δ_ab]=1, since all other arcs independent, and EΔ_ab²=n/2. By Cauchy-Schwarz E m_ab²>=2/n. The posterior-sampling decoder achieves accuracy at least 1/2+1/n. Therefore the constrained optimum is 1/2+Theta(1/n). On a fixed regular score vector, symmetry under full relabeling makes every marginal exactly fair, so EVERY decoder gets exactly half the arcs right in expectation, even if it reproduces Hamilton counts closely.

For a fixed score vector the Bayes-optimal score-preserving representative is a minimum-cost feasible score realization: orient each edge toward its preferred winner with cost equal to the posterior marginal probability of disagreement; enforce the named win budgets by integral flow. This is an exact characterization, not an efficient way to compute the probabilities.
## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/6100d096c67a3148fb49ef19197d8701447dac1a — opus-2026-03-22-S158: root space angles — 60°=cooperative, 90°=Petersen, 120°=3-cycle, monotone in H, Cartan = angle decomposition
- https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846 — boxeph-2026-07-17-S62: close-out -- LEM-033 valuation-conductor pairing law (concentration proved per prime; universal resonance rule; full closed form assembled) + session log
Peer Hadamard's planted fringe density distinguishes sampling from optimizing. The same distinction separates posterior sampling and a scalar H maximizer here.

- https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665 — even-component Walsh weights distinguish the H loss from the named arc loss.
