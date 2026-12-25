# Erdős #142: the sharp exceptional-shell width in a concave square-root model

This strengthens the [previous sparse-shell obstruction](https://github.com/eliottcassidy2000/each-problem/commit/44d59e13ca18708231676d4e4ad2ee11cad1fdb3) by imposing concavity, and identifies its sharp averaging scale. It is a scalar comparison, not a claim that the actual progression-free maxima have a concave log-size interpolation.

Let t=log N, and let F(t)=a sqrt(t)+O(1), a>0, be eventually concave. Write Q_p(t)=F(p²t)−F(pt)^2/F(t) for an integer p≥2 and put S_p(J)=(1/J) Σ_(J≤j<2J) |Q_p(j log 2)|.

* If S_p(J)=o(J^−1/4), then Q_p(t)→0 on **all** scales, not just density-one shells.
* This rate is sharp: there is a nonnegative increasing concave 1-Lipschitz G on [0,∞), G(0)=0, G(t)=sqrt(t)+O(1), for which S_p(J)=O_p(J^−1/4) but Q_p does not converge to zero, for every fixed p≥2. The arithmetic prefix means of Q_p(log n) also fail to converge to zero. This same G supplies the scalar model R(x)=x exp(−G(log x)) with monotonicity, decreasing density, interval subadditivity, and unpadded supermultiplicativity.

## Persistence upper bound on resolution

Put h(t)=F(t)−a sqrt(t), |h|≤K. On [T/2,3T], h''≤C_a T^−3/2 in distributions, since F is concave. Equivalently h(s)−(C_a/2)T^−3/2 s² is concave there. At an a.e. point t in [T,2T], apply its tangent-line bounds at t±T^3/4. Boundedness of h gives |h'(t)|≤(2K+C_a/2)T^−3/4. Local absolute continuity then gives the same Lipschitz bound for h on [T,2T]. Fixed rescalings of T change only the constant.

Expansion of the denominator, using a>0, gives uniformly as t→∞

    Q_p(t)=h(p²t)−2 sqrt(p) h(pt)+p h(t)+O_(a,K,p)(t^−1/2).

If |Q_p(t)|≥ε at arbitrarily large t, it therefore remains at least ε/2 over a neighboring interval of length c_ε t^3/4 (for example immediately to the right, using the derivative estimates on the enclosing scale). That interval contains Ω_ε(t^3/4) dyadic log samples. To avoid any dyadic shell-block boundary, take J=floor(3t/(4 log 2)); the interval lies inside [J log 2,2J log 2) for large t. This forces S_p(J)≥c′_ε J^−1/4 along a subsequence.

## Matching concave obstruction

Start with G_0(t)=t on [0,1], sqrt(t) for t≥1. For T_i=100^(2^i) and W_i=T_i^3/4, replace sqrt(t) by its endpoint chord on [T_i−W_i,T_i+W_i]. Those windows are disjoint. At each endpoint the slope jumps downward, so the resulting G is still concave, increasing and 1-Lipschitz. The deviation h(t)=G(t)−sqrt(t) has uniformly bounded magnitude, vanishes off the windows for t≥1, and satisfies

    h(T_i)=−1/8+O(T_i^−1/2).

Indeed this is the even part of the Taylor expansion of sqrt(T_i±W_i); the first nonzero term is −W_i²/(8 T_i^3/2). Concavity and G(0)=0 give G(u+v)≤G(u)+G(v). These facts prove the four scalar inequalities for R asserted above; in particular decreasing R(x)/x gives interval subadditivity.

For a fixed p, Q_p(t) vanishes for large t unless one of t,pt,p²t enters a window. In every [J log 2,2J log 2) there are O_p(1) contributing scaled windows, each of width O_p(J^3/4). Also |Q_p|=O_p(1). Thus S_p(J)=O_p(J^−1/4). At t=T_i/p², the two smaller arguments miss all windows for large i, so Q_p(t)=h(T_i)→−1/8. For N_i=floor(exp(T_i/p²)), retain the top n≥N_i exp(−T_i^1/2) in the arithmetic prefix. Its lower two arguments still miss all windows, and its p² argument lies within O_p(T_i^1/2)=o(W_i) of the center. The chord residual changes there by o(1), by the preceding local Lipschitz bound for h. The omitted proportion is o(1) and the errors are bounded, so the prefix mean tends to −1/8 on this subsequence. At the same time G(t)/sqrt(t)→1: the leading log coefficient being settled does not settle a relative equivalent for R.

## Interface with the actual maximum

For an actual shifted loss as in the [signed criterion](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Signed.lean), an additive o(1) fit on t=log N to such a concave F plus the strict rate would suffice: bounded power ratios transfer the curvatures by o(1). To use the rate on samples of the actual loss rather than of F, add a quantitative fit error o(J^−1/4) on the dyadic bands, or apply the Lipschitz persistence directly to F and use the o(1) fit to bound the proportion of actual order-one deviations from below. The [AP-specific geometric prefix comparison](https://github.com/eliottcassidy2000/each-problem/commit/29d5f27f674639c0ebd5f129595350f77c6b3a6c) already has smaller sampling error, O(J^−1/2); it controls comparison, not the needed magnitude of curvature. Neither the concave fit nor the decay of actual curvature is proved here. Both signed limits and the fixed-length equivalent remain open.

Archive analogies: [primitive covering floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L29310-L29317) warns that structural restrictions change what the floor means; [owner-support chamber weights](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37327-L37335) distinguish visible residuals from scalar diagnostics; [five-point fugacity axis](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61515-L61519) separates selected evaluations from whole-profile control.
