# The four-reflection interval construction forces 3–4–5 even without consecutive squares
2026-12-28 · corpus C100, lines 39601–40000 · square-sum / Chan–Pak / physical cycle connectivity

The corpus's N=15 square-sum path uses the periodic square-label word 9,16,25,16, with translation −2, and proves b=4 unique among three consecutive square labels under its four-rail condition. We remove the consecutive-square assumption, allow both possible drifts and all endpoint truncations, and obtain a complete classification of the first-even four-periodic template. This is a deduction from a known simultaneous Pell theorem, not a new proof of that theorem or a general square-sum Hamiltonicity result.

## Statement
Choose arbitrary positive odd squares A=a², C=c², and a positive even square B=b². Consider a walk on integer labels starting at an even x_0, whose edge sums repeat the sequence A,B,C,B (possibly finish part way through its last period). Suppose it visits each vertex of [1,N] exactly once, where N≥5. Then necessarily B=16 and {A,C}={9,25}; the only possible N are 15 and 16. More precisely:
- N=15, A=9,C=25, x_0=8;
- N=16, A=9,C=25, x_0=8;
- N=16, A=25,C=9, x_0=16 (the reverse of the previous path).
Thus the 3–4–5 labels are forced **even without assuming the squares consecutive**, within this periodic physical path construction.

## 1. The drift is forced
A reflection at sum S sends x→S−x. One period acts by translation Δ=2B−A−C, and each of the four rails has fixed residue modulo |Δ| (two rails move by +Δ, two by −Δ). Since A,C≡1 mod4 and B≡0 mod4, Δ≡2 mod4, in particular nonzero. If N≥|Δ| then covering the interval requires all |Δ| residues, so |Δ|≤4. If N<|Δ| each rail can contribute at most one vertex, impossible for N≥5. Consequently Δ is exactly −2 or +2.

The four vertices of a period whose first vertex is x are
x, A−x, x+B−A, A+C−B−x=B−Δ−x.
The first and fourth rails are even, the second and third odd. Write N=4K+d with d∈{0,1,2,3}. Because the walk starts even, d=1 gives too many even rail positions (K+1 in the first and K in the fourth) for the interval, impossible. The other lengths are N=4K,4K+2,4K+3. For the last write N=4L−1, L=K+1.

## 2. Match the consecutive even rails, then the odd rails

For each length and sign, the first even rail must occupy either the low or the high consecutive even block: two step-two intervals have disjoint union equal to all even vertices. The fourth rail occupies its complementary block. This determines B and x_0. Similarly the second and third odd rails must occupy their low/high consecutive odd blocks; the minimum of the chosen low odd rail must equal 1.

For transparency the resulting possibilities are below. "Odd minima" are the two possible values of A obtained by requiring the second rail minimum 1 or the third rail minimum 1 respectively, in that order. Every candidate with a nonsquare A or C or incompatible remaining odd endpoints is rejected; deriving candidates only from minima cannot accidentally exclude a valid path.

| N | drift | first even block | B | x_0 | odd minima for A |
|---|---|---|---|---|---|
| 4K | −2 | low | N | B/2 | B/2+1, B+1 |
| 4K | −2 | high | N | B | B+1, 3B/2+1 |
| 4K | +2 | low | N+4 | 2 | B/2−1, B+1 |
| 4K | +2 | high | N+4 | B/2 | B−3, 3B/2−1 |
| 4K+2 | −2 | low | N+2 | B/2 | B/2+1, B+3 |
| 4K+2 | −2 | high | N (not an even square) | — | — |
| 4K+2 | +2 | low | N+4 (not an even square) | — | — |
| 4K+2 | +2 | high | N+2 | B/2 | B−1, 3B/2−1 |
| 4L−1 | −2 | low | N+1 | B/2 | B/2+1, B+1 |
| 4L−1 | −2 | high | N−1 (not an even square) | — | — |
| 4L−1 | +2 | low | N+3 (not an even square) | — | — |
| 4L−1 | +2 | high | N+1 | B/2 | B−1, 3B/2−1 |

To reproduce the table without any guessing, the rail lengths are (K,K,K,K) for N=4K; (K+1,K+1,K,K) for N=4K+2; (L,L,L,L−1) for N=4L−1. The first even rail is x_0+Δi over its specified length; the last is B−Δ−x_0−Δi. The two odd rail starts are A−x_0 and x_0+B−A, steps −Δ and Δ respectively. Equate even minima to 2 or the next unused even integer, and odd low minimum to 1.

Every B±1 or B±3 candidate fails because the gap from an even square B≥16 to its neighboring squares is at least7. The even-block equations exclude B=4 for N≥5. Every +2 candidate with A=B/2−1 or 3B/2−1 forces one of A,C equal to 3B/2−1=6(b/2)^2−1≡2 mod3, impossible for a square. In N=4K+2, drift −2, the remaining A=B/2+1 candidate has second odd rail covering from 1 to B/2−1 but third odd rail minimum B/2+3, missing B/2+1. So no N=4K+2 qualifies.

All remaining possibilities have Δ=−2, B=4t², and {A,C}={B/2+1,3B/2+1}, with the larger A admissible only for N=4K high-first. Put a'²=the smaller odd square and c'²=the larger. Then
a'²−2t²=1, c'²−6t²=1.
By [Bennett and Walsh, *Simultaneous quadratic equations with few or no solutions*, Theorem 1.1(ii)](https://personal.math.ubc.ca/~bennett/paper17.pdf), the coefficient pair (2,6) admits precisely one positive solution, (a',c',t)=(3,5,2). This gives B=16. The surviving lengths N=B−1 and N=B and starting values now follow from the table. Directly the ordered path is 8,1,15,10,6,3,13,12,4,5,11,14,2,7,9,16, with the final vertex omitted for N15. The high-first N16 pattern is its reverse.

**Correction to an overly broad reading:** The theorem concerns *one fixed period of four edge labels and a first even vertex*, not arbitrary square-sum Hamilton paths or arbitrary periodic words. The 21-connectivity obstruction in the corpus is a different local exchange theorem; this classification does not prove the Chan–Pak exclusions.

## Exact links
The square-sum uniqueness mechanism is the physical requirement to cover a contiguous interval, forcing the stride and two parity-block contact equations. The last obstruction is a genuinely arithmetic simultaneous Pell system, not a coincidence of the numbers 3,4,5. The corpus's level-11 five-point Galois module and the separate 13,15 versus 41,43 marked tournament flips are related examples of retaining named path ownership; no direct transfer of counts between the two graph models is asserted.
