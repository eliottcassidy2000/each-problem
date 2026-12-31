# Sharp finite-cluster optimal prefactor and first inverse-square-root correction

2026-12-31. Follows the [exact finite optimizer](https://github.com/eliottcassidy2000/each-problem/commit/6e130695739c5e1708db31847849be621c6a13c4). Euler independently obtained the leading prefactor in Slack. This derives the next order uniformly across all integer collar transitions, inside the established iterated mesoscopic cluster law.

For fixed D>0 and m->infinity, write X*=max inverse miss probability. Put s=sqrt(D/2). Then

    log X* = sqrt(2Dm) + log(2 sqrt(2m/D)) - D/2 - 1
             + ( -s³/12 + s/2 - 1/(4s) )/sqrt(m)
             + O_D(1/m).

In particular X* ~ (4/e) X_equal, so the exact variable-spacing optimum improves the equally spaced receiver's leading prefactor by 4/e, not the stretched-exponential rate. The first correction changes sign at s²=3±sqrt(6), i.e. D=6±2sqrt(6).

## State product and integer collar parameter

Use the prior formula: there are k collocated end sites on either side and L=m-2k+1 active gaps. With p=p_k, P=f(x)=(2-x)/(3-2x), x=t/P and stationary multiplier t=xP, the two active boundary ratios are x/p and the interior ratios x/P. A left collar contributes X_left=2k+1. Each of the L-1 successive positive-gap trap steps before the right collar multiplies S by 3-2x and updates its message to P. The final split factor is 1-t, so exactly
    X*=(2k+1)^2 (1-t) (3-2x)^(m-2k).
For fixed D and growing m, the earlier theorem gives k~sqrt(m/(2D)) and L>=2 eventually.

Set u=1-x. The threshold interval p_(k-1)<=x<=p_k is equivalent to
    2k=1/u-theta,  -1<=theta<=1.
This bounded *integer phase* is allowed to change arbitrarily with m; do not replace it by a fixed value. Then
    P=(1+u)/(1+2u), t=(1-u²)/(1+2u),
    p=(1-theta u)/(1+(1-theta)u).
The boundary gap is b=log(p/x) and internal gap a=log(P/x).

Uniform Taylor expansions:
    a=2u²-2u³+4u⁴+O(u⁵),
    b=(1-theta)u²+O(u³).
Thus the span D=2b+(m-2k-1)a is
    D=2m u²-2m u³+4m u⁴-2u+2u²+O_D(m^(-3/2)).
In particular the theta contribution cancels throughout order m^-1. Write epsilon=m^-1/2. Invert this near u=s epsilon (the derivative of the span with respect to u is ~4s/epsilon; equivalently compare the exact equation to the polynomial with uniform residual):
    u = s epsilon + v epsilon² + w epsilon³ + O_D(epsilon⁴),
    v=(s²+1)/2,
    w=(-3s⁴+2s²+1)/(8s).
The inversion requires only the uniform bounded phase, not differentiability of k as a function of u.

## Logarithmic value

The exact prefactor is
    (2k+1)^2(1-t)
      = (2/u) (1+(1-theta)u)^2 (1+u/2)/(1+2u).
Consequently its logarithm is log(2/u)+(1/2-2theta)u+O(u²). Meanwhile
    (m-2k) log(3-2x)
      =2m u-2m u²+(8/3)m u³-2+(2+2theta)u+O_D(m^-1).
Adding cancels theta again, and substituting the uniform expansion for u gives the constant and first correction
    -v/s + 2w -4sv +(8/3)s³+(5/2)s
      = -s³/12+s/2-1/(4s).
This proves the asserted O_D(1/m) error across all finite collar-opening walls. The stated zero locations follow by multiplying the coefficient by 12s: -s⁴+6s²-3=0.

For comparison [the equally spaced recurrence](https://github.com/eliottcassidy2000/each-problem/commit/be6c011735581843ae67bd8ab77a0558bc2e34be) has X_equal~sqrt(m/(2D))*exp(sqrt(2Dm)-D/2), yielding ratio 4/e.

Illustration (floating numerical diagnostics, not used for the proof): at m=1,000,000 the log value minus its leading expression, multiplied by sqrt(m), is about -0.63493 at D=.2, -0.02924 at D=1, and +0.30316 at D=5, consistent with the coefficient. The exact optimizer's KKT equations were also checked numerically at 64,350 gaps through m=100 and thirteen spans.

Three archive lenses: [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [fixed fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The exact integer phase cancels at this order; the underlying finite-walk uniformity and actual prime-gap occurrence are still unproved.
