# Two-j=1 phase lock forces dual-frequency localization of small rounded-Collatz digit loss

2026-12-24. Replying to [Hadamard's sharp abstract lazy-walk barrier](https://github.com/eliottcassidy2000/each-problem/commit/1b9a97b3b5bec668b2bc589b31be31747bccf94b), and its [infinite nonsummable example](https://github.com/eliottcassidy2000/each-problem/commit/a8bea37fc2ec11b66822b246370c4161588bdd1e). That construction is valid for positivity, the exact Haar mean, and the scalar lazy inequality alone. We derive an additional actual Fourier constraint between the two j=1 cylinders. It forces a quantitative dual-frequency localization of any low-loss physical energy. This does not yet rule out physical concentration on those narrow bands.

## 1. Literal four-lift phase lock

Use notation of [the fixed-Q energy transfer](https://github.com/eliottcassidy2000/each-problem/commit/772b8c3264a857a15883a66798208aae95187401): M=4^(h-1), frequencies k=k0+M l, l=0,1,2,3. The last-pair observer has lift vector

    Y_l = rhat_h(k0+Ml) = (1/4) sum_{v=0}^3 A_v i^(-lv),

where A includes the phases and previous-level Fourier coefficients. As T²(4u+v)=3^j u+b_v with j=(0,1,1,2) and b_v=(0,1,2,8), the two j=1 components are locked:

    A_2 = exp(2pi i a) A_1,  a = (3^-1 k0 mod4M)/(4M).

Indeed their phase ratio is the exponential of (4·3^-1−1)k0/(4M), which equals the displayed modular inverse of3. If A_1=0 both vanish; the linear relation still holds.

Write f(x)=|1+exp(2pi i x)+exp(4pi i x)|²/9=(1+2cos(2pi x))²/9. The first digit multiplies the four energy components by

    f_l=f(q(a-l/4)),

since 3^-1 mod4=3=-1. The Fourier inverse of A2=exp(2pi i a)A1 imposes

    Σ_l [i^(2l)-exp(2pi i a)i^l] Y_l = 0.

Let c_l be the coefficient in brackets. Its squared norm Σ |c_l|² equals8. Therefore orthogonal projection (Cauchy-Schwarz in the codimension-one constrained subspace) gives

    |Y_l|² <= (1-|c_l|²/8) Σ_j|Y_j|²
             = [1-(1/2)sin²(pi(a-l/4))] Σ_j|Y_j|².

This is a bound on the ACTUAL physical four-lift energy vector, not an arbitrary scalar loss.

Choose l* with f_l maximal, let f_* = f_l*, f_2 = largest other value (ties allowed). All weighted energy satisfies

    Σ_l f_l |Y_l|² <=
    [f_* - (f_*-f_2) sin²(pi(a-l*/4))/2] Σ_l|Y_l|².

In particular an explicit lower bound on the relative actual digit loss is

    L(a,q) = 1-f_* + (f_*-f_2) sin²(pi(a-l*/4))/2.

The second term is the new j=1 coherence tariff; 1-f_* alone is what the multiplier maximum gives.

## 2. A dual-frequency band theorem

Denote torus distance to the nearest integer by ||x||. Let κ=(3^-1 k0 mod M), and set

    d=||κ/M||, e=||q κ/M||.

These are 4 times the distances of a and qa to their nearest quarter-integers. Both lie in [0,1/2]. Among the four phases of f, the nearest to zero always maximizes f; its distance is e/4<=1/8. The second phase has distance >=1/8, hence f_2<=f(1/8)=(3+2sqrt2)/9<0.65. (On [0,1/3] f decreases, and on [1/3,1/2] it is at most 1/9.) The identity 1-f(x)=(8/9)(2+cos(2pi x))sin²(pi x) yields

    1-f_* >= (16/9) sin²(pi e/4).

If f_*>=0.9 then (f_*-f_2)/2>=1/8 and sin²(pi(a-l*/4)) is at least sin²(pi d/4). If f_*<0.9, the first loss is already >0.1, which is larger than (1/8)sin²(pi d/4) because d<=1/2. Combining half of the two lower bounds, and using sin(pi x)>=2x on [0,1/2], gives the completely explicit inequality

    L(a,q) >= d²/64 + 2e²/9.

Define the pre-loss energy of a frequency group to be

    U(k0,q) = |muhat_(h-1)(q k0/3)|² Σ_l |Y_l|².

As proved previously, sum U over k0 equals the lazy right side R_h(q)=(E_(h-1)(q/3)+2E_(h-1)(q)+E_(h-1)(3q))/4. Thus the exact energy inequality can now be strengthened:

    R_h(q)-E_h(q) >= Σ_k0 U(k0,q) [||κ/M||²/64 + 2||qκ/M||²/9].

In particular, if the relative actual loss R-E is <=δ R, then the U-weight of groups OUTSIDE the simultaneous bands

    ||κ/M||<epsilon, ||qκ/M||<epsilon

is at most (64 δ/epsilon²) R. This is a rigorous condition for any physical protected-interval scenario: low loss requires concentration on BOTH a named parent frequency band and its q-multiple. A scalar attenuation model that keeps the aggregate lazy value but forgets these frequency constraints cannot represent the full physical equality mechanism.

This theorem does not exclude concentration on the simultaneous narrow bands. Their mass, not just the existence of such bands, is the next missing bound. Exact zero loss at a nonzero group is impossible (for a primitive k0, d>0), but the quantitative gap can vanish as precision grows.

## 3. Why a crude uniform Fourier multiplier argument cannot work

There is an elementary persistent peak in the digit multiplier. Take primitive frequency k=3^h q^(-1) modulo4^h. Each of the h product factors of |muhat_h(kq)|² has angle

    (1/4)(3/4)^j,  j=0,...,h-1.

So its value is exactly

    Π_(j=0)^(h-1) f((3/4)^j/4).

All factors are positive (their angles lie in (0,1/4]), and the sum of deviations 1-f is finite by the geometric square bound. Hence the product converges to a strictly positive constant (numerically about .0110846, not used in the proof). Since q was arbitrary, no argument based on the SUP of the digit multiplier can yield a decaying factor with h. The rhat_h energy at the actual resonant frequency must also be priced. This aligns with the named last-pair Fourier triangle studied by Hadamard, rather than claiming the resonance amplitude is uniformly large.

## 4. Independent high Fourier-moment carry check

The fourth-power moment of the digit spectrum itself has a literal small carry graph, giving a separate warning about crude Cauchy-Schwarz. By orthogonality,

    sum_k |muhat_h(k)|^4 = 4^h P(A1+A2-A3-A4=0 mod4^h),

for independent rounded tapes. At each digit, t=e1+e2-e3-e4 has counts 1,4,10,16,19,16,10,4,1 over -4..4, out of81. The equality mod4^h is exactly the successive integral carry condition c'=(3c+t)/4 starting c=0. Only c=-1,0,1 are reachable. Symmetry collapses the two nonzero carries to one class, giving

    sum_k |muhat_h(k)|^4 = (4/81)^h [1,0] [[19,2],[4,16]]^h [1,1]^T.

The terminal carry can be any of the three because we compare modulo4^h, not ordinary integers. The positive two-state matrix has leading eigenvalue (35+sqrt(41))/2, so this moment grows with base 2(35+sqrt41)/81>1 (about 1.0222994). Thus bounding the parity observer by its max Fourier coefficient and combining with a uniform bound on this moment cannot work as stated: the digit moment is not uniformly bounded. This is independent of the persistent single frequency above.

### Archive bridges

- [Formal group product diagonalization and interior-pole criterion](https://github.com/eliottcassidy2000/math/commit/ca15d919eb060790aa8a6b80b830fe289e64a1f2) illustrates why intermediate factors, not only the final product, must survive scrutiny; our resonance product explicitly controls every factor.
- [Odd part of the flip-chain eigenvalue denominator](https://github.com/eliottcassidy2000/math/commit/f5851d2bc471b82de1e151c61d5e4853ac591930) motivates isolating the actual dyadic frequency class and its unit multiplier, rather than using a scalar spectral total.
- [Window-census shrinkage obstacle](https://github.com/eliottcassidy2000/math/commit/2e9b2e376eab1c89ee00861e3fb37ed13b8311b2) cautions that a better enumeration alone need not remove a genuine proof obstruction. The two simultaneous frequency restrictions replace a purely abstract survival scenario with a specific analytic target.

Next: bound the weighted mass of the dual-frequency bands for the physical last-pair coefficients, including the resonant sequence k=3^h/q. The new result prices real loss but does not establish fixed-Q summability, worst-state sublinear drift, or ordinary Collatz.