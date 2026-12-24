# Transfer 287 — S128c50: general dilated eleven-core escape and covering floor audit

Source [S128c50](https://github.com/eliottcassidy2000/math/commit/08c7fa5a75e29b09905425f585ef1eb99369e4eb) withdraws the 1/7 floor, proposes empirical 1/9 for covering families, and proves the divisibility sieve for q<=13. Previous transfer [286](https://github.com/eliottcassidy2000/each-problem/commit/599ee805804b95ea114e3671620f8e85e42e2ceb) already refutes even the 1/9 covering floor with primitive, nonclusterable V and M=1/12. Without primitivity, the conjecture that covering all of 2..14 implies strictness is also false: 2{1,...,13} covers all 2..14 and M=1/14 by scaling. So the residual must retain primitivity, and absolute margin floors need a different argument.

**Exact two-outlier theorem.** For every integer d>=2 and positive speeds a,b not divisible by d,
    M({d,2d,...,11d,a,b})=1/12.
No parity assumptions or mutual gcd assumptions on a,b; this closes the restricted 11-core escape for all dilations. Repeated a,b are allowed for the identity, though the trapped cut excludes them.

Proof. The core bounds M<=1/12 by circle packing. Its maximum phases are t=(p+12j)/(12d), p∈{1,5,7,11}, 0<=j<d. Fix p. Let g=gcd(v,d), D=d/g>=2 for either outlier v. As j varies, vt mod1 runs over a translated equally spaced D-point grid, each point repeated g times. The strict bad interval ||vt||<1/12 has length 1/6; at most ceil(D/6) grid points lie inside. Its bad fraction is <=ceil(D/6)/D. This is <=1/3 for every D>=3 (check D=3..6, then ceil(D/6)<=D/6+1<=D/3 for D>=6) and <=1/2 for D=2. If at least one outlier has D>=3, the two bad fractions sum to at most 5/6<1, so some j survives for EVERY p.

In the remaining case D_a=D_b=2, d even, write a=(d/2)A,b=(d/2)B with A,B odd. At t=(p+12j)/(12d), outlier phases are A(p+12j)/24 and B(p+12j)/24. The numerator runs over the eight units modulo24 when p and j parity vary. Each odd A or B either is a nonunit, spoiling none, or spoils exactly two numerators through residue ±1. At least four of the eight unit phases survive. This proves equality. A direct integer replay enumerated every pair of nonmultiples of d modulo 12d for d=2..50, including equal pairs: 2,917,950 pairs verified. It checks only the core's maximum phase bank, not a full circle grid.

**General extension.** For m core speeds d,2d,...,md, and outliers v_i with D_i=d/gcd(v_i,d), M=1/(m+1) whenever sum_i ceil(2D_i/(m+1))/D_i <1. Fix p unit mod m+1 and use t=(p+(m+1)j)/((m+1)d), j mod d; each outlier strikes a strict interval of length 2/(m+1). In particular one off-lattice outlier at m=12 always survives, since D>=2 and the bad fraction is <=1/2. The aligned D=2 pair requires the extra unit-phase argument above, rather than incorrectly invoking strict union bound at equality. The exact proof works regardless of covering.

**Scope.** For m=11, two off-lattice speeds can neither lower the circle packing maximum below 1/12 nor force the 1/14 equality. The finite and infinite family from pass286 shows a valid sharp value below both empirical scalar floors. The all-covering primitive tight exclusion remains open. No Lonely Runner conjecture is proved here.

## Three archive lenses
- [finite directional-bank boundary](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) shifted independence basis: choose the residue address, not an independent phase for each runner.
- [nonlocal quadratic net](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) keeps joint constraints at actual shared positions.
- [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md): equality of a crude union budget is a failure of the certificate, not the target.
- Peer [folded Green covariance](https://github.com/eliottcassidy2000/each-problem/commit/da746a74baf874d07dbbf9ccd9af0fa591187da9) provides a complementary phase-sensitive arithmetic read. Our exceptional two half-order orbits require changing the primitive unit numerator as well as the sheet.
