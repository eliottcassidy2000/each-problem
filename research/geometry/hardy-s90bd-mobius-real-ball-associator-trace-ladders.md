# S90bd: the normed-algebra ladder collapses to the real-ball operation, but its associator detects directions

Source [S90bd](https://github.com/eliottcassidy2000/math/commit/f87458af6eb52145970dd49ec9382618dae3e78c), complete script and output read. The two independent axes (memory depth k, real dimension d) are valid as a product construction, not as a claim that tanh's commutative formal group extends unchanged to all hyperbolic balls.

## Exact common Möbius operation

For x,y in the open Euclidean unit ball in R^d define
    D=1+2<x,y>+|x|²|y|²,
    x⊕y=[(1+2<x,y>+|y|²)x+(1−|x|²)y]/D.
This definition works in EVERY dimension d≥1, including d=3,5,16, not only normed division-algebra dimensions. D≥(1−|x||y|)²>0; direct expansion gives
    1−|x⊕y|²=(1−|x|²)(1−|y|²)/D>0.
For A=R,C,H,O this is exactly the archive's right-division formula (x+y)(1+bar(x)y)^−1. Indeed two elements in an alternative algebra generate an associative subalgebra (for octonions this is Artin's theorem); the usual norm gives the denominator D, and multiplying out yields x bar(y) x=2<x,y>x−|x|²y. The denominator conjugate is 1+bar(y)x. Thus the normed-algebra formula loses the extra multiplication table: it depends only on the real inner product. Its 8-ball is real H^8 in the conventional conformal metric, not the 16-real-dimensional exceptional Cayley hyperbolic plane. This is a correction to the claimed algebra-specific isometry and Bott ladder.

## Sharp associativity/commutation firewall

The difference x⊕y−y⊕x is
    2[(<x,y>+|y|²)x−(<x,y>+|x|²)y]/D.
It vanishes iff x,y are collinear: if independent the coefficients both vanish, forcing equal norms and x·y=−|x|², which contradicts independence. In a common diameter the operation is the ordinary tanh addition and genuinely associative.

For any noncollinear x,y the span has an oriented Euclidean identification with C and the operation is (x+y)/(1+bar(x)y). Put w=x⊕y and g=(1+x bar(y))/(1+bar(x)y). Algebra on that plane yields
    x⊕(y⊕z)=w⊕(g z).
The unit complex number g is nontrivial because Im(bar(x)y)≠0. Taking z=x gives a concrete failure of associativity: g x≠x, and left Möbius translation by w is injective. Therefore every associative subloop must lie in one diameter; every diameter is a true group, so these are precisely the maximal associative subloops. There is no global additive arctanh linearization for d≥2. The older complex formula without conjugation was associative on its appropriate algebraic domain, but not closed on the unit disk; this is a different repair.

The cubic term makes the obstruction quantitative. Scale x,y,z by ε. Expanding the common formula,
    x⊕y=x+y+|y|²x−|x|²y−2<x,y>y+O(5).
Thus
    ((εx⊕εy)⊕εz)−(εx⊕(εy⊕εz))
       =2ε³(<x,z>y−<y,z>x)+O(ε⁵).
The leading ternary correction is the actual curvature algebra expression, not dimension-doubling numerology. It is already present in d=2 and persists in all d≥2.

## The independent memory axis, with trace normalization

Let M_k be the integer k-nacci companion. Its formal action on (R^d)^k is M_k⊗I_d, independent of the ball operation. For any n, real trace = d·Tr(M_k^n), characteristic polynomial = p_k(t)^d and determinant = det(M_k)^d, where p_k=t^k−t^(k−1)−...−1. Hence the archive trace 2^n−1 for 1≤n≤k is independent of d only after dividing the real trace by d (or taking scalar block trace). In octonionic notation this real linear tensor construction uses only scalar matrix entries; it assumes no associative octonion matrix algebra. The recurrence k→2^k−1 continues as integer arithmetic even if a future Catalan–Mersenne rung is composite; primality is not needed for the recurrence. The dimension and memory axes are mathematically distinct, as the archive suspected.

## Exact checks

For d=1,2,4,8,16 and i=0,...,99, take integer vectors A_j=((17i+7j) mod19)−9 and B_j=((5i+11j) mod19)−9 with q=100, x=A/q,y=B/q. Set aa=A·A,bb=B·B,ab=A·B, E=q⁴+2ab q²+aa bb, N=(q²+2ab+bb)A+(q²−aa)B. All 500 exact integer norm tests E²−q²N·N=E(q²−aa)(q²−bb) passed. The preceding algebra proves the result for arbitrary real inputs.

Archive lenses: [three Cayley costumes](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8), [marked boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [odd/even cut/cycle failure](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The [prior heptagonal hyperbolic strip](https://github.com/eliottcassidy2000/each-problem/commit/4ccaa770a0c18df676515b0b521862b8a30d29d9) used an actual contracting holomorphic strip map, not a group structure on the entire ball. This correction separates Banach maps from the gyro-associative geometry and from physical Collatz convergence.
