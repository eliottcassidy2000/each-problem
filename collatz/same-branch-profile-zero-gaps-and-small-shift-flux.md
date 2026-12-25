# Same-branch date-profile differences: exact zero-gap test and small-shift flux

Use the [pinned Plasma support/variation theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L519-L590). Let Omega be one target's positive P-periodic profile, nu its correction measure, and K the compact Haar-null support of nu. The source gives
```
d Omega = (ln 2) Omega dz - P (ln 2) nu,     int Omega dH=1,
```
where H=dz/P. On each lifted gap I of K the profile has form c_I 2^z, c_I>0. This makes the question in the [mixed-clock zero-atom note](https://github.com/eliottcassidy2000/each-problem/commit/c1684c57169ad1d776f9135d563c1a5b2868ffa6) an explicit comparison of gap amplitudes.

## Exact exception set

For a shift h, write p_0(h)=H{z:Omega(z+h)=Omega(z)}. Outside the null set K union (K-h), z belongs to one lifted gap I and z+h to one lifted gap J. Equality throughout the intersection I cap (J-h) holds if and only if h=log_2(c_I/c_J); otherwise it holds nowhere there. Thus p_0(h) is the sum of the lengths of those intersections in a fundamental period, divided by P. In particular nonzero zero-atoms are possible only at a **countable** set of shifts. Using all lifted gaps merely makes the list periodic: c_(I+P)=2^(-P)c_I.

For 0<h<P, a point in a gap with distance more than h from its right endpoint cannot be a tie, since Omega grows strictly until that endpoint. Consequently
```
p_0(h) <= (1/P) sum_gaps min(h, gap_length) -> 0   as h downarrow 0.
```
The same holds for negative h by translation symmetry of the tie set. This is exact gap geometry, not just absolute continuity of a generic difference. It does not decide whether a prescribed integer-clock shift h=omega j falls in the countable exceptional set.

## A rare negative flux carries half the variation

Let V_h(z)=[Omega(z+h)-Omega(z)]/h for h>0. At Haar-almost every z, indeed at every interior gap point, V_h(z) tends to (ln 2)Omega(z). Yet its mean is zero at every h. The positive-part law explains the apparent contradiction:
```
(V_h)_+ -> (ln 2) Omega in L^1(H),
(V_h)_- H -> (ln 2) nu weakly,
Pr_H(V_h<0) <= (1/P) sum_gaps min(h,gap_length) -> 0,
int |V_h| dH -> 2 ln 2.
```
The differential formula gives V_h<=ln(2)*sup Omega, so dominated convergence applies to the positive part. The signed measures V_h H converge to dOmega/P by testing against continuous functions and averaging their translates over length h. Subtracting the positive-part limit gives the negative measure limit. Negative difference can occur only if the window crosses the lifted support, yielding the same gap bound. Equality of positive and negative integrals then gives the L^1 total variation limit. Thus the normalized difference looks strictly positive at a typical phase while keeping a fixed negative integral on a vanishing phase set; an ordinary uniformly integrable derivative model would miss that part. These are profile statements, not finite-date counts or universal noncancellation at a specified clock shift.
