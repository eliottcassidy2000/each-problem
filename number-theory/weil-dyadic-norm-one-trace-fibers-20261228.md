# Dyadic norm-one trace fiber: two exceptional precision levels

Completes the prime 2 case left open by the [odd-prime norm-one trace theorem](https://github.com/eliottcassidy2000/each-problem/commit/f0918ee48c746359ba20dbf5151cd7a107494408). The exact fiber-size formula actually extends to ALL primes, without dividing by two; the worst dyadic tag has two sharp exceptions.

Write x=u+v phi, N(x)=u^2+uv-v^2=1 modulo p^k. At stride d, let h=min(k,v_p(5F_(2d))), q=k−h, R=k−v_p(5). By the inherited linear clock matrix, the same trace history is obtained exactly by u'=u+z, v'=v−2z with z≡0 mod p^q. This characterization is valid even at p=2 since the first trace fixes v in terms of u. A direct polynomial expansion gives

    N(u+z,v−2z)−N(u,v)=5z(v−z).

Thus the norm condition is z(z−v)=0 mod p^R.

For A=min(R,v_p(v)), if 2A>=R then solutions are precisely z divisible by p^ceil(R/2); intersect the observed ball to get p^(k−max(q,ceil(R/2))) points. If 2A<R, roots are exactly z≡0 or v mod p^(R−A). Indeed if v_p(z)<A, the product has valuation 2v_p(z)<R; otherwise the two factors cannot both have valuation >A since their difference is v. The other factor must have valuation at least R−A. These two balls are disjoint. The first always intersects the observation ball, the second does iff q<=A. This gives (1+[q<=A])p^(k−max(q,R−A)), identical to the previous formula and now valid even in characteristic two. For odd p the change of sign/scale from z to v' does not alter this count.

## Dyadic source feasibility

For p=2, R=k. Every odd v gives exactly two roots u of N=1 mod 2^k: both u mod2 solve it and derivative 2u+v is odd. For even v=2b, norm one says (u+b)^2=1+5b^2. If v has valuation one, RHS is 2 mod4, not square for k>=2. Valuation two forces RHS=5 mod8, impossible at k>=3. For v divisible by 8 RHS is 1 mod8; at each k>=3 it has precisely four roots. For completeness any odd number 1 mod8 is a square modulo 2^k, with four roots for k>=3: at k=3 all four odd residues work, and in lifting k to k+1 the four roots form pairs separated by 2^(k−1), with squared values differing by 2^k modulo 2^(k+1), so each pair has one successful member giving two lifts. This also establishes exact counts without an infinite Hensel limit assumption. At k=1,2 the even-v possibilities are v=0, with respectively one and two roots. Hence total norm-one states are 3*2^(k−1), as expected.

The maximum dyadic fiber is

    2^min(h,floor(k/2)) * (2 if k odd, q<=floor(k/2), and k notin {3,5}; else 1).

Proof: high valuation is attained by v=0. Among low valuations 2A<k, the last possible A=floor((k−1)/2) gives the theoretical maximum; when k even even the extra factor 2 can only match the high-valuation maximum. At odd k it can double that maximum exactly if q<=floor(k/2) and the indicated A can occur. For k=1 A=0 occurs, for k>=7 A>=3 occurs. The exceptional k=3,5 require the forbidden A=1,2 respectively, so all lower valuations give at most the high-valuation bound. This proves the sharp rule. CRT now combines this dyadic formula with all odd factors. Every exact full-history worst-case tag is known for every positive modulus.

Single trace examples at k=1..9:

| k | norm-one states | history classes | max fiber |
|---:|---:|---:|---:|
|1|3|2|2|
|2|6|3|2|
|3|12|6|2|
|4|24|10|4|
|5|48|20|4|
|6|96|36|8|
|7|192|70|16|
|8|384|136|16|
|9|768|270|32|

Independent check: enumerated all (u,v) with N=1 modulo 2^k, k=1..9. For h=0..k, grouped by (2u+v mod 2^k, u mod 2^(k−h)); all 13,824 per-state fiber counts and every maximum agreed. This is the actual linear observation coordinate, not division by two. AI-assisted math; no inference about single-orbit Collatz or Fermat prime counts.
