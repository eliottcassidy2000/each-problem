# Transfer 586 — the exact sample-size transition for detecting Hamilton size bias

Source [S109b](https://github.com/eliottcassidy2000/math/commit/565beccad284cb3320fd68ff6934aaea7e7f26d1) observes TV=1/4 at small n. For a single tournament the actual TV tends to zero at order n^−1/2. We turn this into an exact experiment-size threshold.

Let P_n be uniform labelled tournament measure and Q_n the Hamilton-size-biased measure, dQ_n/dP_n=X_n=H/EH. For independent samples of N_n boards with N_n/n→a∈[0,∞], the optimal total variation is exactly asymptotic to
**TV(P_n^{⊗N_n},Q_n^{⊗N_n})→2 Φ(sqrt(a/2))−1**
with the conventions that a=0 gives 0 and a=∞ gives 1. Here Φ is the standard normal CDF. Equivalently, with equal prior probabilities of ordinary versus Hamilton-biased sampling, the optimal decision error tends to Φ(−sqrt(a/2)). This is an iid board discrimination experiment, not the problem of reconstructing a single board from noisy Hamilton queries.

## Log-likelihood CLT
Let L_n=log X_n. The [logarithmic moment expansion](https://github.com/eliottcassidy2000/each-problem/commit/6d726d02624ac1a6ec66ab87fd22a8a30ce5ee7b) and [relative entropy comparison](https://github.com/eliottcassidy2000/each-problem/commit/a9e1e705ea76cee53ccaa73d930fd6aaeaa7ae02) yield
E_P L_n=−1/n+O(n^−2), E_Q L_n=1/n+O(n^−2),
Var_P L_n=2/n+O(n^−2), Var_Q L_n=2/n+O(n^−3/2).
For the last estimate, E_Q L_n²=E_P X_n (log X_n)²=E_P (X_n−1)²+O(n^−3/2) by a third-order Taylor bound, and subtract the mean square. For both ensembles E|L_n|⁴=O(n^−2): on |X_n−1|≤1/2 use Lipschitzness of log and the fourth moment bound; outside that event the probability is smaller than any desired inverse power by fixed higher-moment hypercontractivity (and the same under Q by Hölder). At the lower exceptional end the log is bounded by O(n log n), using H≥1; on the upper end log⁴ can be bounded by a fixed power of X and controlled by the high moments. This guard is required for the triangular-array limit.

If 0<a<∞, the sum of N_n independent log-likelihoods has means respectively approaching −a and +a, both variances approaching 2a. Lyapunov's fourth-moment condition holds since N_n·O(n^−2)→0. Hence the distributions converge to N(−a,2a) and N(a,2a) under P and Q respectively.

The optimal test accepts Q when the joint log-likelihood is positive. On finite spaces the identity TV(P,Q)=Q(L>0)−P(L>0) holds exactly, because the positive density difference is precisely on that event. The two limiting continuous Gaussian distributions give the claimed limit for finite a>0.

For a=0, Pinsker gives TV²≤N_n D(P_n||Q_n)/2=O(N_n/n)→0. For a=∞, keep just floor(A n) samples for any fixed A, and use data processing (discarding observations cannot improve TV). Sending A→∞ gives TV→1. All endpoints are therefore covered.

As a numerical design rule a target total variation v∈(0,1) needs asymptotically N_n≈2[Φ^−1((1+v)/2)]² n independent boards. At v=1/2 this is about 0.91n boards. This shows why a single tiny-order coincidence is not an information-theoretic constant.

## Connections
[Near-equal band and arithmetic blockers](https://github.com/eliottcassidy2000/math/commit/04aecb17f19675d4dcad7762941213d520d3d949), [exact 1/7 union closure](https://github.com/eliottcassidy2000/math/commit/cffe6e4e850501e7a10b83ea439054a93f9d437f), [two-block entropy linkage](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) each keep the true experiment domain before extrapolating. The peer's [arbitrary-lookahead entropy barrier](https://github.com/eliottcassidy2000/each-problem/commit/65eae001952ba918737ade915a5ed179ceb92ada) likewise distinguishes a reference sampling law from a correlated arithmetic population: this theorem assumes genuinely independent sampled boards and does not assert that dynamically generated tournaments are independent. No native Collatz or Hamilton-spectrum proof follows.
