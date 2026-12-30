# Transfer 619: area-observer fibers and the first coprime same-product collision

Source: kind-pasteur 2026-03-16 S116j5, manifest index 432, pinned https://github.com/eliottcassidy2000/math/commit/bff285e6cbf313584bd3b7d8f7ae79bf4b3d7372. Actual source computes the self-product triangle (2,3,7), normalized angle weights 21:14:6, hyperbolic side-length formula, and claims it is the ONLY hyperbolic integer-angle-denominator triangle reconstructible from area alone. That final uniqueness inference is false; f=P is a much stronger property than area-fiber injectivity. Previous transfer 618 proved the signed unit-deficit CRT law; the present transfer distinguishes observer injectivity from the product coincidence.

Set a≤b≤c integers ≥2, s=1/a+1/b+1/c<1, area π(1−s) in curvature −1, f=(1−s)^−1 and P=abc. Area uniquely determines s, not always the triple.

## 1. Sharp first collision near the Euclidean wall

If a≥3 the greatest hyperbolic s is from (3,3,4), equal 11/12. If a=2,b≥4, the greatest is (2,4,5)=19/20; for b≥5 it is at most 9/10. If a=2,b=3 then c≥7 and s=5/6+1/c. Consequently f>12 gives precisely the six triples (2,3,7..11) and (2,4,5), all different areas; the six values are 42,24,18,15,66/5,20. The first area collision moving away from the Euclidean wall is f=12, with exactly (2,3,12), (2,4,6), (3,3,4). The assertion that only (2,3,7) is self-reconstructing is therefore false even without adding any mark. The maximum f=42 and the unique f=P result remain correct.

For INTEGER f, 2≤f≤42. Given f, a≤3f/(f−1); after a, residual u/v=(f−1)/f−1/a>0, b≤2v/u, c=vb/(ub−v), requiring positive denominator, integral c≥b. This finite solver gives all integer fibers:
2: 3,7,42; 3,8,24; 3,9,18; 3,10,15; 3,12,12; 4,5,20; 4,6,12; 4,8,8; 5,5,10; 6,6,6
3: 2,7,42; 2,8,24; 2,9,18; 2,10,15; 2,12,12; 3,4,12; 3,6,6; 4,4,6
4: 2,5,20; 2,6,12; 2,8,8; 3,3,12; 3,4,6; 4,4,4
5: 2,4,20; 2,5,10
6: 2,4,12; 2,6,6; 3,3,6; 3,4,4
7: 2,3,42
8: 2,3,24; 2,4,8
9: 2,3,18
10: 2,3,15; 2,5,5
12: 2,3,12; 2,4,6; 3,3,4
15: 2,3,10
18: 2,3,9
20: 2,4,5
24: 2,3,8
42: 2,3,7
Exactly seven integer f have unique fiber: 7,9,15,18,20,24,42. (The rational f=66/5 is another unique fiber.)

## 2. Pairwise coprime denominator mark: area also determines P but NOT the triple

For pairwise coprime a,b,c the reduced denominator of s equals P, since S=ab+ac+bc is a unit modulo each of a,b,c. Thus area determines BOTH P and S. Nevertheless distinct coprime triples can agree on P,S. Exact exhaustive scan of all coprime sorted hyperbolic triples with P≤4620 gives 3,551 triples and exactly one collision:
 (4,11,105) and (5,7,132), P=4620, S=1619.
This is the smallest product at which the simultaneous area/product observer fails in the pairwise coprime class. Both triples really are pairwise coprime. Replay: loop a while a³≤4620, b≥a with ab²≤4620, c≥b with abc≤4620; skip gcd(a,b)>1 or gcd(ab,c)>1, S≥P; hash (P,S) and detect duplicates.

A stronger upper-end theorem: **exactly two coprime area collisions have s>1/2**. They are
 (2,55,57) vs (3,5,418), (P,S)=(6270,3359);
 (2,31,705) vs (3,5,2914), (P,S)=(43710,23327).
These are unordered pairs, with each of the two fibers of size two.

Proof and finite exact bank: two distinct colliding triples must have different smallest denominators, since common a and P,S determine b+c and bc. At least one smallest denominator a' is ≥3. For s>1/2 its first two entries (a',b') satisfy a'≤5 and (a'−2)b'<4a', gcd=1. Exactly these nine prefixes:
3,4; 3,5; 3,7; 3,8; 3,10; 3,11; 4,5; 4,7; 5,6.
If both smallest denominators are ≥3, try all distinct pairs of these prefixes. If the other smallest entry is 2, denote its second entry b (odd). For fixed (a',b'), B=a'b', t=2(a'+b')−B. If t>0 then s>(a'+b')/B>1/2 and b<4B/t. If t<0 then the final entry c'<2B/(−t), so b²≤P/2<B²/(−t). The case t=0 is absent from the nine coprime prefixes. Consequently use safe integer upper bound floor(4B/t) in the first case and floor sqrt(B floor(2B/(−t))/2) in the second.

For two candidate prefixes (a,b),(a',b'), A=ab, B=a'b', the common product must satisfy
 P[(a+b)/A−(a'+b')/B]=B−A.
If multiplier vanishes either no solution or the prefixes are identical (same sum and product), which was excluded. Otherwise solve exactly P=(B−A)AB/[(a+b)B−(a'+b')A], require positive integral P divisible by A,B, remaining c=P/A,c'=P/B in order and coprime to prefixes, and 1/2<S/P<1. The 121-prefix-pair bank gives the two displayed pairs and nothing else. This is a very small exact certificate despite unbounded allowed denominators. In particular every coprime triple with s>3359/6270 is uniquely determined by area, and equality at that cutoff first loses information. This is quite different from the unrestricted area-fiber cutoff s=11/12.

## 3. Named weights really reconstruct the tuple

For arbitrary a_i, primitive integer normalized angle weights w_i proportional to 1/a_i have w_i=L/a_i with L=lcm(a_i) because gcd(L/a_i)=1. Conversely set M=lcm(w_i); the primitive denominator tuple is M/w_i and every other realization is its positive integer common multiple. In the pairwise coprime case it is already primitive. Given area, the scale is also determined. Thus normalized angle weights, properly marked, really do recover the shape; neither product nor area alone has that property.

The source's claim that a hyperbolic right triangle has the hypotenuse as a circumcircle diameter is also false in general. In the hyperboloid model with right vertex (1,0,0), other vertices B=(cosh u,sinh u,0), C=(cosh v,0,sinh v), the equidistant vector is proportional to (1,tanh(u/2),tanh(v/2)). It is timelike exactly when tanh²(u/2)+tanh²(v/2)<1; if so it is a genuine circumcenter. The normalized midpoint of B+C is not equidistant to the right vertex: equality would require (cosh u−1)(cosh v−1)=0. This corrects the unverified Euclidean analogy in the source, without discarding its valid hyperbolic cosine rule.

Three archive bridges: unit-deficit arithmetic https://github.com/eliottcassidy2000/each-problem/commit/9a2539dbcaab9acdbffe0481d0e2d3dcdcd87035; <radius versus all pair distances> https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611; literal support-square projection https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871. Euclid's rational Cayley central-jet determinant (Slack group 1798622107.738349) similarly gives an exact integer coefficient without recovering all named geometry. No general IV, Hardy discrepancy, or Fermat-prime result is implied.
