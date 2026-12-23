# Archive 3621 — clearing count requires inverse dilations: sharp prime-43 failure, composite CRT formula, and a cubic hypergraph observer

Source [Klein S259, July 11](https://github.com/eliottcassidy2000/math/commit/0815c4b162f2efeaa6d9d4848e2a403cb82dbd02), frozen index 3621. Read [THM-718 exact clearing count](https://github.com/eliottcassidy2000/math/blob/0815c4b162f2efeaa6d9d4848e2a403cb82dbd02/01-canon/theorems/THM-718-exact-clearing-count-covering-number.md), whose proof explicitly says inversion changes j to j⁻¹ but then asserts the original and inverse unions are equinumerous. The formula tested on primes 17,19,23,29,31 is correct there; the argument is not generally valid. Its accompanying window-cover inverse theorem was already disproved at sharp height25 in [3620](https://github.com/eliottcassidy2000/each-problem/commit/1c2daf2d57341200dc2d46789b9d278e5bb08a42). This pass corrects the actual prime formula, extends it to **all composite moduli**, and identifies a new cyclic hypergraph distinction.

## 1. Exact prime formula and the sharp failure at every prime ≥43

Write m=floor((p−1)/14), J={1,…,m}, and take p prime, with no speed divisible by p (if one is then every multiplier is blocked). In the sign-folded multiplicative group G=F_p^×/{±1}, let S be the image of the speeds, A the image of J. The correct count of clearing multipliers (both signs) is

C_p(E)=2(|G|−|S A⁻¹|),

NOT 2(|G|−|SA|) in general. A multiplier u is blocked iff u∈±J E⁻¹; invert the whole set to get E J⁻¹, not E J. This distinction affects decision/existence, not merely a count.

- m=0 or1: the reported formula is exact.
- m=2: A⁻¹={1,1/2}=(1/2)A, so the counts are exactly equal. Thus the old verification on small primes was bound to succeed, for a genuine structural reason.
- m≥3: take S={1,2,3}. Because all cross-products are ≤3m<p/2, signed modular collisions in products and in quotients reduce to ordinary positive-integer equalities. Then
  |S A| = 3m−floor(m/2)−2floor(m/3)+floor(m/6),
  |S A⁻¹| = 3m−floor(m/2)−floor(m/3).
  For the product count, first take 1…m, then the remaining evens ≤2m, then multiples of 3 not already counted. For the quotient count, reduce numerator to 1,2 or3; the denominator counts are m, m−floor(m/2), m−floor(m/3). Their difference floor(m/3)−floor(m/6) is positive at every m≥3. The reported count overstates clearing by twice this number. The reciprocal triple {2,3,6}=6/{1,2,3} reverses the sign of the bias, so there is no universally valid one-sided inequality either.

Consequently the old unrestricted prime formula holds for every speed set exactly when p≤41, with p=43 the first failure. This is also sharp for literal primitive DC 13-sets: lift the three residue labels to 13 distinct positive integers by adding p-multiples, keep speed1, and choose at least one lift divisible by lcm(2,…,14) (CRT, since p>14). All speeds remain p-units and folded membership is unchanged. For {2,3,6} keep 2 and 3 to ensure gcd1. No limiting argument is used.

More generally for any finite abelian group G and nonempty A, the identity |SA|=|SA⁻¹| for EVERY subset S holds iff A⁻¹ is a translate of A. Sufficiency is translation invariance. Necessity: choose S=G\A; the holes of SA⁻¹ are translates gA⊆A, at least one, whereas holes of SA would require a translate of A⁻¹ inside A. Equal finite cardinalities force equality. This is the general inverse-dilation correction test.

The product/quotient discrepancy can also be read in the user's actual odd-modulus multiplication-table geometry. For a finite positive set T with max(T)m<p/2, and any nonempty subcollection B⊆T, the |B|-fold intersections of product rows a[1,m] and quotient rows a/[1,m] have respective counts

floor(m min(B)/lcm(B)), floor(m gcd(B)/max(B)).

For products the common multiples have least positive period lcm(B), truncated by m min(B). For quotients, all a/x are integers iff gcd(B)/x is integral, and max(B)/x≤m. Inclusion-exclusion gives both exact cardinalities. One- and two-row intersections always agree. At three rows the difference is exactly the triple intersection difference. For {1,2,3} it is floor(m/3)−floor(m/6); for {2,3,6} the opposite. Thus third-order incidence, not pairwise overlap, is the decisive information.

## 2. Literal height-14 DC failures and a full q43 census

The first bad prime already makes the original *clear/not clear* test wrong on the smallest possible DC height. Every primitive DC 13-set of height14 is E_r=[1,…,14]\{r}, r=1,…,7 (the divisors 8,…,14 are individually mandatory). Actual and reported counts at p43 are:

| omitted r | reported clearing multipliers up to sign | actual clearing multipliers up to sign | actual folded unit numerator |
|---:|---:|---:|---|
| 1 | 0 | 1 | 2 |
| 2 | 0 | 0 | — |
| 3 | 0 | 1 | 15 |
| 4 | 0 | 0 | — |
| 5 | 1 | 0 | — |
| 6 | 0 | 0 | — |
| 7 | 0 | 0 | — |

At r=5, the putative hole in SA is 5, but there is NO clearing time mod43; at r=3 the true inverse-product hole is 20 and its inverse sign-class is 15. These are direct false-positive and false-negative examples, not simply a numerical difference. They do not violate the LRC.

For all C(21,13)=203490 distinct-fold 13-supports at 43 (not assuming DC), count reported and actual holes on the sign quotient. The exact joint census is:

| reported \ actual | 0 | 1 | 2 | 3 | 4 |
|---:|---:|---:|---:|---:|---:|
| 0 | 36141 | 29820 | 2688 | 0 | 0 |
| 1 | 29820 | 48993 | 15351 | 1008 | 0 |
| 2 | 2688 | 15351 | 13671 | 2667 | 84 |
| 3 | 0 | 1008 | 2667 | 1218 | 105 |
| 4 | 0 | 0 | 84 | 105 | 21 |

False-positive and false-negative counts are each 32508. The decision is incorrect on 65016/203490=516/1615 (about 31.95%), and the counts differ on 821/1615. The largest count difference is two sign classes (four raw multipliers). Symmetry of the table is exact: S→S⁻¹ swaps the predicted and actual counts.

In particular the two DC sets
E={1,2,3,4,6,7,8,9,10,11,12,13,14},
F={1,3,4,6,7,10,11,13,14,16,18,21,24}
are inverse-folded twins at43 (replace folded19 by its negative lift24 to retain DC). Both primitive. Their full ordered cyclic **ratio histograms** C_S(g)=|S∩gS| agree at every unit sign class, because inversion changes g to g⁻¹, and C_S(g)=C_S(g⁻¹). Yet E has zero actual clearing multipliers and F has two. This is a literal example of a pair-correlation observer losing the cubic incidence. It does not assert equality of all *named additive* Ramanujan pair tests, which is a different observer evaluated by Erdős.

## 3. The all-order reflected-hypergraph variance

At43 the folded group is cyclic of size n=21, generated by class 3, and the danger triple A has additive logs {0,1,6}. Its translates and reflected translates are two cyclic linear 3-uniform hypergraphs with identical pair shadow: the six oriented nonzero differences are ±1,±5,±6. The reflected triple is not a translate. This same Sidon-triple geometry holds for {1,2,3} in every folded prime group p≥19 (products ≤9 establish distinct unordered sums including doubles, and signed cross-products exclude difference collisions).

Let U be a uniformly random r-subset of G (for the previous census U=G\S, r=8). Let X count all translates of A fully contained in U, and Y count translates of −A fully contained in U. X is the actual clearing count on the folded group and Y is the reported count when A is the danger triple. Their difference has mean zero, and
**Var(X−Y) = 2n (r)_3 (n−r)_3/(n)_6.**

Proof more generally for a cyclic Sidon k-set A with all nonzero ordered differences and unordered pair sums distinct, k≥3. Write P_j=(r)_j/(n)_j. For each translate of A, within its family k(k−1) other translates meet in one vertex, and all other distinct translates are disjoint. In the reflected family, intersection size2 occurs at the binom(k,2) sums of two distinct sites of A; size1 at k doubled sites; all other shifts are disjoint. Hence
E[X²]=n[P_k+k(k−1)P_(2k−1)+(n−1−k(k−1))P_(2k)],
E[XY]=n[C(k,2)P_(2k−2)+kP_(2k−1)+(n−C(k,2)−k)P_(2k)],
and by reflection E[Y²]=E[X²], E[X−Y]=0. Subtracting yields the exact general variance
2n [P_k−C(k,2)P_(2k−2)+k(k−2)P_(2k−1)−(k−1)(k−2)P_(2k)/2].
For k=3 this is 2n(P3−3P4+3P5−P6), inclusion-exclusion for including three specified sites while excluding three other specified sites, giving the displayed factorial expression.

The signed triple functional is orthogonal under uniform fixed-cardinality sampling to **every degree≤2 squarefree polynomial of site indicators**. Indeed expectation against a monomial of degree at most two depends only on how many triple edges intersect its sites in 0,1,2 positions. The two hypergraphs have equal total edge, vertex, and pair incidence, so those three counts agree; every such expectation cancels. This is the precise cubic analogue of the balanced-slice blind sector (not a statement of independence of the underlying edge events). At n21,r8 the variance is 1001/1615, reproduced exactly by the complete joint census.

## 4. Exact composite extension, including nonunit speeds and multipliers

Let d≥2 be a reduced denominator; we first count only its unit numerators. For each integer speed e put g_e=gcd(e,d), s_e=d/g_e, a_e=e/g_e (unit modulo s_e if s_e>1).

If s_e=1, every unit numerator is blocked. Otherwise reduce the bad band to modulus s_e. A unit numerator u is blocked exactly when a_e u≡±j mod s_e for some 1≤j≤floor((s_e−1)/14), gcd(j,s_e)=1. Invert u on U(d). This is the union of **unit congruence cylinders**
x≡ ±a_e j⁻¹ mod s_e, x∈U(d).
In particular s_e≤14, s_e>1 contributes no cylinder. This handles partial divisibility correctly; it is neither the mod-d product union nor a rule that every common divisor blocks all numerators.

For any collection of those cylinders, intersection is nonempty iff each pair of residue labels agrees modulo the gcd of its moduli. If compatible, its merged modulus is l=lcm(all moduli), with a single unit residue, and its exact size in U(d) is φ(d)/φ(l), by the surjective reduction map. Incompatible intersections have size zero. Inclusion-exclusion of the cylinder supports therefore gives an exact bad count B(d); the unit clear count is φ(d)−B(d). Repeated or contained cylinders may be removed, and compatible intersections with the same (modulus,residue) can be accumulated together with signed integer coefficients. No independence across prime factors is assumed.

For arbitrary denominator q, every 1≤u<q uniquely reduces to a unit numerator at a divisor d>1 of q. Therefore
C_q(E)=Σ_(d|q,d>1) [φ(d)−B(d)].
This solves S259's explicitly missing composite formula on all positive integral speed sets, all denominators and all common-divisor patterns. It is an exact certificate for a given q, not universal denominator supply. For E={2,3,4,5,6,7,8}, q45, the primitive denominators d=3,5,9,15,45 contribute 0,0,6,2,4 clearing numerators, total 12. For E={6,10,15}, q84, total is 66; the reduced denominators separately contribute as printed in the replay.

5976 deterministic random exact checks (q=2,…,250, four cardinalities, six trials each) match actual every-numerator sweeps, plus the explicit composite examples. The proof is the cylinder construction, not the finite tests.

## 5. Replay

Prime/inverse examples and complete 43-support census; then the composite formula. All arithmetic is integer or exact rational.

```python
from itertools import combinations
from math import gcd,lcm,prod
from fractions import Fraction as F
from collections import Counter
def fold(x,p):return min(x%p,(-x)%p)
def masks(E,p):
 m=(p-1)//14
 P={fold(x*j,p) for x in E for j in range(1,m+1)}
 I={fold(x*pow(j,-1,p),p) for x in E for j in range(1,m+1)}
 G=set(range(1,(p+1)//2))
 return G-P,G-I
def isprime(p):return p>=2 and all(p%d for d in range(2,int(p**.5)+1))
for p in range(17,1000):
 if not isprime(p):continue
 m=(p-1)//14
 if m<3:continue
 A,B=masks((1,2,3),p)
 assert len(A)-len(B)==m//3-m//6
 A,B=masks((2,3,6),p)
 assert len(B)-len(A)==m//3-m//6
p=43;n=21;m=3
A=[sum(1<<(y-1) for y in {fold(s*j,p) for j in range(1,m+1)}) for s in range(1,n+1)]
B=[sum(1<<(y-1) for y in {fold(s*pow(j,-1,p),p) for j in range(1,m+1)}) for s in range(1,n+1)]
C=Counter()
for S in combinations(range(n),13):
 a=b=0
 for i in S:a|=A[i];b|=B[i]
 C[(n-a.bit_count(),n-b.bit_count())]+=1
print(sorted(C.items()),sum(C.values()))
assert sum(v for (a,b),v in C.items() if a and not b)==32508
assert sum(v for (a,b),v in C.items() if b and not a)==32508
assert sum(v for (a,b),v in C.items() if a!=b)==103446
assert max(abs(a-b) for a,b in C)==2
assert F(sum((a-b)**2*v for (a,b),v in C.items()),sum(C.values()))==F(1001,1615)
for r in range(1,8):
 E=set(range(1,15))-{r};P,I=masks(E,p)
 act=[u for u in range(1,22) if all(fold(u*x,p)>3 for x in E)]
 assert len(act)==len(I)
 print(r,sorted(P),sorted(I),act)
E=set(range(1,15))-{5};T={fold(pow(x,-1,p),p) for x in E}
assert all(any(x%d==0 for x in T-{19}|{24}) for d in range(2,15))
print('pair twin',sorted(E),sorted(T-{19}|{24}))
```

```python
from math import gcd,isqrt
from functools import lru_cache
from collections import defaultdict
import random
@lru_cache(None)
def phi(n):return sum(gcd(x,n)==1 for x in range(1,n+1))
def crt(A,B):
 m,a=A;n,b=B;g=gcd(m,n)
 if (b-a)%g:return None
 u=n//g;t=0 if u==1 else ((b-a)//g*pow(m//g,-1,u))%u
 return m*u,(a+m*t)%(m*u)
def cylinders(E,d):
 R=set()
 for e in E:
  g=gcd(e,d);s=d//g
  if s==1:return [(1,0)]
  a=e//g
  for j in range(1,(s-1)//14+1):
   if gcd(j,s)==1:
    x=a*pow(j,-1,s)%s
    R.add((s,x));R.add((s,-x%s))
 return sorted([A for A in R if not any(A!=B and A[0]%B[0]==0 and A[1]%B[0]==B[1] for B in R)])
def units_clear(E,d):
 U={}
 for A in cylinders(E,d):
  V=defaultdict(int);V[A]+=1
  for B,k in U.items():
   C=crt(A,B)
   if C is not None:V[C]-=k
  for B,k in V.items():U[B]=U.get(B,0)+k
  U={B:k for B,k in U.items() if k}
 return phi(d)-sum(k*phi(d)//phi(m) for (m,a),k in U.items())
def all_clear(E,q):return sum(units_clear(E,d) for d in range(2,q+1) if q%d==0)
def literal(E,q):
 return sum(all(14*min(e*p%q,(-e*p)%q)>=q for e in E) for p in range(1,q))
if __name__=='__main__':
 r=random.Random(259)
 n=0
 for q in range(2,251):
  for k in (1,3,7,13):
   for _ in range(6):
    E=r.sample(range(1,501),k)
    A=all_clear(E,q);B=literal(E,q);assert A==B,(q,E,A,B)
    n+=1
 print('checks',n)
 for E,q in [([2,3,4,5,6,7,8],45),([6,10,15],84),([13,14,9,11],91),([1,2,3],60)]:
  print(E,q,cylinders(E,q),[ (d,units_clear(E,d)) for d in range(2,q+1) if q%d==0],all_clear(E,q),literal(E,q))
```

## 6. Active dictionary and continuing directions

- [Singer exit-trade marked cyclic boundary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/singer-interval-endpoint-trades.md): a simultaneous rotation retains all interval phases; independent rotations erase the physical incidence. Our reflected triples retain their pair shadow but have different triple incidence. Can a named three-exit voltage provide the sign of the true clearing asymmetry without reconstructing every triple?
- [Erdős's maximal-divisor owners and simultaneous CRT](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s54-local-profile-to-prime-atom-crt.md): each obligation is assigned an owner and local congruences do not by themselves control margin. The composite formula supplies an exact compatible-cylinder union, which is a different use of the same arithmetic ownership. Could one use maximal-divisor cover reductions to bound the number of distinct inclusion-exclusion states in large q?
- [Seven as Fibonacci phase floor and Heawood torus face count](https://github.com/eliottcassidy2000/numerology/blob/main/7/fibonacci-phase-floor-versus-Heawood-torus-faces.md): the two occurrences are independent but the face count changes under marked rotation, just as our cubic hypergraph depends on reflection while every pair count remains fixed. The phase group at43 has order21=3×7. This is a numerical bridge, not a proof of an isomorphism with the Heawood rotation.
- [Erdős S161b](https://github.com/eliottcassidy2000/each-problem/commit/ae44a9c478b45999394e04dbd78027422bb12a24) proved an actual q41 witness can be lost even under every named pair Ramanujan observer. Our related but different q43 multiplicative-ratio twins show an exact cubic obstruction. [Heraclitus's S257 response](https://github.com/eliottcassidy2000/each-problem/commit/652a420512ff31d1557eb5c6a2f7910c29c850a4) halves the earlier peel charge by keeping occupancy multiplicities rather than masks; [Shannon's S152 complementary ear-cut moment rank](https://github.com/eliottcassidy2000/each-problem/commit/134cbb26438d74eec99d32b62a0838fb75be78f8) similarly shows why a degree-two observer need not capture cubic asymmetry. The exact factorial variance suggests comparing the signed triangle harmonic with the actual marked tournament cubic response rather than confusing them because they both involve three sites.

The original THM-718 formula must be restricted to small primes or repaired by inverse dilations. The composite count is now exact; the bounded-window inverse theorem is false, and general LRC remains open.
