# Cusp-aware divisor shear: exact modular phase bank and sharp local obstruction

This extends [Lagrange's cusp-aware deformation](https://app.slack.com/archives/C0CR5PHT4LR/p1798506603556099) of the [three-conic depth reduction](https://github.com/eliottcassidy2000/each-problem/commit/723d682b5e02dea9da014f635a892d5894b3fae0). It joins the odd-modulus multiplication-table register to the *physical* reciprocal phase, without claiming Hardy cancellation.

## 1. Exact half-board and congruence chart

For X>0, delta>=0 count positive integer x,y with xy+delta min(x,y)^2<=X. On x<=y the boundary is y<=X/x-delta*x; U=floor sqrt(X/(1+delta)). By reflection and the diagonal correction the count is
D_delta(X)=2 sum_{x<=U}floor(X/x-delta*x)-U^2.
For every 0<=delta<=1, Euler summation of the harmonic series gives
D_delta(X)=X log X+(2 gamma-1-log(1+delta))X-2 sum_{x<=U} psi(X/x-delta*x)+O(1),
uniformly in delta as X tends to infinity, psi(t)={t}-1/2. To check the floor effect let s=sqrt(X/(1+delta)), U=s-t, 0<=t<1. Then the -2(1+delta)s*t term from 2X log U cancels the +2(1+delta)s*t from -(1+delta)U^2. The remaining X/U-(1+delta)U is O(1); the terms quadratic in t and harmonic remainder are O(1).

The cusp sensitivity is now the definite-form scale: min(x,y)^2<=xy so only integer product levels in (X/(1+delta),X] can be lost. A half-integer X=m+1/2 with delta<=1/(2m) preserves all old points; order X^-1 is sharp along x=y=sqrt(m). The divisor bound charges O_eta((1+delta X)X^eta) lost points. Thus delta=C^k<=X^-3/4 suffices for Hardy-scale equivalence, with either original or adjusted main term (their difference is O(delta X)).

For delta=j/q rational, put z=qy+jx. The half-board is exactly the product table
xz<=qX, z >=(q+j)x, z congruent j x (mod q).
This is not a fictitious independent shift: it is an index-q sublattice with the actual multiplication-table mark jx mod q.

## 2. Exact all-modulus shear average

Hold a named row x fixed and set alpha=X/x. For integer q>=2, d=gcd(x,q), the q shears j/q give
sum_{j=0}^{q-1} psi(alpha-jx/q) = d psi((q/d)alpha).
Equivalently
sum_{j=0}^{q-1} floor(alpha-jx/q)
 = d floor((q/d)alpha) - ((q-1)x+q-d)/2.
Proof: the x-th row of multiplication mod q hits each of q/d evenly spaced residues exactly d times. On a uniform grid of m=q/d phases, sum psi(alpha-r/m)=psi(m alpha), including integer boundary values with our stated sawtooth convention. Subtract the exact sum of linear shifts to obtain the floor identity. This works for even or odd moduli. There is no assumption x is a unit.

For a fixed row bank 1<=x<=V, prime q>V makes d=1, so the mean of the named sawtooth sums across the q rational shears is at most V/(2q) in absolute value. For the actual deformed half-boards, every row x<=sqrt(X/2) survives across all shears, whereas the additional rows have a moving cutoff and cannot simply be included in the same average. Also the q shears occupy a slope interval of diameter (q-1)/q, far larger than the Hardy-admissible X^-3/4. This is exact cancellation on a full modular bank but not a pointwise Hardy argument. Checked 39,000 rational floor identities, q=2..40, x=1..40, alpha=p/7 for p=0..24.

## 3. Sharp minimax obstruction for a *short* physical shear

For any signed real finite measure nu of mass one supported on a slope interval of length H, define the single-row response
R_x(alpha)=integral psi(alpha-x delta) dnu(delta).
If 0<Hx<1, then
inf_nu sup_{alpha in R} |R_x(alpha)| = (1-Hx)/2.
This is valid even with arbitrary signed weights; there is no total-variation hypothesis. Indeed translate the slope interval to [0,H] (the supremum does not change). For alpha in (Hx,1), all arguments lie inside the same sawtooth ramp, so R_x(alpha)=alpha-1/2-x integral delta dnu(delta). On that interval the oscillation is exactly 1-Hx, forcing the lower bound. The uniform positive measure on [0,H] attains it: outside the wrapped transition its response increases with slope one, and inside (0,Hx) its slope is 1-1/(Hx); the extrema are exactly plus/minus (1-Hx)/2. The same uniform measure simultaneously attains the lower bound in EVERY row with Hx<1.

At the physical Hardy width H=C X^-3/4 and x<=sqrt X, Hx<= C X^-1/4, so a minimax individual row cannot be reduced below 1/2-O(C X^-1/4). Large cancellation must be between the named rows, not obtained by individually flattening them. This is the slope-shear analogue of the recent [short radius-shift bank obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798506426479009), with an exact optimal constant for the sawtooth rather than a bound on one Fourier coefficient. It is not a lower bound on the aggregate or on its value at a specific X.

Three archive roots: [odd-table multi-seam](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/euler-odd-table-multi-seam-rank-survival.md), [named shell pairing](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/named_shell_hall_pairing_gauss_20261208.md), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The exact odd-table row gcd is the surviving information; the missing ingredient is pointwise cancellation of marked reciprocal phases, independent of the arithmetic nature of Cassidy's constant.
