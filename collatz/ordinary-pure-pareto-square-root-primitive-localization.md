# Pure Collatz frontier reaches the square-root sparse scale by primitive carry localization

2026-12-25. The [exact carry automaton](https://github.com/eliottcassidy2000/each-problem/commit/b7a4aca03ea117d887077a72082fabe217e284d4) proves that a negative cumulative-index collision needs at least eleven distinct target exponents, yet exhibits an actual failure with eleven. Thus increasing a fixed-size harmless-cluster cutoff cannot prove the general assertion. Instead, any *primitive* bad segment must be exceptionally dense at its own scale, independent of the total even count. This removes the global cluster-width tax and reaches e=o(sqrt(h)) for the exact pure frontier.

## 1. A deterministic local-span certificate

Let W have k=h-e odds, e evens, and increasing even suffix-odd exponents c_1<...<c_e. Write alpha=log_2(3/2), beta=log_3 2, C_m=floor(log_3(2^m-1)). A sufficient guard is:

- All target gaps strictly positive.
- Initial odd run k-c_e >= ceil(e/alpha)+200.
- No block of m consecutive target exponents, for ANY 11<=m<=e, has span <=(2m-1)C_m.

Then W has no strictly smaller compatible pure inverse slope with no greater odd count and no distinct equal-slope rival.

The point is that the forbidden span for a block of size m is O(m²), rather than O(me) with the total e of the word. There is no fixed upper bound on the allowed cluster size.

## 2. Proof: cut at exact zero carry, not at arbitrary large gaps

A stricter pure rival has j=k-d odds, f<e evens, and d<(e-f)/alpha<=e/alpha. Equal slope has j=k,f=e. Compatibility gives the signed shifted residue sum zero modulo 3^j. All target exponents c_i<j by the initial guard. Discard rival terms with exponent >=j, which vanish modulo 3^j; since exponents are nondecreasing, these are terminal rival terms, so all retained even indices are unchanged. Let f'<=f be the retained count.

Read combined exponent groups in increasing order. Cut a segment exactly whenever the accumulated rational sum starting from that segment's first group reaches zero. Every complete segment vanishes exactly, and has no interior zero-return. There may be a final incomplete segment of nonzero rational sum, necessarily divisible by 3^j. At all complete segment boundaries keep q, the cumulative number of retained rival terms minus target terms, initially zero.

Suppose a segment starts q>=0, contains m target and r rival terms, and ends q+r-m<=0. In particular q+r<=m. If m=0, this requires q=r=0 and is not a segment. Otherwise factor off the common starting target index i and the smallest exponent A. For any prefix of that segment ending at exponent B, clear by 2^(B+i+m-1). Each sign's numerator terms, after factoring 3^A, have total magnitude at most

    3^(B-A) * (2^m-1),

because both target and rival even indices relative to i lie in [0,m-1] and are distinct within each sign. The absolute DIFFERENCE is bounded by the larger magnitude, not their sum. Hence a nonzero prefix has 3-valuation <=B+C_m.

No interior prefix vanishes in a primitive segment. A consecutive combined exponent gap greater than C_m would therefore leave an uncancelable leading valuation: the next exponent is still <j, and all subsequent terms have larger valuation, while all earlier complete segments sum to zero. This contradicts compatibility. Thus the whole segment, if it could end nonpositive from q>=0, has span at most

    (m+r-1)C_m <= (2m-1)C_m.                            (1)

The m consecutive target terms within it satisfy the same span bound. This works even if the exponents of the rivals lie outside the target span.

Now suppose a COMPLETE segment is the first to drive q negative. The exact signed carry automaton excludes m<=10 independently of the exponents and prior q. For m>=11, (1) contradicts the no-dense-block guard. So every complete segment ends q>=0.

Because f'<=e, if the final segment is incomplete its ending q must be <=0. Apply the same span bound. Its nonzero final valuation is >=j, so if its largest exponent is B_max,

    j <= B_max + C_m
      <= c_e + 2m C_m.

Here c_e is its largest target exponent (it must contain a target because it starts q>=0 and ends nonpositive). If m>=11, (1) again violates the guard. If m<=10, then 2m C_m<200, whereas the initial guard gives j-c_e>200 for a strict rival, and >=200 for an equal-slope rival. Either way contradiction. Thus no incomplete final segment exists.

All segments vanish exactly and the final cumulative excess is nonnegative; a strictly smaller pure rival with f'<e is impossible. In the tie case f=e we must have f'=e, so no discarded term. The cumulative excess ends zero. An exact zero-ending segment beginning q>=0 is rigid: match greatest 2-denominator exponents; since the end indices agree, its last target and rival terms agree. Peel these repeatedly; q>0 would leave positive target terms without rivals, impossible. Thus it begins q=0 and is literally identical term for term. Iterate backward across the segments. All terms and total odd count match, hence the words match. This proves the certificate.

Notice why the actual counterexample at m=11 is consistent: it is a primitive dense segment. We did not assert that a fixed larger safe-cluster cutoff exists.

## 3. Generic square-root law

Uniform length-h words with e evens correspond to uniform weak compositions of k=h-e into e+1 odd runs. A specified m-1 tuple of internal gap values has probability <=(e/h)^(m-1). The block span bound L=(2m-1)C_m is <=2m². The number of tuples of nonnegative gap values of sum <=L is binom(L+m-1,m-1), at most (9m)^(m-1) for m>=11 by the elementary binomial bound binom(N,K)<(3N/K)^K. Hence the probability of violating the dense-block condition is at most

    e * sum_(m=11)^e (9 e m/h)^(m-1).                   (2)

For e=o(sqrt(h)), this tends to zero: split at sqrt(e). For the first range the base <=9 e^(3/2)/h=o(h^-1/4), and the sum begins at exponent 10. For the second range the base <=9e²/h=o(1), and its exponents grow at least as sqrt(e). The case of bounded e is immediate. The probability of a zero gap or failing the initial guard is O(e²/h+e/h), also tending to zero.

Consequently

    N_e(h)/binom(h,e) -> 1    for e=o(sqrt(h)),

for the true strict-and-tie pure Pareto frontier. This reaches strictly beyond the fixed-cluster exponent 10/21. It does not say that a positive trajectory with many fewer than sqrt(h) evens can exist forever, nor that mixed root comparisons cannot eliminate these words.

## 4. Positive fraction even at e~a sqrt(h)

The density bound in (2) can be sharpened with the physical positions of the evens. A dense block of m targets has first and last even positions at distance no more than

    L_m=(2m-1)C_m+m-1.

Condition on a particular vertex of the h-site word being an even. The remaining e-1 even positions form a uniformly random subset of the other h-1 sites. Let X count them in the next L_m sites (truncated at the boundary). Its factorial-moment expansion gives, for s>=0,

    E[(1+s)^X] <= (1+s*(e-1)/(h-1))^L_m
               <= exp(mu s),  mu=L_m*(e-1)/(h-1).

The dense event needs X>=m-1. Uniformly for m<=e, if e~a sqrt(h),

    mu/(m-1) <= (2 beta e + 2 beta + 1)*(e-1)/(h-1)
              <= 2 beta a² + o(1).

Since C_m<=beta m, the inequality follows by dividing L_m by m-1. Whenever a<1/sqrt(2 beta), choose a fixed s>0 sufficiently small; Markov gives P(X>=m-1)<=exp(-c(m-1)) with c>0 independent of m,h. Taking an expected e possible start sites and summing over m>=A log h gives o(1) for sufficiently large A. For m< A log h, the crude bound (2) with base O(log h/sqrt(h)) gives o(1). Thus the dense-block guard itself fails with probability o(1) at this entire range of fixed a.

The remaining two guards have an EXACT composition count: require every one of the e-1 internal gaps >=1 and the initial run >=ceil(e/alpha)+200. The resulting ratio to all words is

    binom(h-(e-1)-ceil(e/alpha)-200,e) / binom(h,e)
      -> exp[-(1+1/alpha)a²].

Subtracting the o(1) dense-block failure yields

    liminf N_e(h)/binom(h,e) >= exp[-(1+1/alpha)a²]
    for 0<a<1/sqrt(2 beta) ≈ 0.890.

This is a lower bound, not a claimed true transition law. It quantifies an actual scale where a nonvanishing fraction of the pure frontier survives despite the existence of an eleven-term local obstruction.

## 5. Archive lenses and next step

- [Wiggly alphabet range factorization](https://github.com/eliottcassidy2000/math/commit/333954ed0522730a2735dbbdc5d80407e1fd3ba5) distinguishes the within-letter size from the whole automaton; the local m, not global e, now pays for each primitive carry.
- [Signed-coset obstruction census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1015-from-monad-explorer-2026-06-06-monad-explorer-s707-thm-417-c.md) keeps genuine primitive collisions separate from coarse apparent equality.
- [Width-weighted clustering audit](https://github.com/eliottcassidy2000/math/commit/2227607d32fb8970b28bf2c23d985c3f453b82b5) suggests pricing the physical local span rather than the total number of possible contacts.

The local block bound prices every possible primitive dangerous path without cataloguing them individually. Finer use of the signed carry automaton could reduce the span bound, or prove that the first primitive failures require specific short patterns, and hence improve the constant-scale guard. Ordinary Collatz remains open.