# At p=13 the five-tail bank has exactly three exception types

Continue the [p≥17 five-tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/d4e318bf3721a885703b6e0d176c3b21ad6d052d) and the [four-tail classification](https://github.com/eliottcassidy2000/each-problem/commit/fa1362d6270531fcfbfd69d61d1b3f9daa836ffc). Put p=13. Use a scaled core g{1,...,12} and five positive tails w with g∤w. Write w/g=u/q in lowest terms. A tail is active if 13|u, and for an active tail let v=u/13. Full coverage of the exact core-maximizing bank x/(13g), 13∤x, occurs iff all five tails are active and one of these types holds:
1. Denominators 2,7,14,14,14, with three distinct unit sign classes of v mod14.
2. Denominators 2,16,16,16,16, with four distinct unit sign classes of v mod16.
3. Denominators 2,3,18,18,18, with three distinct unit sign classes of v mod18.
Every other card retains clearance 1/13. The statement is unrestricted in g and tail heights, but only for this prescribed core and five tails.

## Basic counts

An active tail is bad for |v x|_q<q/13 (centered residue). It costs (2k+1)/q on the full bank, k=floor((q−1)/13). On the odd half an active even q costs 4r/q with r the number of positive odd integers less than q/13. An inactive tail costs at most 1/6, also after the named conditions used below: if a condition modulo d is imposed on x, fix each admissible class mod gcd(d,13q) first. Multiplication by u permutes the classes and respects the exclusion 13∤x. For d=2,3,4,6,14 the gcd divides q. In each such fixed class the number of eligible phases is 12q/gcd(d,q); each strict end interval has at most q/gcd(d,q) entries in that class. These counts require no independence between tails.

## No active denominator 2

If active q=3 occurs, keep 3∤x, making it harmless. For active q coprime to 3, the original fraction applies, at most 1/4 with equality only at q=4. For active q divisible by3 the conditional fraction is at most 3k/q<1/4, because zero is excluded and at most 2k nonzero residues remain among 2q/3. With at most four remaining tails, equality in the union bound requires four copies of the same active q=4 event. Those copies cannot cover.

If neither active q=2 nor q=3 nor q=4 occurs, ordinary costs are at most 1/5 apart from active q=14, which costs 3/14. Among m such q=14 tails the union costs at most (1+2m)/14 because all share zero. If m=0 equality in the sum bound requires all costs 1/5 (only active q=5,15), with overlaps; if m≥2 the union bound is already less than one. If m=1 and two or more of the other tails have cost 1/5, two such events overlap on x=0 mod15 with fraction 1/15 (or all of their identical q=5 event), enough to beat the sum bound. If at most one has cost 1/5, the others are ≤3/16, giving 3/14+1/5+9/16<1. To check this last cutoff, for active q≥16 use 3/q when k=1 and (2k+1)/(13k+1)≤5/27<3/16 when k≥2.

If active q=4 occurs but neither active q=2 nor q=3, keep 4∤x. Every other active q apart from 14 now costs at most 1/5. For odd q the original count suffices. For q divisible by4 the conditional cost is 8(k−floor(k/4))/(3q), at most 1/5 since q≥13k+1 and k−40floor(k/4)≤3. For q=2 mod4 each even residue has half the weight of an odd one. The cost is (2+6k+2(k mod2))/(3q), at most 1/5 for k≥2, also for k=1 and q≥18, and for k=0 and q≥6. The exceptional q=14 union costs at most (1+4 min(m,3))/21, its zero class having half weight and its nonzero bad residues odd. Adding (4−m)/5 for m≥1 gives less than one, as does the bound 4/5 for m=0.

## Active denominator 2 present

Keep odd x, removing this tail. If there is also an active q=3, keep 3∤x. The three remaining costs are at most 1/3, with equality only active q=18. For even q divisible by6, count positive residues coprime to 6 below q/13. If there are r such residues, the cost is 6r/q. For r=1, q≥18 with equality only at 18. For r≥2, the rth such integer is at least 3r−2, so q≥13(3r−2)+1>18r. Even q coprime to3 retains the odd-half bound at most 2/7, and odd multiples of 3 cost at most 3k/q<1/3; other odd q cost at most 1/5. Thus exact coverage requires three distinct q=18 unit pairs. This is type 3.

Suppose no active q=3 occurs. On the odd half and without active q=14, every remaining tail costs at most 1/4, with equality only at active q=16. Indeed odd denominators cost at most 1/5; for even q with r=1 the only equality is q=16 after excluding 14, and r≥2 costs at most 4r/[13(2r−1)+1]≤1/5. This yields type 2.

Finally let m≥1 active q=14 tails occur. On the odd multiples of 7 write x=7y. This is the odd bank for g/7. Effective denominators become q/gcd(q,7), and whether a tail is active is unchanged. The q=14 tails become q=2 and are harmless. Unless active q=7 is present, no remaining tail kills the whole sub-bank, and at most three nontrivial masks remain. Each costs at most 1/3, equality only for active q=3, whose duplicate masks coincide. Thus coverage requires active q=7.

On any still uncovered odd nonzero class mod14, an active tail runs over an equally spaced coset of size q/gcd(q,14). If the size is at least two, the short bad arc covers at most half, strictly less for size greater than two (at most ceil(2d/13) of d equally spaced points). Size two means q=4 or 28: q=4 is harmless on odd x, and q=28 can cost 1/2 only on one unit sign pair mod14. Inactive tails cost at most 1/6 even on a fixed class, by the basic count. Active divisors of 14 besides q=14 are harmless on these remaining classes. Therefore if m=2, the single remaining tail cannot fill a missing class. If m=1, two unit sign pairs remain, and both remaining tails would have to cost exactly 1/2 on both pairs, impossible by the q=28 restriction. If m=3, the three q=14 tails must cover three distinct unit pairs, and this suffices. This is type 1.

## Exact examples

The types 1,2,3 are realized at g=14,16,18 with respective tails:
* (91,26,13,39,65): clearance 6/79, attained at 23/79.
* (104,13,39,65,91): clearance 8/107, attained at 53/107.
* (117,78,13,65,91): clearance 8/109, attained at 48/109.

Replay: all 168,192,216 respective grid points are covered. For the maxima test t=j/(a+b) in [0,1/2] across ordered pairs of speeds a,b, including repeats (an interior maximum is where a rising and a falling tent meet). The three banks had 22,779, 26,757 and 30,293 exact rational comparisons.

Archive lenses: [primitive necklace periods](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992) suggest separating a least period from a larger observation window; here q/gcd(q,14) is the actual conditional clock. [LCM quantization of clearance](https://github.com/eliottcassidy2000/math/commit/f2ed5222641f370eb24d664faa152703293adcc8) distinguishes a finite grid from an all-height proof. [Coprime-core Fourier tariff audit](https://github.com/eliottcassidy2000/math/commit/99155b43fcba39d2f86dbfcd95676b069f4973cd) warns against replacing joint masks by an independence model. No unrestricted Lonely Runner claim.
