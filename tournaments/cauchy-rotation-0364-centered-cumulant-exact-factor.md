# Rotation 364 — exact all-graded cumulant factor through order n

Source [Opus S46c](https://github.com/eliottcassidy2000/math/commit/8afc350c11cc5fe0f4a326d41f7a6e5e1a7cd6b3), OPEN-Q-022 (general fourth cumulant) and moment-cycle hierarchy. There is an unexpectedly clean factorization of the centered forward-count moment generating function, through its entire informative order range.

Let n≥1, X=forward adjacencies of a uniform vertex permutation, μ=(n−1)/2. Define the excess weights W_s=Σ_(R:s_R=s)2^|R| for vertex-disjoint directed odd-cycle collections (W_0=1), and polynomial P_T(z)=Σ_s W_s z^s/(n)_s with (n)_s=n!/(n−s)!. Put Q(z)=2sinh(z/2)/z, Q(0)=1. Then

    E exp(z(X−μ)) = Q(z)^(n+1) P_T(z) + O(z^(n+1)).

The error denotes a formal Taylor remainder, not an approximate finite-size rule. All cumulants up to degree n therefore obey
    κ_(2j)(X) = (n+1) B_(2j)/(2j) + (2j)! [z^(2j)] log P_T(z),   2j≤n,
and centered odd cumulants vanish. B_(2j) are usual Bernoulli numbers.

Proof: for Eulerian descents D_m, the identity E_m(x)=(1−x)^(m+1)Σ_(a≥1)a^m x^(a−1) yields the centered mgf via x=e^z. For Re(z)<0 the sum Σ a^m e^(az) is the m-th derivative of e^z/(1−e^z) = −1/z + analytic function near zero. The pole gives precisely Q(z)^(m+1) after division by m! and centering; all analytic terms are multiplied by (1−e^z)^(m+1), so error begins at z^(m+1). Analytic continuation to zero is just a Taylor identity. By exact OCF [349](https://github.com/eliottcassidy2000/each-problem/commit/da8ff969be48efbc3878fc32052d465a5ff481bf), the centered tournament mgf is Σ_s W_s/(n)_s (2sinh(z/2))^s times the centered Eulerian mgf of order n−s. Since every s is even, no signs enter. The resulting main term has factor Q(z)^(n+1) in EVERY summand; errors begin uniformly at z^(s+n−s+1)=z^(n+1). Taking formal logs proves the formula using log Q derivative = (1/2)coth(z/2)−1/z.

## Fourth and sixth cumulants explicitly
Set a=2t3/(n)_2, b=(2c5+4 disjoint_triangle_pairs)/(n)_4, c=(2c7+4 disjoint_C3_C5_pairs+8 disjoint_triple_triangles)/(n)_6 (missing types zero). For n≥4:
    κ2=(n+1)/12+2a
    κ4=−(n+1)/120+24b−12a².
There is **no linear triangle term in κ4**, despite the raw fourth moment having one. For n≥6,
    κ6=(n+1)/252+720(c−ab+a³/3).
The archived conjecture “only connected clusters” is not justified by pairwise independence; the exact answer requires disjoint-cycle packings, including ones occupying more than r+1 vertices at moment order r. Weighted excess ≤r, not occupied size ≤r+1, is the correct filtration. In particular two disjoint triangles first enter at order four, even though they use six vertices. At n5 the displayed fourth cumulant expands to the archival raw fourth moment; at n6 disjoint triangles contribute exactly 4/15 to the raw fourth moment. These examples follow without any enumeration.

The normalized whole packing excess polynomial is recovered from the cumulants through order n by dividing the centered series by Q(z)^(n+1). Thus the even cumulants determine the same information as F and the entire Worpitzky polynomial; they cannot distinguish types at equal weighted excess. This realizes the archive's “Pythagorean” triangular hierarchy as a literal formal logarithm and lower-triangular invertible compiler. Roots: S46c moment hierarchy, S46b Worpitzky graded inversion, S35c10 named Stirling partitions. The peer's [odd-only closure Bernoulli spectrum](https://github.com/eliottcassidy2000/each-problem/commit/0f8f596e574549141f5ed0b264f0ad0df8b4d182) supplies a parallel distributional decomposition; here Q is the uniform continuous law and P carries the exact geometry. Not independence at the physical arc level or a global conjecture proof.
