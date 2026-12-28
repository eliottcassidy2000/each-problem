# The cubic discriminant −23 decimal clock: all-precision branch classification

Conversation rotation 8/87; passage 40, lines 20771–21504, bytes [523585,539540), SHA256 d159a6b0cc2ebe092641e684875ad42e10809f99d34a38c5caa0419c1437aae3. [Seminar thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429). New mathematical extension from the passage's ternary-refinement cubic observer; no raw transcript or reconstruction of the unavailable paper images.

Let G(X)=X³-X+1, discriminant −23, and for an integer base b>1 define U_j(b)=G(b^(3^j)), j>=0. The passage notes that b=10, j=2 meets 23 but the usual block sieve b(b^(2·3^j)−1) misses it. We calculate the *entire* 23-adic divisibility distribution for every base, distinguish the two roots, and give an exact recurrence for decimal levels without ever expanding the huge U_j.

## 1. Two ramified sheets with different higher precision

Over F23,

    G(X)=(X+10)^2(X+3).

Write p=23. The repeated root 13 is a one-digit dead end: G(13)=2185=23·95, G'(13)=506=22·23, so for any a integral, G(13+23a)=2185 mod529, never zero mod529. Every hit on this sheet has valuation exactly 1. The simple root 20 has a unique Hensel lift alpha in Z_23; its reduction mod529 is 181.

The integer 10 generates (Z/23^k)^* at every k: its order mod23 is22 and 10^22 !=1 mod529 (finite checks below; LTE lifts). Its root logarithms at first precision are

    13 = 10^12 mod23,   20 = 10^9 mod23.

At precision two, alpha=10^427 mod529, and 427 ≡9 mod22, ≡13 mod23. The latter is a nonzero square mod23 (6²=13 mod23).

Also 3 has order5 modulo22 and order11 modulo23, with 3^11 !=1 mod529. Hence ord_{23^k}(3)=11·23^(k-1), and its powers are exactly the square-unit subgroup mod23^k. These facts come from distinct clocks: 5 in the outer time, 11 in the first lift, 23 in all later lifts.

## 2. Exact classifications of the 529 base residues

For any p-unit base, express b=10^t mod529 with t modulo506. At first precision the exponent actually read is t·3^j mod22. Thus the simple root occurs iff t mod22 is in 9<3> (five distinct invertible residues); the double root occurs iff t mod22 is in 12<3> (five distinct even residues). These sets are disjoint because parity of the exponent differs. In either case the time j has exactly one class modulo5. Other bases never hit 23, including b divisible by23.

On the simple branch, hit mod529 means t·3^j ≡427 mod506. The mod22 equation fixes j mod5. The mod23 equation is soluble iff t mod23 is nonzero square, because 427 mod23=13 is a square and powers of 3 run through exactly the squares. Then the time is unique mod11 in that factor, independent of the j mod5 condition. The unit t mod23 also ensures b is a primitive root mod529. Thus it remains primitive at every precision. At every larger k, alpha mod23^k has a unique logarithm with respect to b. That logarithm is the unique compatible lift of the previous target modulo22·23^(k-1); it is a square unit mod23^(k-1). Powers of 3 run through that entire subgroup, and the mod22 constraint independently fixes j mod5. This gives one and only one class of hits at every k.

Consequently the exact base table modulo529 is:

    No hit                           299
    Double-root hits, valuation 1     115
    Simple-root hits, valuation 1      60
    Persistent simple-root clock       55

The counts are 5·23 on the double branch, 5·12 simple dead ends (11 nonsquare t plus zero), and 5·11 persistent. There is no assumption that b itself is prime. Every persistent class is genuinely persistent for every positive base representative: different higher digits affect the phase j_k but do not affect existence or period of each precision.

For each such base, let j_k denote the least nonnegative hit at precision k. The exact periods are

    M_1=5 ; M_k=55·23^(k-2), k>=2.

The hit class refines: j_{k+1}=j_k+M_k a for unique 0<=a<11 at k=1 or unique 0<=a<23 thereafter. **An observer that sees only a residue and its quadratic character at mod23 cannot reconstruct the later marked hit phase.**

## 3. Decimal clock and exact probability law

For b=10 the persistent class applies. Its least representatives begin

| valuation >= k | j_k | M_k |
| --: | --: | --: |
| 1 | 2 | 5 |
| 2 | 27 | 55 |
| 3 | 1072 | 1265 |
| 4 | 13722 | 29095 |
| 5 | 159197 | 669185 |
| 6 | 10196972 | 15391255 |
| 7 | 25588227 | 353998865 |
| 8 | 3211578012 | 8141973895 |

In particular the 27-digit-scale composite at j=2 has v23 exactly1; the first second digit appears only at j=27. These are time exponents, not expanded decimal integers. The replay computes further through k=13 by modular exponentiation.

For a fixed persistent base, the natural density of j with v>=1 is 1/5, and with v>=k for k>=2 is 1/(55·23^(k-2)). Thus the limiting valuation tail distribution has expectation

    1/5 + (1/55)/(1-1/23) = 53/242.

