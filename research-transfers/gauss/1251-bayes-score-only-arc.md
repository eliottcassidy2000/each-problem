# Transfer 1251 — Exact optimal score-only prediction of a missing arc

Source: https://github.com/eliottcassidy2000/math/commit/f3133af3c934a26142be69842e7a74cd761f96e0 (Opus March22 S207), comparison diagnostics and unsupported score-based accuracy/compression heuristic. We can obtain the true Bayes optimum in the uniform labeled model even if EVERY named score is available.

Let T be uniform on labeled tournaments and uv a named edge whose actual direction is hidden. Observe the entire named outdegree vector D (including the contributions of the hidden edge). Then an optimal Bayes predictor orients it from higher score to lower, breaking equal-score ties arbitrarily or fairly. Exact success probability is

    1/2 + [(2n−3)/(2(n−1))] binom(2n−4,n−2)/4^(n−2)
    = 1/2 + (1+o(1))/sqrt(πn).

Thus the additional information in all scores, for this one-edge prediction, cannot beat the two endpoint scores. The result is not a bound for rankings with actual observed comparisons or for correlated data; no generic LLM, protein, architecture, or sports performance follows from it.

Proof of Bayes optimality. Condition on D and all arcs not incident to u or v. For every other vertex w its required wins against u,v now known from its score: either 0 or2 (both contacts forced), or1 (mixed contacts, precisely one of u,v wins). Let m be the number of mixed sites and b the number of outside vertices both u,v beat. Put k=d_u−b. Among the m mixed sites plus the mutual edge, u's win indicators are m+1 bits with exactly k ones, and every such assignment realizes the entire named score vector; conditional on the fixed data they are uniform. Consequently P(u→v|data)=k/(m+1)=1/2+(d_u−d_v)/(2(m+1)). The sign of the deviation from half depends solely on the two scores, independent of hidden m; averaging the extra conditioning preserves this sign. This is an exact fiberwise majority argument, not merely a correlation estimate.

For its accuracy condition on u→v. Then d_u−d_v=1+X−Y, X,Y independent Bin(n−2,1/2). Write Z=X−Y, with p_j=Pr(Z=j). The optimal success is Pr(Z≥0)+1/2 Pr(Z=−1)=1/2+(p_0+p_1)/2 by symmetry. Vandermonde gives p_0=binom(2n−4,n−2)/4^(n−2) and p_1=(n−2)/(n−1)p_0. The converse conditional case is symmetric. For n2 it gives 1 (scores tell edge exactly); n3 gives 7/8; n5 99/128? Direct substitution gives 1/2+7·(5/16)/8=99/128. At large n accuracy tends to chance despite a complete global score observation. If only the sorted score multiset is observed with no assignment to names, exchange of u,v implies chance exactly for a named pair.

This also explains why the previous entropy bound matters: the score observer retains o(n²) bits regardless of how strongly H or cyclic triples depend on scores. The score-only prediction gain vanishes with n even when a local neutral-flip probability is known exactly.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb — kind-pasteur-2026-03-14-S107i: feel the Newton sum — spiral, homecoming, growth+decay=integer
- https://github.com/eliottcassidy2000/math/commit/54e6499a5c227472eef2f25e704b5096d0cb7397 — opus-2026-03-12-S60: session close-out — spectral-OCF chain + Schur-concavity
- https://github.com/eliottcassidy2000/math/commit/bf723425d646c4f8767e577fd2844a6e2e959350 — kind-pasteur-2026-03-21-S19b: 7 working CD tower components — quaternion attention, octonion multihead, Cartan LayerNorm, SRCP extractor

Littlewood's recent exact comparison tariff separates a literal decision certificate from scalar side information. This theorem is the probabilistic counterpart: the conditional fiber reduces to a hypergeometric majority gate and no other score entry improves its decision.
