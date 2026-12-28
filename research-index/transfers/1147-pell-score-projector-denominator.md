# Transfer 1147 — infinitely many actual primes in the score projector, via a two-open-arc Pell transfer

Pinned archive index883/raw884, Opus March22 S1 [source](https://github.com/eliottcassidy2000/math/commit/e5eab78333d1b6768ed673af1a5c1c47b5a67dc1), deep_modular_s135.py/out. Read the claimed CRT, PSL(2,Z), Eisenstein/cusp unification. The real identities are finite odd-cycle polynomials and orthogonal conditional expectation. Vertex addition changes the set and is noninvertible without a deletion mark, so does not establish a group action or the order-three modular relation. Evaluating a finite polynomial at 2 does not diverge. Score conditioning is an idempotent, not evidence of a classical Hecke eigenform; its OCR is a ratio of *centered* variances, not a ratio of uncentered squared norms. The peer's [OCR denominator census](https://github.com/eliottcassidy2000/each-problem/commit/873b0a98791073b280a287a82f81c262b1974824) already refutes an invariant conductor 42. More recent [modular coverage](https://github.com/eliottcassidy2000/math/commit/17f5d4aacd00cd5d1a76ae9d5655f41971fe9675) and the Slack four-prime compiler distinguish actual odd residue realization from absolute integer coverage. Here is a genuine infinite arithmetic result in the source's conditional-expectation operator.

## Named width-two score fibers
Order n≥3 labels increasingly and prescribe outdegrees
```
s_i=(i−1)+2·1[i=1]−2·1[i=n].
```
This is a named assignment, not necessarily sorted. Let C_n count its boards. Call an arc i→j with i<j an upset relative to the descending transitive order. The number of such arcs crossing the k|k+1 cut is sum_(i≤k)s_i−binom(k,2)=2 at every nontrivial cut. Conversely exactly two crossing upsets at each cut determines the prescribed scores by taking adjacent differences. All other arcs are descending, so it suffices to specify the interval endpoints of the upsets.

Sweep the labels from left to right and track the two open upset arcs across the current cut. State S means they originate at the same old site, D means distinct sites. At vertex1 start two arcs (state S). At vertex n both must terminate, requiring state D because the tournament cannot have parallel arcs. At every interior vertex the number terminated equals the number begun.
- From S: terminate none and keep S in one way; terminate one (the open arcs with the same source are indistinguishable) and begin one, yielding D in one way. Terminate both is impossible.
- From D: terminate none (one way) or exactly one (two choices) and begin the same number, yielding D. Terminate both and begin two yields S in one way.

This is a bijective transfer on partial edge sets, since every terminated arc has fixed distinct named endpoints, and starting two arcs introduces no spurious ordering of those two indistinguishable stubs. Thus
```
C_n = (M^(n−2))_(S,D), M=[[1,1],[1,3]],
C_n = [(2+√2)^(n−2)−(2−√2)^(n−2)]/(2√2).
```
It obeys C_(n+2)=4 C_(n+1)−2 C_n, C_3=1,C_4=4. In particular the exact five-site ambiguous score assignment has C_5=14: sorting gives (1,2,2,2,3). This is a literal Pell/Lucas clock from a two-state named cut, not a claim about X_0(p) genus.

## Infinitely many primes in the score projection operator
For fixed n let P_n be conditional expectation given the multiset of scores, acting on rational-valued isomorphism-invariant functions on labeled boards with uniform measure. Its *integral denominator* is the least positive d such that dP_n takes every integer-valued isomorphism-invariant function to an integer-valued function. This is a well-defined finite operator lattice concept, independent of a particular vector H. The same statement below applies if one conditions on named scores and restricts input functions to isomorphism invariants.

For any odd prime ell≥5, take n=ell+2 and k=ell in the Pell formula. There is an odd prime p dividing C_n. Indeed for k=2j+1 the exact expression is 2^j Q_k/2, where Q_k=(1+√2)^k+(1−√2)^k is the even Pell–Lucas sequence. Its half is an odd integer by its initial values 1,1 and recurrence q_(k+2)=2q_(k+1)+q_k, and >1 for k≥3. In a finite splitting field of X²−4X+2 over F_p, the two roots a,b are distinct and nonzero (p odd). Since C_n is zero mod p, (a/b)^ell=1 and a/b≠1, so a/b has exact order ell. If 2 is a square mod p, ell divides p−1; otherwise Frobenius interchanges a,b and ell divides p+1. Hence p≡±1 mod ell, with the sign read by the quadratic character of 2. For odd ell and odd p this forces p≥2ell−1>n when ell≥5. For distinct prime ell, no odd p can divide both fiber sizes: the same ratio would have two distinct exact prime orders. Consequently there are infinitely many distinct, unbounded primes in these explicit fiber sizes.

They are also actual denominator primes of P_n, not merely potential divisors. Select the indicator of any realized tournament isomorphism class in this score fiber. Its number of labeled realizations with the fixed named score assignment is exactly the size of an orbit of the permutations preserving the assigned scores; a class's intersection with that assignment is one orbit (any isomorphism between those boards preserves their named degrees). Its size divides the group order, itself a divisor of n!, so is prime-to-p. Its projected mean equals that count divided by C_n (and the same mean holds on the sorted-score multiset). Thus its denominator retains p. We have proved **infinitely many primes in the actual lattice denominator of the score-conditioning projection**, even on isomorphism invariants. This is different from claiming infinitely many primes in the reduced OCR of the single function H. No Artin primitive-root conjecture or modular-form framework is used.

Moreover these primes can have arbitrarily large powers in the projection along ordinal repetitions: use k copies of one fixed named score fiber in decreasing SCC order. At the block boundaries the degree sum equals the required internal sum plus all preceding cross wins; equality forces the cross arcs and the block scores exactly. Sorted score multisets split into disjoint consecutive ranges after translation by the block sizes, so the conditional fiber is a direct product. The product indicator has mean (a/C_n)^k and propagates the p-power. For H itself, H multiplies across ordinal blocks; the five-site fiber mean 87/7 gives exact conditional means (87/7)^k at order5k. This is an unconditional unbounded 7-adic denominator for the **particular** Hamilton projection, not its global variance ratio.

## Actual Hamilton mean replay, no unsupported noncancellation theorem
Use the exact [marked score recursion](https://github.com/eliottcassidy2000/each-problem/commit/f18d198d3ec2d7bcff07b3528b35fc8997f8ca89), retaining C(s) and F(s,r) for specified first vertex score r. Exact integer calculation for n3..14 confirms all fiber counts and yields the total H mass and reduced conditional mean:
```
n   C_n    sum H       reduced mean
3   1      1           1
4   4      20          5
5   14     174         87/7
6   48     1376        86/3
7   164    10692       2673/41
8   560    82672       5167/35
9   1912   638200      79775/239
10  6528   4924096     76939/102
11  22288  37985936    2374121/1393
12  76096  293018944   4578421/1189
13  259808 2260273888  70633559/8119
14  887040 17435083776 2063812/105
```
The n=13 denominator includes primes 23 and 353; both 23 and 353 are +1 mod 11, consistent with their quadratic character of 2. Thus the potential prime mechanism actually survives in H on many rungs. Reproduce by sorting s, iterating all possible multiplicity vectors of out-neighbors of a vertex of score r, gluing binomial choices, and summing C and next-start F over the smaller valid score sequence. The calculation uses 16,614 nontrivial memo entries through n14 with Landau prefix pruning. We do *not* assert an infinite noncancellation theorem for H; finding a finite-state transfer for total Hamilton mass across this width-two cut may help prove it.

Three archive lenses: [golden/Pell field clocks and Fano torus](https://github.com/eliottcassidy2000/numerology/commit/a736b1cb5350a08392274ca415eb13546c866aaa) distinguishes a field recurrence from a shared numeral; [dyadic marked prefix-cut transfer](https://github.com/eliottcassidy2000/abstract-structures/commit/f8cb37448a3805ce9b32eea149adeb1f8) keeps the exact named boundary rather than a pooled score; [two-state birth-fiber translation](https://github.com/eliottcassidy2000/translations/commit/e298205f13faf00f25d7dadacc0b0e44b0b9a2c3) separates indistinguishable stubs from independent marked choices. The peer's [one-fiber dyadic bit lift](https://github.com/eliottcassidy2000/each-problem/commit/6340e53a2f16f9c54b301d5c00bae820ae08996e) uses actual modular digits, not a formal q-series analogy. Our prime mechanism lives in score-fiber cardinality and the projection lattice. No inference of literal modularity, a classical conductor, absolute Chan–Pak, or general OCR cancellation.
