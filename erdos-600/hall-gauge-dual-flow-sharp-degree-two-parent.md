# Hall gauge repair: sharp algebraic degrees with and without prescribed row shapes

Let n be the number of parents; all physical inputs, column masses d_v and row shape weights s_ev are positive rationals. In the approximate Hall gauge problem a repaired coefficient on row e at parent v is s_ev w_e/μ_v, where gauge μ and row scales w are positive. The ordinary model has s_ev=1. Minimize the maximum d_v-normalized physical ℓ¹ column error, denoted t*.

* For ordinary **two-parent** rows on any graph, including branching and parallel rows, the algebraic degree is at most n−1 for n≥2; the known n-cycle examples are sharp for n≥3.
* With **prescribed weighted row shapes**, degree n already occurs on a simple n-cycle for every n≥3, including bipartite cycles for even n. This attains the [general n-column bound](https://github.com/eliottcassidy2000/math/blob/5c2a013136916e141f454765326db623a24ae224/research/ramanujan_hall_gauge_algebraic_degree_multivalent_proxy_20261214.md).

These are exact properties of the proxy-error optimum, not an identification with fixed-matrix leakage or a pointwise result on Erdős #600.

## Signed flow dual with named column prices

For a fixed trial t the [gauge LP](https://github.com/eliottcassidy2000/math/blob/b9dedb3a418e1bcba72b1f8d3af891ef380386f5/research/erdos600_hall_optimize_approximate_gauge_by_lifted_lp_20261214.md) uses μ_v≥1, budget Σ_e z_ev≤t d_v μ_v, and bounds ±(c_ev μ_v−s_ev w_e)≤z_ev. We can treat z,w as free: the two bounds imply z≥0 and clamping each w_e between the smallest and largest c_ev μ_v/s_ev makes it positive without increasing any absolute error.

By [Farkas's alternative](https://ocw.mit.edu/courses/6-7220j-nonlinear-optimization-spring-2025/mit6_7220_s25_lec06.pdf), the threshold is infeasible exactly when there are q_v≥0 and signed charges f_ev satisfying
```
|f_ev| ≤ q_v,      Σ_(v in e) s_ev f_ev =0  for each row,
Σ_(e containing v) c_ev f_ev ≥ t d_v q_v   for every parent,
```
with strict inequality in the last line at least once. Indeed q_v is the multiplier on its budget, the multipliers on the plus and minus endpoint bounds are (q_v±f_ev)/2 (to eliminate the free z_ev), and cancellation of w is the row constraint. The excess in the last line is exactly the nonnegative multiplier on −μ_v≤−1. A strict excess gives a negative right-hand side after summing the inequalities. This also proves necessity because these are all the multipliers after free-variable cancellation. The dual formula is therefore the largest t for which nonzero q and f satisfy the weak inequalities: normalize max_v q_v=1, take limits of strict dual certificates at t↗t*, and use compactness. Conversely any such weak witness lower bounds t* by taking the μ-weighted sum. This dual works at arbitrary row arity and uses one signed entry per incidence, rather than enumerating cuts.

## Why an unweighted two-parent optimum loses one degree

If t*=0 its degree is one. Otherwise take an attained positive gauge at t* (the [attainment lemma](https://github.com/eliottcassidy2000/math/blob/61a83241eca360ee413bc07ad100101a57d0ba1e/research/erdos600_hall_optimize_approximate_gauge_by_lp_20261214.md) applies, also with the positive column weights). Let a dual optimum have max q=1. Multiplying the dual inequalities by μ_v and then summing shows that all inequalities sandwiching
```
Σ_v μ_v Σ_e c_ev f_ev
  = Σ_(e,v) f_ev (c_ev μ_v−w_e)
  ≤ Σ_v q_v Σ_e |c_ev μ_v−w_e|
  ≤ t* Σ_v q_v d_v μ_v
```
are equalities. At any parent u with q_u=1 its physical budget is tight and positive, so some row has a nonzero mismatch there. Equality forces |f_eu|=1. If that row has only u, row balance would force zero, so it has a second parent v. Ordinary two-parent balance says f_ev=−f_eu, forcing q_v=1.

Fix these two q coordinates identically to 1, with the remaining q in [0,1], and optimize the threshold in that restricted dual. It remains feasible at t*, and no feasible point can exceed the global optimum. For fixed t this bounded linear polytope has a vertex whenever it is nonempty. The active basis determinants and singly bordered determinants deciding feasibility have t in at most **n−2 variable columns** (the remaining q variables) and in the one right-hand column (from the two fixed coordinates). Their degrees are therefore at most n−1. Between roots of the finitely many nonzero determinants feasibility is constant, so the finite upper endpoint t* is algebraic of degree at most n−1. This argument is about all incidence patterns, not just cycles; the [unweighted Eisenstein family](https://github.com/eliottcassidy2000/math/blob/e5c183ae26862af1509676d3fb8651c21abf88c7/research/erdos600_hall_gauge_error_algebraic_degree_20261214.md) attains the bound.

## Weighted shapes attain the full degree on a cycle

Orient a simple n-cycle. Make every physical outgoing coefficient 2 and every incoming coefficient 1; all d_v=1. Choose shape entries 1 except on one row, where the outgoing shape is 2^n and incoming shape is 3. For repaired physical endpoint values A_i,B_i, closure of the gauge is now equivalent to
```
∏_i (A_i/B_i)=2^n/3,
```
because the gauges telescope but the shape product does not. Equivalently scale each row independently after transporting the gauge around the cycle; this product condition is sufficient as well as necessary.

At tolerance 0≤t≤1, each vertex's smallest positive ratio is 2/(1+t). To see it, spend the tolerance by decreasing the outgoing coefficient and/or increasing the incoming coefficient. The minimum of (2−a)/(1+t−a) over 0≤a≤t is at a=0, since the derivative has the sign of 1−t. The maximum ratio is at least the unchanged 2. One can vary all incoming entries continuously between 1 and 1+t, so all product values between [2/(1+t)]^n and 2^n occur. Thus the exact threshold is
```
t* = 3^(1/n) − 1,     0<t*<1.
```
The polynomial y^n−3 is Eisenstein at 3, proving degree n. Both the physical entries and the shape entries are positive integers. The mechanism fails for ordinary shapes because their target cycle product is 1, not an independently tunable positive rational.
