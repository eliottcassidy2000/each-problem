# S107b: the logarithmic Hamilton count really concentrates

Source: [actual script, output, and session commit](https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302). Its n=3..6 log-variance sample does not establish a growing log variance. Also a bounded asymptotic maximum/mean cannot disprove a central limit theorem. The old asymptotic extremal value e is superseded by the Divoux–Wang preprint's different extremal ratio (see [prior source deduction](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6)). We resolve the archived log-variance question, including its first correction.

**Theorem.** For a uniform independent-edge n-vertex tournament with Hamilton-path count H, μ=n!/2^(n−1),
 E log(H/μ) = −1/n −5/(3n²)+o(n^-2),
 Var(log H)=2/n+6/n²+o(n^-2).
 The centered log fluctuation times sqrt(n/2) converges in law and every fixed absolute moment to a standard Gaussian.

## Uniform moments and log tail
Put X=H/μ−1 and P_j its degree-j Walsh part. [Corrected energy bound](https://github.com/eliottcassidy2000/each-problem/commit/a27e0548af50c2817dacc4ac64dd0b32e3dc3b05) is ||P_(2k)||²_2≤4^k/(k! n^k), and the odd terms vanish. Boolean hypercontractivity gives, for every real p≥2,
 ||X||_p² ≤ ∑_(k≥1)(p−1)^(2k)||P_(2k)||²_2 ≤ exp(4(p−1)²/n)−1.
Indeed apply the noise operator with parameter 1/sqrt(p−1) to the function with inflated coefficients, and use the L²-to-L^p inequality. For each fixed p, ||X||_p=O_p(n^-1/2), and the tail deleting degrees below 2r has L^p norm O_p(n^-r/2) by the same bound. Also taking p proportional to sqrt n with a sufficiently small constant shows P(|X|>1/2)≤exp(−c sqrt n).
Every tournament has a Hamilton path by the elementary insertion argument (insert a new vertex before the first vertex it beats, or at the end); H≤n!, so |log(H/μ)|=O(n log n). Alternatively the fixed p=12 bound gives P(|X|>1/2)=O(n^-6), more than enough to discard the bad tail in log moments up to order two at o(n^-2) error. Truncated ordinary moments up to order four differ by O(n^-6) on that event using |X|^j≤2^(12−j)|X|^12. On |X|≤1/2 the fourth-order Taylor remainder in log and in log² is O(|X|^5), with expectation O(n^-5/2).

## Third and fourth moments
Write Q=P_2. For skew signs A_ij and scores s_i=Σ_j A_ij, Q=−(Σ_i s_i²−n(n−1))/(n(n−1)). Thus each unordered wedge has coefficient ±2/[n(n−1)]. A triple of wedge monomials has nonzero expectation precisely when their supports form a 3-cycle in the line graph of K_n. A three-edge star has negative coefficient product; the three edges of a triangle have positive product. There are n binom(n−1,3) stars and binom(n,3) triangles. Hence exactly
 E[Q³]=6(2/[n(n−1)])³[binom(n,3)−n binom(n−1,3)]
       =8(n−2)(4−n)/(n²(n−1)²)=−8/n²+O(n^-3).
(The triangle on the line graph has six orderings; identical wedge choices cannot give nonzero expectation because the monomial has degree two.)

The [corrected score CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) implies sqrt(n/2) Q→G. Degree-two hypercontractivity bounds all fixed higher moments of sqrt n Q, so n²E Q⁴→12 and n E Q²→2. The [exact degree-four comparison](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) gives ||P_4−(Q²−E Q²)/2||_2=o(n^-1). Cauchy–Schwarz gives E Q² P_4=(E Q⁴−(E Q²)²)/2+o(n^-2)=4/n²+o(n^-2).
Use the uniform fixed-p level-tail bounds above to expand X=Q+P_4+R, ||R||_p=O_p(n^-3/2). Then E X³=E Q³+3 E Q² P_4+o(n^-2)=4/n²+o(n^-2), E X⁴=12/n²+o(n^-2). Corrected relative variance E X²=2/n+O(n^-3) (no n^-2 term).

## Taylor evaluation
E log(1+X)=−E X²/2+E X³/3−E X⁴/4+o(n^-2)=−1/n−5/(3n²)+o(n^-2).
E log²(1+X)=E X²−E X³+(11/12)E X⁴+o(n^-2)=2/n+7/n²+o(n^-2).
Subtract the square of the log mean, which is 1/n²+o(n^-2). This proves the theorem.

For fixed absolute moments of the log CLT, use p as large a fixed integer as necessary in the bad-event bound; the deterministic log bound is O(n log n), and on the good event sqrt n(log(1+X)−X) has any fixed L^p norm O_p(n^-1/2). The score CLT plus uniform moments completes the proof.

This is in the uniform labelled tournament model, not an extremal or score-conditioned result. In particular the log variance initially rises but ultimately behaves as 2/n. The second correction depends on the signed triangular wedge incidence and the degree-four centered-square correction, not simply on the limiting Gaussian.
