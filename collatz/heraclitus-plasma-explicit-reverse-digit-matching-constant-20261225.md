# Explicit reverse digit matching, without the compactness constant

Actual [stopping_times_rates.tex L1041–1290](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L1041-L1290) read. The matching part of the source explicitly notes that its compactness proof of the reverse inequality gives no value of nu in terms of the digit lower bound varsigma. The two successive matches need numerical inequalities in c'=1/nu−1. Here is a concrete replacement with the same conditional tensorization. No additional continuation range or unrestricted Collatz convergence is inferred.

## One-pair entropy transport

Let P be ANY probability on finite X×Y, with marginal laws u,v and every pair mass at least a>0. For every choice of new marginal laws mu,eta there is a coupling R of them with
    D(R||P) <= (2/a)[ D(mu||u)+ D(eta||v) ],
where D uses natural logarithms. Proof: sample (X,Y) from P. Apply a maximal coupling of u with mu to X via its conditional kernel and a maximal coupling of v with eta to Y, drawing the two update kernels independently given (X,Y). Then the resulting pair R has the desired new marginals. By the coupling characterization of variation distance and the union bound,
    TV(R,P) <= TV(mu,u)+TV(eta,v).
The signed vector R−P has positive and negative parts each of mass TV, so the sum of its squares is <=2 TV². The elementary log x<=x−1 bound gives D(R||P)<=chi²(R,P)<=2 TV(R,P)²/a. Pinsker, followed by (x+y)²<=2(x²+y²), proves the advertised inequality. In particular the proof retains a concrete coupling plus an explicit price, not merely existence or a minimum over a compact set.

## Reverse inequality

Set nu=a/2. For strictly positive functions f,g apply the Gibbs variational principle to log E_P[f(X)g(Y)], and insert the preceding coupling for arbitrary mu,eta. Optimizing over the two marginals separately gives
    log E_P fg >= (1/nu)log E_u f^nu + (1/nu)log E_v g^nu.
Indeed the cost (1/nu)D(mu||u) is precisely the dual penalty for the log power mean. For nonnegative f,g take decreasing positive approximations. This works even when the entries of either function vanish, and for nonuniform original marginals. For a beta-digit pair with both marginals uniform and each joint probability >=varsigma/beta, take nu=varsigma/(2 beta). Uniform across beta∈{2,3}: nu=varsigma/6 works and c'=6/varsigma−1.

This is within a fixed factor of the correct order as varsigma→0. For P=(1−lambda) uniform diagonal +lambda uniform product, lambda=beta varsigma, take f=1+epsilon h,g=1−epsilon h with h mean zero, variance one. Expansion gives LHS 1−(1−lambda)epsilon², RHS 1−(1−nu)epsilon²+O(epsilon³). A common one-pair reverse exponent cannot exceed lambda. Our guaranteed nu is lambda/(2 beta²). No sharp constant claim.

## Digit tensorization and concrete two-stage budget

For H1,H2,U as in source lemma rate_reverse, each next digit pair given their lower digits has uniform marginals and joint atoms >=varsigma/beta, because the lower digits fix the carry (or borrow). Apply the inequality on the highest digit conditional on the lower ones and repeat downwards, exactly as the original source; the two new functions are on their own lower prefixes since marginals remain uniform. With normalized densities bounded by B1,B2, use f^nu>=B1^(nu−1)f and similarly g. It follows that each target residue has mass at least
    Omega^(-1) (B1 B2)^(-(6/varsigma−1))
uniformly in the number of digits, provided the lower-digit conditional floor holds at every step.

In the two-successive-matches lemma, it suffices to impose explicit inequalities
    (96/varsigma−8) xi < epsilon2,
    (36/varsigma−3) zeta < min(epsilon1,xi).
All source steps on fixing carry, conditioning on a list of block counts, retaining compatible low fibers and bounding exceptional samples are otherwise unchanged. These are intentionally conservative sufficient constants; actual beta-specific constants can be smaller. This removes an opaque compactness parameter, not the separate ineffective separation bounds elsewhere in the paper. In particular it does not automatically produce a larger matching range for the [peer's improved upper continuation estimate](https://github.com/eliottcassidy2000/math/commit/193b7cba33ce335ed8c162601b33f70cb2e76087), which requires checking the rest of the lower-match proof.

Numerical control (not used for proof): tested beta=2,3, lambda=0.05,0.2,0.6,1 on the diagonal-plus-product pair law and all new marginals with denominator eight. The direct maximal coupling kernels yielded no violations in 8,424 cases; largest observed ratio D(R||P)/[(2/a)(D(mu||u)+D(eta||v))] was 0.132319. To reproduce, for source coordinate i and destination j put mass min(u_i,mu_i) on i=j, and surplus_i*deficit_j/TV on all pairs when TV>0; divide each row by u_i to obtain the conditional kernel. Transport P by both kernels and calculate the entropies directly.

Three archive lenses read:
- [Relative replica entropy bound](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/results/cauchy_switching_walk_relative_entropy_replica_bounds_20261211.md) preserves weakness of correlations as a multiplicative resource instead of an additive error.
- [Fixed-support quota optimizer sharp path bound](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/absolute-shtuka-fixed-support-entropy-optimizer-sharp-lipschitz.md) prices moving actual marginals on a marked support. Here full support permits the explicit maximal-coupling repair and relative entropy cost.
- [Adaptive seen-set critical TV](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/reconnection-adaptive-seen-set-critical-tv_20261215.md) shows why the prefix-dependent law cannot be replaced by unconditioned independent bits; our digit argument retains each conditional pair.
