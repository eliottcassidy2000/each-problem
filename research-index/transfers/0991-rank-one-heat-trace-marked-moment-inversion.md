# Archive pass 991 — rank-one Cartan heat trace is an exact marked spectral register

Source [Opus March 21 S95c](https://github.com/eliottcassidy2000/math/commit/d2dc057c57887b0c9463cdc3476a6bdbc33d396b), index727/raw728. The source's BCH computation and adjacency decomposition motivate an exact replacement for the scalar empirical error. This builds directly on the [general quartic trace bound, pass 988](https://github.com/eliottcassidy2000/each-problem/commit/8e2d0fb78f6cd6fc193108bf41d2d669a2b116ad), exploiting the *special rank-one* symmetric part of actual tournament adjacency.

## 1. Exact convolution compiler

For an arbitrary real skew X and unit vector e, let P=ee^T and a>0. Put φ(t)=e^T exp(tX)e. Define

    D(t)=tr exp(t(X+aP)) - tr(exp(tX)exp(taP)).

For tournament adjacency A, B=A-A^T, take X=B/2, e=1/sqrt(n) times all ones, a=n/2. Since A=X+aP-I/2, the actual trace-product error is exp(-t/2)D(t).

For every real t>=0 the entire analytic function is exactly

    D(t)=sum_{k>=2} a^k [ (t/k) φ^{*k}(t) - (t^k/k!) φ(t) ],

where the k-fold convolution is over nonnegative gaps s_1+...+s_k=t, with the usual (k-1)-coordinate simplex measure. This also characterizes its analytic germ at 0.

Proof: expand exp(t(X+aP)) by ordered insertions of aP between free evolutions e^(sX). For k>=1 take the trace. Rank-one products and cyclicity combine the first and last free intervals into one gap, so the integrand is the product of φ at k gaps. Integration over the split first/last gap supplies a weight equal to that gap length. By symmetry of the k gaps its integral equals t/k times the unweighted simplex integral. The term k=0 is tr exp(tX). The product trace equals tr exp(tX)+(exp(at)-1)φ(t) since P is a projection. The k=1 terms agree. The series are absolutely convergent (for real t, |φ(t)|<=1; complex local convergence follows by analogous exponential estimates).

This is not a product of separate traces. It uses the named all-ones spectral measure and does not require computing general matrix BCH Lie words.

## 2. The heat discrepancy determines exactly the marked spectral measure

Write μ_{2r}=e^T X^(2r)e, μ_0=1. Odd moments vanish by skew symmetry. For each r>=1 the coefficient of t^(2r+2) in D is

    -a²(2r-1) μ_(2r) / [2(2r+1)!]
       + a universal polynomial in a, μ_2,...,μ_(2r-2).

Proof: in the convolution expansion, k>=3 cannot involve a moment of order 2r at total degree 2r+2. For k=2 the moment μ_(2r) occurs once in one of the two factors convolved with the constant 1, giving t μ_(2r)t^(2r+1)/(2r+1)!; subtract a² t² φ(t)/2. The coefficient is exactly the nonzero factor displayed. Any remaining product uses lower moments. At r=1 the term is -a² μ_2/12=||[X,aP]||_F²/24, the general quartic correction specialized.

Thus the even scalar Taylor reads of D at degrees 4,6,8,... are a triangular, explicitly invertible coordinate system for all marked moments; all odd correction coefficients are consequently determined by those moments too. Two such systems with fixed a have identical D iff they have the same e-marked spectral measure of -X². Indeed the skew spectral decomposition gives φ(t)=integral cos(t sqrt(u)) dν(u), where ν is the spectral probability measure of -X² in e. Its moment of order r is (-1)^r μ_(2r); a finite discrete measure is uniquely determined by these moments (Vandermonde on the union of supports). The invisible orthogonal modes not seen by e may still differ. This is not recovery of all tournament edges or of H.

There are at most ceil(n/2) atoms in ν: each nonzero squared skew frequency uses at least a two-dimensional real plane, and a zero frequency needs at least one dimension (at least two at even n). For R=ceil(n/2), equality of the 2R-1 nontrivial marked moments suffices to distinguish any two such measures, because their union has at most 2R atoms and total mass is known. Hence even trace coefficients up through degree 4R suffice. If one already knows the skew frequency list, only the appropriate finite Vandermonde bank on that list is needed. This is a sufficiency bound, not a claim that all these reads are necessary among discrete tournaments.

A literal same-score obstruction to the archived score-only explanation: for n=5, order bits lexicographically on i<j, bit1=i->j. Masks 12 and 41 have identical named skew row-sum vector (0,-2,0,0,2). Their e-marked B^4 totals 1^T B^4 1 are 56 and 24. The first unequal heat correction coefficient is degree6, with difference -1/32 in the actual tournament scaling X=B/2, a=5/2. Degree4 is identical by the score norm, and all degree5 terms use the same lower data.

## 3. Actual sign and a lower bound before the first quarter turn

Let ω=||X||_op, m2=||Xe||², and 0<t<π/(2ω) (if ω=0 take any t). On this interval φ is positive and concave with φ''(s)=-integral u cos(s sqrt(u)) dν(u) <= -m2 cos(ω t), for all s∈[0,t]. Since 0<φ<=1, h=-log φ has h''>=m2 cos(ω t). In particular h(0)=0 and h is convex, so h(s)+h(r)<=h(s+r) for s+r<=t. Translating back, φ(s)φ(r)>=φ(s+r). Iterating gives product_i φ(s_i)>=φ(t) on every k-gap simplex. All terms in the convolution formula for D are nonnegative, so the true trace-product error is nonnegative throughout this short-time interval.

More quantitatively h(t)-h(s)-h(t-s)>=m2 cos(ωt)s(t-s), by integrating h'' twice. Thus

    φ(s)φ(t-s)-φ(t) >= φ(t)m2 cos(ωt)s(t-s).

Use only the k=2 term in the positive series to obtain

    D(t) >= a² m2 φ(t) cos(ωt) t^4 / 12.

This is asymptotically sharp at zero and strictly positive for m2>0. If e is in ker X, φ=1 and D=0 for every t, exactly the regular-tournament case. No sign beyond this quarter-turn window or convergence radius of a BCH logarithm is asserted. Pass 988 provides an absolute upper bound for every t, complementary to this lower bound specific to rank-one symmetric parts.

## 4. Squared adjacency: the exact source Cartan diagnostic

For a tournament A=(B+J-I)/2, ordinary trace(A)=0, so its scalar projection onto I is ZERO; the symmetric and skew Frobenius fractions at the adjacency level are each 1/2. The script's reported nonzero scalar fraction mixes a different normalization. The constant (J-I)/2 is symmetric traceless, not a varying self-knowledge feature.

For A² let s=B1 (centered score vector doubled). Its skew component is (s1^T-1s^T-2B)/4. Thus

    ||skew(A²)||_F² = [(n-4)||s||²+2n(n-1)]/8,
    16||A²||_F² = tr B^4 - 4||s||² + n²(n-2)² +4n²-5n.

Proof: write X=B/2, Y=(J-I)/2. Skew(A²)=XY+YX and sym(A²)=X²+Y². In the skew norm, ||s1^T-1s^T||²=2n||s||² and inner product with B is 2||s||². For the symmetric norm use Y²=((n-2)J+I)/4, tr(B²J)=-||s||², tr B²=-n(n-1). Add the two orthogonal norms. This proves that the skew numerator at two steps is entirely score-determined; the variation of its fraction beyond that score norm comes from tr B⁴ in the denominator, not an independently varying skew energy. Exact, not a regression.

The source's 'Paley T5' using quadratic-residue arcs is NOT a tournament: for p=1 mod4 residues are closed under negation, so every such arc is reciprocal, and skew part vanishes for that undirected graph. Genuine Paley tournaments use q=3 mod4 (including eligible prime powers). No trained-model check or claim about neural correctness is made.

## 5. Replay

{"caseCount":400,"controls":4000}
Independent integer replay used X=B, a=n (so the unit-vector normalization cancels), 400 seeded boards at n3..7, and compared all coefficients through degree10. With b_r=1^T B^r1, the scaled coefficient m![t^m] D is
    sum_{k=2}^m ((m/k) [z^(m-k)] (sum_r b_r z^r)^k - binom(m,k)n^(k-1)b_(m-k)).
For comparison compute tr(B+J)^m - Σ_k binom(m,k)tr(B^(m-k)J^k) directly. Every integer coefficient agrees; degree4 equals -2n b_2. In addition a separate exhaustive replay on 33864 labeled tournaments through n6 verifies both A² norm formulas exactly.

## Archive connections and scope
* [Archived commutator calculation](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/04-computation/cartan_commutator_bch_s95.py) captures the rank-two score seam; convolution retains higher marked moments beyond it.
* [Hardy complete marked Krylov spectrum](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/hardy-crypto-note-119-complete-marked-krylov-polynomial-spectrum.md) separates characteristic polynomial, scalar moments, and the hidden radical; this real skew case has no isotropic radical in its positive inner product.
* [Weil two-shore Krylov register](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/weil-crypto-019-tournament-lex-krylov-two-shore-compiler.md) keeps the named resolvent rather than the characteristic aggregate. Here the heat discrepancy is exactly an equivalent scalar marked register.
* [Hadamard all-order Bernoulli residue](https://github.com/eliottcassidy2000/each-problem/commit/6c4ba75374e25df2dd7fd4ae16b2581acf6aad45) and the subsequent peer beyond-jet correction likewise extract an analytic function from a finite marked polynomial bank. This is about a different exponential trace.
* Supporting searches in each-problem, abstract-structures, numerology, translations yielded no direct heat-measure matches. The exact related result in each-problem is pass988 above.

No Hamilton-extremal result, general attention accuracy, or arbitrary all-order BCH convergence claim follows.
