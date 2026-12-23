# Exact two-color loop-response spectrum at every number of ports

**Theorem.** Let M_r be the matrix indexed by all perfect matchings P,Q on 2r named endpoints, with entry 2^{c(P,Q)} where c counts alternating-loop components, including a common matched edge as a two-edge loop. Then for r>=1 its exact real/rational rank is
[
\tfrac12\binom{2r}{r},
]
and all nonzero eigenvalues (with multiplicities by even grade j=2d≤r) are
[
\lambda_{2d}=2^{r-2d}\frac{(r-d)!(2d)!}{d!},\qquad
m_{2d}=\binom{2r}{2d}-\binom{2r}{2d-1}.
]
Odd grades vanish in the balanced-cut realization. The smallest nonzero eigenvalue is (r+1)!/(2 floor(r/2)+1), achieved at largest even grade. The matrix's remaining eigenvalues are zero. This is the exact minimal linear carrier for averaged two-color partition-function responses, or rank−1 varying real coordinates on normalized distributions; the deterministic loop-count observer still requires every matching, as proved in [S145](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session145_endpoint_fence_ramsey_20261103/portfolio/ramsey_knots/PROOFS.md). Neither counts knot classes.

## Factor through balanced binary shores
Define N_{P,S}=1 if every P-edge has exactly one endpoint in the r-subset S of the 2r ports. Each component of P∪Q can be assigned two alternating colors independently. Therefore
[
M_r=N N^T.
]
Columns S and its complement are identical. This gives the upper rank half the central binomial. The partner Gram K=N^TN indexed by *oriented* balanced cuts has
[
K(S,T)=a!(r-a)!,\quad a=|S∩T|.
]
Indeed simultaneous crossing pairs precisely S∩T with S^c∩T^c and S\T with T\S; these choices are independent bijections. For unordered complementary cut pairs, the Gram is half the nonzero spectrum of K. K and M share all nonzero eigenvalues with multiplicities by the singular-value identity.

## Exact spectral calculation by inclusion grades
On the space of real functions of r-subsets, define U_j spanned by indicators g_B(S)=1[B⊂S] for j-subsets B, 0≤j≤r, and U_{-1}=0. Summing supersets yields nested U_j; U_r is the full space. Its dimension is binom(2r,j): on the Boolean layers the up operator U sums immediate supersets and down D is its adjoint; DU−UD=(2r−2j)I on rank j. Thus ||Uv||²=||Dv||²+(2r−2j)||v||², so U injects below r. The iterated up map to r gives (r−j)! times the inclusion embedding, proving independence. Let W_j=U_j∩U_{j−1}^⊥; its dimension is the stated difference.

For t∈[0,1] put K_t(S,T)=t^a(1−t)^(r−a). Beta integration gives K=(r+1)!∫ K_t dt. For any g_B, (K_t g_B)(S) depends only on |B∩S| by permutation symmetry. Every function of this integer 0..j has an expansion in binomial coefficients, i.e. a linear combination of sums of g_A for A⊂B. Hence K_t preserves U_j and acts by the same scalar on every generator modulo U_{j−1}; self-adjointness makes its restriction to W_j that scalar.

To read it, choose j disjoint pairs (a_i,b_i), and the nonzero test f(S)=∏(1[a_i∈S]−1[b_i∈S]). It lies in U_j and is orthogonal to U_{j−1}: each smaller indicator misses some pair, whose swap changes the sign of f but not that indicator. At a cut S0 with f(S0)=1, summing over T chooses one endpoint per named pair. The signed two options contribute t−(1−t). In the remaining 2(r−j) labels, the overlap a has multiplicity C(r−j,a)^2. Therefore
[
\lambda_j=(r+1)!\int_0^1(2t-1)^j \sum_{a=0}^{r-j}\binom{r-j}{a}^2t^a(1-t)^{r-j-a}dt.
]
Odd j vanish by t↦1−t. Even j give strictly positive eigenvalues. Complement acts as (−1)^j on W_j (expand g_B(S^c)); even-grade total dimension is exactly the complement-invariant half of all oriented cuts. This proves the claimed rank without requiring an assumed Brauer-algebra decomposition.

## Literal sphere geometry gives the closed factorial
Write k=r−j and u=2t−1. The inner binomial-square sum is the angular average of (1+sqrt(1−u²)cos θ)^k: expand (sqrt(t)+sqrt(1−t)e^(iθ))^k with its conjugate, and retain equal Fourier indices. Uniform u∈[−1,1], uniform θ give the normalized sphere S². Thus the integral is E[Z^(2d)(1+X)^k] for a uniform sphere coordinate triple (X,Y,Z). By rotational symmetry X is uniform on [−1,1] and the conditional even Z moment is (1−X²)^d C(2d,d)/4^d. Beta integration yields
[
E[Z^{2d}(1+X)^k]=\frac{2^k(2d)!(k+d)!}{d!(k+2d+1)!}.
]
Multiplying (r+1)! and using k+2d=r proves the formula. The binomial-square sum in the integral is at least1 (replace squared binomials by ordinary binomials). At largest even j=2floor(r/2), k=0 or1 and the sum equals1. For all smaller even j, the integral is at least1/(j+1)>1/(2floor(r/2)+1). This proves the exact minimum and its grade.

## Operational meaning
For a normalized probability law on matchings, keep just the balanced-cut probabilities E N_{P,S}, modulo the common complement. Every output M_r expectation is a sum of these coordinates over S crossing Q (twice per unordered cut). Full column rank means those coordinates are also determined linearly from the response vector. Their sum is 2^(r−1), so the affine span has dimension rank−1 (any kernel vector has zero mass since row sums of M are the same nonzero constant). The positivity constraints of actual distributions must still be retained for real realizability; dimension is not a bit count. Minimality here applies only to the averaged responses 2^c. The unweighted c observer or a different loop fugacity can have a different linear rank.

At r=1..5 deterministic matching counts 1,3,15,105,945 reduce to exact ranks 1,3,10,35,126. The numerical overlap of 126 with S145's five-vertex pooled-parity carrier is not a claim of equality: the operation and named ports differ. Independently verified 8693 cut-pair Gram entries through r5, rank modulo1009 equals these dimensions, and 54 exact beta coefficient comparisons through r9. At r5 the nonzero eigenvalues are 3840 (grade0),384 (grade2),144 (grade4). These are finite controls, not the proof of all-order rank.

## Archive connections
- [S35 ungraded metric completion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session35_dimensions_dualities_20261023/lie/UNGRADED_METRIC_COMPLETION.md): a symmetric pairing becomes tensor product of two alternating forms there; here the positive pairing is an exact two-color crossing bank and no isotropy is inferred across different categories.
- [S86 F64 marked line](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session86_relations_attachment_carriers_20261028/README.md): one marked non-subfield line identifies a form but not a relative frame. Here complementary cuts are precisely the redundant frames, and the Gram forces every remaining direction.
- [July Paley Pfaffian squares](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2704-from-death-star-2026-07-21-death-star-s85-deep-paleyqua.md): a determinant-positive sum of squares is different from scalar Hamilton counts. Here a genuine factor N N^T makes the loop objective positive, and the inclusion grades price every missing direction exactly.
- Shannon's S125 named Green inverse theorem recovers mixed entries from positive square-root determinants. Here the literal two-color factorization gives all mixed response eigenvalues, with the sphere moments closing the remaining scalar ambiguity. [Peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798049787759419).

Next: rank and minimal marked-coordinate banks for other integer fugacities, and identify which corresponding closure observables preserve actual over/under crossing information (not supplied here).
