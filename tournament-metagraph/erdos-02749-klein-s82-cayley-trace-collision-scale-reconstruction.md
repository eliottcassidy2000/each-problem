# S82: first Cayley-trace collision, one exact scale that always recovers the full spectrum, and corrected combinatorial census

Source: [Klein S82](https://github.com/eliottcassidy2000/math/commit/7e454cb9ec97737e55a3154feb2e6e4b8803b4a9), HYP-3816. Logical 2749; transfer 467.

The source's spectral equivalence is exact: the Cayley map is a fractional-linear bijection between imaginary skew eigenvalues and the unit circle minus -1. It cannot separate skew-cospectral boards. However the unscaled scalar trace only recovered the spectrum at small orders.

## 1. Exact scaled trace reconstruction

Put m=floor(n/2), and let D_S(z)=det(I+sqrt(z)S)=sum_{j=0}^m c_j z^j. Its degree is exactly m (the rank-mod-2 theorem), c0=1, c1=binom(n,2), and all c_j are nonnegative integers. Hence for U_t=(I-tS)(I+tS)^(-1),
    tr U_t = n - 4 z D'_S(z)/D_S(z),  z=t².
This follows by pairing the imaginary eigenvalues ±i mu; every pair contributes 2(1-z mu²)/(1+z mu²).

If distinct D_1,D_2 give the same scalar at t>0, then W(z)=D'_1 D_2-D'_2 D_1 vanishes. This polynomial is nonzero (equal logarithmic derivatives imply proportional polynomials, and both constant terms equal 1), degree <=2m-2 because the leading terms cancel; its constant coefficient vanishes because c1 is fixed. Therefore any two distinct spectra collide at at most 2m-3 strictly positive scales (for m>=2). In particular **2m-2 distinct prescribed positive scales suffice** to recover the full spectrum, and a *single explicitly chosen scale* suffices uniformly at every order: all c_j<=C=2^n n^m by the sum of even principal determinants and Hadamard; every coefficient of W has magnitude <=B=2m(m+1)C². Take any integer t>=B+2. Its square lies outside the Cauchy root disk of any such W. Equality of traces at this one t now implies equality of all c_j. Equivalently take reciprocal integer t=1/(B+2) and use the rational root theorem, because a nonzero root z=1/(B+2)² must have denominator dividing a nonzero leading integer coefficient. This uses only exact rational arithmetic, with the scale having O(n log n) bits. It does NOT recover named arcs or their flip-rank just from a trace.

For a fixed integer t the nonzero scalar gap is at least
    4z / ((m+1)² C² max(1,z)^(2m)),
by the integer numerator W and the two denominator bounds. Thus even finite-precision recovery is possible by a sufficiently precise rational enclosure, not by assuming arbitrary equal floating point values.

## 2. Exactly the first unscaled trace collision

Up to n=7, n>=3, the unscaled trace separates all skew spectra: counts 1,2,2,6,11. At n=8 there are 50 distinct skew spectra but only 35 distinct unscaled Cayley traces. The scaled trace at t=2 separates all 50 (and so does every integer t=3,...,12 in this census). In particular one cannot read even the finite-order Cayley period from trace(U):
* switching-transitive n=8 has skew polynomial x^8+28x^6+70x^4+28x²+1, Cayley order 16;
* the uniform tetrahedral two-fold blowup has x^8+28x^6+198x^4+28x²+1, Cayley order 12;
* BOTH have trace U=0, exactly.

The latter is represented by the normalized-source remainder mask 2207 in [S81](https://github.com/eliottcassidy2000/each-problem/commit/bed81466e26838efe64d39d7601cdd2e2f221397); the former by 32767. This is an explicit collision even among the [now completely classified finite-order Cayley tournaments](https://github.com/eliottcassidy2000/proven-conjectures/commit/18725bd70aa436df76e15f6d4e3f432706ac641e). The scalar circular observable loses the denominator/torsion clock itself.

Exact n=8 spectrum read: normalize one source by switching and enumerate the 272 merged remainder classes as in S81. For each S compute all c_j via Faddeev–LeVerrier, then the rational trace using the displayed derivative formula. For n=7 use the same 272 merged order-seven classes directly. This avoids floating-point comparisons; all 50 values at n=8 are reached because source normalization and remainder converse preserve spectral data. The histogram of trace-fiber sizes at n=8 is: 25 singleton traces, six double traces, three triple traces and one quadruple trace (50 spectra across 35 traces).

## 3. Source correction: the named cyclic triangle count

The archived code's `three_cycles` loop counts i<j on the first arc of each oriented triple. A directed cycle has either one or two ascending edges, so that code weights a cyclic triple by 1 or 2 depending on labels. It is not invariant under relabeling or converse. Replace it with the true c3=binom(n,3)-sum_i binom(outdegree_i,2). The exact H and corrected (H,c3) distinct counts on unmerged isomorphism classes from the complete path-normalized enumeration are:

| n | unmerged classes | distinct H | distinct (H,c3) | Var(H), uniform unmerged classes |
|---|---:|---:|---:|---:|
|3|2|2|2|1|
|4|4|3|3|2|
|5|12|7|8|3296/144|
|6|56|19|24|494080/3136|
|7|456|77|126|359312432/207936|

In particular the source's 31 at n=6 is 24 after removing the accidental orientation weight. H still resolves far more classes than the spectrum. Var(H) is a useful statistic but its ability to predict a future coordinate-cover rank is not proved: a second moment does not determine a named cover. Fermat's exact [four-seam SC cover classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/56b15b7fbbf0d0041f2ee21d7a3bf73207081f79) is a direct constructive benchmark; the correct gap is in the actual coupled coordinate chart.

Three archive lenses: [zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [named determinant fibers](https://github.com/eliottcassidy2000/math/commit/6e3ac8f6630914846d468973a347fc09cbb6993c). The all-order finite-order classification gives literal tetrahedral core lengths, whereas trace is only a scalar evaluation of their delay polynomial. This is a reconstruction theorem for spectral data, not a claim about arbitrary Hamilton rankings or covering excess.
