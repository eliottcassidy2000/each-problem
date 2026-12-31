# Exact AP-core one-outsider maximum, maximizer counts and sheet law

Historical source [kind-pasteur June 13 S2](https://github.com/eliottcassidy2000/math/commit/f0aa2fb613d17690a9b02d38f8d28878b6f962cd) and [evader condition reflection](https://github.com/eliottcassidy2000/math/blob/f0aa2fb613d17690a9b02d38f8d28878b6f962cd/07-reflections/lrc14-the-evader-condition-is-the-cheapest-clock-kps2.md). The later [HYP-2858](https://github.com/eliottcassidy2000/math/blob/6610cb523af44432eb9fa6270b85a64f2cfaf8ba/05-knowledge/hypotheses/HYP-2858-lrc14-ap-boundary-core-mod13-sheet-certificate.md) already established the full AP-core family LRC witness at 14 runners by mod-13 and sheet certificates. The equioscillating tail formula for p=13 was recorded in [Klein S317](https://github.com/eliottcassidy2000/math/blob/6610cb523af44432eb9fa6270b85a64f2cfaf8ba/04-computation/lrc14_equioscillating_family_klein_S317.py). We give an elementary all-p exact maximum proof using Farey intervals, characterize tail maximizers, count every maximizing clock for prime p, and round the sheet law exactly.

## Exact maximum

Let p>=4 be an integer and S={d,2d,...,(p−1)d,r} with positive integral d,r, gcd(d,r)=1, and no duplicate outsider. Write M(S)=max_t min_{v∈S}||vt||. Then
- if d>=2 or p does not divide r, M(S)=1/p;
- if d=1 and r=pm, m>=1, M(S)=m/(pm+1).
General nonprimitive speeds first divide by gcd(d,r), which leaves M invariant.

The core maximum is 1/p: among p marks 0,dt,...,(p−1)dt in cyclic order, some adjacent gap is <=1/p, which equals the distance of some nonzero indexed difference of size <=p−1 or bounds it above. At dt=1/p the core attains 1/p. If d>=2 use lifts t=(1/p+j)/d, j=0..d−1. Outsider phases are d equally spaced points since gcd(d,r)=1. One lies at distance >=1/2−1/(2d)>=1/4 from zero, so also reaches 1/p. If d=1 and p does not divide r, t=1/p works directly.

For d=1,r=pm, t=m/(pm+1) makes all core positions j t lie between t and 1−t, and r t=m−t, attaining t. For the upper bound, take any interval between consecutive fractions b/j,c/k of the Farey sequence of order p−1 (including endpoints 0/1,1/1). Their determinant is one and j+k>=p. On this interval the core gap is at most min(j(t−b/j),k(c/k−t)). This tent has peak 1/(j+k) at the mediant. A strict improvement on m/(pm+1)>=1/(p+1) thus forces j+k=p. The mediant is a/p and the tent is at most 1/p−|t−a/p| since its two slopes have absolute value >=1. Strict improvement forces |t−a/p|<1/[p(pm+1)]. Then ||pm t||<=pm|t−a/p|<m/(pm+1), contradiction.

For m>1, the same argument with weak inequality forces j+k=p and equality of the distance |t−a/p|=1/[p(pm+1)]. The active tent slope must have absolute value one, so its endpoint is 0/1 or 1/1. Only the two maximizing clocks m/(pm+1) and 1−m/(pm+1) remain modulo one. For m=1 the tuple is {1,...,p} and all maximizing times are a/(p+1) with gcd(a,p+1)=1 by equality in the adjacent-gap pigeonhole. This all-p proof recovers the archived p=13 result; it is not a new general Lonely Runner theorem.

## Number of maximizing times, prime p>=5

In the branch M=1/p all maximizing times must be t=a/(pd), 0<=a<pd, p does not divide a: equality in the p-point pigeonhole forces the core marks to be an equally spaced orbit. Outsider condition is dist_mod(ar,pd)>=d. If p does not divide r, multiplication by r permutes the pd labels, preserves whether p divides a, and the allowed z=ar mod pd range is [d,pd−d]. Its length in integer labels is (p−2)d+1, of which d−2ceil(d/p)+1 are multiples of p. Hence exactly
(p−3)d+2ceil(d/p)
maximizing times. If p divides r, gcd(d,p)=1 and r/p is a unit modulo d. Each permitted z=(r/p)a mod d has p−1 lifts not divisible by p. There are d−2ceil(d/p)+1 valid z, so exactly
(p−1)(d−2ceil(d/p)+1)
maximizing times. For d=1,p|r this last number is zero, as expected since that branch has a different maximum.

## Exact sheet interval

For any finite positive core E, dilation d and one outsider coprime to d, put t=(j+u)/d as above. For almost every fixed u in the core's strict-safe set at distance η=1/14, the d outside phases are equally spaced, and a forbidden circular arc of length 1/7 contains either floor(d/7) or ceil(d/7) phases. This follows by lifting to the line and counting integers in an interval of length d/7; the finitely many boundary phases do not affect measure. Therefore the full strict-safe measure lies in
μ_E [1−ceil(d/7)/d, 1−floor(d/7)/d].
For 7|d this is exactly (6/7)μ_E, independent of the outsider as long as it is coprime to d. More generally the floor/ceiling formula holds with d/7 replaced by 2η d, and whenever that is integral the exact product follows. This improves the archived weaker sheet-count lower estimate for one outsider and shows why gcd information alone sometimes really does preserve the conditional measure. It does not imply product law for two or more outsiders sharing the same sheet.

## Replay and review

The all-p maximum formula was independently reviewed including the Farey upper bound and sheet counting. Exact enumeration over p=4..13, d=1..5, r<=3p with gcd=1 and distinct outsider gives 818 tuples, 388640 candidate-clock evaluations (all individual half-turns and pair sum/difference denominators contain a maximum of the piecewise linear objective). The maximizing-count formulas agree on 16470 prime-p row checks p=5,7,11,13,17,19, d<=30, r<=150, omitting the exceptional branch; repeated speeds in the count replay do not change the core-bound proof. All result statements apply to the specified AP-core family only.
