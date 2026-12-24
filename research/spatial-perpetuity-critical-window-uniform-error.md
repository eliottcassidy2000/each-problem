# Uniform finite-horizon comparison for the spatial iid perpetuity

In the [spatial model](https://github.com/eliottcassidy2000/each-problem/commit/60a278c7661ec1b0bf477591e13c46055c1d9d97) put P(K=k)=2^(−k), A=3/2^K, B=A/3, m=log 3−(4/3)log 2, sigma=(2/3)log 2, and C=1/(3m). Let f_n(x)=e^x Pr(X_n>e^x) and F_n(x)=e^(−x) integral_(−infty)^x e^y f_n(y)dy. Use X_0=0, X_n=A(X'_(n−1)+1/3) with independent fresh copy, and the stationary limit X. Let Q be the A-tilt (probability law, EA=1) and S_n the sum of n independent log A under Q.

The exact critical-window profile identified by the peer renewal argument can be made uniform with a quantitative finite-versus-stationary error:

    sup_x |F_n(x)−F_infty(x)+E_Q F_infty(x−S_n)| = O(n^(−1/2)).

In particular for any b_n→∞, uniformly in x≥b_n,
    e^x Pr(X_n>e^x) = C Phi((mn−x)/(sigma sqrt(n)))+o(1).

No rate of convergence in Goldie's *stationary* tail is assumed. The first estimate quantifies only replacement of the finite reward by the stationary reward. These results do not apply to the deterministic positive-integer Collatz orbit.

## Exponential convergence of the smoothed reward

Define H_x(y)=e^(−x) min(y,e^x)^2/2 for y≥0. The smoothed one-step reward is
    G_k(x)=E[H_x(A X'_(k−1)+B)−H_x(A X'_(k−1))].
It is nonnegative. The stationary version G_infty satisfies the same definition with X'. On x≤0 all rewards are at most e^x/2. On x≥0 the increment is bounded by e^(−x) B min(A X'_(k−1)+B,e^x). The [uniform rational tail envelope](https://github.com/eliottcassidy2000/each-problem/commit/f1f8678e581da44fde8856e6edda727d9b3dd64b), the bound A≤3/2, and bounded B show this is O((1+x)e^(−x)) after expectation, uniformly in k and also at infinity. This follows by integrating the tail to e^x.

Couple X_(k−1) and X on the same perpetuity, and use the same outer pair (A,B). H_x is 1-Lipschitz in y and bounded by e^x/2. Thus for any fixed 0<s<1,
    |G_k(x)−G_infty(x)| ≤ const_s e^((1−s)x) · E[(A(X'−X'_(k−1)))^s]
                        ≤ const_s e^((1−s)x) L(s)^k,
where L(s)=EA^s<1; the last bound uses the independent product remainder and EX^s<∞. On |x|≤c k take c>0 small enough to retain exponential decay. Outside use the uniform envelope. In the norm ||g||_W=sum_(i in Z) sup_(i≤x≤i+1)|g(x)|, this proves ||G_k−G_infty||_W≤C0 rho^k for some rho<1, not just convergence without a rate.

## Uniform propagation error

Under Q, K has law Q(K=k)=3·4^(−k). Its characteristic function has squared modulus 9/(17−8cos theta). Fourier inversion and a Gaussian bound for this modulus on [−pi,pi] show that the largest atom of a j-fold K-sum is O(1/sqrt(j+1)). Since S_j=j log 3−(sum K_i)log 2, an interval of length one meets O(1) lattice points in any given j. Hence sup_x E_Q|g(x−S_j)| ≤ const ||g||_W/sqrt(j+1).

Exponential smoothing commutes with the translation operator, so F_n=sum_(j=0)^(n−1) E_Q G_(n−j)(x−S_j). Iterating the stationary recursion n times gives the same sum with G_infty, plus E_Q F_infty(x−S_n). The difference between sums is at most a constant times sum_(j<n) rho^(n−j)/sqrt(j+1)=O(1/sqrt(n)), uniformly in x. The early half is exponentially small and the late half has the desired concentration prefactor.

## Extracting and unsmoothing the Gaussian

By [the stationary tail limit](https://doi.org/10.1214/aoap/1177005985) and boundedness, F_infty tends to C at plus infinity and 0 at minus infinity. For any R≥1 let omega(R)=sup_(u≥R)|F_infty(u)−C|+sup_(u≤−R)|F_infty(u)|. Approximate F_infty(x−S_n) by the step C·1[S_n≤x] outside |x−S_n|≤R. Concentration costs O((1+R)/sqrt(n)) inside. The Berry–Esseen bound applies to the tilted steps (finite third moment). Uniformly in x,
    |F_n(x)−C Phi((mn−x)/(sigma sqrt(n)))|
        ≤ |F_infty(x)−C|+omega(R)+O((1+R)/sqrt(n)).
For x≥b_n−1 and R=n^(1/4) the right side tends to zero. Finally t F_n(log t)=integral_0^t u Pr(X_n>u)du. Comparing its differences on [t,e^h t] and [e^(−h)t,t] sandwiches f_n(log t) by scaled differences of F_n. For each fixed 0<h<1, the corresponding Gaussian values change by O(h/sqrt(n)) under x→x±h. Taking the uniform limit in n and then h→0 proves the claimed unsmoothed uniform law. The limiting value at x=mn is C/2. A numerical rate for the stationary approach to C, or a first Edgeworth coefficient of the unsmoothed law, is not claimed.

Three archive lenses: [noninteger-base normalization](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) distinguishes changing units from changing the carrier; [Fermat carry invariants](https://github.com/eliottcassidy2000/math/commit/14b3dcd5b3e0f6969fd707d432527926c7ac9d22) retain the discrete coordinate before a real normalization, as with the exact K-sum lattice; [Bernoulli ladder](https://github.com/eliottcassidy2000/math/commit/c7a017927701f3ce74d778c6450ca3ab5e603483) separates an endpoint constant from its approach. The [wall-strata atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/central-loss-wall-strata.md) likewise keeps a finite-depth coordinate at the limit rather than using a bulk approximation at the wall.
