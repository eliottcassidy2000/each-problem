# Quotient arc-flip diameter and spectral gap — transfer 1131

Source opus:2026-03-22:S166, math commit a327eb6b724090f90e295115435dd65a128776f8. The archived diameter n−2 conjecture fails at order seven.

## Distance, finite counterexample, asymptotic

Let M=binom(n,2). The graph has tournament isomorphism classes as vertices, and edges given by reversing one physical arc. Its quotient distance is exactly min over vertex relabelings of Hamming distance of the corresponding oriented edges. Indeed any path in the quotient lifts inductively to physical flips by relabeling the next edge witness; conversely any physical flip path projects. In particular distance to the transitive class is the minimum feedback arc count.

The Paley tournament on Z/7, with arcs u→v iff v−u∈{1,2,4}, has distance seven from transitive, exceeding n−2=5. Here is an exhaustive exact certificate with only 128 subproblems. Let f(∅)=0, f(S)=min_(v∈S) [f(S\{v})+#{w∈S\{v}: v→w}], placing v last. The tally of f values by size is

    k=0: 0:1
    k=1: 0:7
    k=2: 0:21
    k=3: 0:21, 1:14
    k=4: 1:35
    k=5: 2:21
    k=6: 4:7
    k=7: 7:1

More strongly the diameter D_n has quadratic scale, D_n ~ n²/4. For any pair the mean relabeling Hamming distance is M/2 (an ordered edge has equally likely orientation under uniform permutation), so D_n≤floor(M/2). For a uniform labeled tournament, the number of backward arcs in any fixed total order is Bin(M,1/2). Hoeffding's inequality and a union bound over n! orders give

    Pr(minimum feedback arc count ≤ M/2−t) ≤ n! exp(−2t²/M).

Choose t=√(M(log(n!)+1)/2). With positive probability the distance to transitive is larger than M/2−t. Thus D_n=M/2−O(n^(3/2)√log n), and in particular D_n/(n²/4)→1. No independence between different orders is assumed.

## Exact relaxation gap

Uniform labeled tournament single-edge reversal is the hypercube walk P. Its quotient by vertex relabeling has stationary weights |class|/2^M; the unweighted simple quotient graph does not have that transition matrix. On degree-k Walsh monomials P has eigenvalue 1−2k/M. Relabeling preserves Walsh degree, so on class functions the eigenvalues are precisely those degrees with a nonzero invariant subspace.

Degree one has no invariant: the swap of the endpoints of a named edge fixes its support and negates its monomial. Degree two has a nonconstant invariant for n≥3: put S_ij=+1 when i→j and −1 otherwise, S_ii=0. Then the score energy E=Σ_i(Σ_j S_ij)^2 equals n(n−1) plus a nonzero degree-two Walsh polynomial (each centered wedge gives a distinct monomial with coefficient ±2). Therefore the second largest eigenvalue is exactly 1−4/M and the ordinary spectral gap is 4/M. For the lazy half-holding version it is 2/M. This does not assert an absolute-value gap for the nonlazy walk without checking negative modes.

The fact that the conditional mean of H is approximately affine in H at order five is not itself a linear eigenfunction identity; H has several Walsh degrees. The spectral result concerns the actual class chain, not an unweighted quotient or a regression fit.

Scope: exact counterexample to the archived diameter formula; asymptotic diameter and exact ordinary spectral gap. No assertion about the Chan–Pak conjecture or Hamilton-count extrema.
