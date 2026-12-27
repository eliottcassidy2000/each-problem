# The exact two-read modulus for a seven-site interval module is 1440

The [two-read modulus 720](https://app.slack.com/archives/C0CR5PHT4LR/p1798357001607979) can be doubled, and the doubled modulus is sharp even on strong marked quotients. Let Q be the quotient with its marked vertex, h₁=H(Q), and h₃=H(Q[T₃]), replacing that vertex by a transitive triple. Let B be the regular seven-site interval tournament (steps 1,2,3 modulo 7) in place of the mark. Then

    H(Q[B])/7 ≡ 39 h₃ − 14 h₁ (mod 1440).

This is the largest modulus for which the two integer readings determine the output residue on every strong marked quotient. This sharpness claim does not restrict the output to prime quotients.

## The overlooked factorial

A path in the expanded tournament collapses to an exterior order with r nonempty module slots. Let F_r count precisely those slot words, before choosing the internal module paths. Between successive module slots lies a nonempty **interior exterior run**, starting at an out-neighbor of the marked quotient vertex and ending at an in-neighbor. All r−1 such runs are distinct and may be freely permuted, leaving both outside end runs fixed. The slot order remains legal and produces different words, because the exterior vertices are named. Hence

    (r−1)! divides F_r.

There is no such divisibility claim for the two unconstrained exterior end runs.

The ordered path-cover bank of B, divided by 7, is (25,234,954,2160,2880,2160,720) for r=1,…,7. An independent check enumerates all 7! internal permutations. If b of a permutation's consecutive arcs are reversed, all b corresponding cuts are compulsory, and the number of ways to split it into r directed runs is binom(6−b,r−1−b). For the transitive triple the bank is (1,6,6); h₁=F₁ and h₃=F₁+6(F₂+F₃). Taking the difference gives exactly

    H(Q[B])/7 − (39h₃−14h₁) = 720(F₃+3F₄+4F₅+3F₆+F₇).

Every term in parentheses is even by the factorial, proving the congruence. More generally, writing u_r=F_r/(r−1)!, the exact coefficient list on u_r is (25,234,1908,12960,69120,259200,518400). Consequently the unresolved contributions after reading all transitive substitutions h₁,…,h_t are multiples of 18, 36, 4320, 17280, 259200, 518400 for t=1,…,6 respectively. This last list is a guaranteed visibility hierarchy, not a sharpness census for all individual stages.

## Physical sharpness for the two reads

Mark vertex zero in strong order-seven quotients with out-masks

    Q : (46,120,2,100,45,4,53)
    Q': (28,45,72,16,6,93,27).

Their F₁,F₂,F₃ banks are (65,44,6) and (65,42,8), with all later terms zero. Both have h₁=65 and h₃=365, but H(Q[B])/7 is 17645 versus 19085, difference exactly 1440. Independent literal subset DP on each of the six base/expanded boards gives Hamilton counts (65,365,123515) and (65,365,133595). The quotients are strong because they have spanning directed cycles (0,3,5,2,1,6,4) and (0,2,3,4,1,5,6), each closing back to zero. Thus even a nonlinear use of the two exact readings cannot determine a residue modulo any integer not dividing 1440. The witness uses composite quotients and does not settle prime-restricted coverage.

## Three archive parallels

- [The formal chain ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18296-L18302): a small repeated composition can hide an index error. Here the factorial counts r−1 internal runs, not r module slots or r+1 exterior runs.
- [The diagonal fugacity PGF](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42808-L42815): one scalar specialization does not determine all coefficient layers. Here two explicit specializations lose the exact high-run contribution.
- [Bohr endpoint peeling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60031-L60038): internal and boundary witnesses obey different rules. Here only interior runs have both fixed port types and can be freely permuted.
