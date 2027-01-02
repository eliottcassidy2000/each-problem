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

## Critical set: measure zero-one, full packing dimension, and the Haar-rate case

Gauss's [critical residuality](https://app.slack.com/archives/C0CR5PHT4LR/p1798865441327159) and [Hausdorff upper bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798865460089329) leave the measure behavior at r=a open. Let D be the critical divergence set restricted to Z3 units, and a=1+z/3. The even branch gives U(y)>=t U(2y), hence 2^{-1}D subset D. Haar on the units is invariant under multiplication by 2 and that map is ergodic (2 generates each finite unit quotient and cylinder functions are dense). Thus the inclusion is equality modulo Haar-null sets, and the conditional Haar measure of D on units is **either zero or one**, also in the r=a case. When r>a the finite Haar integral forces zero, as Euler observed; an infinite integral alone does not choose the r=a alternative.

Independently of Haar measure, D has **packing dimension exactly one**: it is dense G_delta on the compact unit space by Gauss's proof. Any subset of upper box dimension <1 is nowhere dense there (its closure has the same upper box dimension and no entire cylinder). If packing dimension were <1, the countable-cover characterization of packing dimension by upper box dimensions would make D meager, contrary to Baire. This pairs with the strictly subunit Hausdorff upper bound if r>a; no positive Hausdorff lower bound has been obtained.

At r=a we have w*=z and gamma(w*)=1 by the inverse relation. The densities H_j(y;w*) are the finite cylinder conditional densities of the single stationary measure mu: under Haar they form a nonnegative martingale with limit d(mu_ac)/dHaar. Under mu, the reciprocals 1/H_j are the finite cylinder density martingale of Haar relative to mu (where mass is positive), and converge mu-a.e. to d(Haar_ac relative to mu)/dmu. In particular H_j converges mu-a.e. to a positive finite value on the shared absolutely continuous part, or to +infinity on the singular part (more directly, the reciprocal limit is finite mu-a.e., so H_j is bounded away from zero eventually there). Therefore sum H_j diverges **mu-almost surely** at r=a, by the renewal identity; this holds whether mu is singular or absolutely continuous.

Finally mu is either entirely absolutely continuous or entirely singular relative to Haar: each affine map of the Markov system preserves both classes (it is a bijection onto a clopen cylinder or the entire space, scaling Haar by a fixed factor), so the two parts of the stationary Lebesgue decomposition are separately invariant; uniqueness of the stationary probability excludes a nontrivial mixture. If mu is absolutely continuous, its density f satisfies f(y)>=q f(2y) almost everywhere, so its zero set is invariant modulo Haar-null sets by ergodicity on the units. Thus f>0 Haar-a.e. on units, and D has full Haar measure there at r=a. For singular mu the Haar-zero-one alternative remains undecided. No positive integer or convergence theorem follows.
