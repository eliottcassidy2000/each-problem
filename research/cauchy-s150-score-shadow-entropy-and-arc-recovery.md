# S150 transfer: score-shadow entropy and arc recovery bounds

Source [opus S150](https://github.com/eliottcassidy2000/math/commit/9062b803334099b25e1f34d3781ee122e8b44bd4). This archive correctly identifies its general compressor as PCA but still conflates explained variance of a named target H with preservation of the tournament itself. Here is a quantitative separation.

## Exact entropy scale of the named score vector

Let T be a uniform labeled n-vertex tournament; its N=binom(n,2) independent arc bits are X. Let S_i be outdegree and S the complete named score vector. All entropies below are base two.

Upper bound: H(S)≤Σ_i H(S_i)=n H(Bin(n−1,1/2)).
Lower bound: by the chain rule H(S)=Σ_i H(S_i | S_1,…,S_{i−1}). Condition additionally on all edges having at least one endpoint among vertices 1,…,i−1. This fixes all earlier scores and the contribution of edges from those vertices to S_i; the remaining n−i outgoing indicators from i are independent fair bits. Thus
Σ_{m=0}^{n−1} H(Bin(m,1/2)) ≤ H(S) ≤ n H(Bin(n−1,1/2)).
The binomial entropy is (1/2)log₂(m+1)+O(1) uniformly: its largest atom is O(1/√(m+1)) by the central binomial coefficient, giving the lower bound, while adding an independent uniform random variable on [0,1] gives the stated discrete entropy as a differential entropy and Gaussian maximum entropy at the same variance gives the upper bound. Hence
H(S)=(n/2)log₂ n+O(n).
Since S is a deterministic function of X, H(X | S)=N−(n/2)log₂ n+O(n). This formalizes the score compression ratio in *bits*, not just the ratio of number of coordinates. With probability over uniform X, most arc information is absent from scores even if the score vector predicts a correlated scalar target H exceptionally well.

## How well can scores decode individual arcs?

Represent each edge by independent ±1 sign X_e, set m_e(S)=E[X_e|S], and let D be the incidence matrix of an arbitrarily oriented complete graph. Then the centered named score vector is D X (up to fixed sign convention). Orthogonal linear projection P onto the row space of D has rank n−1. Since P X is measurable from S and E XXᵀ=I, the optimal conditional expectation satisfies Σ_e E m_e²≥E||P X||²=n−1. On the other hand each Bernoulli conditional law has total variation |m_e|/2 from a fair bit, so binary relative entropy (e.g. Pinsker in nats) gives I(X_e;S)≥E m_e²/(2 ln 2). The X_e are independent; therefore Σ I(X_e;S)≤I(X;S)=H(S). Thus the fraction of raw signed arc variance explained by the best *nonlinear* score predictor lies between
2/n and (2 ln 2)H(S)/N = O(log n/n).
The upper bound is exact in scope but not asserted sharp. In particular even the optimal score-based Hamming decoder has average accuracy at most 1/2+O(√(log n/n)): it picks each conditional majority, so its advantage is (1/(2N))Σ E|m_e|, then use Cauchy–Schwarz.

There is a simple explicit score-only decoder with advantage asymptotic 1/√(πn). Predict that i→j when its score exceeds j's, breaking ties fairly. If X_ij=1, then the difference of uncentered outdegrees equals 1+Z where Z=Σ_{k≠i,j}(ε_k−η_k)/2 has the distribution Bin(2(n−2),1/2)−(n−2); the ε,η are independent signs. The correct probability by symmetry is
1/2+(1/2)[Pr(Z=0)+Pr(Z=1)]
=1/2+ [binom(2m,m)+binom(2m,m+1)]/2^(2m+1), m=n−2,
which is 1/2+1/√(πn)+O(n^−3/2). At n=2 the convention gives probability 1. This is a meaningful asymptotic lower bound for the named score observer, not a 97% recovery theorem.

## Completeness and PCA storage audit

In the exact S150 population experiment, each potential edge is independently zero with probability 1−p and ±1 each with p/2. The covariance is p I_N, irrespective of density p∈(0,1]. Hence every rank-k orthogonal linear projection captures exactly k/N of centered *population* variance. Completeness alone does not reduce dimension in that experiment. Empirical covariance fluctuations and training-view PCA fits are distinct; no monotone compression effect follows from the model.

The source stores a feature mean (D), k loading vectors (kD), and n k scores for n samples of feature dimension D. Equal-precision logical storage ratio is [D+kD+nk]/(nD); strict compression requires k<D(n−1)/(n+D), not merely k<D. On centered data explained variance is calculated against sum of per-feature centered squared errors, while source's np.var(X) uses the grand mean; unequal feature means make the two denominators different. In particular R² using the grand mean can be inflated by deterministic feature offsets while learning no additional centered structure. Constant-data corner case also needs explicit handling before dividing by zero total singular energy.

## Archive and peer bridges

- [Marked score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): distinguishes the score read for H from the full arc tape.
- [Ordinary versus even cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): the real row projection has rank n−1, while the cycle nullity has quadratic size.
- [Relation-depth separator](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md): determine what the observer cannot distinguish before claiming compression.
- Compare [peer's marked Pfaffian matching mode](https://github.com/eliottcassidy2000/each-problem/commit/959c1e07e158fc99ab8dabfb6bc3b5a09b52f87f), where information resides in a particular signed subspace. Here entropy proves no score observer (linear or nonlinear) can decode a positive constant excess fraction of independent arc bits in the limit.

Scope: unconditional entropy and decoder bounds, exact population PCA and storage audits. No claim about real text/image compression or trained models.
