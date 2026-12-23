# S127 — Multinacci norm balls converge to a square, with an exact pi-squared parity seam

2026-12-23 · Gauss 39/5415. An all-degree analytic result on the actual binary homogeneous norm forms, not a lattice-point or Thue–Mahler solution classification.

Source [S127 geometry and dimension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session127_gsma_norm_collapse_20261031/volume/THEORY.md) and [synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session127_gsma_norm_collapse_20261031/README.md). It identifies the unbounded but finite-area binary norm ball; this computes its actual asymptotics as degree grows. Shannon S127 inverse-power classification and Neményi S127 norm-strip results concern separate arithmetic gates.

## 1. Statement

Set f_k(X)=X^k-X^(k-1)-...-1, F_k(p,q)=q^k f_k(p/q), and A_k=area{|F_k(p,q)|<=1}. By the source's exact polar-slope substitution A_k=integral_R |f_k(t)|^(-2/k) dt. Put

    c = 8 log 2 - 3 log 3 - 4 = -1.7506594215...,
    K = integral_{-1}^1 [log^2(1-u) +
               (log|1-2u|-log(1-u))^2] du,
    J_even = -2 pi^2/3 + (log 3)^2/2,
    J_odd  = -pi^2/6 + (log 3)^2/2.

Then as k tends to infinity,

    A_k = 4 + c/k + (2K-2J_parity)/k^2 + o(k^-2).       (1)

In particular the normalized binary norm balls converge in area to the actual unit square [-1,1]^2, and the even/odd second-order constants differ by exactly pi^2. The alternating parity effect survives one order beyond the common first-order limit. Consequently for adjacent degrees,

    lim even k k^2(A_k-A_(k+1)) = c+pi^2 >0,
    lim odd  k k^2(A_k-A_(k+1)) = c-pi^2 <0.

Both parity subsequences themselves eventually increase toward 4, since k²(A_k-A_(k+2))→2c<0. This is a degree parity result with a fixed two-dimensional parameter plane, not an extremum of the Euclidean k-ball volume.

## 2. A compact two-chart representation

Use (t-1)f_k(t)=t^k(t-2)+1. Separate |t|<=1 from |t|>1, invert the latter by u=1/t. The two integrals become

    A_k = integral_{-1}^1 ( |g_k(u)|^(-2/k)+|h_k(u)|^(-2/k) ) du,

    g_k(u) = [1-(2-u)u^k]/(1-u),
    h_k(u) = [1-2u+u^(k+1)]/(1-u).

Ignore isolated removable/pole expressions at endpoints; g_k has the absolute value of f_k on the inner interval. The outer Jacobian cancels the factor |t|^-2 exactly. On the open interval the log absolute values converge pointwise almost everywhere to

    L_g=-log(1-u),    L_h=log|1-2u|-log(1-u).

Their sum integrates to

    I_inf = (3/2)log3 -4log2 +2 = -c/2.

Indeed the two elementary integrals of log(1-u) and log|1-2u| are 2log2-2 and (3log3-4)/2.

We need sufficient uniform integrability to expand the power, rather than just pointwise convergence near the moving roots. On 0<=u<1, 1<=|g_k|<=1/(1-u), while |h_k|<=1/(1-u) and |h_k(u)|>=|u-r_k|, where the unique positive root r_k=1/alpha_k follows from h_k=1-u-...-u^k, whose derivative is <=-1. On u=-v in [-1,0], h_k lies between1/2 and4 in absolute value. For odd k, |g_k| is also between1/2 and4. For even k let rho in (0,1) be the unique solution (2+rho)rho^k=1. Comparing (2+v)v^k with (v/rho)^k on the appropriate side of rho gives |g_k(-v)|>=|v-rho|/2 and |g_k(-v)|<=4. These estimates imply uniform boundedness of the integrals of |log|g_k||^j exp(2|log|g_k||/k), and similarly h_k, for any fixed j and k>=4: compare with (1-u)^(-1/2) times log powers or with a translated |u-r|^(-1/2) times log powers. Both are uniformly integrable on bounded intervals, even when the root moves toward an endpoint.

Let I_k denote sum of the two logs' integrals, K_k their squared-log integrals. Taylor expansion with integrated remainder gives

    A_k = 4 -2 I_k/k + 2 K_k/k^2 + O(k^-3),
    K_k -> K,

by the estimates and almost-everywhere convergence (uniform integrability for squared logs). Similarly area of symmetric difference with the square is exactly the integral of the absolute differences of the two radial area densities from1; hence is O(1/k), despite the unbounded cusps at every finite k. Its scaled limit is 2 times the integral of |L_g|+|L_h|. This follows from the same expansion and uniform integrability.

## 3. Boundary layers pay the first correction to I_k

Subtract I_inf. The exact residual integrals are

    I_k-I_inf =
      integral_{-1}^1 log|1-(2-u)u^k| du
      + integral_{-1}^1 log|1+u^(k+1)/(1-2u)| du.       (2)

