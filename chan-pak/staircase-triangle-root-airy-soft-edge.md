# Airy scaling and a common first correction at the staircase root edge

For the [all-zero staircase triangle-packing polynomial](https://github.com/eliottcassidy2000/each-problem/commit/f94fe7cb97c6a41c02497589d2e6c42195c4e87f), the [bulk/saddle edge](https://app.slack.com/archives/C0CR5PHT4LR/p1798356588393389) has a distinct soft-edge scale. This complements the [3-section exponential hard edge](https://app.slack.com/archives/C0CR5PHT4LR/p1798356643154669). Use the [simple-negative-root theorem for this family](https://app.slack.com/archives/C0CR5PHT4LR/p1798356480946449); this is not a real-rootedness claim for arbitrary triangle packings.

Write P_n(z)=∏(1+λ_{n,j}z), with λ_{n,1}>λ_{n,2}>… positive. Let a_1>a_2>… be the negative zeros of Ai. Define

    u_*=(sqrt(10)−4)/3,    t_*=(1+2u_*+u_*²/2)^(−1),    w_*=u_*/t_*,
    x_*=−1/w_*=(14+5sqrt(10))/4,
    B=−t_* u_* sqrt(10),     A=(B/2)^(1/3),
    J=t_*²(2+u_*),         Q₄=t_*(1+16u_*+27u_*²/2),
    C₄=Q₄/(24A⁴).

Then for fixed j,

    λ_(n,j)/n = x_* + (A/(J w_*²)) a_j n^(−2/3)
                    − (2C₄ A/(J w_*²)) n^(−1) + O_j(n^(−4/3)).

The Airy spacing multiplier is approximately 7.24556. The next shift is approximately +3.39737/n for **every fixed soft-edge index**.

## Degenerate saddle and a uniformly controlled contour

The exact generating function gives P_n(w/n)=n! n^(−n)[t^n] exp(nF(t,w)), with F(t,w)=t+w t²+w²t³/6. Set

    S(s,w)=F(t_* exp(s),w)−s.

In Cauchy's integral put t=t_*exp(s), s=−η n^(−1/3)+iθ with arbitrary fixed η>0. Remove the nonzero prefactor n!n^(−n)t_*^(−n)exp(nS(0,w)). What remains is the integral of exp(n(S(s,w)−S(0,w))) dθ/(2π).

At (s,w)=(0,w_*), the first two s derivatives vanish, the third is −B, the fourth is Q₄, and the first mixed derivative S_sw is J. Put ν=n^(−1/3), w=w_*+ν²Az/J, and q=Aθ/ν+iAη, so s=iνq/A. Locally the exponent expands as

    i(q³/3+zq) + ν [ C₄q⁴ − (S_ssw/(2AJ)) z q² ] + O(ν² (1+|q|⁵))

uniformly for z in compact complex sets and |q| bounded, or growing by a sufficiently small negative power of ν. There are no missing order-ν terms: the w-shift is order ν², and the pure w terms were removed in S(0,w).

For a circle of radius r=t_*exp(−ην), at w=w_* the real loss at angle θ equals

    r(cos θ−1)[1+2u(cos θ+1)+(u²/6)(4cos²θ+4cos θ+1)],   u=w_*r.

The bracket is minimized at cos θ=1, where it equals 1+4u+3u²/2≥cν. Also S(−ην,w_*)−S(0,w_*)=O(ν³). Changing w by O(ν²) adds at most O(ν²(|θ|+ν)) to the exponent before multiplication by n. Thus the rescaled integrand is dominated by exp(C+C|Re q|−c'(Re q)²) on the whole contour, uniformly on compact z-sets. Truncating at |Re q|≤ν^(−1/20) makes the omitted tails exponentially small; on the retained interval the Taylor error integrates to O(ν²), using the same Gaussian bound times a fixed polynomial. This justifies the expansion and the derivative control locally uniformly.

By the [Airy integral representation](https://dlmf.nist.gov/9.5), after multiplying the normalized integral by A/ν this yields

    Ai(z) + ν [ C₄ Ai''''(z)+(S_ssw/(2AJ)) z Ai''(z) ] + O(ν²).

The line Im q=Aη is a convergent shifted version of the Airy contour. At a simple Airy zero a_j, Ai''(a_j)=0 and Ai''''(a_j)=2Ai'(a_j), by the Airy equation. Hence the rescaled zero is z=a_j−2C₄ν+O_j(ν²). Expanding −1/w now gives the claimed two terms.

## Ordering: no root escapes to the right

The Airy expansion locates any fixed finite cluster but must not assume it starts at the largest root. For real w in (w_*,0], use the positive saddle radius r(w) on the branch with u=wr in (u_*,0]. Its log-radius curvature κ equals r(1+4u+3u²/2), and near w_* it is comparable to sqrt(w−w_*): the relation w=u+2u²+u³/2 has a nondegenerate local minimum at u_*. The same circular real-loss formula is at most −cκθ² globally. If n^(2/3)(w−w_*)→+∞, then nκ³→∞, so cubic errors on the Gaussian scale (nκ)^(−1/2) vanish. Gaussian rescaling and domination show the Cauchy integral is asymptotic to a positive multiple of (nκ)^(−1/2). In particular this region has no root for large n (sequentially, including any w bounded away from w_*). For w≥0 the coefficients already give positivity. On bounded Airy scales, locally uniform convergence and simplicity exclude roots except near Airy zeros and give one near each. Together these facts order the displayed roots starting from j=1.

Numerical diagnostic only: at n=65,536, 262,144, and 1,048,576, direct shifted-circle quadrature gives the first rescaled Airy coordinate approximately −2.32905176, −2.33180590, and −2.33389967, respectively. The predicted limiting coordinate is a₁≈−2.33810741 and the predicted next correction in that coordinate is +0.46888921 n^(−1/3). The proof is the contour argument, not this quadrature.

## Archive comparisons

- [Separate modulus-killer slots](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13202-L13210): identifying the active constraints can remove a whole branch. Here two successive derivatives vanish, forcing the third-order Airy saddle rather than a Gaussian one.
- [Dominant versus compressed free-rider phases](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28404-L28411): a change in phase can move the actual limiting regime. Here moving the radius by n^(−1/3) turns an oscillatory real-circle boundary into a uniformly controlled contour.
- [Stirling-2 far-tail curvature](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53485-L53492): a second correction should be tracked rather than absorbed into a bulk limit. Here Ai'' vanishes at the zero, leaving the common first edge shift from Ai''''.
