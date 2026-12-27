# One last-bit owner prices the anchored capped Collatz bank

This extends the [isolated-odd sharp time](https://github.com/eliottcassidy2000/each-problem/commit/9b9c8e1b7b58e6a0c9a370994e94aca20438cabc) from cap one to any fixed positive cap. Fix a bank of admissible length-q prefixes, max odd weight H≥3, and assume:

1. All weight-H prefixes have the same affine offset R modulo 3^H.
2. The bank contains a weight-H prefix ending in 1 and also that prefix with its final bit changed to 0.

Then its **least common shortcut first-hit time at exactly H odds** is the least T such that

    T ≥ q+2·3^(H−1)+3,       2^T ≡ R (mod 3^H).

In particular this closes every complete capped bank whose maximal word is unique, with H≥3: for cap M write q=(M+1)a+b. The unique case is a=0 or b=M. For example (M,q)=(4,9) gives H=8 and T=8082, without scanning to that time. Cases with genuinely competing maximal offsets are not covered.

## Lower bound

Set P=2·3^(H−1), the order of 2 modulo 3^H. A maximal prefix has no spare odd and forces 2^T≡R. If its last bit is deleted, its new offset D satisfies R≡3D+2^(q−1). Therefore the one replacement odd must be at position t≡q−1 modulo P, with t≥q. This forces t≥q+P−1, followed by at least three even steps to hit 1 for the first time. Both lower bounds are necessary.

## Upper bound: two fillers force separated repair positions

Take T as in the formula. For a prefix with h=H, append only evens. The time congruence makes the tape integral, and the long coast excludes a premature first hit.

For h=H−1 the repair odd position t satisfies 2^t≡R−3D. Use its representative in [q,q+P−1]. If t=q would violate the cap, shift it by P (so there is a zero guard). The shift still leaves three terminal evens unless T=q+P+3; but at that boundary t=q is impossible because reducing the repair congruence modulo 3 forces t≡T mod 2, opposite to q.

For h≤H−2 set s=H−1−h, and use two candidate placements of s isolated fillers. In each placement the first filler comes after at least one zero beyond the prefix. Let t_min be the earliest allowed time for the final repair odd in either tape.

- For s=1 put the sole filler at q+1 or q+3, and take t_min=q+5. The repaired powers of 2 differ by a number with exact 3-adic valuation 2: the filler displacement changes D by 3·2^(q+1), and the final repair equation multiplies it by another 3. Thus their time classes modulo P are distinct and differ by a multiple of 6; their circular distance is at least 6.
- For s≥2 put the first filler at q+1 or q+2, with the other s−1 fillers fixed at q+4,q+6,…,q+2s. Take t_min=q+2s+2. The repaired powers differ by a number with exact 3-adic valuation s, since the single-position change acquires s−1 factors of 3 from later fillers and one from the repair equation. The two time classes are distinct modulo P because s<H; their circular distance is at least 2·3^(s−1)≥2s+2.

In both cases each repair target is a unit, so the time class exists. The interval [t_min,q+P−1] is contained in [t_min,T−4], leaving at least three terminal even steps. Modulo P the complement of this interval is one consecutive block of size 5 for s=1 or 2s+2 for s≥2. Two residues at the stated circular distance cannot both lie in that block. Therefore at least one filler plan has a legal repair position. The time class also automatically gives an odd terminal-coast length by reduction modulo 3. All filler and repair odd steps are isolated from one another and from the original prefix, so every cap M≥1 is preserved. The affine divisibility constructs an actual positive seed, with no premature return to 1 by the final even-coast guard.

## Independent finite control

For each cap M≤8 and 3≤q≤9 with a unique maximum and H≥3, build the table 2^t mod 3^H for 0≤t<P. Obtain T from R, apply the proof's two filler choices when needed, compute the exact seed (2^T−C)/3^H in integer arithmetic, and replay all T shortcut steps. All 1,841 admissible prefixes passed. The proof does not require any cap or q bound.

## Three archive comparisons

- [The stalled local-compression inverse route](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15608-L15616) distinguishes a local improvement from a global completion. Here neither individual filler must work; their separation excludes a shared failure interval.
- [The conserved C₂/C₃ charges](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39622-L39630) distinguish residue invariants from the final symmetry break. Here matching lower residues does not alone guarantee physical cooling time.
- [The capped Hamilton-21 census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56318-L56322) separates an exhaustive certificate from a general analytic bound. Here the 1,841 tapes independently check the construction, not its all-q validity.
