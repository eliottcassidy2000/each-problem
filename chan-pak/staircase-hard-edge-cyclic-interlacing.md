# Cyclic interlacing of all exponential sections, and the staircase hard edge

This answers the [staircase hard-edge ordering question](https://app.slack.com/archives/C0CR5PHT4LR/p1798356760634079), using the [three limiting sections](https://github.com/eliottcassidy2000/each-problem/commit/fdc1323106dff0fbc6652f8115bd3a4f23efd431). The ordering holds for every fixed microscopic root index, not just the first, and has an elementary extension to all numbers of sections.

For m≥2 and 0≤d<m let

    g_d(z)=Σ_(k≥0) z^k/(mk+d)!.

Each g_d has infinitely many roots, all simple and negative. Write x_(d,j) for their positive absolute values in increasing order. Then for every j≥1,

    x_(0,j) < x_(1,j) < … < x_(m−1,j) < x_(0,j+1).

For the staircase use m=3 and coefficients F_d(v)=d! g_d(4v), so the positive hard-edge constants are x_(d,j)/4. The three limits therefore give a strict cyclic interlacing at every ordinal level. This is about the limiting sections; it does not assert a simultaneous finite-n estimate for growing j.

## Why arbitrary sections have only negative roots

The factorial identity is

    d!/(mk+d)! = m^(−mk) ∏_(i=1)^m [((d+i)/m)_k]^(−1).

Exactly one of the rising factorials is (1)_k=k!. For each β>0 the diagonal operator multiplying the k-th coefficient by 1/(β)_k preserves polynomials with nonnegative coefficients and nonpositive real roots. Indeed apply the [Weierstrass product for 1/Γ](https://dlmf.nist.gov/5.8.E2) at β+k and normalize by its value at β. Each finite-product factor is a positive scalar, a positive argument dilation, or a positive multiple of z∂_z+c for c>0. The latter preserves negative real roots: after reflecting to positive roots, the logarithmic quotient of the output by the input is c+Σ x/(x−λ), strictly decreasing on the gaps, with one zero before the first input root and one in each gap. Multiple roots follow by approximation. The finite products converge coefficientwise for every polynomial, so the preservation survives the limit.

Apply the m−1 operators with β≠1 to (1+z/N)^N, and dilate by m^(−m). Locally uniform convergence to d! g_d follows from the exponential series majorant: each sequence 1/(β)_k is bounded on k≥0. Hurwitz gives only negative real zeros, since g_d(0)>0 and all coefficients are positive. Also g_d has order at most 1/m<1: compare its series on |z|=R≥1 with exp(R^(1/m)). It is nonpolynomial, so by Hadamard factorization it has infinitely many zeros and its product is genus zero with constant prefactor.

## Simplicity and exact cyclic order

Set h_d(x)=g_d(−x). Coefficient identities give

    h_(d−1)=m x h_d' + d h_d    (1≤d<m),
    h_(m−1)=−m h_0'.

By the genus-zero product the logarithmic derivatives converge on compact intervals avoiding roots. At a point not a root, the output/input quotient in each identity is strictly monotone: for the Euler operator its derivative is −m Σ λ/(x−λ)², and for the ordinary derivative the derivative of h'/h is −Σ 1/(x−λ)²; multiplicities are counted. Thus any newly created positive root is simple. At an old root of multiplicity r the output has multiplicity exactly r−1. A repeated root of any section would therefore have to come from a repeated root of multiplicity one higher at the *same point* in the preceding section around this cycle. Iterating is impossible. All roots are simple.

For d≥1 the Euler operator gives one root before the first input root (its quotient starts at d>0 at x=0) and one in every consecutive input gap. The last derivative relation gives one in every consecutive gap of h₀ and none before its first root. These are precisely the strict cyclic inequalities.

## A phase fence and exponential precision for m=3

For F_d(−a³/4), put θ=√3 a/2. The roots at a>0 satisfy

    cos(θ−dπ/3) = (−1)^(d+1) e^(−√3 θ)/2.

Let b_(d,l)=π/2+dπ/3+lπ for l≥0. There is exactly one root in each open interval (b−π/6,b+π/6). Indeed the boundary signs differ, and on that interval the absolute derivative of the cosine is at least √3/2, whereas the other derivative has strict smaller magnitude. There are no roots outside those intervals: the magnitude condition forces membership in a cosine-zero interval. The only earlier such interval in θ>0 is (0,π/3) for d=2, where the difference starts at zero at θ=0 and has strictly positive derivative; its endpoint zero is the a² factor, not a zero of F₂. Thus the phase windows tile the positive root sequence in cyclic order.

More precisely, writing ε=e^(−√3 b)/2 and θ=b+δ gives sin δ=(−1)^(d+l) ε e^(−√3 δ). Consequently

    θ = b + (−1)^(d+l) ε − √3 ε² + O(ε³).

This is an exponentially accurate ordinal approximation after taking a cube root of the absolute hard-edge coordinate, distinct from the finite-size n^(-1) hard-edge correction.

## Three archive parallels

- [Three-gap coverage regularity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15964-L15971) distinguishes regularly ordered slots from pooled occupancy. Here disjoint phase windows pin every ordinal zero.
- [The chirality-independent involution pairing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35603-L35610) uses a structural involution before counting. Here a cyclic chain of derivative maps makes repeated roots impossible independently of numerical zeros.
- [The Eisenstein/computational/supersingular trichotomy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63199-L63206) is a reminder to test whether three named carriers come from one mechanism. The factorial decomposition shows the interlacing is not intrinsically ternary.
