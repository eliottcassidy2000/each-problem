# S236: exact arbitrary-step AP rational witness deck and mixed-bank density

Rotation 86/5047, index 3650. [Opus July 11 S236](https://github.com/eliottcassidy2000/math/commit/28be6888fe4d4ad0ca598d6802171583663a5fa4) claims an all-height small modulus <=31 for primitive divisor-complete 13-term APs from its bounded sample. That bounded-window claim is false; the strict LRC conclusion is true. Extend the [S47 translated-consecutive theorem](https://github.com/eliottcassidy2000/each-problem/commit/1960c9a52a265347b86fcd3440d724a13ca2c93c) to every step, distinguishing closed and strict thresholds, and count the actual shared-denominator obstruction exactly. No unrestricted LRC claim.

## The full deck

Let V={a+jd:0<=j<=12}, positive a,d, gcd(a,d)=1. At q>=2 let a clear grid mean some integer multiplier p with all norms >=1/14, and strict mean all >1/14. We allow nonunit p.

1. If g=gcd(d,q)>1, both clear and strict ALWAYS hold: t=k/g, where ka mod g=floor(g/2), makes the whole AP share that phase. It is on the q-grid. Primitivity ensures gcd(a,g)=1.
2. If gcd(d,q)=1, let z=a*d^{-1} mod q in [0,q-1]. Multiplying the numerator by d is a bijection of q-grid numerators, and V becomes the translated block z,...,z+12. The cited S47 theorem therefore gives strict iff 2<=z<=q-14 EXCEPT q=28,29,30 with z=2 or q-14. This transfers that theorem without assuming primes.
3. For q not divisible by14, closed iff strict (integer residues cannot lie exactly at the threshold). For multiples of14 and unit d, closed iff 1<=z<=q-13: outside that range some speed is zero modulo q. The two boundary starts are the tight AP modulo q up to sign, with p=q/14 after unit normalization. All interior starts are strict except the q28 anomaly, where the ordinary numerator1 (or its reflection) gives closed safety. This proves the rule at every q.

Direct 280,607 locally primitive (q,a,d) checks q<=100, comparing both predictions against literal all-multiplier search, zero mismatches:
```python
from math import gcd
for q in range(2,101):
 for a in range(q):
  for d in range(q):
   if gcd(gcd(a,d),q)!=1:continue
   if gcd(d,q)>1: w=s=True
   else:
    z=a*pow(d,-1,q)%q
    s=2<=z<=q-14 and not(q in (28,29,30) and z in (2,q-14))
    w=(1<=z<=q-13) if q%14==0 else s
   m=max(min(min((a+j*d)*p%q,-(a+j*d)*p%q)
             for j in range(13)) for p in range(1,q))
   assert w==(14*m>=q) and s==(14*m>q)
```

## Fixed-step sharp denominator and divisor-completeness

Let d>1 and P=min prime factor(d). The **largest possible first strict or closed denominator over primitive positive starts a is exactly P, and the same a reaches both**. Upper follows from rule1 at q=P; choose a=lcm(1..P-1)*(1+kd) for any k>=0. This is coprime to d, and every q<P divides a so no q<P clears. At fixed d, as k grows the real witness t=1/(2a+12d) has minimum a/(2a+12d) tending to 1/2. For d=1 the least denominator is unbounded by the identical lcm construction (already S47).

An AP is divisor-complete for 2..14 iff gcd(d,lcm(1..14))=1 and a not congruent d mod14. Necessity: if any p<=13 divides d it cannot divide any speed, by primitive gcd. With d unit mod every q<=13 the consecutive 13 terms cover all residue classes; the only missing class mod14 is a-d, so a multiple14 appears iff a-d !=0 mod14. This is exact all-height, requiring no three-gap estimates.

In particular choose d=37 and a=lcm(1..36), or any prime d>31 and a=lcm(1..d-1). These are primitive divisor-complete APs, no q<d clears, and smallest denominator exactly d. Thus the proposed <=31 uniform window fails even on the exact AP class, and for arbitrarily high margin. Nevertheless every primitive divisor-complete AP has M>=1/8, equality uniquely {2..14}: for d>=2 rule1 at d gives >=1/3 (and divisor-completeness actually forces d>=17); for d=1, a>=2, t=1/(2a+12) gives a/(2a+12)>=1/8, strict for a>2. At a=2 maximum 1/8 follows from the finite rational maximum test q<=28 (or the standard piecewise-linear endpoint argument). This sharp strict detuning does not need the false bounded-window premise.

## Exact joint closed-grid bank through41 on primitive AP parameter pairs

For failure at *every* q<=41, d must be a unit modulo L=lcm(1..41), by rule1 at prime divisors. Write z=a/d in Z/L; failure at q is now a named owner intersection:
- q<=14 or 14|q: exists j in [0,12] with z+j=0 modq;
- other q with q not in {29,30}: j in [-1,13];
- q=29,30: j in [-2,14] (the strict anomalies).
The q<=13 tests hold automatically in the owner formula. For a composite q, the SAME j must work at all of its prime-power divisors; independently chosen owners do not suffice.

For a prime power P=p^e in L, local primitive pair denominator P²-(P/p)². Conditioning on d a unit leaves exactly phi(P) choices of d for each z. Thus every z coordinate contributes phi(P)/(P²-(P/p)²)=1/(P+P/p) to the primitive pair limiting density. Independent prime-power bank sizes at maximal powers P=(32,27,25,7,11,13,17,19,23,29,31,37,41) are (15,15,15,7,11,13,15,15,15,17,15,15,15). All smaller powers are automatically blocked by projection of an allowed owner. This is checked directly also at the tiny powers.

Now enumerate only the six small-block residues (2,3,5,7,11,13) at their maximal powers: 3,378,375 choices. For each mixed q<=41 composed purely of these primes (18 such moduli), intersect the bitsets of eligible named owners at its prime-power factors with the allowed q-owner range. Exactly 3,147 choices survive, split 1,467 even vs 1,680 odd dyadic z. The only mixed composites using p>=17 are 34 and38. At each of p=17,19 there is a unique owner from [-1,13] and 7 choices compatible with even z_2, 8 with odd. Consequently the weighted small-board count after these two tests is 1467*7²+1680*8²=179403. Remaining primes 23,29,31,37,41 are uncoupled, multiplying by 17*15^4.

**Exact primitive-pair limiting failure density through41:**
```
154398706875 / 922321057480704000
= 726155 / 4337782751232
~ 0.0000001674023439264588.
```
Prime-power-only failure density is ~0.000709287336745059; ratio ~0.00023601484934818268. Thus actual mixed sheets remove 99.9764% of the power-only residual in this TWO-parameter AP family. Limiting primitive density is obtained by ordinary CRT and gcd-Möbius counting over (a,d) in expanding boxes; the tail sum d^-2 is convergent. This is not a density for independent 13 speeds or a bound on true covers.

Reproducible small-board census: compute Owner(q,z)={j in [-2,14] : q|(z+j)} as a 17-bit mask. At each maximal small P keep residues with Owner(P,z) intersect allowed(P) nonempty. Enumerate six-fold Cartesian product; each test q uses owner sets at proper prime-power divisors evaluated on corresponding block residue, intersect with allowed(q). Count survivors by z_2 mod2. No lcm-sized scan. The preceding literal q<=100 check independently verifies every individual local receiver, including composite anomalies. The final joint enumeration accounted for the actual common owner.

## Roots and connections

- [Two-bit signed-cycle normalizer](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/two-bit-signed-cycle-normalizer-test.md): lock the generator lift before reading loops. Here normalization by d is legitimate only on unit blocks; nonunit blocks create actual free constant phases, not missing data.
- [S54 local profile to simultaneous CRT](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s54-local-profile-to-prime-atom-crt.md): common shifts can retain local battery failures while driving real margins to 1/2. Fixed-step sharp first denominator and exact owner intersection put quantitative structure on that separation.
- [27 fold entrance vs Hamming cube](https://github.com/eliottcassidy2000/numerology/blob/main/27/20261214-periodic-fold-entrance-and-unit-distance-hamming-cube.md): the cube has 27 points but an alternating Gilbreath clock starts at deficit27. Our ternary q27 clock has 15 blocked translate starts; the shared number is not an identification of return geometry.
- [Peer S312 fixed-anchor Paley chart](https://github.com/eliottcassidy2000/each-problem/commit/4f30ade5b693da2e019c385592b31dde6dcb2c9d) eliminates arbitrary switch search by fixing a chosen anchor. Our AP unit normalization similarly reduces an entire numerator search to a single translated residue block, and the actual shared owner is essential for mixed moduli. [S6072 named cyclic pinning](https://github.com/eliottcassidy2000/each-problem/commit/dcba4bab7c2798314d845f05c43616cd4bfdd057) is a complementary example of retained orbit names rather than orbit sizes.
