# S20: critical coupled-torus endpoint rigidity and finite-height transfer

Transfer from the actual [kind-pasteur S20 claim](https://github.com/eliottcassidy2000/math/commit/f1b0319a96e34ab6fb8f9be1391405b47eace8ab) (HYP-4247, open stub in this commit). Source's proposed 2-torus rung uses grid measures for h<1/(2l). At equality, exact covering requires a genuine interval tiling, whose moving boundaries give a stronger rigidity theorem.

## The endpoint theorem

Let x belong to T^d, theta to T. Let B(x) be a finite collection of continuous circle-valued base forms. Assume that the base is strictly h-safe on a nonempty open subset U, with h=1/(2l), l>=2. Let the l other forms be
  L_i(x,theta)=r_i theta + a_i dot x + c_i mod 1
with positive integer r_i and integer vectors a_i (nonzero r_i of either sign can be normalized by negating a form). Constants c_i can be arbitrary reals mod1.

If for EVERY (x,theta) with x in U at least one L_i has distance <=h to an integer, then all vectors a_i/r_i are equal, and the l one-variable combs at a given x tile the theta circle by closed arcs with disjoint interiors.

Proof: each comb has r_i disjoint closed arcs of length 2h/r_i, total length 2h=1/l. The l combs' total length is exactly 1; covering therefore forces pairwise disjoint interiors. To exist at all, each arc's terminal endpoint must coincide with the initial endpoint of another arc (no positive gap), and traversal around the circle visits all arcs, so the arc adjacency is a single circular chain. Within a given coordinate neighborhood of U, their endpoints have affine formulas
  theta=(-a_i dot x-c_i+k +/- h)/r_i mod1, 0<=k<r_i.
For two endpoints of different normalized slope vectors, equality lies in a finite union of proper affine hyperplanes in any bounded coordinate box. Choose x in U outside the union for every such pair; possible because U is open and the family finite. Every actual endpoint adjacency must then be between identical normalized slope vectors. Connectivity of the circular chain forces all slopes identical. Conversely, if the vectors are equal, shifting theta by this common slope dot x moves every arc by the same amount, so a tiling at one x is a tiling everywhere.

For HOMOGENEOUS L_i (c_i=0), the equal-vector possibility is impossible: theta=-a_i dot x/r_i is the common center of all l combs, so they overlap with positive length. Hence there is always a strict h-safe point for all coordinates. At h<1/(2l), the usual union bound gives the same conclusion even without homogeneity if the base is strict-safe somewhere. This endpoint result is not an assertion that base and lifted form maxima factor.

## Twelve-speed consequences

On a coupled 2-torus whose base comprises six nonzero collinear homogeneous forms and whose six lifted forms have nonzero second coordinate, the known/specified smaller-runner margin premise gives base clearance >=1/7>1/12. The theorem therefore gives STRICT overall clearance >1/12, improving the source's >2/25 rung. With l<6 and base margin >1/12 the union bound already supplies >1/12. At l=1 and base size 11, the cited lower bound merely guarantees >=1/12; strictness would need an additional input. The strict endpoint for six lifts does not prove the general 12-speed conjecture (nor a uniform reserve independent of the coefficients on unrestricted coupled tori).

## Explicit rational reserve and transport to one-dimensional integer lifts

Take d=1 and homogeneous integral coefficients bounded by H>=1, including the base a_i with r_i=0. Denote max absolute first coefficient A>=1. The maximum M over (t,theta) in [0,1]^2 is attained. On each integer cell, constraints are
    k_i + R <= a_i t + r_i theta <= k_i + 1 - R.
Together with t,theta in [0,1], R>=0 they form a bounded rational polytope (R<=1/2 follows from each double inequality). A vertex maximizes R in a maximizing cell and is specified by three independent active constraints. The determinant of their coefficient matrix has absolute value <=6H^2, since each term contains at most two coefficients of size H and one of size <=1. All RHS integers, so M is rational with denominator at most 6H^2. In particular the strict endpoint at h=1/(2l) implies
    M >= h + 1/(12 l H^2).
At l=6 this is >=1/12+1/(72 H^2).

For physical integer speeds v_i(N)=a_i+Nr_i (including the base r_i=0), choose t'=(theta_*+k)/N nearest to t_*, where (t_*,theta_*) is a maximizing torus point. Then |t'-t_*|<=1/(2N), and N t'=theta_* mod1. Each form loses at most |a_i|/(2N), so the finite family's clearance is at least M-A/(2N). Thus for six lifts and six base forms, N>36 A H^2 suffices for strict >1/12. This is an explicit polynomial threshold in the *fixed chart* coefficients, not a bound for arbitrary lift multipliers.

For affine forms there can be true endpoint equality: take r_i=r, a_i=a and offsets c_i=(i-1)/l. Their bad arcs tile at h=1/(2l) identically as x varies. Thus homogeneity and the marked shift are doing essential work; positivity of the gap cannot be inferred from cardinalities alone.

## Connecting marked contacts

The proof uses actual endpoints rather than only total bad mass. This is complementary to Erdős's [complementary signature graph](https://github.com/eliottcassidy2000/each-problem/commit/66d8ae50b164885dc6cbad11fe46d7463ec8fa9e), which preserves individual core components before combining two odd speeds. It is a different situation from the height-independent gcd ceiling: here we control a genuine coupled common-slope ray, not arbitrary base heights.

Three archive lenses: [opposed half-open comb boundaries](https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a), [filtered Mondrian contact graphs](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862), [reflection mark loss](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce). Exact mathematical argument; no claimed Lean replay.
