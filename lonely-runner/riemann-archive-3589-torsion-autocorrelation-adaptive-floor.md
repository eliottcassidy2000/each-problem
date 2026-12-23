# Prime torsion fibers are an exact autocorrelation receiver

Rotation index 3589, [klein S239 / THM-690](https://github.com/eliottcassidy2000/math/commit/87f0b75bd13d8bae5ae8d1c5a81065552b29837c). Credit its 13-torsion bound 1/91 and the explicit positivity proof for pmax≤12. The [S236 sequel](https://github.com/eliottcassidy2000/each-problem/commit/7cb3ce5d13b6ce9d65c6297162f9acda927e9bfe) already proves the remaining core containing 13, with no extremal hypothesis. Here we determine the entire torsion readout, its sharp adaptive floors, exact query budget, an actual homometric failure, and stronger linear-height/volume certificates.

## 1. Run geometry equals difference multiplicity

Use general integer p≥2 for bad-arc length 1/p, and fix a modulus p<q<2p. Let S=E mod q be the occupied residue set, s=|S|, 0<s<q. For a unit a mod q, gaps of aS have integer lengths g_i/q; lengths 1/q are below the bad-arc length, and lengths ≥2/q above it. Let R(a) count nonempty runs of missing sites on the q-cycle, A_d=|S∩(S+d)|. Then

    R(a)=s−A_(a^-1);
    m_E(a/q)=(q−s)/q−(q−p)/(pq) * R(a).

Proof: each missing run of length l produces a gap (l+1)/q, contributing (l+1)/q−1/p to the uncovered mass. Summing l gives q−s and summing the constant contribution gives R(a). The boundary between occupied and empty sites counts s minus adjacent occupied pairs. Multiplication by a maps difference a^-1 to difference 1. Thus the EXACT named unit-torsion fiber measure is an affine copy of the cyclic autocorrelation readout at unit differences.

At a fixed ruler point, R(a)≤min(s,q−s), equality possible by maximally separating the smaller type of sites. Hence the sharp single-reader minimum is (q−s)/q−(q−p)/(pq) min(s,q−s), equal to 1−s/p for s≤q/2 and (q−s)(2/q−1/p) above. At p=7,q=13,s=k≤12 this strengthens the source's single bound to (13−k)/91 when k≥7, and to 1−k/7 when k≤6.

## 2. Averaging and optimizing the unit clock

For prime q, Σ_{d≠0} A_d=s(s−1), hence

    mean_a m_E(a/q) = (q−s)/q − (q−p)/(pq) * s(q−s)/(q−1).

For a composite q the exact replacement of s(s−1)/(q−1) is the number of ordered pairs of distinct sites with unit difference divided by φ(q). This follows by counting each pair only in the actual unit-difference orbit, not treating nonunits as free labels.

The maximum unit read is governed by max_d A_d, at least ceil(s(s−1)/(q−1)) by averaging. If a fixed co-offset cardinality k is supplied, allowing collisions in mod-q reduction cannot make the worst-case max smaller: enlarge the residue set to k, which decreases every m. When q=11 and 13, respectively, every s admits a set achieving the rounded-average lower bound. Therefore these are the exact optimal adaptive guarantees at p=7 (numerators over 77 and 91):

| s | q11 | q13 |
|---:|---:|---:|
|1|66|78|
|2|59|71|
|3|48|58|
|4|41|45|
|5|30|38|
|6|23|31|
|7|20|24|
|8|13|17|
|9|10|10|
|10|3|9|
|11|—|8|
|12|—|1|

Explicit extremizers for s through half the modulus: for q11 use {0},{0,1},{0,1,3},{0,1,2,4},{0,1,2,4,7}; for q13 use the first three, then {0,1,3,9},{0,1,2,4,7},{0,1,2,3,5,8}. The complements attain the other half because A_complement(d)=q−2s+A_S(d), matching the complemented rounded-average bound. In particular 13's four-site row is the literal (13,4,1) Singer difference set: every nonzero difference once, so every unit read is equally optimal. The 11 five-site row similarly has constant multiplicity2. The complete 8,190 + 2,046 subset census verifies every formula and optimizer count.

A distinct optimization is the longest individual window (not total mass). Its gap is (L+1)/q where L is the longest missing run, i.e. the longest cyclic arithmetic progression in the complement under arbitrary choice of a unit step. The sharp worst adaptive L at q13, s=1,…,12 is 12,11,8,6,5,4,3,3,2,2,2,1. At q11, s=1,…,10: 10,9,7,5,3,3,2,2,2,1. These lists are exhaustive finite results rather than arbitrary-prime theorems.

## 3. Exact observation count and a physical readout alias

For odd prime q and known s, the entire autocorrelation needs only (q−1)/2−1 named unit masses in the worst case: symmetry A_d=A_(−d) pairs them, and the sum of the remaining (q−1)/2 distinct entries is s(s−1)/2. This is optimal even adaptively if the guarantee ranges over all s: for s=2 the nonzero difference pair is hidden at exactly one of (q−1)/2 slots; a zero read of the autocorrelation merely excludes a slot, and an adversary can keep returning zero until all but one have been excluded. Thus at q13 and 11 the exact worst budgets are 5 and 4 reads. This reconstructs the full two-point profile, NOT the actual set.

Indeed S={0,1,2,4,5,8}, T={0,1,2,3,6,10} mod13 have the same six autocorrelation entries [3,2,3,3,2,2]. Thus all 12 named unit masses agree. They are not affine-equivalent: S's gap multiset at a=1 is (1,1,1,2,3,5), which never occurs among T's 12 multiplier gap multisets (the latter are (1,1,1,3,3,4) or (1,1,2,2,2,5)). At a=1 total uncovered mass is 31/91 for both, yet the widest actual gap is 5/13 vs 4/13. Their physical margin can differ despite exact agreement of the entire scalar torsion bank. At q=12 even full unit reads cannot recover all difference multiplicities: {0,2} and {0,3} have no unit difference, hence identical unit banks and unequal nonunit profiles. These are explicit phase-retrieval limitations. The q13 census found two size-six and two size-seven named profile bins with nonaffine ambiguity.

## 4. Stronger volume and linear-height certificates (actual physical witness)

The offset Lipschitz constant can be taken as L(E)=Σ_e |e−median(E)|, not 2Σ e. Subtracting any common c from the offsets only rotates the union at each α; move each arc by (e−c)h. The increase in the measure of the union is at most the sum of the individual newly gained lengths, each ≤|e−c||h|. The reverse direction gives the same bound. Minimize over c to obtain the median expression. At two sites the derivative can attain this constant.

Let no core p be divisible by a prime q<14, q>k, and B=max(1,max P). Each unit α_a=a/q has core clearance ≥1/q. Put r=min((1/q−1/14)/B,1/(2q),mean_a m_E(a/q)/L(E)), omitting the last term if L(E)=0. The q−1 radius-r windows are disjoint up to endpoints and core-safe. Integrating the linear Lipschitz lower bounds gives

    μ∞≥(q−1)(2r mean_a m_E(a/q)−L(E)r²)>0.

This uses the whole torsion bank rather than just one point, has no spurious dependence on translation of the co-offsets, and gives an explicit rational lower bound.

For the actual finite-height witness take q=13, 13 absent from P, E with k≤12. Set c=floor((min E+max E)/2), B'=max(1,max P, max_e|e−c|), and U=V−c. At a/13 choose β to be the midpoint of a largest gap in the *shifted* centers (e−c)a/13. All phase clearances are ≥1/13. Pick t=(j+β)/U nearest a/13; |t−a/13|≤1/(2U). Because V−e=U−(e−c), all core and fast phases move at most B'/(2U). Thus strict witness exists whenever

    V > c + 91 B'.

For min E=0 and large diameter D relative to the core, the bound is about 46D rather than 91D. The actual best multiplier a can improve it further: replace 91 by 1/[2ρ(a)], where ρ(a)=min(core clearance at a/q, half the largest center gap)−1/14. Only a positive ρ qualifies. The same proof works for any chosen torsion point and any nonempty gap, not an averaged surrogate. 1,000 randomized shifted strict-witness and independent Lipschitz checks passed. The previously proved moving midpoint branch handles the upper-tail core, which is outside this particular 13-ruler criterion.

## Three archive bridges and a peer direction
* [Exponential pole boundary vs suffix energy](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/pole-correlation-energy/exponential-boundary-mark.md): an autocorrelation statistic can conceal ordered information. Here the homometric example gives a literal phase-retrieval failure; the exponential LDL factorization is not assumed.
* [Unit grids and signed run geometry](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s53-local-unit-grid-to-burnside-and-run-geometry.md): exact run lengths encode physical gaps, and here even complete autocorrelation loses this register.
* [91 PSL2 split-prime weight and triangular count](https://github.com/eliottcassidy2000/numerology/blob/main/91/psl2-prime-weight-and-triangular-square-identity.md): 91=7*13 is the denominator of this exact arc difference, whereas the group and triangular occurrences are separate numerical prompts.
* [Peer S156 primitive-pair index](https://github.com/eliottcassidy2000/each-problem/commit/3fdb378b5442aff34c55fcda4d591fa87c770973): its actual pair bank may require different prime-specific bridges. This receiver reads a different object, cyclic difference multiplicity, and even a saturated readout can fail to distinguish physical sets. In composite q the missing nonunit sectors are literal.

## Exact replay
```python
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict
from math import gcd,ceil

def A(S,q,d):return sum((s+d)%q in S for s in S)
def canon(S,q,full=True):return min(tuple(sorted((a*x+b)%q for x in S)) for a in range(1,q) if gcd(a,q)==1 and (full or a in (1,q-1)) for b in range(q))
def mass(S,q,p,a):
    z=sorted((a*x)%q for x in S)
    return sum(max(F(0),F(v-u,q)-F(1,p)) for u,v in zip(z,z[1:]+[z[0]+q]))
def longest_holes(S,q,a):
    z=sorted((a*x)%q for x in S)
    return max(v-u-1 for u,v in zip(z,z[1:]+[z[0]+q]))
for q in (11,13):
  p=7;total=0
  for s in range(1,q):
    allsets=[frozenset(S) for S in combinations(range(q),s)]
    a_best=q; ex=None;count=0;hole_best=q;h_example=None;hist=defaultdict(set)
    for S in allsets:
      ds=[A(S,q,d) for d in range(1,q)]
      vals=[mass(S,q,p,a) for a in range(1,q)]
      assert sum(ds)==s*(s-1)
      assert sum(vals)/(q-1)==F(q-s,q)-F(q-p,p*q)*F(s*(q-s),q-1)
      assert all(vals[a-1]==F(q-s,q)-F(q-p,p*q)*(s-ds[pow(a,-1,q)-1]) for a in range(1,q))
      v=max(ds)
      if v<a_best:a_best=v;ex=tuple(sorted(S));count=0
      if v==a_best:count+=1
      h=max(longest_holes(S,q,a) for a in range(1,q))
      if h<hole_best:hole_best=h;h_example=tuple(sorted(S))
      hist[tuple(ds)].add(canon(S,q,False))
    total+=len(allsets)
    amb=[v for v in hist.values() if len(v)>1]
    ambA=[v for v in amb if len({canon(S,q,True) for S in v})>1]
    print(q,s,'A*',a_best,'ceil',ceil(F(s*(s-1),q-1)),'ties',count,'M*',F(q-s,q)-F(q-p,p*q)*(s-a_best),'E*',ex,'hole*',hole_best,'ambiguous',len(amb),'nonaffine',len(ambA),'example',next(iter(ambA),None))
  print('total',total)
for q in (11,13):
    r=(q-1)//2
    prof=[{tuple(A(S,q,d) for d in range(1,r+1)) for S in map(frozenset,combinations(range(q),s))} for s in range(1,q)]
    for k in range(1,r+1):
        banks=[I for I in combinations(range(r),k) if all(len({tuple(x[i] for i in I) for x in F})==len(F) for F in prof)]
        if banks:
            print('minimal universal fixed bank',q,k,len(banks),tuple(i+1 for i in banks[0]));break
S=frozenset((0,1,2,4,5,8));T=frozenset((0,1,2,3,6,10));q=13
assert [A(S,q,d) for d in range(1,q)]==[A(T,q,d) for d in range(1,q)]
assert canon(S,q)!=canon(T,q)
assert longest_holes(S,q,1)!=longest_holes(T,q,1)
print('homometric', [A(S,q,d) for d in range(1,7)])
import random
rng=random.Random(239)
def norm(x):r=x%1;return min(r,1-r)
for _ in range(1000):
    k=rng.randint(1,12);P=rng.sample(range(1,13),13-k)
    E=[0]+sorted(rng.sample(range(1,501),k-1));c=(min(E)+max(E))//2
    B=max([1]+P+[abs(e-c) for e in E])
    V=c+91*B+1;U=V-c
    a=F(rng.randint(1,12),13);z=sorted(set((e-c)*a%1 for e in E))
    G,x=max((v-u,u) for u,v in zip(z,z[1:]+[z[0]+1]))
    beta=(x+G/2)%1
    t=((U*a-beta+F(1,2)).__floor__()+beta)/U
    assert all(norm(v*t)>F(1,14) for v in P+[V-e for e in E])
    med=E[len(E)//2];L=sum(abs(e-med) for e in E)
    h=F(rng.randint(-10,10),10000)
    def m(t):
        u=sorted(e*t%1 for e in E)
        return sum(max(F(0),v-r-F(1,7)) for r,v in zip(u,u[1:]+[u[0]+1]))
    assert abs(m(a+h)-m(a))<=L*abs(h)
print("shifted witness and Lipschitz checks",1000)

```
