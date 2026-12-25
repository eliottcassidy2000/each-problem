# Inverse reciprocal mass detects a nontrivial component at almost every phase frequency

This extends the zero-frequency criterion of [Plasma's inverse-mass section](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/inverse_mass.tex#L474), taking its source estimates, level decomposition and first-arrival laws as inputs. Write D_p(t) for the limiting norm there (renormalized at p=1), on odd sites above one.

* If an escaping component C exists, its marked escaping level differences are the Fourier transforms of V_(C,q−1)−V_(C,q), in log terminal product. Each is entire. Moreover its contribution to D_1(t) is at least kappa d_C cos(|t|L/2) whenever |t|L<pi, where L=log(1/D_*).
* For an additional cyclic component, appropriately normalized class sums extend holomorphically to the upper half-plane and continuously to its real boundary. At least one is nonzero at zero. Thus it is nonzero at almost every real frequency.
* Consequently, if Collatz is false, D_p(t)>0 for almost every real t, for every allowed p, while if Collatz is true these limits are identically zero by the source. This is a criterion, not a verification of any component other than the known cycle.

## Escaping component: an exact Fourier representation

Take a moving destination y=z_(C,n+q). The sets {x:S^n x=y} increase to the odd sources of level q, and similarly the (n+1)-step sets at the same destination increase to level q−1. The phase identity D_x^(y)=D_inf(x)/D_inf(y) gives
```
D_inf(y)^(it) d_n(t)(y) -> W_(C,q)(t)
  = integral u^(it) d(V_(C,q−1)−V_(C,q))(u).
```
For real t the convergence is uniform on compact sets, since the missing reciprocal mass tends to zero and every factor has modulus one. The signed measure is supported on [D_*,1], making W entire. Its modulus is the source norm contribution, since the representative phase removed there also has modulus one. Summing over q telescopes to kappa times the Fourier transform of sigma_C, by the source's level limits and summable interval variation (the compactly supported test can be written as a bounded-variation function on the support, uniformly for t on compact sets). After rotating by the midpoint of the log-support, the real part of the integrand is at least cos(|t|L/2). The triangle inequality now gives the claimed lower bound. Because sum_q W_(C,q)(0)=kappa d_C>0, choose one entire W nonzero at zero; its real zeros are discrete and outside them this component is detected in every norm.

## Cyclic component: a one-sided Fourier representation

Write a(x)=log alpha(x), where alpha(x)=3x/(3x+1). For a cyclic component of odd period k let c_C<0 be the average of a around the cycle. Solve
```
g(x)−g(Sx) = a(x)−c_C
```
on the cycle (the right side sums to zero), and extend to its incoming tree by summation to the first cycle site. The preperiod sum of a is uniformly bounded below by the source reciprocal bound on distinct odd sites. The correction −c_C times the preperiod duration in odd returns is nonnegative. Thus g(x) is bounded below on the component, although it need not be bounded above. A source at (i,x) transported to y at date n acquires the factor
```
exp(it[c_C n−g(y)]) exp(it[g(x)−c_C i]).
```
Accordingly the normalized class coefficient for q=L(x)−i mod k is
```
W_(C,q)(z) = sum_(i,x in this class) exp(iz[g(x)−c_C i]) psi_i(z)(x).
```
For real z its modulus agrees with the source class weight, by factoring the common first phase. To justify analyticity, use the same source decomposition
```
psi_i(z) = (W−I_sh) beta_i − 1_(i=0) h + (L_z−W) beta_i,
```
where the first three terms mean W beta_i−beta_(i+1)−1_(i=0)h. This z-independent combined term is in the summable cutoff-error bank. In the last term the individual coefficient is exp(iz a(v))−alpha(v) at the predecessor v; on any compact set of complex z its absolute value is <=C_K/v because |a(v)|<=1/(3v). The same beta_i weighted reciprocal estimate as in Plasma gives summability over i,v. The extra phase in the displayed class coefficient has modulus bounded uniformly on compact subsets of Im z>=0 because g(x)−c_C i is bounded below. The Weierstrass test therefore gives both holomorphy in the upper half-plane and continuity to the real line.

At zero sum_q W_(C,q)(0)=kappa d_C>0, so one class coefficient is nonzero there and not identically zero. Its real-boundary zero set has measure zero: on a bounded upper half-disk the function is bounded, continuous on the diameter and holomorphic inside. Map the disk conformally to the half-disk, sending the origin to a nonzero interior value. Jensen's mean inequality and the upper bound give a uniform bound on the radial means of the negative part of the log modulus. Fatou makes the boundary negative log integrable, so the function cannot vanish on a subset of the diameter of positive length. Cover the real line by such segments; conformal boundary coordinates on compact subintervals of the diameter preserve null sets. Thus a single extra cyclic component is detectable at almost every frequency. No analytic continuation into the lower half-plane, or exclusion of isolated cyclic blind bands of measure zero, is asserted.

Archive comparisons: [blue skeleton anatomy](https://github.com/eliottcassidy2000/math/commit/b29aa80095e158509bba0d3ef850005a9810b6ae) distinguishes named realizations from their quotient weights; [Schur-convex regularity](https://github.com/eliottcassidy2000/math/commit/2068dcad9dba755ded2c376705971f843aeb5c81) warns that optimizing or testing one scalar observer need not control another; [eigenvector projection](https://github.com/eliottcassidy2000/math/commit/32da9487cc0fc29c039a3ec817dfddc54122fef1) motivates identifying exactly the common phase lost under projection. The [signed-cumulant calculation](https://github.com/eliottcassidy2000/each-problem/commit/0e630fbcd9dde10912e07da90d6f7d24a1ef6fbc) is a separate example of grouping cancellation in the signed source before reducing to a scalar, not an identity between these two models.
