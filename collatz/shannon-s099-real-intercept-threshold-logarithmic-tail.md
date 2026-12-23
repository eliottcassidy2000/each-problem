# S99 extension: exact real critical moment and logarithmic tail law

Source: [S99 intercept moment boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/transfer/INTERCEPT_MOMENT_BOUNDARY.md). Use exactly its cheaper (3,3) controller on normalized odd Haar sources; the complete subtrees are independent under the stated law. This is not a claim about a fixed positive integer or a proof of Collatz.

## Theorem

There is a unique real threshold κ∈(3,4), determined by

    3^κ/(2^(κ+1)−1) + 7·3^κ/(2^(3κ+3)−1) = 2,

numerically κ≈3.239457120988355. The stopped intercept V satisfies E V^r<∞ exactly for 0≤r<κ, and at κ the moment diverges. In fact for a finite positive constant C,

    E V^r ~ C/(κ−r)       as r ↑ κ,
    E[V^κ ; 1≤V≤X] ~ C log X,
    (1/log X) ∫_1^X x^κ Pr(V>x) dx/x → C/κ.

This is an exact logarithmically averaged critical tail law, not an assertion of a pointwise power-law asymptotic.

### 1. Real exponent criterion

S99 proves the independent-child recursion

    V = V_1 U_2 U_3 + V_2 U_3 + V_3 + b U_1 U_2 U_3

at a branch (probability 1/7), and V=b at a leaf. Here 0<U≤3/2 and 0<b≤1/2. Write m(r)=E U^r; S99 proves m(r)=L_r+B_r m(r)^3, with B_r=3^r/(2^(3r+3)−1), L_r=3^r/(2^(r+1)−1)−B_r, and E U=1. The pure child contribution to E V^r is α(r) E V^r, α(r)=(1+m(r)+m(r)^2)/7.

For 3≤r≤4 use the elementary inequality for nonnegative x_i (four terms suffice):

    0≤(Σ x_i)^r−Σ x_i^r
       ≤ K Σ_(i≠j) x_i^(r−1) x_j.

One proof chooses a largest term x_i and applies the mean-value theorem to the remaining sum; the bound is uniform on [3,4]. Each child pure term has bounded U factors and powers V_i; distinct child pairs are independent, with no factorization of U_i from V_i. The cross terms have expectation bounded uniformly because r−1≤3, and E V^3<∞ by S99. The root forcing term is bounded. Apply the inequality first to completed trees of bounded height as in S99. If α(r)<1 this bounds the truncated r-moments uniformly, proving finiteness by monotone convergence. If E V^r were finite when α(r)≥1, the positive leaf term would give E V^r≥α(r) E V^r+c, c>0, impossible. Lower moments follow from E V^3<∞, and larger divergent moments follow from V≥1.

Since U is positive, nonconstant and bounded above, m is differentiable for r>0, strictly log-convex, m(0)=m(1)=1 and strictly increasing for r>1. S99's signs at 3 and 4 give a unique κ with m(κ)=2 or α(κ)=1. The cubic gives the displayed equation. Derivative α'(κ)=5m'(κ)/7>0; implicit differentiation gives approximately 0.521364917126796.

### 2. Simple pole, with a defined positive residue

For r∈[3,κ], define G(r) to be the expected rth power at a leaf plus the branch expectation of V^r minus the sum of the three pure child-intercept terms (retain the bounded root term). In defining it at κ take the difference pointwise, before expectation; do not subtract two infinite expectations. The inequality above dominates it by an integrable sum of products of child powers ≤3, so G is continuous on this interval, finite, and positive from the leaf contribution. For r<κ, E V^r=G(r)/(1−α(r)), hence the exact residue is C=G(κ)/α'(κ)∈(0,∞).

### 3. Logarithmic Tauberian step, proved directly

On t=log V≥0 define μ(dt)=e^(κt) Pr(log V∈dt). Its Laplace transform at ε>0 is asymptotic C/ε as ε↓0; the removed V<1 part contributes at most 1. For T→∞, push the finite measure e^(−u) μ(Tdu)/T to [0,1] via x=e^(−u). Its jth moment tends C/(j+1), including j=0, by the Laplace asymptotic at (j+1)/T. Polynomial approximation implies weak convergence to C times Lebesgue measure on [0,1]. Apply the bounded function x^−1 on [e^−1,1], zero elsewhere (whose only discontinuity is at a null boundary), to obtain μ([0,T])/T→C. Thus E[V^κ;1≤V≤X]∼C log X.

Finally F(T)=μ([0,T])∼CT implies

    e^(κT) Pr(V>e^T)=∫_(T,∞) exp(−κ(t−T)) dF(t)=o(T),

by integration by parts: −F(T)+κ∫_0^∞ e^(−κu)F(T+u)du, in which the leading CT cancels; linear growth bounds the remainder. Layer-cake integration for the truncated κ-moment gives the stated average of the rescaled tail. All steps use exact positive-measure asymptotics; a pointwise limit is not implied.

## Three archive bridges

* [Raw carry clock poles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/transfer/CARRY_CLOCK_POLES.md) lose one terminal slot; our boundary also has a specific missing coordinate, namely the pure child-intercept amplification pole.
* [Geometric gap/vertex slots](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/structural/GEOMETRIC_SLOT_BRIDGE.md) distinguish k branch slots and the actual residual halving clock.
* [Pole transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/poles/POLE_TRANSPORT.md) gives a separate analytic progression of pole orders; the real critical moment is not that analytic clock. The pole-residue and positive-measure transfer is analogous to S98's extraction of an actual rare-event law rather than a pole coincidence.

Next test: a pointwise renewal theorem for this dependent affine-tree source, or an arithmetic restriction strong enough to constrain fixed-integer carry sequences, is still needed.
