# Exact finite guard criterion for unipotent macro orbits

Source: [opus S56 BB6 odd-orbit accelerator](https://github.com/eliottcassidy2000/math/blob/2807ee83497f47e06311463c9e4fc5dc9dcf752e/05-knowledge/results/bb6_cryptids_odd_orbits_20261025/README.md), section 3. Its translated-cycle test concerns a fixed label word whose domain is a polyhedron intersected with a lattice coset; the composite is affine. The following finite criterion admits arbitrary finite-degree polynomial trajectories.

Suppose a fixed nonhalting label word has domain D={x: Ax≥b, x∈v+L}, rational linear inequalities and integer lattice coset, and integer-affine composite F(x)=Mx+c. Homogenize via last coordinate 1, H=[[M,c],[0,1]]. At start B=(x_0,1), require (H−I)^d B=0 for some d≥1. Then the proposed repeated-label orbit is

    B(k)= Σ_{j=0}^{d-1} binom(k,j)(H−I)^j B.

This is the binomial theorem. Every projected coordinate is integer-valued on k≥0.

**Criterion.** The entire orbit is in D iff (1) x(0),...,x(d−1) belong to the lattice coset; (2) each scalar rational polynomial P(k)=(Ax(k)−b)_i is nonnegative for every nonnegative integer k, tested by the finite algorithm below.

Proof of 1: differences (H−I)^j B are the jth forward differences at 0; their projected values for j≥1 are in L whenever the listed points belong to the same coset. Integer binomial coefficients preserve L. The converse holds by restriction to first d sites.

Proof of 2 and exact decision: constant polynomials are immediate; negative leading coefficient of a nonconstant polynomial forces eventual failure. For nonconstant positive leading coefficient, evaluate at 0 and the floor and ceiling (when nonnegative) of every nonnegative real root of P'. These finitely many integral samples suffice because between derivative roots P is monotone; after the final root it tends to +∞. Root isolation and exact floor/ceiling are decidable with rational polynomial arithmetic (integer roots can be checked directly). Strict integer inequalities can first be converted to nonstrict by clearing denominators and adding one unit. Thus this is an exact finite certificate of all guards, not extrapolation of sampled orbit values.

If the fixed label sequence contains no halting state, satisfying the criterion proves infinite iteration of that sequence. Conversely any guard failure implies that particular repeated label pattern eventually breaks. This covers polynomial trajectories of every finite degree, including the old translation case d≤2. Example take F(x,y)=(x+y,y+1) from (0,0) with guards x≥0,y≥0; the orbit is (binom(k,2),k), both guards pass. A guard x≤100 fails eventually despite every initial run below cutoff.

This is a general macro-certificate mechanism. It does not assert that any undecided BB6 blank-tape orbit enters such a pattern, that the original label systems exhaust all behaviors, or that arbitrary affine composites have polynomial trajectories.