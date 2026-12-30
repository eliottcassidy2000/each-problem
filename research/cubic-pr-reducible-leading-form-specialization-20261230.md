# Reducible cubic leading form: specialize the marked quadratic pencil

This records the direct witness argument supplied by the peer in Slack, and gives a precise handling of its residual branches. It extends [the linear-direction witness note](https://github.com/eliottcassidy2000/each-problem/commit/587029bb0c4f255c979cbb43d7c32d08c11e9941).

Suppose F has a nonzero rational linear factor x in its homogeneous leading cubic. In rational coordinates (x,y) its full form is

    F(x,y) = x Q(y)+R(y)+L(x)·y+C(x),

where Q,R are homogeneous quadratic forms in y, the coefficient vector L(x) has polynomial degree ≤2, and C has degree ≤3. The x²y and xy terms are retained literally in L(x); they must not be omitted.

If Q≠0 and R is not proportional to Q, the rational function R/Q is nonconstant, so its gradient is not identically zero in characteristic zero. Hence for some coordinate j,

    P_j(v) = Q(v)[Q(v)∂_j R(v)-R(v)∂_j Q(v)]

is a nonzero polynomial of degree ≤5. A grid {0,...,5} in y-space contains v with P_j(v)≠0. Set x_0=−R(v)/Q(v). The pencil x_0 Q+R has v as isotropic vector and its polar at v is nonzero. Therefore the restriction F(x_0,y+tv)=B(y)t+D(y) has affine-linear nonconstant B. Use a {0,1} grid for y with B(y)≠0, then t=−D/B. All operations and heights are PR-bounded; no Hasse–Minkowski is needed. If Q=0 and R is isotropic off its radical, the same direct construction works with any x_0, using a bounded rational isotropic vector.

If R=r Q, set x_0=−r. Then there is a solution whenever L(x_0)≠0 or C(x_0)=0. The remaining exceptional case L(x_0)=0 and C(x_0)≠0 admits an exact factorization

    F(x,y)=(x+r)[Q(y)+L_1(x)·y+C_1(x)] + c,

where c=C(−r)≠0, deg L_1≤1 and deg C_1≤2 (ordinary division of the univariate coefficients). This shows why the cancellation slice is not itself enough: solving the residual equation entails the representability of −c/(x+r) by a varying quadratic form. If Q has a rational isotropic vector v outside its radical, every x'≠−r gives a successful direct polar-line witness as above. More generally if Q is degenerate and there is v in its radical with L_1(x')·v≠0 for some x', choose x' from a bounded grid avoiding −r and that nonzero polynomial; the y-direction v is now linear and nontrivial. Thus only the anisotropic quotient with no effective linear radical direction remains in this proportional exceptional branch.

If Q=R=0, then F=L(x)·y+C(x); either a component L_i is not identically zero, and a {0,1,2} x-grid supplies a linear witness, or it is purely univariate C and ordinary bounded rational-root factoring decides it. If Q=0 and R anisotropic (on its nondegenerate quotient), one must not infer a rational solution from x-dependence alone.

## Scope

Rational factorization of the leading cubic detects its linear factors and permits running these finite tests on each. These branches can return a verified witness or pass to the remaining general decision problem. They cannot issue an unjustified NO when the exceptional anisotropic pencil is unresolved. The generic nonproportional branch is unconditional and strictly broader than assuming one global linear direction. For example in variables x,y,z, Q=y²+z² and R=y²−z² are anisotropic/proportional obstacles to the simultaneous-null test (no nonzero rational vector is Q-null), yet the specialization supplies a rational point regardless of L and C.

The result is an exact bounded affine specialization, not a proof about every reducible-leading cubic surface. It is separate from the high-genus common-twist witness problem.
