# S105g: exact finite-n fourth-shell score regression, with successive named corrections

The actual [S105g source](https://github.com/eliottcassidy2000/math/commit/66df849d3b95ef5a2374d06224950b43f4ca8bbb) correctly finds 60 fourth-level supports at order 5 (normalized squared energy 1/60; its later printed 211/225 is a formatting error). [Peer marked-shell S105g](https://github.com/eliottcassidy2000/each-problem/commit/f49b3728c340aa3be0c1c40c73e41940e2c1a5d2) gives fourth-degree energy and marked-pair covariance. The historical [third score-polynomial fluctuation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tournament_random_hamilton_paths_third_order_fluctuation_20261210.md) already proves the limiting independent variance 16 (10 after reading the fourth-score star). We sharpen this to the *optimal finite-order linear prediction error* for three nested observation spaces, keeping the previously hidden four-vertex signed cycle.

For n>=5 let P_2=Q and P_4 be the second and fourth Walsh parts of H/EH. Write W for the signed sum of two-edge wedges, c=2/(n)_2, so Q=cW. Let P,D,S,F,C be respectively the signed sums of four-edge paths, pairs of disjoint wedges, four-edge stars, fork trees on five vertices, and the four-cycle. Signs for even paths are products along the path, for two wedges products of the two signs, and for other shapes products using the indicated wedge partition; all star partitions have the same sign, both four-cycle partitions agree with the oriented cycle product. Write
    B=(Q²−E Q²)/2, a=2/(n)_4, b=4/(n)_4.
The literal exact identities are
    B=c²[D+P+3S+F+2C−(n−4)W],
    P_4=aP+bD.
In particular B'=B+c(n−4)Q is pure fourth degree.

## Exact nested regression theorem
The optimal prediction of P_4 from the real linear span of {1,Q,Q²} uses B' alone (Q and constants are orthogonal to P_4 and B'). Its explained variance fraction is
    R²=(n−3)²/(n²+2n−20),
    beta=(n−4)n(n−1)/[(n−2)(n²+2n−20)]
    best predictor beta B'.
Consequently the irreducible residual variance is
    E_4*(8n−29)/(n²+2n−20),
    E_4=2(n−4)²/(n)_4.
If one also reads the fourth-score aggregate S, the exact predictor is obtained by replacing B' with B'−3c² S, and replacing the denominator n²+2n−20 by n²−n−8 in R² and beta. Residual variance is then
    E_4*(5n−17)/(n²−n−8).
If one also reads the spectral trace tr(A⁴), equivalently C, subtract 2c² C too, and replace the denominator by (n−4)(n+3). The exact residual is
    E_4*(5n−21)/[(n−4)(n+3)].
Thus the optimized quadratic score read has n³ times unexplained variance tending to 16; the extra score moment reduces it to 10, and the trace improves the finite-n error but not that leading constant. This is NOT a lower bound for prediction by the full score vector or arbitrary nonlinear functions of Q. For prediction of the full H/EH in each indicated linear space, add its mean and P_2 exactly; the independent higher Walsh energies add unchanged to these squared residuals.

The extra reads are literal:
    S=(1/24) sum_i [s_i⁴−(6(n−1)−8)s_i²+3(n−1)(n−3)],
    C=(tr(A⁴)−n(n−1)(2n−3))/8,
where A is the skew sign matrix and s=A1. The first follows from the row-sign elementary symmetric polynomial, the second from separating the repeated-vertex walks in tr(A⁴).

## Proof and exact residual formula
In B, identical wedge pairs give the canceled constant; unordered distinct pairs either are vertex-disjoint, share one vertex without sharing an edge, or share an edge. The degree-4 five-site possibilities are P,D,S,F, with multiplicities 1,1,3,1 respectively. If two wedges share an edge and their surviving edges are disjoint, the four joining choices cancel; if they form a wedge, the n−3 common-center joining edges contribute minus its sign and the triangle-closing choice plus its sign. This gives −(n−4)W. The only overlooked four-site, four-edge supports are C4 (two decompositions, same sign), and a triangle with pendant edge (two decompositions, opposite sign). Thus the asserted exact expansion has no omitted modes.

Different shape sums are Walsh-orthogonal. Their squared norms are simply their counts:
    ||W||²=(n)_3/2,
    ||P||²=(n)_5/2, ||D||²=(n)_6/8,
    ||S||²=(n)_5/24, ||F||²=(n)_5/2, ||C||²=(n)_4/8.
In particular
    ||B'||²/c⁴=(n)_4(n²+2n−20)/8,
    <P_4,B'>/c²=(n−4)(n−3)/2.
Projection onto B' yields the first formula, and projection orthogonally away from S and then C removes respectively 9||S||² and 4||C||² from the squared-norm numerator, leaving the same inner product. This gives the subsequent formulas. Positivity at n>=5 follows directly from counts.

For the *unoptimized* centered-square predictor there is also the exact correction (previous work gave O(n^-3) with its rate, not the finite formula):
    ||P_4−B||² =
      c⁴(n−4)²(n)_3/2
      +(a−c²)²(n)_5/2+(b−c²)²(n)_6/8
      +9c⁴(n)_5/24+c⁴(n)_5/2+4c⁴(n)_4/8.
Hence n³||P_4−B||² ->24. Optimally removing its leaked degree-two part changes the leading value to 16. The asymptotic three-tree Gaussian result is the prior theorem, not claimed as new here.

An independent integer replay enumerated unordered distinct wedge pairs and signed four-edge paths at n=5..9, totaling 42,183 support-count checks (245+1170+3990+10948+25830). For the common denominator [(n)_4 (n)_2²]², exact squared residual numerators were 51072000,2643840000,48945496320,511000412160,3665647706112. These equal the displayed closed formula by cross multiplication.

## Archive draws
[Orthogonal shadow S15](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-orthogonal-shadow.md) motivates an explicit prediction cone rather than claiming all invariants converse-invariant (that generic assertion is false; here only the given polynomials are). [Balanced bisection gauge residual](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hadamard-balanced-bisection-gauge-residual-variance-20261223.md) likewise uses a literal orthogonal residual and a finite exact variance, not a fitted correlation. [Tree moment bridge](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session31_mirror_mrb_20261022/tree-moments/TREE_MOMENT_BRIDGE.md) is a distinct setting in which exact moments identify an observer; here the six finite support counts, not a scalar variance extrapolation, determine the optimal projection.
