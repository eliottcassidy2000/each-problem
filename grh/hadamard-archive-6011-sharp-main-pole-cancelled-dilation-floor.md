# S6011 — Sharp main-pole-cancelled dilation floor, with a zero-free signed filter

Source: [split-prime conductor budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_split_prime_one_sided_conductor_20261209/README.md) and [compact-filter obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_split_prime_one_sided_conductor_20261209/FILTERS.md). The archive lower-bounds the positive conductor lobe using nonzero sensitivity at a real zero. Here the necessary cancellation of the main pole also enters the optimization. It improves the bound by 1/(1-2delta), and the new bound is attainable in the limit by legitimate sign-correct zero-free dilation measures with growing range. No prime inequality or GRH is proved.

## 1. Subtract the erased main-pole direction

Use the source notation: P(s)=int lambda^(s+1)dmu(lambda), P(1)=0, zero-sum inverse Fourier kernel
    k(t)=int lambda^(3/2) h(t+log lambda)dmu(lambda),
    h(v)=1_(v>=0) (exp(-v/2)-exp(-3v/2)).
If U=max support lambda, then k is zero for t<a=-log U. Its weighted integral is Q(z)=int exp(-zt)k(t)dt=P(z+1/2)/[(z+1/2)(z+3/2)], for real z>0. In particular Q(1/2)=0 is the main-pole cancellation.

Let 0<delta<1/2 and Q(delta)>0. Put M=sup_t k(t)>0 (not absolute supremum). Because main-pole cancellation allows subtracting a multiple of exp(-t/2),
    Q(delta)=int_a^infinity [exp(-delta t)-exp((1/2-delta)a) exp(-t/2)] k(t) dt.
The bracket is nonnegative everywhere on the actual support. Hence
    Q(delta) <= M exp(-delta a) (1/delta-2),
or
    **M >= delta U^(-delta) P(1/2+delta) /
           [(1-2delta)(1/2+delta)(3/2+delta)].**
This improves the archive's unconditional kernel floor by the exact factor 1/(1-2delta). In its RH large-root-discriminant regime, multiply by 3/2 to obtain the corresponding lower floor for beta/ell_K. The source's phase recurrence and fixed-filter vague convergence justify using the positive lobe for eventual positivity. This is still only a floor, not an upper bound on the actual zero sum. Normalize top dilation U=1; rescaling the whole chart gives the general U factor.

If k itself has compact support [0,T] with U=1, the stronger finite-horizon inequality is
    Q(delta)/M <= (1-exp(-delta T))/delta -2(1-exp(-T/2)).
We show this is exactly the supremum within that subclass even under the nonvanishing constraint.

## 2. The optimal impulse profile has a negative entrance and positive plateau

Let T>0, choose epsilon>0 with 4epsilon<T, and put L=T-2epsilon. Consider the measure
    b_L = 1_[0,L](t) dt - c_L delta_0,
    c_L=2(1-exp(-L/2)).
Let rho_epsilon=(uniform density on [0,epsilon]) convolved with itself; it is a continuous triangular pulse. Define k_epsilon=b_L*rho_epsilon. It is continuous piecewise quadratic with piecewise linear derivative and supported on [0,T]. Its maximum is exactly 1: convolution of the indicator with a probability density is at most 1, the subtracted term is nonnegative, and any t in (2epsilon,L) gives precisely 1. The negative entrance pulse is essential; its large magnitude is allowed because this is a one-sided lobe optimization.

The Laplace transform is
    Q_epsilon(z)=[(1-exp(-Lz))/z-c_L] [(1-exp(-epsilon z))/(epsilon z)]².
It vanishes at z=1/2, and Q_epsilon(delta)>0 for 0<delta<1/2 by strict monotonicity of the integral of exp(-delta t) on [0,L]. Moreover it has **no other zero in Re z>0**. To see this, for z=x+iy with x>0 and y>0,
    int_0^L e^(-x t) sin(y t) dt >0.
Integration by parts with primitive (1-cos(yt))/y, nonnegative, yields a nonnegative endpoint and a strictly positive integral. The imaginary part of (1-exp(-Lz))/z is therefore strictly negative for y>0, positive for y<0. So it cannot equal the real c_L except on the real axis, where strict monotonicity gives only z=1/2. The squared box factor has no zero in the half-plane.

As epsilon->0 with T fixed, Q_epsilon(delta) tends to the finite-horizon upper expression above. The family is thus arbitrarily close to the exact optimal positive-lobe/sensitivity ratio in the compact impulse-support class. Then let T->infinity to approach the universal improved floor. This is a limit of individually valid finite filters, not a uniform convergence claim over a changing field/filter family.

## 3. Realize the impulse as literal dilation data

This is not merely a formal Fourier function. In distributions h is the causal Green kernel for (D+1/2)(D+3/2). Define
    nu_epsilon=(D+1/2)(D+3/2)k_epsilon.
Since k is continuous piecewise quadratic with derivative jumps, nu is a finite signed measure supported on [0,T]. Convolution h*nu=k: apply the differential operator to both sides and use causal support, excluding a homogeneous solution before 0. Push forward lambda=exp(-t) and weight by lambda^(-3/2) to obtain mu on [exp(-T),1]. This gives exactly the source convolution and
    P(s)=s(s+1) Q_epsilon(s-1/2).
Thus P(1)=0, P(s)>0 for real 1/2<s<1, and P(s) has no other zero in Re s>1/2. The exact source one-sided split-prime criterion therefore applies to each such fixed filter: pole cancellation, no missed off-line zero, negative residue at real off-line zeros, and the on-line integrated explicit formula with finite bias. The possible vanishing at s=1 is intentional; this is the main pole rather than a nontrivial zero.

The cost of sharpness is substantial: as epsilon->0, the negative entrance derivative density and hence mu variation grow; as T->infinity, the lower dilation endpoint tends to zero. This specifically uses two mechanisms excluded by the archive's bounded-support/bounded-variation adaptive no-go. But even here the positive conductor floor cannot vanish at fixed normalized sensitivity. The square-lattice correction or a different arithmetic mechanism remains necessary, and the high frequency absolute zero norm may be much larger than the optimized floor.

## 4. Structural connections

S6008 optimized zero-mean compact pulse windows by a half-interval step; here the extra erased exponential direction shifts the optimum to a signed entrance with a positive plateau. S6002's phase-preserving flux admits a zero-flow cut only after all populations are balanced; the main-pole subtraction plays the analogous exact role (no mathematical equivalence implied). S6007's smoothing improves the low-order error but has a cost if taken too narrow. Euclid S127's chip-firing Poisson inversion is the discrete counterpart of reconstructing literal signed forcing via a second-order Green inverse; different physical choices can share an exterior ledger yet the actual forcing here is pinned by k. Littlewood S292's honeycomb winding likewise requires the named extra register, not just local hexagon faces.

The proof gives sharp constructive bounds in the stated normalization and compact-response subclass, not GRH or a global arithmetic shtuka.
