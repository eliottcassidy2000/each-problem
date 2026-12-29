# Transfer 1064 — two odd moments identify the integral cubic
Source: [S92r](https://github.com/eliottcassidy2000/math/commit/760e42a9fd8d6ff9540d070b03e8e9b82d4fa10a). The archived audit treats p₃=7 alone as a numerical correlation. The pair p₃=7,p₅=21 has a stronger exact property:

**Theorem.** The only monic integral cubic with third and fifth root power sums respectively 7 and 21 is x³−x²−x−1.

Proof: let elementary symmetric coefficients be a,b,c, so the cubic is x³−a x²+b x−c. Newton identities give
t=p₃=a³−3ab+3c,
s=p₅=a⁵−5a³b+5ab²+5a²c−5bc.
Eliminate c: 5(a³−t)b=2a²(a³−t)+3(s−t a²). For (t,s)=(7,21), a≡1 mod3 by the first identity, and a≡1 mod5 by the second (mod5, p₅≡a⁵≡a). Thus a≡1 mod15. Also a³−7 must divide 21(a²−3). If |a|≥22, the nonzero latter magnitude is strictly smaller than |a³−7|, impossible. Only a=−14,1,16 remain. For −14, the divisor is −2751 and numerator 4053; for16 they are4089 and5313, neither divisible. For a=1 the two Newton equations give b=−1,c=1. Direct substitution verifies both sums.

Generalization: fixed odd moments t,s give the same divisibility fence a³−t | 3(s−t a²), and hence finite effective search when (t,s)≠(0,0), excluding the special family a³=t,s=a⁵ where b is unrestricted and c=ab; solutions with s=t a² have bounded a unless both zero. At t=s=0, a=0 forces c=0 with any b, while a≠0 gives b=2a²/5,c=a³/15, both integral precisely when 15|a. This is an integer inverse-moment theorem, not a real or complex uniqueness claim. It connects the two-trace register to the 7/21 forbidden-height motif without claiming that the cubic causes the forbiddenness.