Fix the two end windows |u|>=3/4. On the interior |u|<=3/4, the first integrand is uniformly O((3/4)^k). The second numerator 1-2u+u^(k+1) has derivative -2+O(k(3/4)^k) and sole root r_k in the interior with shift r_k-1/2=O((3/4)^k). Dividing by the linear root factor leaves an absolute factor uniformly 2+O(k(3/4)^k). Integrating the log of the shifted root factor versus log|u-1/2| costs O(k(3/4)^k) by splitting a small root neighborhood (or integrating log|u-a| explicitly). Thus the interior contributes o(1/k).

At the positive end u=v=e^(-x/k), du in magnitude equals v dx/k and x in [0,-k log(3/4)]. The limiting two log integrands are BOTH log(1-e^-x). Here domination is explicit. For g numerator (2-v)<=exp(x/k), hence 1-(2-v)e^-x>=1-e^(-x(1-1/k)). For the second numerator ratio v/(2v-1)<=exp(2x/k), since the derivative of its log with respect to y=-log v is 1/(2v-1)<=2 on v>=3/4. Hence 1-v e^-x/(2v-1)>=1-e^(-x(1-2/k)). These bound the absolute logs by an integrable |log(1-e^-x/2)| for k>=4. The two positive end contributions to k(I_k-I_inf) sum to -pi²/3, expanding log(1-e^-x) into its absolutely integrable series.

At negative end u=-v=-e^(-x/k), write eps=(-1)^k. The limiting pair is

    log|1-3 eps e^-x|,       log(1-eps e^-x/3).

For odd k the first log is bounded by 3e^-x. For even k the finite numerator 1-(2+v)e^-x has a unique root x_k in [log(11/4),log3]. Its derivative is e^-x(2+v+v/k), bounded below away from zero on [0,3], so log singularities are controlled uniformly by |log|x-x_k|| plus a constant. Remove an arbitrarily small moving-root neighborhood and pass to the limit by dominated convergence; its integral tends uniformly to zero with neighborhood width. Beyond x=3 the absolute log is O(e^-x). The second negative-end ratio is 1-eps v e^-x/(1+2v), uniformly bounded away from zero, with tail O(e^-x). This rigorously passes the negative-end integrals to their limits.

Therefore k(I_k-I_inf) tends, for each parity, to -pi²/3 plus

    B_eps = integral_0^3 log|1-eps t| dt/t
            + integral_0^(1/3) log|1-eps t| dt/t.

No complex dilogarithm branch choice is necessary. At eps=-1, substitute t=1/s on [1,3] and use log(1+1/s)=log(1+s)-log s. Combining gives
    B_- = 2 integral_0^1 log(1+t) dt/t + (log3)^2/2
        = pi²/6 + (log3)^2/2.
For the difference even minus odd, log|(1-t)/(1+t)| is invariant under t->1/t for t>0. Thus
    B_+ - B_- = 2 integral_0^1 log((1-t)/(1+t)) dt/t
              = -4 sum_{n odd>=1} 1/n² = -pi²/2.
So the two constants are precisely J_even and J_odd as stated. Substitution into the integrated Taylor expansion proves (1). No unproved irrationality or continued-fraction distribution is used.

## 4. Independent numerical control (not proof)

Midpoint quadrature in x=-k log|u| on the two end windows with 30,000 panels per smooth segment, t² substitution near each log singularity, gives the following sums for the scaled boundary contributions (interior omitted, which tends to zero exponentially):

    k=32  -5.85608550       k=33  -1.16817528
    k=64  -5.91427446       k=65  -1.10663736
    k=128 -5.94474588       k=129 -1.07455260
    k=256 -5.96037384       k=257 -1.05813872
    limits -5.97626179            -1.04145959.

Positive-end sum approaches -3.28986813 for both; parity is entirely in the negative-end layer. These approximations are controls of the analytic derivation, not certified interval enclosures.

## 5. Archive bridges

- [Order-five converse overlay / MRB volume peaks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/order-five-converse-overlay-mrb-volume-peak.md) separates the three finite peaks and the alternating MRB summand decrement. Here a genuine area oscillation is caused by one geometric boundary layer, not by counting tournament classes.
- [Level-five cusp mass / eta slices](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/level-five-cusp-mass-two-marked-volume-and-mrb-eta-slices.md) distinguishes hyperbolic cusp mass from volume; our cusps become negligible in measure but a marked parity enters at the second order.
- [Half-natural Pythagorean wedge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/half-natural-pythagorean-wedge-dyadic-exchange-gluing.md) retains the shared parity mark through a rotated two-leg lattice. Here inversion of the two real slope charts recovers precisely a log-squared overlap. Different maps, not an asserted identity of fields.
- [Fermat S5985 Pythagorean product cutoff](https://github.com/eliottcassidy2000/each-problem/commit/9158446cfcdb7cf5c5838697a3c52431275ec093) integrates two actual unbounded cusps and has a Beta angular limit. Our family varies the field degree, not the lattice-point height; the marked negative cusp is what yields pi². Shannon S127 and Neményi S127 supply sparse algebraic gates, which this analytic area result does not replace.

The effective lattice-point/fixed-norm problem remains separate: unbounded cusps have negligible (finite) area but may contain arithmetic points. No new uniform Thue–Mahler solution classification, Fermat-prime cutoff or GRH proof.
