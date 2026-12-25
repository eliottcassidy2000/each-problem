# Transfer 795 — Parabolic Cayley successor has a prime-depth projective clock
Source 32619a6540e4136b32d1a0aee291a76228c314bf (S116n25). Q(x)=(1+x)/(1−x), projectively Q^4=id. But successor is different: conjugate y↦y+1 by Q to get S(x)=(1+x)/(3−x), projective matrix [[1,1],[-1,3]], trace4 det4. Over Z[1/2] normalize by 2: I+N/2 with N both rows (−1,1), N²=0. S^j(0)=j/(j+2), so S has infinite order, not period four.

For every odd p,e≥1, conjugate S by Q on P¹(Z/p^e) (det2 unit). All affine y in R=Z/p^e form one translation orbit of length p^e. The complementary chart [1:z], z∈pR, transforms under translation by j to [1+jz:z]. Equality iff j z²=0 modulo p^e. For h=min(e,v_p(z)), h≥1, exact orbit length p^max(0,e−2h). There are (p−1)p^(e−h−1) points of each exact h<e and one point at h=e (infinity). Hence projective fixed neighborhood has p^floor(e/2) points, and one obtains all orbit counts by division levelwise. This squared valuation tariff distinguishes the ramifying fixed neighborhood from transfer 792's disappearing Eisenstein fixed line. No claim for the noninvertible p=2 conjugacy.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f22320b160509895f01af5e84ff8f6a52b6faa68 — tangent versus osculating
- https://github.com/eliottcassidy2000/math/commit/35e4af272935ac26bd60c014a1b2799eb02539a6 — single-far peel BV discrepancy
- https://github.com/eliottcassidy2000/math/commit/1d00c0dfbcd855d27c7616017732dece5d540706 — finite QR distribution
