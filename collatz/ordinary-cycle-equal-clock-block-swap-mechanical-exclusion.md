# Collatz periodic block-swap obstruction: arbitrary equal-clock blocks

2026-12-29. Extends [Shannon's one-adjacent-valuation-swap obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a9e59c91f1987c8e845969a66b081b401ce2cda0) and the [equal-clock compiler](https://github.com/eliottcassidy2000/each-problem/commit/a0141d05b313c7c365e1236f279559b97c8e701e) from symbolic modular steering to a necessary condition for actual positive odd integer cycles.

Let a periodic odd accelerated Collatz valuation word consist of q≥2 blocks of equal positive length h and equal total valuation K. The individual blocks may have arbitrary internal valuation words. Write E=2^K, B=3^h; block X is x↦(Bx+N_X)/E, where for its h positive valuations c_0,...,c_(h−1),
    N_X=Σ_(i=0)^(h−1) 3^(h−1−i)2^(c_0+...+c_(i−1)).
An actual positive cycle forces E^q−B^q>0, so E>B, and this denominator divides every cyclically rotated word's affine numerator.

**Theorem.** If q≥3 and a cyclic block rotation differs only by exchanging two distinct adjacent blocks, no such valuation tape is a positive integer cycle. In particular every nonconstant primitive binary mechanical tape of q≥3 *arbitrary distinct equal-clock blocks* is excluded. This puts no bound on h, the internal valuation gaps, or the block complexity. For q=2, the same conclusion holds if the two blocks themselves differ by an adjacent valuation swap of any gap, or if h≤3. This is stronger than restricting the raw valuation alphabet to gap one or two.

## Block numerator and divisor
Rotate both tapes so the block interchange is internal. Their numerator difference is, up to sign,
    B^(q−2−i) E^i (E−B)(N_X−N_Y).
As gcd(E^q−B^q,6)=1, cancellation gives the exact necessary divisor
    Q=(E^q−B^q)/(E−B)=E^(q−1)+E^(q−2)B+...+B^(q−1) divides N_X−N_Y.
The numerator difference is nonzero for genuinely distinct blocks of the same h,K. Indeed N−3^(h−1) has exact 2-valuation c0 when h≥2, since its first term is odd times 2^c0 and subsequent terms have strictly larger 2-valuation. Subtract and divide by 2^c0 and recur, recovering the first h−1 valuations; the last is determined by K. For h=1 the equal-total blocks cannot differ.

All partial exponents in N_X are ≤K−1, so 0<N_X≤E(B−1)/4 < E². If q≥3 then Q≥E², too large to divide a nonzero numerator difference. This proves the first statement and avoids any lower-bound estimate for the full cycle denominator itself.

For primitive mechanical block word, advancing the phase by 1/q swaps exactly two adjacent binary symbols and equals a cyclic rotation, as in the cited Shannon proof. The actual physical iteration of the block map is increasing, so reducing a repeated block period is legitimate; the conclusion applies after reducing to primitive block period ≥3.

For q=2 the divisor is E+B. If X,Y differ only by a raw adjacent valuation swap a,b, their numerator difference is a power of 2 and 3 times (2^a−2^b). Because Q is coprime to 6, Q would divide 2^|a−b|−1; but |a−b|<K, so this is less than E+B. Thus even two arbitrary long nearly identical blocks differing at a single adjacent swap cannot form a positive cycle. More generally q=2 can only survive if the part of N_X−N_Y coprime to 6 is at least E+B.

When h≤3, use the stronger range bound
    3^h−2^h ≤ N_X ≤ 3^(h−1)+E((3/2)^(h−1)−1),
obtained by putting all extra valuation in the final or initial slot respectively. For h=2 or3 the width is less than 2(E+B). All N_X are odd, Q=E+B is odd, so any nonzero divisible numerator difference has absolute size at least 2Q, contradiction. h=1 again has no distinct blocks.

## Additional near-mechanical edit filter
For raw two-valued valuations a,a+r, suppose a cyclic rotation differs by two disjoint adjacent swaps with opposite signs at distances ℓ (1≤ℓ<m) and total valuation K between their starting sites. The signed sum of their numerator differences factors into a unit in 2,3 times (2^r−1)(2^K−3^ℓ). Thus if r∈{1,2}, D=2^A−3^m divides 2^K−3^ℓ. If E_det=mK−Aℓ≠0, combining this with 2^A≡3^m mod D gives D|2^|E_det|−1. If E_det=0, write (A,m)=g(u,v), (K,ℓ)=s(u,v) with 0<s<g; the positive difference for the full cycle is strictly greater than 2^K−3^ℓ, which cannot be zero. Consequently a zero or 1/2 absolute determinant excludes the tape, and multiple such cyclic edits restrict D by the gcd of the nonzero determinant exponents. This is a finite exact edit certificate, not an assertion that every near-mechanical word has one.

Next: characterize short-block rotation edits beyond a single interchange (two or three different affine blocks), retaining the full common multiplier and signed numerator. These periodic restrictions do not establish arbitrary cycle exclusion or convergence.
