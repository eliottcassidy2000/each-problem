# Transfer 2185 — the strict unit-distance 3N crossover has no later holes

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55330 (S710). The known unrestricted first strict crossing lies between 25 and 28, as shown by Alexeev–Mixon–Parshall https://arxiv.org/html/2412.11914v2 (Theorem 1 bounds). We do not resolve those three early cases, but prove that once 28 is reached the threshold remains broken at EVERY later integer, not just sampled sizes or composites.

For any finite unit-distance point set, one can add a fresh point on a unit circle around one existing point, avoiding the finitely many occupied positions. This adds at least one unit pair, so u(n+1)≥u(n)+1. Disjoint translated unions give u(n+m)≥u(n)+u(m).

The known lower bounds at 28,29,30 are 85,89,93, all >3N. Hence at 31, u(31)≥94>93. In the previous transfer 2179 we proved u(N)>3N at EVERY composite N≥32 via a generic Cartesian-product construction; in particular this covers every composite in [32,55]. The only primes in [32,55] are 37,41,43,47,53. For each take one point added to the preceding composite, with these explicit product lower bounds:
- 36=3×12: ≥12·3+3·27=117, hence u(37)≥118>111.
- 40=5×8: ≥8·7+5·14=126, hence u(41)≥127>123.
- 42=3×14: ≥14·3+3·33=141, hence u(43)≥142>129.
- 46=2×23: ≥23·1+2·64=151, hence u(47)≥152>141.
- 52=4×13: ≥13·5+4·30=185, hence u(53)≥186>159.
Thus all of [28,55] have a strict positive integer edge surplus. Every integer n≥28 is a sum of numbers in [28,55]: write n=28q+r, 0≤r<28 and put r into one 28-block. Translated union adds the strict surpluses, yielding in particular u(n)≥3n+floor(n/28). This is a genuine all-order guarantee; not an asymptotic extrapolation from a plotted deficit.

Therefore the unrestricted threshold indicator 1[u(n)>3n] is exactly zero up to 24, unknown at the three positions 25,26,27, and one identically from 28 onwards. The earliest crossing may still be any of 25..28; it is possible the three unknown bits are not monotone within that small interval. Beyond it no reentrant below-floor regime remains. This contrasts with the monochromatic hex-cell coloring threshold, whose graph changes and returns to 7 at smaller radii. The conclusion does not claim exact u(n), nor a rank-2/ Moser optimality theorem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3 — opus-2026-03-05-S5b: exploration of inductive proof structure
- https://github.com/eliottcassidy2000/math/commit/5f071a8b0c5e113570c2122c4bde94a93c14c26c — opus-2026-06-02-S558: LRC proof-methodology map by n; corrections (proven to n=13; even-fold uses LRC(13); the 2.7 wall = literature obstruction)
- https://github.com/eliottcassidy2000/math/commit/2858dbd0f8e2762031dbebbed658a5ceda773480 — opus-2026-03-24-S304: session close — abstract distance profiles
