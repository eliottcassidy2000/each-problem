# S324: exact maximal fiber dimension with a missing prime 7

Source [S324 fixed-count series](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/FIXED_COUNT_FIBER.md) and [gap structure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/GAP_STRUCTURE.md). Assume all odd primes except 7 are attained (still open); 7,21 absent, 49 and343 attained, as in the archive. We do NOT assume every 7p is attained. In fact the following holds target-by-target whenever every non7 prime dividing h is attained.

Write h=7^e m with gcd(m,7)=1, m=product p^{f_p}. Let c(q) denote number of strong tournament isomorphism classes with count q. Counts c(49),c(343) are positive since those values occur and 7 does not; neither can factor into smaller attained components. Let d(h) be maximal number of nonsingleton strong SCCs in a witness, i.e. degree of the eventual ordinary fixed-count class polynomial.

**Theorem.** For e=0 or e>=2,
    d(h)=Omega(m)+floor(e/2).
For e>=2 this is independent of ALL the uncertain 7p frontier.

Proof. A witness skeleton's components containing 7 split into a components having >=2 copies of 7 and b having exactly one copy. Every latter component necessarily consumes >=1 non7 prime factor; otherwise its count would be 7. Therefore total number of components <=a+b+Omega(m)-b=Omega(m)+a<=Omega(m)+floor(e/2). Attain the bound by using 49 repeatedly, with one 343 if e is odd, and all the non7 prime factors separately. For e=0 split all primes directly.

This also classifies EVERY maximal skeleton:
- e=2a even: exactly a components of count49, plus one component for every non7 prime factor;
- e=2a+1 odd, a>=1: either a-1 components49 and one343, or a components49 and one component7p for a prime p|m with f_p>=1 and c(7p)>0; in the latter case remove that one p from the remaining prime list.
Indeed equality forces a=floor(e/2), every single-7 component to consume exactly one external prime, all other 7-components to consume none, every remaining component to be a single prime. A budget of e copies of 7 leaves precisely the patterns displayed. Thus even though the degree for all e>=2 is robust to the open frontier, the leading coefficient for odd e still records the known/unknown 7p witnesses.

## Leading coefficients exactly
Let K(m)=product_(p|m) c(p)^{f_p}/f_p!, with K(1)=1. Since the archive's rational series takes each ordered maximal skeleton with factor z^s/(1-z)^{d+1}, its contribution to the leading coefficient is 1/d!. Counting choices and ordering core types, we get

e=2a:
    [n^d] eventual ordinary count = c(49)^a/a! * K(m).

e=2a+1, a>=1:
    [n^d] eventual ordinary count =
       c(343)c(49)^(a-1)/(a-1)! * K(m)
       + c(49)^a/a! * sum_(p|m) c(7p) K(m/p).

Set c(7p)=0 if its count is absent. This coefficient uses all possible strong classes; repeated components of same count are handled by multinomial ordering, giving c(q)^r/r! after dividing by d!, even if their actual orders differ (order shifts affect lower terms only). The e=0 formula includes h=1 with empty skeleton, degree 0 and coefficient1.

For e=1, let A(m) be the nonempty divisors d of m for which c(7d)>0 (d=1 impossible). If m has all non7 prime factors attained, h is attained iff A(m) nonempty; then let r=min_{d∈A(m)}Omega(d). Exactly one strong component carries 7; maximizing skeleton length requires a divisor d of minimum r and every leftover prime isolated. Therefore
    d(7m)=1+Omega(m)-r,
    leading coefficient = sum_{d∈A(m),Omega(d)=r} c(7d) K(m/d).
This is an exact inverse-fiber expression, not a way to find the missing first divisor. For m=3^f, f>=2, r=2 by the 63 witness and missing 21. Hence d(7*3^f)=f-1 and leading coefficient c(63)c(3)^(f-2)/(f-2)!; c(3)=1. This recovers the exceptional ray as a different discrete dimension from the completely prime-factorable case.

Converse-merged leading coefficient is one-half the ordinary leading coefficient whenever d>=2, since the archive self-converse series has pole order at z=1 at most floor((d+1)/2)+[d even] < d+1. At d=1 the self-converse growth is bounded (one pair of gaps), again one-half ordinary leading. Thus for all attained h>1 the same leading halving applies and the degree remains d. Lower-order oscillations may remain. This is not an independence or density result for the conjecture itself.

Crosslinks: S303 ordered inverse cycle index, S315 self-converse parity fold, S322 exact simplex cost, S323 divisibility guard closure. The missing-prime resource shows up as a literal lost SCC coordinate rather than a numerical coincidence.
