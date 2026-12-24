# S6004 — Sharp abelian-reference cost for the cubic standard factor

Source: [overnight GRH balance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_overnight_balance_20261209/README.md), sections 2–3. For the comparison between the standard S3 Artin representation of Q(cuberoot 2) and the two Dirichlet factors of conductor 5 and 3, the full-line truncated prime norm grows as (8/3+o(1)) sqrt Y. Here is a sharp lower bound over ALL fixed positive Dirichlet reference mixtures of matching parity, plus an explicit optimal reference. It improves the coefficient by two, but proves that this style of optimization cannot remove the divergence.

## 1. Conditional law and optimal unrestricted predictor

Let L be the S3 splitting field. For any finite abelian extension E/Q, enlarge it by the quadratic resolvent Q(sqrt(-3)); this preserves abelianness. Then L∩E equals the resolvent (the only nontrivial abelian quotient of S3 is sign). In the compositum Galois group, over each abelian Frobenius label with sign + the standard trace X is 2 with probability 1/3 and -1 with probability 2/3. Over each label with sign - the trace is identically 0. This is an exact group-fiber statement, and Chebotarev gives the corresponding prime densities.

For any real abelian class function R, the conditional absolute loss on the plus half is
    h(r)=(|2-r|+2|-1-r|)/3.
Its unique minimum is 1 at r=-1. The minus loss is |r|. Thus unrestricted signed abelian predictors have sharp mean loss 1/2, attained only by R=-1 on plus, R=0 on minus, i.e. R=-(1+sgn)/2. In particular even arbitrary finite abelian labels cannot remove the discrepancy. It is a conditional median, not a conditional mean.

## 2. Positive Dirichlet comparisons: a different sharp optimum

Take a fixed reference formed by nonnegative real weights of Dirichlet characters, total weight 1 even and 1 odd, reading the real part. We exclude poles if used as a benchmark, but the lower bound also allows trivial characters. Orthogonality on the abelian sign-plus subgroup says E[R|+]=c_1+c_sgn>=0 (coefficients include weights of inverse characters; real-part convention causes no change). The supporting line h(r)>=4/3+r/3 is exact iff -1<=r<=2. Therefore
    E|X-R| >= 2/3 + (c_1+c_sgn)/6 + E[|R| | -]/2 >= 2/3.
Equality iff zero trivial and sign weights, R=0 identically on the minus half, and R>=-1 (also <=2) everywhere on the plus half.

The bound is ATTAINED, with no pole and matched gamma factors. Let chi_1,chi_2 be independent even quadratic Dirichlet characters, e.g. the real characters of discriminants 5 and 13, and let chi_3=chi_1 chi_2. For each of the three use even character chi_j and odd character chi_j*sgn, weight 1/3 each. The compositum of the two real quadratic fields is disjoint from the imaginary quadratic resolvent. On minus labels R=0; on plus labels R=2 for their common identity, -2/3 for the other three. All are on the supporting line, so the mean loss is exactly 2/3. The reference may be viewed as a formal average of complete Dirichlet forms, as in the source, and its positivity follows from Dirichlet GRH. Its conductor budget may be worse; the statement optimizes the divergent asymptotic coefficient, not a finite aperture.

More generally any group of even Dirichlet characters of cardinality b>=3, excluding its trivial character, paired with its sign twist and uniformly weighted, gives R=2 at the identity and -2/(b-1) elsewhere on plus labels. This is the full family of such uniform subgroup optimal references. For b=2 the nonidentity value -2 leaves the supporting line and the loss is 1.

## 3. Exact full-line asymptotic for all such references

Fix the finite reference before taking Y to infinity. For each good prime let delta(p)=X(p)-R(p). As in the source, the full-line supremum of the signed sum over the complete packets of primes <=Y is the sum of circle maxima, by rational independence of log primes (continuous Kronecker), and the difference from the first-harmonic sum is O(log Y), since all higher coefficients are bounded multiples of log p. Chebotarev and partial summation give
    sup B_Y=(2 E|X-R|+o(1)) sqrt Y.
Thus the *best possible leading coefficient* for positive matched-parity abelian reference mixtures is 4/3, and for unrestricted signed abelian predictors it is 1 (though the latter is not a nonnegative reference Weil form). Historical benchmark coefficient 8/3 can be halved, never reduced to zero. Nothing in this argument gives a negative supported Weil witness: the broad test needed to align individual phases admits additional primes at the growing aperture, exactly the order-of-limits warning in the original.

## 4. Structural dictionary and exact replay

The mean projection reads the trivial character; absolute loss is instead controlled by the phase-conditioned median and by the nonnegative mixture cone. This connects three older marked structures: S6002's cyclic population flow where rational characters do not detect cost; S5996's ternary cut code where different fibers share a binary report; and S5983's hidden carry distribution. Fermat's S6138 fifth-root sector split is another instance of keeping actual local character blocks rather than rank at 1. Here the three even quadratic labels form the nonzero characters of the binary two-dimensional Klein group, a tetrahedral four-state board. The three-way mixture shares the same sign screen and achieves exactly the minimum full-line coefficient.

Exact rational replay: enumerate the six S3 elements and four even labels. On plus classes the optimal R takes 2 once, -2/3 three times; odd R=0. In units of thirds the identity errors are (0,8,8,8), each 3-cycle errors (9,1,1,1); transpositions zero. The sum (24+2*12)/(24*3)=2/3. The signed optimum is trace difference3 at each plus identity, zero otherwise, giving 1/2. This proves a universal fixed-reference obstruction, not GRH or a global shtuka.
