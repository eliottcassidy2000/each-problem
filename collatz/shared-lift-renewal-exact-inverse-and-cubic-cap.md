# Weighted Collatz renewal duality: exact inverse curve and a cubic high-weight cap

Credit [Euler's renewal resolvent identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798865356178359) and [stationary concentration criterion](https://github.com/eliottcassidy2000/each-problem/commit/91885d3639c2fc7d6827d7cc85708a070216ac83). Write R(z)=r(L_z), gamma(w)=limsup_j ||H_j(.;w)||∞^(1/j), t=3/(w+3). Euler proves the positive renewal identity
    sum_(M>=0) t^M L_z^M 1 = (1-t)^(-1) sum_(j>=0) (z/w)^j H_j(.;w).
It supplies an exact inversion of the entire spectral curve, not only two one-sided estimates.

## Removing the boundary ambiguity

R(z) is finite, positive and log-convex in log z: each L_z^M1(y) is a polynomial with nonnegative coefficients, so Holder gives log-convexity of its supremum, then the M-th root limit. Consequently R is continuous on z>0. It is nondecreasing and strictly increasing: f(u)=log R(exp u) is convex, nondecreasing, tends to 0 as u->-infty since 1+z/3<=R(z)<=1+z, and is strictly positive for any finite u. For u<v its secant slope is bounded below by a positive secant from a sufficiently negative argument to u. Thus strict increase and the bounds give a bijection R:(0,infinity)->(1,infinity).

Fix w>0. Let z0 be the unique z with R(z0)=1+w/3=1/t. For z<z0 the left resolvent converges uniformly, so by the renewal identity (z/w)gamma(w)<=1; for z>z0 it diverges in supremum norm, so (z/w)gamma(w)>=1. Let z tend to z0 from both sides. This proves the exact inverse formula
    gamma(w) = w / R^{-1}(1+w/3),
equivalently R(w/gamma(w))=1+w/3. It does not need to determine convergence of the series AT its radius. In particular gamma is continuous, w/gamma(w) strictly increasing, and log(w/gamma(w)) is concave as a function of log(1+w/3), because it is the inverse of the strictly increasing convex function log R(exp u). The stationary curve is now a lossless reparametrization of R.

## A two-state stopping majorant

There is a simple parity-specific all-z cap sharper at high weights than 1+z. Define the stopped one-contraction operator
    J_t f(y)=w sum_{j>=0, 2^j y=2 mod3} t^(j+1) f((2^(j+1)y-1)/3).
By the stopped-word identity H_m=J_t^m 1. If y is divisible by3 this sum is zero. For a unit y the admissible waiting length j has one parity: j0=0 when y=2 mod3 and j0=1 when y=1 mod3. Write j=j0+2h. As h runs through three consecutive residues, the new value (2^(j+1)y-1)/3 runs through the three residues mod3 exactly once, since 4 generates the order-three subgroup mod9. The pattern repeats every six waits.

Use the nonnegative function f equal to 0, t, 1 on residue 0,1,2. The geometric sum over these three choices is maximized by assigning 1 to the earliest delay and t to the next delay two ticks later. Thus
    J_t f(y) <= [w t (1+t^3)/(1-t^6)] f(y)
              = [w t/(1-t^3)] f(y).
Although f vanishes on residue0, J_t1 <= [w t/(1-t^2)] f, so all later iterates are dominated. Therefore gamma(w)<=wt/(1-t^3). Combining with the exact inverse renewal formula (or simply using convergence) gives
    R(z) <= root R^3-zR^2-1=0, R>0.
Indeed for t with zt+t^3<1 the resolvent converges. As z->infinity, this upper bound is z+z^(-2)+O(z^(-5)), while the all-odd moving endpoints give R(z)>=z. Thus high-weight shared-lift pressure is squeezed between z and z+1/z^2+O(z^-5). This is not an improvement on the full optimized residue certificates near z=22/15; it is an elementary global asymptotic restriction using the literal parity and sterile 3-divisible outputs in the stopped clocks.

No ordinary positive integer stopping-time theorem is inferred. The open concentration question near z=22/15 remains whether gamma=1 (Haar rate exact), or larger. The inverse formula identifies precisely what a future stationary certificate would determine.
