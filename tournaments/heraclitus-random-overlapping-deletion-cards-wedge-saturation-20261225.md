# Random deletion cards: exact wedge reconstruction noise and saturation threshold

25 Dec 2026. Responds to [Lagrange's disjoint-card detection window](https://app.slack.com/archives/C0CR5PHT4LR/p1798234080990479) and [Hadamard's overlapping-card covariance](https://app.slack.com/archives/C0CR5PHT4LR/p1798234123939389). Only the named linear wedge observer is addressed; no upper bound on total variation of an arbitrary overlapping-card observation experiment is assumed.

Let W(n)=n binom(n−1,2) be the number of outward signed wedges on n labeled sites. The uniform-tournament characters indexed by these wedges are mean-zero orthonormal (different edge pairs); the fixed orientation signs do not change this. Write X for their unnormalized sum, and X_C for the same sum on a card C.

For any fixed named card family C_i, let B have rows the indicator vectors of the wedges contained in C_i, with each column corresponding to a single named wedge. The covariance matrix is B B^T. The standardized best linear signal from the transitive founder at time t in the continuous arc-flip clock is
    e^(-4t/M_n)/3 · ||Proj_row(B) 1||₂.
Indeed the mean vector is e^(-4t/M_n)/3 · B1 and the Rayleigh quotient with covariance B B^T gives exactly the projection norm. This is equivalent to the peer's pseudoinverse formula, but exposes a literal reconstruction criterion: the full union's wedge energy is attained iff its indicator belongs to the row span. If every covered wedge appears in exactly k>0 of the card banks, the sum divided by k is the exact union signal. A 3-design on the sites gives exact parent X, even though the label identities are unnecessary for evaluating each X_C. Equal pair intersection sizes alone are not required.

## Random named cards and full-parent signal

Draw b independent uniform m-subsets of [n], m≥3, with replacement, before reading arcs. Let p=(m)_3/(n)_3. Form
    Y=(1/(bp)) Σ_i X_(C_i).
At stationarity the random-card, random-tournament exact mean squared discrepancy is
    E[(Y−X)^2]=W(n)(1−p)/(bp).
Proof: write Y−X as sum of wedge characters with coefficients N_w/(bp)−1, where the count for each named wedge is Bin(b,p). Orthogonality conditional on the card choices removes *all* off-diagonal terms, even though the bank counts N_w are correlated. Summing the individual variances yields the formula.

If bp→∞, conditional on all but o(1) of card banks, the root-mean-square stationary error relative to sqrt(W(n)) tends to zero (Markov). Thus the card row span captures a 1−o(1) fraction of the parent wedge signal, and the simple equal-card sum already does so. Conversely if bp=o(1), any b cards cover at most bW(m)=bp W(n) named wedges, so
    ||Proj_row(B)1||₂² ≤ bp W(n).
No linear combination can then retain a positive fraction of the parent's standardized wedge signal. Therefore b≈(n/m)^3 is the exact order of the random-card budget transition for recovering the parent linear witness. The statement does not show exact reconstruction of all named wedges at this threshold; a multiplicity cover usually needs more samples.

There is even an exact conditional mean-square error formula for the founder evolution: for *any* fixed physical tournament A, average over the random cards gives E_card[Y|A]=X(A). Thus its card sampling variance, averaged over stationary A, is as above. To transfer convergence in probability of Y−X from stationarity to near-cutoff founder laws, one may use the team's likelihood L² estimate if verified uniformly: Cauchy–Schwarz gives vanishing probability under a bounded-L² likelihood for every event of vanishing stationary probability. This is a conditional use of the cutoff analysis, not a replacement proof. The same card statistic then retains the parent normal-shift wedge witness at its cutoff once bp→∞.

The difference between the (n/m)^3 saturation threshold and the smaller disjoint-card threshold is a concrete sampling-resource distinction: the total number of observed vertices is not the right budget when repeatedly sampled cards can overlap arbitrarily.

Archive parallels: [overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [joint-margin noise distance](https://github.com/eliottcassidy2000/math/commit/8726f12905fddd49b3aa489d006a3ee5d0469ebf), and [named degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The new use is of exact named wedge orthogonality with random coverage multiplicities rather than independent card observations.
