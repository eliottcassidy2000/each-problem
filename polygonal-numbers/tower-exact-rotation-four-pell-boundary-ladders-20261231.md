# Exact rotation containment with four Pell correction ladders

Source [monad-explorer S713](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/two-triangular-towers-complete-subset-family-taxonomy-s713.md) classified endpoint-aligned inclusions, leaving nonendpoint ones open. The later [HYP-2456](https://github.com/eliottcassidy2000/math/blob/6610cb523af44432eb9fa6270b85a64f2cfaf8ba/05-knowledge/hypotheses/HYP-2456-beatty-pell-crossover-word.md) already had the exact integer carry classifier, conjectured six-interval rotation and found the two simultaneous-containment Pell atoms. We prove an exact binary containment rotation rule including ALL exceptions, two further endpoint-correction types, their Pell counts, and quantitative frequencies for the whole overlap sequence.

Use half-open intervals. The additive A halves have boundaries m², m²+m+1, (m+1)² for m>=1. Equivalently the boundaries are ceil(k²/4) for integers k>=2. Let a(x)=floor(2 sqrt(x)) for any positive integer x; [s,t) with s<t lies in a single A half iff a(s)=a(t−1). The B halves have boundaries
x0=2n²+n, x1=2n²+2n+1, x2=2n²+3n+1, n>=1.
Set w=1/sqrt(2), alpha=1−w, and y_j=2 sqrt(2)n+(j+1)/sqrt(2), j=0,1,2.

## Exact formula

The ideal rotation predicts left containment iff floor y0=floor y1 and right iff floor y1=floor y2. Actual containment agrees except for the following disjoint events, on which the listed ideal false value changes to true:
1. x1 is a midpoint seam m²+m+1: change left.
2. x1 is a square seam m²: change right.
3. x2 is a midpoint seam: change right.
4. x2 is a square seam: change right.
The first two events (and only those) give simultaneous containment.

Proof: y0²/4=x0+1/8, y1²/4=x1−1/2, y2²/4=x2+1/8. For any integer k, k²/4 has fractional part 0 or 1/4. Consequently a(x0)=floor y0, a(x2)=floor y2. For x1, a(x1)=floor y1 except at even-k (square) seams where a(x1)=floor y1+1. For either endpoint xj, a(xj−1) differs from a(xj) by exactly minus one at a seam and zero otherwise. Substitution into the start/end address test gives the stated candidate changes. At x1 seam, both halves truly fit: at a midpoint m>n from m(m+1)=2n(n+1); at a square m>=n+2 since m²>(n+1)². Their lengths n+1,n do not exceed the neighboring A-half lengths. Conversely if both fit but x1 is not a seam, both must be in the same half, impossible since at x0 its shell index m<2n and half length <=2n while the union has length 2n+1. At x2 seam the preceding half is longer than n: midpoint m(m+1)=2n²+3n implies m>n, square m²=2n²+3n+1 implies m>=n+2 for n>=3 (n=1,2 not square). Thus B_R truly fits at x2 seam and the uncorrected endpoint read erroneously crosses that seam. x1 and x2 cannot both be seams since the immediately following half at x1 has length >n. Each false-to-true change therefore occurs exactly as claimed; there are no other errors. In particular the two ideal events are disjoint.

## Four Pell ladders

Let lambda=3+2sqrt(2). Write a_j+b_j sqrt(2)=(1+sqrt(2))lambda^j. The x1 midpoint solutions are n=(b_j−1)/2, j>=1, while the x1 square solutions are n=(a_j−1)/2, j>=1. Both follow from norm −1: (2m+1)²−2(2n+1)²=−1 or (2n+1)²−2m²=−1. Every positive solution is of this form: multiply/divide by lambda to place its positive embedding in [1,lambda); norm −1 then bounds its second coordinate by 2, leaving only 1+sqrt(2).

At x2 square, put u=4n+3. The equation is u²−8m²=1. Every positive solution u+m sqrt(8)=lambda^k (reduce into [1,lambda), whose second coordinate is <1). u≡3 mod4 iff k odd, so k>=3 odd, using n>=1. First n: 24,840,28560,970224.

At x2 midpoint, put u=4n+3,v=2m+1. Then u²−2v²=7. Reduce z=u+v sqrt(2) by a power of lambda into [sqrt(7),lambda sqrt(7)); norm 7 forces 0<=v<=5 in this interval. Checking v=0..5 leaves exactly 3+sqrt(2),5+3sqrt(2). Multiplication by lambda toggles u mod4 and preserves odd v. Thus the first seed uses even powers >=2, the second odd powers >=1. These give two interleaved ladders at rate lambda², beginning n=18,636,21630,... and n=6,228,7770,... respectively. All resulting positive solutions obey the original seam equations. The four correction types are disjoint by the address argument.

Each x1 type contributes log N/log lambda+O(1), each x2 ladder contributes log N/(2 log lambda)+O(1). Hence ideal binary rotation differs at exactly (7/2) log N/log lambda+O(1) rows through N, of which simultaneous containment occurs at 2 log N/log lambda+O(1). The constant factors distinguish the two new x2 seam types from the old x1 atoms; these new types are not extra simultaneous containments.

## Quantitative frequencies

Write t=frac(y0). The ideal left condition is 0<=t<alpha, right alpha<=t<2alpha, neither 2alpha<=t<1. There are no ambiguous exact threshold hits for these irrational phases. The sequence t is rotation by 2sqrt(2) modulo 1, and interval counts have O(log N) discrepancy. Elementary proof: take every second convergent p/q of sqrt(2) starting with 1/1; these have odd q (1,5,29,...), coprime 2p,q, bounded successive q ratios and |sqrt(2)−p/q|<1/q². Any q consecutive phases lie within circular distance 2/q of an equally spaced q-grid after matching the first phase. A fixed interval count differs from q times its length by O(1), including endpoints. Greedy subdivision of N using this denominator sequence needs O(log N) blocks because the successive ratios are bounded. Adding the four logarithmically many seam corrections gives:
- left true: alpha N+O(log N);
- right true: alpha N+O(log N);
- exactly one true: (2−sqrt(2))N+O(log N);
- neither true: (sqrt(2)−1)N+O(log N);
- both true: 2 log N/log lambda+O(1), as above.

This proves the binary projection of the archived carry-decorated interval rotation with exact corrections, not its full symbolic factor complexity; it does not resolve the raw-sum crossover at 90 or any Collatz convergence claim.

## Exact replay and review

Through N=1,000,000, integer start/end address classification gives 414201 neither, 292883 left only, 292900 right only, 16 both. All 28 ideal binary mismatches are exactly the four seam ladders, respective counts 8,8,8,4. Independently reconstructed the Pell lists and verified every corrected row against literal addresses. A second mathematical pass independently derived the same corrections, solution classes, asymptotic frequencies, and counts. This is analytical for all n, not an extrapolation of the census.
