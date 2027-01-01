# Transfer 1040: unequal-weight Hofstadter covariance, sharp golden threshold

Source session opus:2026-10-13:S27, [pinned archive commit](https://github.com/eliottcassidy2000/math/commit/cef0e4e3a96f84821663cbf04016f3ebcac14028). Read the full [S27 one-sided-walk note](https://github.com/eliottcassidy2000/math/blob/cef0e4e3a96f84821663cbf04016f3ebcac14028/05-knowledge/results/meta_fibonacci_one_sided_walks_20261013.md), [THM-4630](https://github.com/eliottcassidy2000/math/blob/cef0e4e3a96f84821663cbf04016f3ebcac14028/01-canon/theorems/THM-4630-hofstadter-q-jitter-is-the-silver-ratio-arma-fixed-point-rho1-equals-1-minus-sqrt2.md) and its [exact continuation, Section 6](https://github.com/eliottcassidy2000/math/blob/cef0e4e3a96f84821663cbf04016f3ebcac14028/05-knowledge/results/golden_nested_trees_20261013c.md#6-incoming-q-covariance-work-a-genuine-two-step-pell-mechanism). In particular MISTAKE-599 repairs the finite index ratios, refutes the independent Collatz noise null, and does not establish the Conway diffusion constant or Q sampling law. The following is a theorem about the explicitly specified covariance model, not about global existence or convergence of Hofstadter Q.

## 1. General two-weight covariance model

Take an input generation with variance V>0, adjacent correlation r in [-1,1]. In the archived white-sampling model replace each equal weight 1/2 by a,b>=0, a+b=1. Assume the same marked lag-one overlap as the original model, so source variance (a²+b²)V and its lag-one covariance ab r V, all higher source covariances zero. These data define an admissible stationary covariance because 2ab<=a²+b². Write K=ab, C=a²+b²=1−2K, and pass the source through the same causal filter X_n=−(X_(n−1)+X_(n−2))/2+S_n. Its stable poles are unchanged.

Let W=Cov(X_n,X_(n−1)) on the parent generation. The Yule–Walker equations, by the same impulse-response computation as in THM-4630, give

    3V'+W' = 4CV−2KW,
    V'+3W' = 2KW,
    V' = (3/2)CV−KW,
    W' = −(1/2)CV+KW.

Thus for r=W/V and kappa=K/C the new r is (2 kappa r−1)/(3−2 kappa r). On [-1,1], its derivative is bounded by 1/2 for 0<=kappa<=1/2, so every initial correlation has a unique attracting fixed point; for kappa>0 it is the negative root of

    2 kappa r² − (3−2 kappa)r −1 = 0.

For kappa=0 the fixed point is −1/3. At K=1/4 this reduces to the archived silver ratio r=1−sqrt(2). Writing z=−W, the entire unnormalized dynamics is the positive linear operator

    (V',z')^T = M(K)(V,z)^T,
    M(K) = [[(3/2)C,K],[(1/2)C,K]].

For all parent states |z|<=V, the next satisfies 0<=z'<=V': z'≥(C/2−K)V≥0 and V'−z'=CV. Positive variance is preserved. No hidden sign assumption about the initial r is required.

## 2. Sharp decay-to-growth threshold

For fixed K, the eigenvalues are roots of

    lambda² − (3/2−2K)lambda + K(1−2K)=0.

At 0<K<=1/4 this is a positive matrix, and its larger eigenvalue gives the asymptotic variance rate on every admissible nonzero initial state (after one iteration the state is in the positive cone). The K=0 case has rate 3/2 exactly. The smaller eigenvalue is nonnegative and below 1, since the determinant is at most 1/8 and trace is at least 1. Thus the larger eigenvalue is below, equal to, above 1 according as

    1 − (3/2−2K) + K(1−2K) = −1/2+3K−2K²

is positive, zero, negative. The exact critical product is

    K_* = (3−sqrt(5))/4 = 1/(2 phi²), phi=(1+sqrt(5))/2.

Equivalently the stationary variance decays exactly when

    |a−b| < sqrt(sqrt(5)−2).

At equality it tends to a finite positive limit (subdominant eigenvalue <1); outside it grows exponentially. Equal sampling gives the silver-linked rate (2+sqrt(2))/4 already obtained in the source. The new golden threshold is a consequence of the changed covariance model, not an assertion that the actual deterministic Q samples have these weights or covariances.

## 3. Arbitrary adaptive weight changes: sharp common bound

Allow K_j to vary at every generation in a fixed interval [L,U]⊆[0,1/4], including changes chosen from the current state. The dependence on K is especially rigid:

    partial_K V' = −3V+z <0,
    partial_K z' = −V+z <=0.

Both inequalities hold throughout |z|<=V. After the first generation, z is nonnegative and M(K) has entrywise nonnegative coefficients, so induction gives the componentwise extremal bounds

    M(U)^j (V_0,z_0) <= M(K_j)...M(K_1)(V_0,z_0) <= M(L)^j (V_0,z_0).

The first step follows from the derivative signs even for negative z_0. Subsequent steps compare admissible positive states with the componentwise monotonicity of M. The extremal rates are attained by using the two constant endpoints. Therefore the exact criterion for uniform exponential decay over **all** adaptive schedules in the allowed weight interval is L>K_*. If U<K_* every schedule grows exponentially. If the interval straddles the threshold, different admissible choices give both behaviors. There is no need to optimize over noncommuting products: the weighted cone furnishes a genuine sharp order. Balanced sampling minimizes variance and negative covariance jointly at every generation, not just scalar variance at one step.

Finite exact replay: a=i/16 for i=0..8 (symmetry exchanges a,b), initial scaled V=16 and z=-16..16, all words of lengths 1..4. Scale every matrix by 2·16²; all matrix entries and comparisons are integers. 243,540 comparisons confirm cone invariance and the two extremal sandwiches. The proof covers arbitrary real weights and lengths and makes no numeric extrapolation.

## 4. Connections and boundary of claims

Three actual archive lenses, read at their commits:
* [weighted round-robin collision bank](https://github.com/eliottcassidy2000/math/commit/32b460ea6696a3500a7e3e88495c1641b72d09dc), exact matching marginals preserve unequal sample masses (its source cites the abstract-structures pairing layer).
* [entropy lattice covariance repair](https://github.com/eliottcassidy2000/math/commit/353f4df3a8e405eb117d277fd8de0e5e83d8d8c0), pairwise rank reads need not form a joint PSD covariance.
* [unequal-weight apex moment direction](https://github.com/eliottcassidy2000/math/commit/4352f1b8c8be8ec6f23ce604736b626b37cbbe2a), scalar mean and joint moment support have distinct budgets.

Peer connection: Nemenyi's [actual CRT two-word shift energy](https://app.slack.com/archives/C0CR5PHT4LR/p1798763812925249) likewise separates the overlap covariance from individual footprint counts. The new weighted Q law depends on the exact lag-one overlap and not only on a+b=1; additional nonzero source correlations invalidate the two-dimensional closure. It therefore does not prove H1-H3 or even the infinite legality of deterministic Q. The genuine next test is a deterministic bound on the unaccounted lag covariances or a robust perturbation theorem with error weighted by the stable filter impulse response. Likewise, the Conway profile and Collatz irrational resonances cannot be inferred from this stationary model.
