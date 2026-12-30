# Summand graph pinch fibers: exact divisor decomposition and unit monodromy

Source [oracle S559o, HYP-2066](https://github.com/eliottcassidy2000/math/commit/5e6fe612dc5c7dcef74ff92b35b6058e3d62c629). The additive node C indexes unordered distinct positive pairs {a,C−a}, not the number of pinch times. At a rational t=m/C the two phases are opposite and their common clearance is ||am/C||. This gives an exact multiplication-table register on the additive fiber.

**All numerator types.** Let C>=3, 1<=m<C, g=gcd(m,C), d=C/g. For unordered distinct positive pairs summing to C the number with common clearance r/d is:

* r=0: floor((g−1)/2);
* 1<=r<d/2: exactly g;
* r=d/2 when d even: floor(g/2).

These are all possibilities. In particular, at a primitive numerator (g=1), the positive clearances j/C for 1<=j<C/2 occur exactly once each among the pairs. There are φ(C) primitive times, not floor((C−1)/2); the latter counts distinct attainable pair radii at each primitive time.

Proof. Count first the ordered choices 1<=a<C. Reduce a modulo d and multiply by the unit m/g mod d. Each nonzero residue has exactly g representatives; zero residue has g−1. For a positive radius below one-half two distinct residues contribute, with a↔C−a pairing them and no fixed midpoint, giving g unordered pairs. Radius zero has g−1 ordered choices, with a=C/2 fixed iff g even; after excluding it and dividing by two the count is floor((g−1)/2). When d is even, radius one-half has g ordered choices, with midpoint fixed iff g odd; excluding and halving gives floor(g/2). In the even-C,d-odd case the omitted midpoint is already in the zero class.

**Unit monodromy.** For primitive m, multiplication by m permutes the pair labels ±a mod C (excluding 0 and the midpoint). The unit group acts through (Z/C)^×/{±1}, faithfully: fixing the class ±1 forces m≡±1 mod C. The orbits of this action are the divisor strata s=C/gcd(a,C), with s|C,s>=3. Each stratum has φ(s)/2 pairs and is transitive under the action. The reduction of units modulo C onto units modulo its divisor s is surjective: on each prime-power slot lift a unit congruence, and on omitted slots choose any unit, then CRT. Thus every reduced radius j/s, gcd(j,s)=1,1<=j<s/2, appears at exactly 2φ(C)/φ(s) primitive numerators for a fixed pair in that stratum. This proves both the pair count sum_(s|C,s>=3) φ(s)/2=floor((C−1)/2) and the correct primitive-time multiplicity, including even composite C.

If P_m is the named pair-permutation matrix at primitive time m/C, its arithmetic average
\[
P=\frac1{\varphi(C)}\sum_{m\in(\mathbb Z/C)^\times}P_m
\]
is an orthogonal projection onto the orbit-constant vectors. Its entry on a common s-stratum is exactly 2/φ(s), otherwise zero, so its rank is the number of divisors s>=3 of C. The average deliberately destroys the within-stratum phase mark; a single P_m is a permutation and loses none. This mirrors the earlier divisor-board distinction between squarefree direction count and scalar masses, and also identifies the finite unit monodromy not merely rotation by a geometric angle.

At C=14 the unit action on six pairs has strata s=7 and14, each with3 pairs. The average is rank2, while the six primitive times give three distinct permutation matrices (m and−m agree). At m=2, g=2,d=7 the two-to-one pinches give two pairs per radius 1/7,2/7,3/7 and no zero. At m=7, g=7,d=2, three pairs have zero and three have half clearance. The excluded midpoint 7+7 is not a distinct-speed pair; it is not itself a missing primitive time.

For LRC, other speeds still impose genuine safety constraints at the pinch. Denominator tests suffice for unit numerators only when d<=n (no speed divisible by d then gives at least1/d>=1/n); for fine d>n the nonzero residues can lie below the floor. Thus this exact summand/divisor/tournament correspondence is an arithmetic witness index and named mark classification, not a universal equivalence of the two shadows at every rational time.
