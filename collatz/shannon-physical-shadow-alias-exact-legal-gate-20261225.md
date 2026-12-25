# Exact primitive shadow gate for the single initial duration alias

The [constant-decoder collision law](https://github.com/eliottcassidy2000/each-problem/commit/434391f7c3747481e29031e665967a5f9a07e7aa) says the only two-word ambiguity at binary cost H is (t,W)/(2,t−2,W), t≥3. [Hadamard's physical separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798197202363839) derives their endpoint difference and [average integrality estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798197284104849) bounds double aliases after integrality. Here is the exact gate for the stronger shadow legality (all intermediate and final states in 1+3Z_3), with positivity for ordinary positive integer shadow terminals u≥4.

Write j=|W|, e(t)=1 for odd t, 2 otherwise. The two final outputs differ by
```
2^H(2u+1)/3^(j+2).
```
For simultaneous primitive legality, their difference must be divisible by 3, hence u≡−1/2 mod3^(j+3). Conversely every affine shadow map has slope 2^h/3; a legal final endpoint in 1+3Z_3 implies each previous state is in 1+3Z_3 by backward reconstruction u_prev=(3u_next+2^e)/2^h. Therefore this single terminal congruence plus either word legal makes both legal. This is one more trit than simultaneous integrality.

At the exact rational terminal −1/2 (which belongs to 1+3Z_3), both initial blocks meet at
```
z_t=−(2^(t−1)+2^e(t))/3.
```
The common state is in 1+3Z_3 iff t≡3 or 2 mod6, respectively with odd/even t; use 2's period 6 modulo 9. Thus an exact equivalent gate is:
1. t≥3 and t≡2 or 3 mod6;
2. the literal common suffix W is primitive legal at z_t;
3. 3^(j+3)|(2u+1).

Proof of sufficiency and necessity: under the third condition u agrees with −1/2 through j+3 trits. Along the longer word of j+2 tokens the precision decreases one trit per token, so all states agree mod3 with the exact rational shadow itinerary. Both initial words at −1/2 are legal iff the common endpoint is 1 mod3; backward reconstruction also handles the extra intermediate state. After that the same suffix is checked once.

For a positive integer u≥4 in 1+3Z_3, positivity requires no additional test in *this inverse-shadow convention*. Indeed for h≥1, I_h(u)≥2 when u≥4, since 2^h u−2^e is increasing away from the smallest h; an integral output ≡1 mod3 and ≥2 is ≥4. Induction keeps the entire itinerary ≥4. This does not address extra guards in any map from shadow words to the original Collatz orbit.

## Consequences

For uniform u∈1+3Z_3, each admissible (t,W) has double-alias mass exactly 3^(−j−2), and nonadmissible pairs have zero mass. For unrestricted Haar Z_3 the mass is 3^(−j−3). In particular all admissible aliases are nested cylinders about the SAME −1/2 center, not distributed over independent sites.

For integer u≥4 set a=v₃(2u+1). Every primitive double alias has j≤a−3 (none if a<3). In a bounded alphabet h≤B all such aliases disappear for H>B(a−2), since the shorter word has j+1≤a−2 tokens. For unrestricted alphabet the number at fixed H is at most Σ_(j=0)^(a−3) binom(H−3,j) (with out-of-range binomials zero), one degree less than the integrality-only count. The separation in actual entrance heights is an odd multiple of 3·2^H, because 2u+1 is odd and its quotient by 3^(j+2) is a multiple of 3. Hence any interval of width <3·2^H selects at most one of the two legal entrances. The longer word is strictly lower.

The first exact t=3 common state is −2, fixed by I_1(−2)=−2. For each j≥0 use W=1^j and all u≡−1/2 mod3^(j+3). These are genuine primitive double aliases, and for positive u≥4 both shadow trajectories are positive. Thus the valuation bound is sharp, not just a necessary residue constraint.

## Verification

Replay via exact integer division: for H≤10, all compositions grouped by initial alias, for all u≤1000 in 1+3Z_3 and u≥4. Compare direct joint primitive legality with the three-part criterion using the negative exact common state and test all intermediate legal states are positive. This is a shadow-domain classification, not a proof that an original Collatz integer realizes every shadow word or descends.


Exact replay: 84915 pair-terminal cases, 156 double primitive aliases.
