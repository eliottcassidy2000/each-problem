# Exact pointwise alphabet degree at every prime-power precision

Archive index 5398, dated 2026-12-22 all-period prime-square filtration. The [archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_period_prime_square_filtration/README.md) proves the p² count for a complete pointwise residue section. Here the same classification extends to all moduli p^m, with the exact least degree of each individual word. This is not the unrestricted residue-alphabet Smith problem: the section fixes a unique lift per residue.

**Theorem.** Take any section A:F_p→Z/p^m, A(0)=0, m>=1. An anchored nonzero periodic word f:Z→A(F_p) of exact period P=p^k, k>=1, has reduced nilpotency index delta (least D with Delta^D bar f=0 modulo p). Put N=P/p and h=P−N. Then
    least D with Delta^D f=0 mod p^m is delta+(m−1)h.
This is independent of the lift representatives, and delta>N because the reduced word has the same exact period P. Indeed Delta^N mod p is precisely shift^N−1.

Consequently the first fresh degree for period P is
    D_start=(m−1)(P−P/p)+P/p
    (degree means difference index minus one).
The saturation degree is mP−(m−1)P/p−1. These bands are disjoint and ordered; for m=1 successive bands are adjacent. At any given degree d, choose P as the largest p^k,k>=1, whose first fresh degree is <=d; if none exists the count is one. Otherwise the number of anchored section-valued periodic words of degree <=d is
    p^[min(P,d+1−(m−1)(P−P/p))−1].
The primitive period-P count is the same number minus p^(P/p−1). This includes all periods (not just a preselected p^k). For m=2 it reduces to the archived formula, including the zero-only gap before the next fresh period.

## Weighted binomial reduction proof

Let t=Delta act on sequences of period P. The group ring relation is
    t^P = −sum_(i=1)^(P−1) binom(P,i)t^i.
For nonzero i<P the valuation v_p(binomial(P,i))=k−v_p(i). Assign weight i+h*j to a monomial with t-degree i and p-adic valuation j. In the reduction of t^P every right-hand term has weight at least P, and exactly one has weight P, namely i=N with valuation 1. Indeed valuation one occurs at positive multiples of N, and their smallest index is N. Valuation >=2 gives weight at least 2h+i>P, because 2(P−N)>=P. In particular the unique lowest-weight coefficient of the rule is p times a unit. Each rewrite strictly decreases ordinary t-degree; it never lowers weighted degree.

Now put D=delta+(m−1)h. Reduce t^D to degree <P by successive applications. Any term not killed mod p^m has valuation j<=m−1. A term with j<=m−2 would have degree >=D−(m−2)h=delta+h>P, impossible. All remaining terms are multiples of p^(m−1)t^i with i>=delta, hence annihilate f since their reduction annihilates bar f.

For D−1, the same logic gives no surviving term of valuation <=m−2, since delta−1>=N and (delta−1)+h>=P. At valuation m−1, the unique lowest-weight term has degree delta−1 and coefficient p^(m−1) times a unit: follow the lowest-weight substitution i=N exactly m−1 times, ending below degree P. Every alternative branch raises weight and has degree >=delta. Consequently t^(D−1) f is nonzero mod p^m because t^(delta−1) bar f is nonzero. This proves exactness, with no Hensel assumption on A.

A finite-degree Newton polynomial mod p^m always has a power-of-p period: choose p^r sufficiently large that all binomial(p^r,j), 1<=j<=d, vanish mod p^m and apply binomial translation. Since the section is injective after reduction, f and bar f have exactly the same least period. On a p^k-cycle the reduced difference operator is a single nilpotent Jordan block of length P over F_p. The kernel of t^b has dimension min(P,b); the anchor at 0 removes one dimension because constant words lie in every nontrivial kernel. Exact period P excludes the kernel of t^N. Combining this with the exact degree formula proves the count. To see that every smaller-period bank is already saturated when P first appears, compare start(P) − (sat(P/p)+1), which equals (m−1)(p−2+1/p)(P/p)>=0.

## Replay and consequences

Independently enumerate all anchored words of periods dividing 16 at p=2, 9 at p=3, 5 at p=5, for m=2,3,4 and two sections each: A(i)=i and A(i)=i+p·(i² mod p^(m−1)). On each word read its exact least p-power period by repeatedly identifying the p equal blocks; iterate circular finite differences mod p and mod p^m independently until they vanish. All 239,724 word/section/precision checks agree with the formula above (3×65,536 + 3×13,122 + 3×1,250). The zero word has difference index zero and degree convention zero.

At p=3,m=3, the period-3 bank first enters at degree 5 and saturates at 6. Period 9 first enters at 15 (count 27), saturates at 20 (count 6561), and no further exact periods enter before degree 45. At p=2,m=4, exact period P first enters at degree 2P and saturates at (5/2)P−1. Denominator and actual period remain distinct.

The mechanism is the weighted leading binomial face, a one-step Newton polygon with strict cost for every other reduction. Past roots: [Lucas/Catalan local residues](https://github.com/eliottcassidy2000/math/commit/a67038bf27d23f2c65f3e8ef87e4ec8084c3d5e8), [second fresh ternary digit, 997](https://github.com/eliottcassidy2000/math/commit/0b533933b35e4c00b87fdfa3bfcad12170294271), [hidden period-four guard](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2). Compare [peer's arbitrary-word Smith saturation](https://github.com/eliottcassidy2000/each-problem/commit/b7ea3477bd83e6a713d5d6b3451fb29788973452): this theorem prices an actual section-valued word, not the full linear kernel over Z/p^m. The result gives a uniform local digit-section obstruction, no pi-specific approximation or Gilbreath proof.
