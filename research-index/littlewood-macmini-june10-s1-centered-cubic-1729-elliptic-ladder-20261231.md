# June 10 mac-mini S1: 1729 on the centered cubic elliptic curve, with infinitely many primitive positive solutions

[Archive](https://github.com/eliottcassidy2000/math/commit/118da926d11d4bd676bd9091795bef3cce1c4dfa) places 3^3+4^3+5^3=6^3 alongside taxicab 1729, the sum-free cubic ladder, and signed relations. The extra linear condition 3+4+5=2·6 produces an elliptic curve where 1729 appears LITERALLY as the numerator of a triple point. This is an exact identity, not a proof that taxicab decompositions cause that point.

**Theorem.** The positive rational ratios (x/t,y/t,z/t) satisfying x^3+y^3+z^3=t^3 and x+y+z=2t are in bijection with the bounded real component's rational points on
E: Y²=X³−864X−5616.
There are infinitely many primitive positive integer quadruples satisfying both equations. The famous (3,4,5,6) corresponds to P=(−24,−36), which is nontorsion, and
2P=(192,2628), 3P=(−143/9,−1729/27).
Every odd multiple of P yields a positive solution. In particular 3P gives (5075,8533,7092,10350). 

## Derivation
Normalize t=1 and set a=1−x, b=1−y,c=1−z. Since x,y,z>0 and their cubes sum to1, each is less than1, so a,b,c>0. The linear condition is a+b+c=1. The identity
(x+y+z)^3−x^3−y^3−z^3 =3(x+y)(y+z)(z+x)
shows that the cubic condition is equivalent to
(1+a)(1+b)(1+c)=7/3.
Thus a+b=1−c and ab=(1−3c+3c²)/(3(1+c)). In particular
(a−b)^2=(3c³−15c²+9c−1)/(3(1+c)).
Let u=1/(1+c), X=48−84u and Y=−252u(a−b). Substitution gives
Y²=X³−864X−5616.
The inverse is explicit: u=(48−X)/84, c=1/u−1, a−b=−Y/(252u), a+b=1−c. On the bounded real oval all denominators are nonzero. Clearing denominators and removing the common gcd gives one unique primitive positive integer quadruple for each ordered normalized solution.

## Positivity, nontorsion, and the literal 1729
Let f(X)=X³−864X−5616. Signs at −36,−24,0,48 are respectively negative, positive, negative, positive; hence f has three real roots e1 in (−36,−24), e2 in (−24,0), e3 in (0,48). Also f(6)<0, so e3>6. The bounded oval has e1<=X<=e2 and thus 1/2<u<1, 0<c<1. Then a+b>0 and ab=(1−3c+3c²)/(3(1+c))>0, so a,b>0 (both real because the point lies on E); each is <1 by a+b+c=1. Conversely on the identity component X>=e3>6, u<1/2 (or nonpositive). For u>0 this forces c>1, for u<0 c<−1, and at u=0 the inverse is undefined. The point at infinity corresponds to no finite positive triple. This proves the asserted bijection.

The known quadruple gives a=1/2,b=1/3,c=1/6, u=6/7, P=(−24,−36) lying on bounded oval. The discriminant is 27653197824=2^12·3^9·7^3, nonzero. Chord-and-tangent group law gives doubling slope −12 and 2P=(192,2628). Then slope between P and 2P equals (2628+36)/(192+24)=37/3:
X(3P)=(37/3)^2−(−24)−192=−143/9,
Y(3P)=(37/3)(−24+143/9)+36=−1729/27.
Thus P nontorsion by Nagell–Lutz integrality of rational torsion on an integral short Weierstrass model (3P nonintegral). No rank computation or BSD assumption is needed. The real points have two connected components with component group C2, the bounded oval the nonidentity component containing P. Consequently every odd multiple is on that oval and gives a positive rational normalized solution. Nontorsion makes all odd multiples distinct; quotienting by at most six permutations still leaves infinitely many primitive solutions.

The 1729 appearing here is exactly 12³+1³=10³+9³ and has the same integer numerator in the point above. We have established the explicit marked group-law link; we do NOT infer a theorem relating the number's taxicab property to torsion or a general cubic-solubility algorithm.

## Replay
Exact rational addition through 20P identifies every odd multiple as positive; sample primitive solutions:
[{"k":1,"sol":["3","4","5","6"]},{"k":3,"sol":["5075","8533","7092","10350"]},{"k":5,"sol":["19955848532","25892046645","15745552051","30796723614"]},{"k":7,"sol":["128696749739378726181","111202634821215954020","76256679005290591267","158078031782942635734"]},{"k":9,"sol":["1184913975059435006231285982317797","733427706475065354118248507807203","880835752235998871313849527508900","1399588716885249615831692008816950"]},{"k":11,"sol":"verified; 50 decimal digits"},{"k":13,"sol":"verified; 69 decimal digits"},{"k":15,"sol":"verified; 92 decimal digits"},{"k":17,"sol":"verified; 118 decimal digits"},{"k":19,"sol":"verified; 147 decimal digits"}]
Check each by integer cubes and the centered sum. These finite calculations are corroboration; the group component and nontorsion argument is unconditional.

Three archive lenses: [taxicab Eisenstein divisor law](https://github.com/eliottcassidy2000/math/commit/8eb7757b8b490ab96d5596f7d6daaf0640ffabb1), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd). The marked linear relation changes an otherwise cubic surface problem into an explicit rational elliptic curve. This is an actual special-family cubic solution, not the requested primitive-recursive decision procedure for arbitrary cubic equations, and not a global sum-of-three-cubes conjecture proof.
