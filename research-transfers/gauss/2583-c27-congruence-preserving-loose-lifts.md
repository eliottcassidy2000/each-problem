# Transfer 2583 — Finite C27 shell labels and divisibility covers admit arbitrarily loose primitive lifts
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48182 (S136 marked shell transfer). Status: exact CRT construction; rules out an inference from any fixed finite compatible congruence bank to exact tightness.

Let V=(v_1,...,v_n) be any positive speed row with gcd(V)=1. Fix any modulus L≥1, e.g. lcm(27,2,3,...,14) or any larger finite bank. For every odd R≥3 coprime to L there is a primitive, distinct positive row W such that w_i≡v_i mod L, and
M(W)≥(R−1)/(2R).
In particular every compatible finite shell/cover chart contains primitive rows with maxima arbitrarily close to 1/2. Including finitely many actual residue reads only enlarges L and does not fix this issue.

Proof: prescribe w_i≡(R−1)/2 mod R for every i, simultaneously with the old labels mod L. The two moduli are coprime, so each coordinate is a full progression modulo LR. Choose positive w_1 in its progression. For each prime divisor p of w_1 not dividing LR, choose w_2 to avoid 0 mod p, compatible by CRT with its progression (n≥2; the singleton primitive case is separate and already has M=1/2). Then no such prime divides all w_i. For primes p|L, some old v_i escapes p because gcd(V)=1, and hence the corresponding w_i escapes. For p|R, every coordinate escapes p since gcd((R−1)/2,R)=1. Remaining w_i can be chosen arbitrarily in their progressions, making all w_i distinct and positive. For t=1/R all speeds have distance exactly (R−1)/(2R), as claimed. Odd R can be arbitrarily large, e.g. 1+2kL.

This holds for the full named residue vector, so all antipodal holes/doubles/gcd strata of C27 and every divisor covering test with divisor|L remain fixed. It is even stronger than the archive observation that transfer labels recur in loose rows: the very same marked finite chart can have a sequence of maxima tending to the largest possible value. One may also choose w_i increasing in the original name order by selecting progressively large representatives; primitive selection of w_2 is unchanged. No claim that the strict maximum is exactly the grid witness or that these lifts remain bounded.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9f609b27227181ffc1d80f65ff58f8c349ae2ecf — Mod-six Eisenstein congruence: exact congruence is not structural equivalence.
- https://github.com/eliottcassidy2000/math/commit/d934794af1aae073e9b0a5c0ddf7bc52d26dc7d4 — Hexagonal/class-number denominator: retain the scale if a rational lift is meant to be informative.
- https://github.com/eliottcassidy2000/math/commit/6298517c7bfb5102ee717682b0b7ac0c53ed2564 — Relation-covered visibility: a projected additive invariant cannot recover absolute-height data.
