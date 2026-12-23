# S6016 — Irreducible growing mode and the single-SCC barrier at every affine width

Historical [homogeneous Mandelbrot width](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/homogeneous_mandelbrot_width_20261117/README.md) proved the equal-width obstruction at m≥p, and for a single slot at every width. Its below-p, multi-slot problem is open. Here the two-mode target imposes a strong-component rigidity test even at those smaller widths, and even for unequal affine rates.

Let the target Q(p)=4^p+2·2^p+3. Fix a tournament skeleton, replace its marked vertices by transitive blocks of sizes a_i m+b_i, with integer a_i≥1,b_i≥0. Consider infinitely many hits at p=km+l for integers k≥1,l≥0. Then:
1. The marked inducing tournament is transitive.
2. The skeleton has exactly ONE nonsingleton strong component, and every marked slot that can be visited twice lies in it. No nontrivial ordinal product of separately growing strong components can give Q on infinitely many m.
3. For common-width schedules m (all a_i=1,b_i=0), the full skeleton, after irrelevant singleton padding, has H=Q(k+l), order at most floor(1+3 log_5 Q(k+l)), and largest trace visit-product exactly 4^k with top coefficient 4^l. Thus for every fixed slope and shift there is an exact finite strong-core candidate test; it requires no unbounded ordinal search.

This does not show that a single strong component with unequal rates or width below p cannot realize Q. The Fibonacci multiplier used in the *full* period-3p count is outside this statement, which concerns Q alone.

## Polynomial lemma

For every k≥1,l≥0 the polynomial
P(x)=2^(2l)x^(2k)+2^(l+1)x^k+3
is irreducible over Q.

Proof: put alpha=-1+sqrt(-2) in K=Q(sqrt(-2)). Its norm is 3; the algebraic integer ideal (alpha) is prime of norm 3 and has valuation exactly one on alpha. The conjugate alpha' is nonzero modulo (alpha) (their difference has norm 8), and 2 is a unit there. The polynomial 2^l x^k-alpha is Eisenstein at the discrete valuation of this prime, hence irreducible over K of degree k. If beta is any root, alpha=2^l beta^k belongs to Q(beta), so K⊂Q(beta) and [Q(beta):Q]=2k. The degree-2k rational polynomial P(x) annihilates beta, proving irreducibility. This argument also works for any nonzero rational scale whose 3-adic valuation is zero. QED.

## Transfer to physical trace polynomials

If a directed triangle exists among the marked slots, restrict to equal m vertices in each (possible as all widths ≥m). Repeating the cyclic slot order gives (m!)³ Hamilton paths in that induced tournament, hence in the whole count as a lower bound by the source's order-preserving merge theorem. This eventually exceeds Q(km+l). Thus the marked quotient must be transitive.

Each strong component of the skeleton independently has a finite compressed trace expansion: a trace visits each of its marked slots j_i times, and lifts in a factor j_i! S(a_i m+b_i,j_i), using the Stirling numbers of the second kind. For m positive the j_i! S expression expands as an integer combination of t^(a_i m+b_i) for 1≤t≤j_i. Since b_i≥0, coefficients are integers even after the fixed shift. The resulting component count is a finite integer combination of exponential bases d^m with d positive integers.

Represent such expansions by formal polynomials in independent variables x_q indexed by primes q dividing any base, sending each d^m to monomial product x_q^v_q(d). Multiplication is exact by unique factorization. Equality at infinitely many m forces polynomial equality: a nonzero finite sum of distinct positive integer bases raised to m eventually has the sign of its nonzero largest-base coefficient.

Ordinal SCC joins multiply full Hamilton counts. Thus the product of component polynomials is P(x_2). The degree of a product in any variable x_q with q≠2 is the sum of degrees (integral polynomial ring); all factors must be independent of those variables. By the irreducibility lemma, exactly one is nonconstant in x_2. Every constant component factor is a positive integer, and their product divides every coefficient of P. Since gcd(2^(2l),2^(l+1),3)=1, all these constants equal 1. A nonsingleton strong component has at least three Hamilton paths in every positive-width inflation, by cutting its Hamiltonian cycle; hence is not a constant-1 factor. Unmarked singleton padding and one-visit transitive slots do not affect H. This proves the single-SCC assertion.

For common m, evaluating the polynomial identity at m=1 recovers exactly the original skeleton H=P(2)=Q(k+l). The [strong size bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) applies. Its top exponential has base product of visit counts, coefficient equal to number of maximum traces. Comparing with P gives the indicated 4^k,4^l. A component outside the sole nontrivial SCC is just a vertex, so no return across it is possible.

For arbitrary common-width schedules with transitive marked set and infinitely many hits, the source's Matveev comparison already forces m=Theta(p), top matching cK^m=4^p, and its second-mode argument forces K=4^k,c=4^l. Therefore p=km+l on all sufficiently large hits, and this result applies without assuming linear schedules in advance. The case of cyclic marked slots at sublinear m(p) is not addressed by that comparison.

## Algebraic and physical checks

The finite-core test is especially restrictive at k=1,l=0: H=11, recovering the source's excluded skeleton. At k=2,l=1, the only possible core H=83 is strong, on at most 9 vertices (Busch floor at 10 is125), with maximum visit-product 16 and top coefficient4. In any maximal trace, visits must individually be powers of 2; four visits in one slot would produce at least six traces by gap permutation, exceeding coefficient4. Hence this first genuine odd-p below-width candidate must have exactly four doubly visited slots in each maximal trace and exactly four such traces. This is an exact finite narrowed target, not a claim the 83-core search has been done.

## Archive and peer bridges

- The earlier all-width single-slot obstruction uses factorial divisibility; here polynomial irreducibility prohibits splitting the target among any number of separate SCCs.
- The unique h=11 five-vertex skeleton and its wrong double-double coefficient expose the pre-existing width-p obstruction.
- The p19 and p23 changed-root explicit witnesses remain valid and illustrate why a fixed affine homogeneous skeleton is a genuinely narrower carrier.
- [Weil S445 census barrier](https://github.com/eliottcassidy2000/each-problem/commit/9e342b349338cd9e176574cc94304ec708a991ca) exploits private prime factors in ordered joins. Here a different prime-3 ideal valuation forces the opposite rigidity: an entire target polynomial cannot be split across joins. [Hardy S94 homogeneous cone obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5ca5cd5c119cd4f6d0b741b8bce91d6ac4bebaf0) likewise marks where finite homogeneous architecture fails, without excluding affine offsets in a nonhomogeneous grammar.

No global Mandelbrot realization, Chan–Pak, or absolute-shtuka theorem follows.
