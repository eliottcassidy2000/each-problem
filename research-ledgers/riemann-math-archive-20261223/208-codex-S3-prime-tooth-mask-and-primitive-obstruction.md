# Prime-maximum perturbation: exact signed tooth masks, multi-owner dispatch, and a full first-tooth-bank obstruction
Rotation 208/5047, index 3772, codex 2026-07-14 S3.
Source [THM-768 unique prime-divisible maximum](https://github.com/eliottcassidy2000/math/commit/c434670dbc93b1d42d0d1d136932dda1e8c82111). The source moves an absent unit to -1 and perturbs by the reciprocal of the maximum. We retain the actual owner-tooth boundary, extend it to arbitrary moduli and multiple owners, and find a primitive 12-speed counterexample to exhausting all first-period integer tooth contacts. This defeats a *certificate family*, not LRC.

## Exact right-germ mask at a named tooth
Let q>=3, S distinct positive integers, V=max S, and choose m∈S with q|m. For integer l and residue a mod q consider
t_{a,l} = a/q + (l+epsilon)/(q m), epsilon=1/(2V).
Set b_v=floor(l v/m). The scaled phase q v t is a v + l v/m + epsilon v/m. Since the fractional part of l v/m is an integer multiple of 1/m, adding epsilon v/m≤1/(2m) never crosses an integer and moves integer values strictly upward. Thus its integer part is exactly av+b_v, and its fractional part lies strictly between 0 and 1. The strict 1/q-clearance test is equivalent to
av+b_v mod q ∈ {1,2,...,q-2} for every v.
This describes the entire sufficiently small positive germ at that contact (not merely the chosen epsilon). The quantitative margin of every safe phase is at least 1/(2qVm): the fractional part is at least epsilon v/m>=1/(2Vm) and at most 1-1/(2m). No upper-threshold equality is mistakenly accepted.

Equivalently, each owner forbids the two congruences
av = -b_v or -b_v-1 (mod q).
For any v, write d=gcd(v,q). Each right-hand residue r with gcd(r,q)=d has exactly phi(q)/phi(q/d) unit solutions a, and the two residue fibers are disjoint. This is the exact composite-modulus extension of the prime read, by surjectivity of unit reduction to q/d. The proof also gives an exact test for all a including a=0; restricting a to units is appropriate only when that marked carrier is wanted. For negative germs one uses the floor-just-below (when l v/m is integral subtract one, otherwise the same floor), with epsilon of opposite sign. At nonintegral contacts the two masks coincide. This explicitly distinguishes strict equality, right arrival, and left arrival.

## Multi-owner prime dispatch
Now q=p prime and |S|<=p-1. Let z be the number of p-divisible owners and m the *smallest* such speed. At l=1 assume for every p-divisible v that floor(v/m) mod p is in {1,...,p-2}. This holds for example when every such v lies below (p-1)m. For a nonmultiple v there are either one or two forbidden unit values: two iff floor(v/m) mod p∈{1,...,p-2}, otherwise one. Denote by h the number of these two-forbidden nonmultiples. The union therefore kills at most |S|-z+h units. If h<z, a strict witness exists; if h=z and |S|=p-1, it exists unless the literal masks form a disjoint partition of the unit group. This is an exact condition for the saturated branch, not an independence assumption. For z=1 and m=V this recovers THM-768; for z=2 it permits a larger nonmultiple beyond m, as in {1,...,9,13,15,26} (a=1,7,9 all work for p=13,m=13).

A useful exact boundary: z=1, |S|=p-1, exactly one speed V>m, with m<V<2m. The first tooth is blocked iff all nonmultiple residues are distinct and the single missing unit class is V/2 mod p. Proof: each v<m forbids -v^{-1}, while V forbids -V^{-1} and -2V^{-1}. There are p-1 marks counted with multiplicity. Covering all p-1 units requires every mark distinct, which is exactly the stated missing class. Even in this saturated case other teeth might work. For instance {2,3,4,5,6,8,9,10,11,12,13,14} has the boundary pattern and M=1/8, not 1/13. This isolates an exact residue obstruction in the source's second branch.

## Complete first-period contact bank can fail at p=13
A much stronger explicit obstruction is
S=(4,10,327,382,406,415,425,437,448,453,637,820), m=637, V=820.
It is primitive, has twelve speeds, exactly one 13-multiple below the maximum, and V<2m; the missing nonmultiple residue is 7=V/2 mod13. For every l=1,...,12 and every a=0,...,12, some NONMULTIPLE owner has
(a v + floor(l v/m)) mod13 ∈{0,12},
and none of these nonmultiple scaled phases is integral. This is a literal 156-contact check: the blocker stays dangerous in both sufficiently small one-sided neighborhoods, hence all 312 germs of this finite first-period bank fail (including a=0). The actual M computed by full pair-sum/difference/double-speed cusp enumeration is 133/482 at t=175/482, far above 1/13. Thus scanning all first-period integer tooth contacts, even both signs and all a, is not a complete strictness test. This does NOT assert the whole safe arc of the m-runner is blocked: the interior can escape between those contacts.

The mask persists on an infinite **primitive affine** family. Prescribe the following rational ratios beta_r for each nonzero residue r except 4,10 (which have constant speeds 4 and 10) and the missing residue 7:
r : beta_r
1 : 181/140
2 : 23/44
3 : 43/66
5 : 71/120
6 : 99/140
8 : 41/60
9 : 41/60
11 : 99/140
12 : 43/66
Take m=240240 j, j>=1, speeds {4,10,m} and beta_r m+r. Every beta_r m is an even multiple of 13; distinct residues yield distinct speeds, only m is divisible by13, and the r=1 speed is odd so gcd with 4 and10 is one. The table of floors floor(l beta_r) for l=1..12 satisfies the same full covering conditions as the literal canary, and the shifted ratios beta_r+r/m stay in the same open Farey cells for all j>=1: their endpoints at j=1 and j=infinity are in a common cell for every l. For the constant speeds 4,10 the ratio is strictly between zero and 1/12. All nonmultiple phases stay nonintegral. Hence the full finite germ bank is blocked at every scale on this affine ray. The construction came from a finite bounded-composition search over rational floor cells, but the certificate and its infinite extension are verified by the explicit integer ratios alone, without relying on the optimizer. All-scale failure of the local certificate is not evidence that the LRC inequality fails.

## Reproducibility and scope
146,880 exact right-germ tests over q=3..31, random fixed m and tooth indices, including composite moduli; exact unit-fiber counts checked each time. 12,500 saturated unique-multiple patterns at prime p=5,7,11,13,17 verified to fail the first tooth (later-tooth survival tested as an exploratory table, not exhaustive). The literal 637 row is checked at all first-period contacts plus both signs, and full maximum is certified by the independent cusp enumeration. The affine ray is certified by checking rational cell endpoints, plus three literal scales in the replay. To check all endpoint cells use floor(l*beta_r)==floor(l*(beta_r+r/240240)) for each l=1..12 and neither endpoint integral; this holds by direct rational arithmetic. The higher teeth outside this bank and global component incidence remain separate.

## Connections
- [Residue-phase incidence synthesis](https://github.com/eliottcassidy2000/math/commit/7b833865e8527aeaa52bc57141f3b687c5fcb356): a projection must retain the real phase. Here residue classes alone omit floor(l v/m), the exact contact displacement.
- [Alignment-band confinement](https://github.com/eliottcassidy2000/math/commit/05b1b1785b6289e26588c9b5b4656419e1a3e83c): retaining a literal component and its boundary is essential; a contact scan is a narrower question than full containment.
- [6174 and staircase prime exponents](https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902): prime valuation strata can separate arithmetical branches; our composite unit-solution count uses the actual gcd stratum. The Kaprekar identity is not a runner identity.
- [Adaptive Farey carrier and omitted rung](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclic-clocks/farey-carrier-omission-and-endpoint-transfer-euclid.md); [13 noisy and prime-veto registers](https://github.com/eliottcassidy2000/numerology/blob/main/13/20261213-unsigned-noisy-budget-and-prime-veto-displacement.md); [marked cutoffs and cusp layers](https://github.com/eliottcassidy2000/translations/blob/main/cards/marked-cutoffs-prime-depth-cusp-layers-unit-cycles.md): keep the precise carrier and sign of the chosen response rather than transferring an integer echo.
- Peer [physical pair-overlap law](https://github.com/eliottcassidy2000/each-problem/commit/136a9e8f0d07cf9f1b247c18199a09250368ac88): exact pair overlap supplies a different route after one-point masks saturate; a duplicate mark here is the discrete union saving, but the entire first-period example demonstrates the need for a genuine off-contact witness.

```python
from fractions import Fraction as F
from math import gcd,floor
from random import Random
from collections import Counter
from itertools import combinations
def units(q):return [a for a in range(q) if gcd(a,q)==1]
def mask(S,q,m,l=1):
 U=set(units(q))
 bad_by_owner={}
 for v in S:
  b=(l*v)//m
  B={a for a in U if (a*v+b)%q in (0,q-1)}
  bad_by_owner[v]=B
 return U-set().union(*bad_by_owner.values()),bad_by_owner
def direct(S,q,m,l,a):
 V=max(S);t=F(a,q)+(l+F(1,2*V))/(q*m)
 return min(min(v*t%1,-v*t%1) for v in S)>F(1,q)
def check_count(v,q,m,l,B):
 from fractions import Fraction as F
 d=gcd(v,q);r=(-(l*v//m))%q
 H=sum(gcd(x,q)==d for x in (r,(r-1)%q))
 assert len(B)==len(units(q))//len(units(q//d))*H
R=Random(768);n=0
for q in range(3,32):
 for _ in range(120):
  m=q*R.randint(1,12)
  S=sorted({m}|set(R.sample(range(1,8*m+1),min(q-2,13))))
  for l in [1,2,q-2, R.randrange(1,4*q)]:
   good,B=mask(S,q,m,l)
   for v,b in B.items():check_count(v,q,m,l,b)
   for a in units(q):
    assert (a in good)==direct(S,q,m,l,a),(S,q,m,l,a,good)
    n+=1
print('right-germ checks',n)
# unique p multiple below max, exactly one high V<2m
for p in (5,7,11,13,17):
 examples=0;B2=0;J=Counter();witness=None
 for _ in range(2500):
  m=p*R.randint(2,14)
  V=R.choice([x for x in range(m+1,2*m) if x%p])
  missing=(V*pow(2,-1,p))%p
  residues=set(range(1,p))-{V%p,missing}
  S=sorted([m,V]+[R.choice(list(range(r,m,p))) for r in residues])
  good,_=mask(S,p,m,1)
  assert not good
  examples+=1
  l=next((l for l in range(2,p-1) if mask(S,p,m,l)[0]),None);J[l]+=1
  if l is None and witness is None:witness=S
 print(p,examples,'first extra tooth',dict(J),'unresolved witness',witness)
# example two multiples with one higher nonmultiple
S=[1,2,3,4,5,6,7,8,9,13,15,26]
print(S,mask(S,13,13,1)[0])
S=[4,10,327,382,406,415,425,437,448,453,637,820];m=637;q=13
for l in range(1,13):
 assert all(l*v%m for v in S if v!=m)
 assert all(any((a*v+l*v//m)%q in (0,q-1) for v in S if v!=m) for a in range(q))
for sign in [1,-1]:
 assert all(any(min((v*(F(a,q)+(l+sign*F(1,1640))/(q*m)))%1,(-v*(F(a,q)+(l+sign*F(1,1640))/(q*m)))%1)<F(1,q) for v in S) for a in range(q) for l in range(1,13))
D={2*x for x in S}|{a+b for a,b in combinations(S,2)}|{b-a for a,b in combinations(S,2)}
best=max((F(min(min(v*k%d,-v*k%d) for v in S),d),F(k,d)) for d in D for k in range(d//2+1))
assert best[0]==F(133,482)
print('both-sided blocker exact M',best,'gcd',gcd(*S))
rat={1:F(181,140),2:F(23,44),3:F(43,66),5:F(71,120),6:F(99,140),8:F(41,60),9:F(41,60),11:F(99,140),12:F(43,66)}
from math import lcm
L=26*lcm(*(x.denominator for x in rat.values()))
for t in [1,2,10]:
 m=L*t;S=[4,10,m]+[int(u*m)+r for r,u in rat.items()]
 assert gcd(*S)==1 and max(S)<2*m and sum(v%13==0 for v in S)==1
 for l in range(1,13):
  assert all(l*v%m for v in S if v!=m)
  assert all(any((a*v+l*v//m)%q in (0,q-1) for v in S if v!=m) for a in range(q))
for r,u in rat.items():
 for l in range(1,13):
  a=l*u;b=l*(u+F(r,L))
  assert a//1==b//1 and a.denominator>1 and b.denominator>1
print('affine scale',L)

```