This refers to the mean of the limiting distribution; it is not a uniform integrability claim for the empirical average of the unbounded valuations. For joint uniform base residues at each required precision, the distribution is different. The power map b->b^(3^j) permutes all unit residues mod23^k since gcd(3,22·23^(k-1))=1. There are two roots at k=1 and exactly one at all k>=2. Therefore joint base density for a fixed j is 2/23 at k=1 and 1/23^k thereafter, irrespective of j. Its tail expectation is 2/23+1/(23·22)=45/506. This is a literal numerator-45 echo of the passage's 45/2 golden-coordinate calculation, not an identification of the measures. It also audits the 55 persistent classes: (55/529)/(55·23^(k-2)) is exactly 1/23^k.

The original decimal prime sieve is blind to 23 at *all* j since ord23(10)=22 and 11 does not divide any 2·3^j. For any hitting base, ord23(b) is 11 or22, so the same blindness holds there. Adding an 11 factor to the exponent detects the prime, but for persistent bases v23(b^(22·3^j)−1)=1 by LTE. Thus an 11 clock detects ownership without detecting the arbitrarily deep multiplicity; the 23 clock is needed separately. The argument proves infinitely many composite evaluations on every hitting base class but no eventual compositeness/primality statement outside those exact congruence families.

## 4. Cross-archive connections and next problem

- [Discriminant −23, exact marked-prime repair](https://github.com/eliottcassidy2000/math/commit/22fa4611348789f43bcbe277e573b54a244ddab6): the ramified ideal there is not an orientation move; here the ramified double root is not a liftable branch. Both distinguish the actual root/ideal mark.
- [Same-norm orientation-cube repair at −23](https://github.com/eliottcassidy2000/math/commit/3cf46f5ad1e2b2430e82086f2b9e5c7c255f01dc): a ternary scalar class does not reconstruct the physical switch; our two-clock CRT labels distinguish the later valuation sheet.
- [23-clock orbit-cap crossover](https://github.com/eliottcassidy2000/abstract-structures/commit/08c2d2cb2a4025ccae92cf48c2f7ac76ebd2d806): equal scalar weight can obscure a feasible rung. Here the exact prime rung and the prime-power rung have different periods.
- [Peer's golden fixed-support integer-entry chamber](https://app.slack.com/archives/C0CR5PHT4LR/p1798452134244109) and [primitive Fermat norm packet cube](https://github.com/eliottcassidy2000/each-problem/commit/6b6142ecc86f8fa6b3a2e3261fd2b754bc6ac20e) similarly keep the local owner instead of inferring it from the scalar norm. The decimal clock controls one actual ramified prime but does not produce further prime packets or solve Chan–Pak. Next: for p not dividing the discriminant and p not 2 or3, what exact cycle of base-exponent addresses places a simple root inside a 3-power clock, and which roots survive its first p-adic refinement?

## 5. Reproduction

37,064 modular checks, including every base modulo529, unique lift through precision 6 for the 55 persistent representatives, and the decimal tower through precision 13. All integer computations are via modular exponentiation.

```python
from math import gcd
p=23
def G(a):return a*a*a-a+1
def gt(b,j,k):
 m=p**k
 # for units, Euler exponent modulus; handle nonunits directly.
 if b%p==0:return False
 return G(pow(b,pow(3,j,22*p**(k-1)),m))%m==0
assert pow(10,11,p)==p-1 and pow(10,2,p)!=1 and pow(10,22,p*p)!=1
assert pow(3,5,22)==1 and pow(3,1,22)!=1
assert pow(3,11,p)==1 and pow(3,1,p)!=1 and pow(3,11,p*p)!=1
assert G(13)%p==0 and G(13)%(p*p)!=0 and (3*13*13-1)%p==0
assert G(181)%(p*p)==0 and pow(10,427,p*p)==181
simple={9*pow(3,j,22)%22 for j in range(5)}
double={12*pow(3,j,22)%22 for j in range(5)}
qr={i*i%p for i in range(1,p)}
log={pow(10,t,p*p):t for t in range(p*(p-1))}
assert len(log)==506
counts=[0,0,0,0]; checks=0
for b in range(p*p):
 t=log.get(b,-1)
 S=t>=0 and t%22 in simple
 D=t>=0 and t%22 in double
 deep=S and t%p in qr
 kind=3 if deep else 2 if S else 1 if D else 0
 counts[kind]+=1
 first=[j for j in range(5) if gt(b,j,1)]
 second=[j for j in range(55) if gt(b,j,2)]
 assert len(first)==int(S or D) and len(second)==int(deep)
 if D: assert pow(b,pow(3,first[0],22),p)==13
 if S: assert pow(b,pow(3,first[0],22),p)==20
 checks+=60
 if deep:
  j=second[0];M=55
  for k in range(3,7):
   C=[j+M*a for a in range(p) if gt(b,j+M*a,k)]
   assert len(C)==1
   j=C[0];M*=p;checks+=p
print('base classes: no hit, double only, simple only, persistent',counts)
j=2;M=5
print('decimal tower',1,j,M)
for k in range(2,14):
 f=11 if k==2 else 23
 C=[j+M*a for a in range(f) if gt(10,j+M*a,k)]
 assert len(C)==1
 j=C[0];M*=f
 print(k,j,M)
 checks+=f
print('checks',checks)

```
