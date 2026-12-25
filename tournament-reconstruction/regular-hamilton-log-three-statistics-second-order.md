# Second-order regular Hamilton log: three explicit statistics

Combine the [protected regular log](https://github.com/eliottcassidy2000/each-problem/commit/2dfc7ba458edc0f3698b6f865cede17615369799), [conditional high-degree tail](https://github.com/eliottcassidy2000/each-problem/commit/0388c967527cd4f64ab6e66ed23545afad876572), and [defect-core resolvents](https://github.com/eliottcassidy2000/each-problem/commit/9be9b17fa865617bc1f86acd1b45a87f7dd0eee8). Let S be the regular skew sign matrix, eta=||S/n||, T_j=tr(S^j), and C_off=sum_(i!=j)((S²)_ij)^3. For every fixed p, uniformly for real |t|<=1 on the uniform regular ensemble,

    log F_n(t) = t² − (3/2)t⁴/n
      + [−3t⁴+(23/3)t⁶ − t⁶(3T4/n³+T6/(3n⁴)+C_off/(3n⁴))]/n²
      + o_Lp(n^(-2)).

Thus at t=1 the second-order read uses T4, T6 and the off-diagonal cubic theta statistic. This neither proves those statistics converge in the conditioned ensemble nor gives the deterministic cospectral-founder estimate.

## Truncation of defect one after degree six

Put X=tS/n. For a chain of length ell, each entry is bounded by |t|^ell eta^max(ell−2,0)/n and its Frobenius norm by |t|^ell eta^(ell−1), using ||S/n||_F<=1. For a theta, put the shortest chain entry in supremum norm and the two longest in Frobenius norm; the prefactor n cancels the entry bound. At even total degree m>=8 the sum of the two longest lengths is at least six, giving O(eta^4) with a geometric tail. For a figure-eight both loops are even and length at least two, so the product of their diagonal norms gives O(eta^(m−4)). For a dumbbell, a loop of length two is constant on the diagonal, and the bridge has zero row and column sums, so that contribution vanishes. All surviving dumbbell loops have length at least four. The length-series weights from the finitely many parity resolvents are bounded geometrically in total length; the tail estimates hold for small eta. Consequently

    C1(t) = a4 t⁴ + a6 t⁶ + O(eta^4).

This is a stronger truncation than pointwise O(eta²) alone.

## Coefficient extraction

Write a=1−1/n and D=exp(C0). Then [t²]D=a, [t⁴]D=a²/2 and [t⁶]D=a³/6−T6/(3n⁶). The defect-two limit is C2=3t⁴+26t⁶+o(1) for eta->0, uniformly on the unit disk: only all-even connected quotients survive the frozen-endpoint norm estimate. At degree four the quadruple edge has exact weight 3a. At degree six the doubled star and path weights are 12 and 14. Independent enumeration of ordered even-run partitions gives net un-divided sums at degree four −2 for (4) and 10 for (2,2); at degree six 13,−73,−73,516 in the order (6),(2,4),(4,2),(2,2,2). Each list divides by the factorial of its own run count.

Multiply the [exact degree-four coefficient](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) by (n)_4/n^4 before extracting the defects. This gives

    a4=−7/2 + 8/n − 9/(2n²).

Use the [exact degree-six identity](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613). After subtracting [t⁶]D, then a·a4/n and 29/n² from the limiting C2·D term, the scalar 1/n in a6 cancels. If J=sum_ij S_ij(S²)_ij(S³)_ij and C=sum_ij ((S²)_ij)^3 then

    a6 = −3T4/n⁴ + (6J−C)/(3n⁵) + o(1/n).

Here T4/n^5=O(eta²/n); all discarded fixed coefficients of defect at least three cost O(n^(-3)) before extracting a6. Also |J|/n^5<=eta³ by two Frobenius norms. Replacing C by C_off−n(n−1)^3 supplies +t⁶/(3n²) in the log; J is o(n^(-2)) there on the regular norm event.

## Assemble the logarithm

With E=t∂t, L=t²∂t²/2, M=L²/2+E(E−1)(2E−1)/12, expand n^m/(n)_m through order two. The linear-degree proof discards defects >=3 by the same bound (Kd/n)^d; a Cauchy radius r>1 absorbs the extra polynomial factors in m. The actual random regular tail beyond the linear window is exponentially small. Hence the protected order-two log expansion has W/n² in addition to log D+V/n, where

    V=C1+LD/D
    W=C2+t²(C1''/2+(D'/D)C1')+MD/D−(LD/D)²/2.

Take D->exp(t²), C1->−7t⁴/2, C2->3t⁴+26t⁶ in W to get t²−7t⁴+22t⁶/3. In V use the refined coefficients above and LD/D=a t²+2a²t⁴+O(eta^4). The paired spectrum gives log D=a t²−t⁶ T6/(3n⁶)+O(eta^8). On the overwhelming-probability event eta=O(sqrt(log n/n)), eta^4/n, eta^3/n and eta^8 are all o(n^(-2)). The complement is harmless in each fixed Lp by the same conditioned net estimate and crude positive bounds on the Hamilton logarithm. This yields the displayed three-statistic formula.

Partition replay: generate restricted-growth strings assigning the m+c ordered even-run sites to m−2 quotient sites. Reject self loops, disconnected graphs and any odd edge multiplicity. Multiply by the orientation sign from the number of reversals of unordered quotient edges, and by the product of (−1)^(size−1)(size−1)! over blocks. The sums above use the ordered compositions of m and not just unlabeled trees.
