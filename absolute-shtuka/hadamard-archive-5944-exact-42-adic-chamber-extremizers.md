# S5944 — all worst-case positive rational lifts on the 42-adic tower

Source [Hurwitz 42-frame common-lift test](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_shtuka_hurwitz_42_frame_20261209/README.md) exhibited the adverse mark x=−1, whose least positive chamber denominator exceeds M/2 at M=42^k. We classify every extremal residue and give explicit small-denominator receivers for all others, preserving denominator primality guards and exact sign.

Related [S5941 chart constraints and ideal-class excess](https://github.com/eliottcassidy2000/each-problem/commit/cac0a88c4d4a5a148996f440c16196a6795fae38), [S5943 sparse positivity threshold](https://github.com/eliottcassidy2000/each-problem/commit/a80f84fd9832ad27ac9d77252bb8db40cd11accf), [S5937 common-order root bank](https://github.com/eliottcassidy2000/each-problem/commit/68a73fc0874e0ba1f872c0d0b575273c57a4b99d), and peer [Euclid capped Fibonacci receiver](https://github.com/eliottcassidy2000/each-problem/commit/8ecd39ea21ab1850bba18041ea148fd6fa3358f0). The real chamber constraint is independent of the modular phase, so a complete residue bank is not a short-height selector.

Let M=42^k, k≥2. For r modulo M define h_M(r) as the least positive denominator c of a reduced fraction a/c with 0<a<c, gcd(c,M)=1 and a≡rc mod M.

**The complete maximum classification:**
```
r=0,1: h_M(r)=M+1;
r∈{2,M/2,M/2+1,M−1}: h_M(r)=M/2+1;
all other r: h_M(r)≤M/2−1.
```
In particular the source's −1 is only one of four precisely extremal nontrivial residues. This is exact at every depth k≥2; k=1 has additional extremizers and was separately retained in the source.

## 1. Reduce to one even half-shore

For c a unit with c<M, let t=rc mod M in [0,M). When 2≤r≤M−1, t≠0,c. An unreduced lift with this denominator c exists iff t<c (sufficiency after reduction: divide gcd(t,c); as gcd(c,M)=1, the reduced pair still satisfies the congruence). Also r↦1−r mod M sends t to c−t mod M, so the condition t<c is identical on the pair of residues. This swaps parities because M is even. We therefore take even r.

For r=0,1, no denominator c≤M can have an interior numerator of the same required residue (at most M and strictly below c). At c=M+1 choose a=M or1 respectively. For r=2 and r=M/2, any c<M/2 fails: the remainder is 2c, or M/2 since c is odd. The first eligible c above M/2 is M/2+1, a unit because every prime divisor of M divides M/2 when k≥2. At that denominator the remainders are 2 and M/2, respectively, and both yield reduced pairs. Reflection r↦1−r gives the other two extremizers.

For an even r>M/2 other than these, take c=M/2−1, a=M−r. Here 0<a<c and c is a unit. Reduce if necessary. It remains to treat even 2<r<M/2.

## 2. Explicit receiver for all remaining addresses

Put g=gcd(r,M), D=M/g. Then g even, D≥3, and r/g is a unit modulo D. Let b be its inverse. A denominator c≡b mod D gives residue a=g exactly. We seek c unit with g<c<M/2. If g=2 then D=M/2 includes all three primes 2,3,7; choose c=b in 1,...,D−1. Since r≠2, b≠1 and is a unit, so b>2. This works directly.

For g≥4, put P=product of those primes of M absent from D. Along c=b+jD, every prime dividing D already passes; the remaining exclusions on j are one residue per prime dividing P. By CRT they are precisely a translate of the units modulo P. Their maximum successive gaps J(P) are
```
P=1,2,3,7,6,14,21 respectively:
J=1,2,2,2,4,4,3.
```
The P=42 case gives D=1 and is excluded. Therefore some eligible c with M/2−J(P)D≤c<M/2 exists. It is >g whenever g(D−2)>2J(P)D.

For completeness the lower bounds on (g,D) in each case, excluding g=2 and the special case g=4,P=2, are
```
P    min g   min D
1      4       42
2      8       21
3     18       14
7     98        6
6     36        7
14   196        3
21   882        4
```
All satisfy the strict inequality (the ratio g(D−2)/D increases with both g and D). These bounds follow from k≥2, g even, and the entire p^k factor lying in g for each missing prime. For P=21 use D≥4 since D=2 corresponds to r=M/2. Thus the constructed c works and gcd(a,c)=1 as a=g divides M.

One special case remains: g=4 with D odd (so P=2). Then M/2=2D and both c=b,b+D are the only candidates below M/2, exactly one odd. If that odd c>4, use it. Otherwise c=1 or3; put c'=D+2c, a'=8. It is odd, unit modulo D, >8 and <2D since D≥21, and r c'≡8 mod M. Hence this physical alternative repairs the lost denominator parity without losing the marked congruence. This covers all residues, proves maximality of exactly four, and gives an algorithm without searching all denominators.

The finite certificate needs the quotient g, the inverse b, the small missing-prime wheel, and the sign reflection. A scalar clock length alone cannot identify the same lift.

## 3. Exact replay through depth three

Enumerate actual unit denominators in increasing order for r=2,...,M−1 at M=42,1764,74088. There are exactly 10 residues with minimal denominator23 at the first rung (2,6,11,19,21,22,24,32,37,41); every other nontrivial residue is below 21. At depths2 and3 exactly the four theorem residues have denominator M/2+1. These are literal minimum scans, not inferred from the explicit receivers alone. At depth2 the next largest value is 593 (two residues), at depth3 it is24701 (two residues); no all-depth second-largest formula is claimed. The constructive receivers were separately checked on 75,840 non-extremal inputs through depths2 and3 (two cases use the special g=4 repair).

Replay algorithm: for fixed M build list c=1,...,M−1 coprime to M, and for each r find first c with 0<(rc mod M)<c; the reduction argument certifies primitivity of the pair at its minimum. For the constructive replay use extended Euclid to get b; choose the largest c<M/2 in its residue class, subtract D until it is a unit, and if c≤g in the exceptional g=4 case use c'=D+2c. Then apply r↦1−r as needed. For nontrivial r these exact products remain safely below 2^53 in the finite scans.

## 4. Interpretation for the 42 frame

The chamber height worst-case loss is log M−log2+o(1), while the determinant uniqueness threshold for comparing two bounded positive rational lifts is at square-root scale. These are different resource tasks. Even eliminating all four high nontrivial marks does not yet prove a uniform square-root height bound for the others: the next-largest finite values remain of order M/3. Thus the new classification provides the exact first forbidden chamber layer, not a Stepanov inequality or an absolute shtuka construction. It is a discrete modular analogue of the old marked Farey seam: the boundary rule and numerator guard are part of the receiver, not an after-the-fact conversion of a scalar residue.
