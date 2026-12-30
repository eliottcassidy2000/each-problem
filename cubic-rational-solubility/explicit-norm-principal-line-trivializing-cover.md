# Explicit norm-principal trivializing cover of the 27-line cubic surface

This closes the geometric chart compilation interface raised after [the fixed degree-129 principal-comparison functions](https://github.com/eliottcassidy2000/each-problem/commit/e87f8b24f57d289471e306b3f37d833b1b5d5b2f), [Euler's line/splitting compiler](https://github.com/eliottcassidy2000/each-problem/commit/78efec4064dfb5d792dd4b2862b6206ce48ee9e8), and [the bounded local base-chart test](https://github.com/eliottcassidy2000/each-problem/commit/3e4cff58ef59f2565c3a5859c33f04789984d5e9). It is a finite construction from the explicitly split smooth cubic and its line equations.

## 1. One line, a bounded list of local generators

Over the splitting field M, write the ideal of line ell as (L_1,L_2) for independent linear forms. Since ell is on X, express the cubic as

    F=L_1 Q_1+L_2 Q_2

with quadrics Q_1,Q_2 by elementary linear algebra. Along ell they never vanish together, as that would make the gradient of F zero.

For integer t set G_t=L_1+t L_2, H_t=Q_2-tQ_1, so F=G_t Q_1+L_2 H_t. On D(G_t) the ideal sheaf of ell is the unit ideal and G_t is a generator in a projective affine chart. On D(H_t), the equality expresses L_2 as a regular multiple of G_t, hence G_t again generates the ideal. Divide by a chosen nonvanishing linear coordinate A to regard it as a degree-zero generator G_t/A of O(-ell) on a principal chart.

Given any finite list of s geometric points, all off-line points forbid at most one integer t for G_t≠0, and all on-line points forbid at most one t for H_t≠0. Thus some t in {0,...,s} works at every point. Now choose h in {0,...,s} so that C_ell=G_t^2+h H_t is nonzero on every point. This is possible by the same at-most-one forbidden choice; at all these points at least one summand is nonzero. Its principal open is contained in D(G_t) union D(H_t), so G_t/A trivializes the line ideal over that open intersected with D(A).

## 2. A finite geometrically covering family defined over Q

Write D=[M:Q]. For every selector A=x_0+v x_1+v^2 x_2+v^3 x_3, 0<=v<=3D, and for every selection (t_l,h_l) in {0,...,D}^2 for each of the 27 lines, form

    Q=A product_l C_l,   deg Q=55,
    C=Norm_(M/Q)(Q)=product_g g(Q),   deg C=55D.

Ignore identically zero polynomials. Clear denominators. On D(C), Q is nonzero, hence all the line ideal frames G_l/A are valid simultaneously, and their products/inverses trivialize every basis divisor and all comparison transports.

To prove geometric coverage, fix any geometric point P of X. For each g in Gal(M/Q) choose an extension to the algebraic closure and consider the finite list of at most D points g^-1(P) (one chosen lift per g is enough for evaluation nonvanishing). There is a selector A nonzero at all points: each forbids at most three integers v. For each line independently use the previous bounded t,h choices on this same finite list. Then Q is nonzero on every selected inverse image, so every g(Q) is nonzero at P, hence C(P)≠0. The list of norm charts therefore genuinely covers X geometrically, not merely its rational points. The family size is bounded by (3D+1)(D+1)^54 and the chart degree by 55D. The group need not be a subgroup of automorphisms of an algebraic closure with simultaneously compatible lifts; the evaluation statement needs only individual extensions.

This is explicit primitive-recursive polynomial arithmetic from the split cubic data. An integral chart-cover Bezout certificate can be computed by classical bounded homogeneous elimination/Nullstellensatz. That last classical tool is not newly formalized here.

## 3. Bound denominators of each descent cocycle coordinate without saturation search

Inside the split frame chart, multiply the selected G_l/A functions with the fixed-degree principal comparison functions. This expresses each descent coordinate as a degree-zero rational function r=N/B, with N and B homogeneous of equal degree d_0 (clear scalar denominators), regular and invertible on D(C). Its negative divisor is supported on C, and at any prime divisor its pole order is at most ord(B). The effective divisor of B has hyperplane degree 3d_0; every irreducible divisor has positive integral degree. Consequently each pole order is <=3d_0.

Take J=3d_0. Multiplying by C^J cancels every pole because C has positive order on each pole component. Thus r C^J is a global section of O_X(J deg C) by normality. Restriction from homogeneous forms is surjective, so choose a homogeneous form R representing it. Compute R by the **linear** coefficient equation

    B R - N C^J = F W

with unknown homogeneous R and W of the prescribed degrees. The desired representation r=R/C^J in the localized coordinate ring follows. The same procedure with N and B exchanged gives r^-1. If d_0=0 the representation is constant. All degrees are bounded explicitly by the input comparison degrees and 55D, and no indefinite ideal-saturation or denominator search is needed.

This gives exactly the finite projective chart and invertible rational-cocycle data required by the bounded local checker. Together with Euler's explicit S-unit presentation and the degree-129 comparison functions, it substantially reduces the original-equation PR compilation problem. Still to audit: good reduction support, line-cycle norm evaluation, and the low-dimensional singular/affine reduction. The IΣ_1 correctness of the underlying global rational-point theorem remains a separate major obligation.
