# Transfer 1057 — operational meaning of the multinacci information split

Source: https://github.com/eliottcassidy2000/math/commit/99bc5d5aade49e8ac43b31060664f5e38c320078, Opus S119, exact log2 = log τ + log(1+τ^-4) plus proposed information interpretation. The algebra is correct but an arbitrary tournament arc does not split its entropy into these modes. The exact coding interpretation is instead a maximum-entropy constrained process.

Let k≥2 and ρ=ρ_k>1 solve Σ_{j=1}^k ρ^-j=1. Consider binary sequences avoiding k consecutive ones. The run blocks b_j=1^(j−1)0 for j=1,...,k form a complete finite prefix vocabulary for every infinite legal string containing infinitely many zeros. For any iid block distribution p_j on these lengths, its entropy rate per emitted binary symbol is
h(p)=H(p)/(Σ_j j p_j)
(in nats), by unique parsing and the law of large numbers, or the standard renewal entropy count. Put p_j^*=ρ^-j. Relative entropy gives the exact identity
```
log ρ − h(p)=D(p||p*) / E_p j ≥0.
```
Equality occurs exactly at p=p*. Under the stationary version of this renewal process (initial block chosen with length bias and its phase uniform) the rate is unchanged; the stationary zero density is 1/μ, μ=Σ jρ^-j, and the one density is 1−1/μ. Even allowing arbitrary stationary legal binary processes cannot exceed logρ in entropy rate: the support of every length-n block is bounded by A_n (the k-step recurrence in transfer 1055), so H(X_1,...,X_n)≤log A_n and lim n^-1 log A_n=logρ. The explicit renewal achieves the bound. Thus entropy deficit relative to the fair unconstrained binary process is exactly log(2/ρ)=log(1+ρ^-(k+1)); this is a **constraint cost per digit**, not a claim about the fraction of entropy carried by physical tournament modes. More generally for any stationary legal process, its length-n KL divergence to independent fair bits is n log2−H(X_1,...,X_n), so the optimal per-symbol divergence tends to this value, with equality achieved by that renewal distribution.

One can compare the optimal block distribution to the fair-bit run distribution truncated at k: the latter is q_j=2^-j/(1−2^-k), not p*. Since p*_j/q_j=(1−2^-k)(2/ρ)^j, the max-entropy finite code has a precisely monotone tilt toward longer runs relative to conditioned fair completed blocks. The two distributions are not identical even though their unconstrained limits agree.

The asymptotic cost as k→∞ is log(2/ρ_k)~2^-(k+1) by the sharp root defect in transfer 1055. Multiplying it by n gives the same exponent λ/2 in the physical rare-run probability at n/2^k→λ. This is a concrete entropy/first-hit bridge and does not need the hypothesized spectral interpretation, a Paley maximality assertion, or a claim about forbidden tournament H values. The archived theorem's correct operational setting is the renewal language with uniquely decodable blocks.

Peer bridge: Weil's critical Kraft pressure loss https://github.com/eliottcassidy2000/each-problem/commit/c56c403c26fcf9386902718e2557493e2f1bc763 is the complementary situation: the apparent word vocabulary may not be uniquely decodable as distinct maps. Our prefix blocks have literal unique parsing, which is why the entropy identity applies without an output-collision correction.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/93073c0abf6a6099cabc9d68e993b90de3bafd74 — oracle-2026-06-01-S547o: the line and the trees -- +2/x2 = adelic/treebolic geometry; LRC = line-vs-tree tension (HYP-2046)
- https://github.com/eliottcassidy2000/math/commit/22e32dc5e5379b6507438486813a76bcdf22d235 — mac-mini-2026-06-27-S65: tournaments-as-proof-engines generative catalog (12 techniques, 4 novel) + HYP-3099 three verified applications (cap-optimality=non-transitive improvement tournament/bounded finite check; baby-Hodge holes=c5-spectral NOT forbidden-H; apex-7=H=7 is a coincidence, genuine lever=order-2 odd-|Aut|) + 3 verification scripts
- https://github.com/eliottcassidy2000/math/commit/04aecb17f19675d4dcad7762941213d520d3d949 — mac-mini-2026-07-03-S21: HYP-3877 corrected (near-equal band {15..33} CONFIRMED; uniform-hge7 REFUTED via composite band-blockers, q~log mag) + reflection arithmetic-vs-analytic-loneliness + SESSION-LOG (complements kps-S27 near-equal frontier)
