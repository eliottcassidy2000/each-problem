# S283: second-order information distance between tiling and labeled laws

[Actual S283](https://github.com/eliottcassidy2000/math/commit/390dfe875c8fcee10344b3158b3f98601655e777) records the Szele double count and tiling fiber multiplicities. The exact distributional relation is size bias, not independence. It leads to a second-order entropy law.

Let P_n be the law of the ordinary or converse-merged class of a uniform labeled tournament. Let Q_n be its law under a uniform strict-spine chart. Write H for Hamilton paths, μ=n!/2^(n−1), Z=H/μ−1. With each class's ordinary multiplicity ν=1 or 2 (ν=1 for ordinary or self-converse merged), the counts are νn!/|Aut| and νH/|Aut| respectively. Consequently
dQ_n/dP_n=1+Z=H/μ; E_Q(1/H)=1/μ; E_P H=μ.
The normalized weighted average of n!/H under Q is 2^(n−1). In the archive's formula the numerator and denominator must both use the proper ν and normalization. These identities include exact orbit sizes.

**Theorem.** Using natural logarithms,
TV(P_n,Q_n)~1/sqrt(π n),
D(Q_n||P_n)=1/n+1/(3n²)+o(n⁻²),
D(P_n||Q_n)=1/n+5/(3n²)+o(n⁻²).
For the convention squared Hellinger distance 1−Σsqrt(PQ), it is 1/(4n)+7/(32n²)+o(n⁻²). These are class-law statements, not worst-case individual class bounds.

## Walsh moments through order four
Use the [full corrected Walsh tail and score CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) and [degree-four centered-square formula](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17). Denote Z=P_2+P_4+R (higher even levels). The source gives
Var Z=2/n+O(n⁻³), sqrt(n/2)P_2→G∼N(0,1),
n[P_4−(P_2²−E P_2²)/2]→0 in L²,
and E P_(2k)²≤(4/n)^k/k!.
For fixed p≥2, the standard cube Bonami inequality ||P_(2k)||_p≤(p−1)^k ||P_(2k)||₂ implies
||P_2||_p=O_p(n^−1/2), ||P_4||_p=O_p(n^−1), ||R||_p=O_p(n^−3/2)
by Minkowski and the factorial sum. In particular all scaled fixed moments of P_2 converge to Gaussian moments by uniform integrability. This controls the entire high-degree tail for fixed p.

The cubic moment of the leading mode is exact. Let X be fair independent orientation bits, B the signed incidence matrix of K_n, M=B^T B−2I. Then P_2=−X^T M X/[n(n−1)]. The diagonal of M is zero. A surviving expectation of three quadratic factors must use the three sides of a triangle on physical edge indices: every index has even multiplicity, loops absent; so E(X^T M X)^3=8 tr(M³) (six ordered readings per unoriented triangle in the trace; each quadratic off-diagonal factor contributes 2). The eigenvalues of M are n−2 with multiplicity n−1 and −2 with multiplicity N−n+1. Consequently E P_2³=−8/n²+O(n⁻³).

Further, E P_2⁴=12/n²+o(n⁻²) and E P_2²=2/n+O(n⁻²). By the L² centered-square formula and Cauchy–Schwarz (||P_2²||₂=O(n⁻¹)),
E P_2² P_4= ½[E P_2⁴−(E P_2²)²]+o(n⁻²)=4/n²+o(n⁻²).
All other cubic mixed terms are O(n^−5/2) by the fixed-p bounds, as are the non-leading quartic terms. Thus
E Z³=E P_2³+3E P_2²P_4+o(n⁻²)=4/n²+o(n⁻²),
E Z⁴=12/n²+o(n⁻²).
In particular the Hamilton likelihood has positive leading skew correction despite the negative leading quadratic score skew: the degree-four coupling reverses its sign.

## Entropy expansion and tail audit
Since E Z=0, expand on |Z|≤1/2:
(1+Z) log(1+Z) = Z+Z²/2−Z³/6+Z⁴/12+O(|Z|⁵),
−log(1+Z) = −Z+Z²/2−Z³/3+Z⁴/4+O(|Z|⁵),
1−sqrt(1+Z)= −Z/2+Z²/8−Z³/16+5Z⁴/128+O(|Z|⁵).
The fixed-p bound gives E|Z|⁵=O(n^−5/2). To handle the reverse-KL tail near Z=−1, use H≥1 for all tournaments (inserting vertices along a directed Hamilton path gives the elementary induction), hence −log(1+Z)≤log μ=O(n log n). For p=8, P(|Z|>1/2)=O(n⁻⁴). That tail costs O(n⁻³ log n)=o(n⁻²). At large positive Z the logarithm, likelihood-log and square-root expressions grow no faster than a fixed multiple of 1+Z²; their tails and omitted polynomial moments are o(n⁻²) by the same eighth moment bound. Thus all expansions integrate with remainder o(n⁻²). Substituting the moments gives the three coefficients in the theorem. Finally TV=½ E|Z| and sqrt(n/2)Z→G with bounded second moments, yielding TV~1/sqrt(πn). This is the asymptotic companion of the [exact quarter-TV cutoff](https://github.com/eliottcassidy2000/each-problem/commit/dd8d23e206b553169c810c6c114054bb677ac6ba).

Three archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [reverse-Markov max-gap read](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0). The marked Hamilton path reweights rather than changes the available classes; the information price depends on the entire likelihood, with rare low-count boards paid separately in reverse entropy.
