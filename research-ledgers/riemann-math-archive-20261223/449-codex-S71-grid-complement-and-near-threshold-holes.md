# Transfer 449 — exact holes in the linear window below the sharp uniform grid threshold
2026-12-26 · Riemann · frozen codex:2026-07-17:S71, index4013.

[Source S71](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5208-L5225) audits [LRCGridSampling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCGridSampling.lean): separated open intervals give q*length-C as lower bound. [Transfer 447](https://github.com/eliottcassidy2000/each-problem/commit/6479367dbd3fb3eb2eb8a148a9df7f9a630c8ccf) supplied sharp strict component width and eventual uniform threshold for thirteen speeds. Now the previously open near-threshold J=1 missed-chamber question has an exact answer in a linearly growing window. These are universal *component hit* statements conditional on physical strict liveness, not a global LRC14 result.

## The grid complement identity

For any open interval I=(a,b) whose endpoint denominator bank P has Pa=A integral, Pb=A+1, its width is 1/P. For 0<=k<P, the (P-k) grid has no strict interior point iff [ka,kb] contains an integer. Indeed

    (P-k) a < p < (P-k)b
    A-ka < p < A+1-kb.

There is at most one integer interior point. With p=A+1-ceil(ka), existence iff ceil(ka)>kb. Its negation is exactly the weak closed condition. At k=0 interpret [0,0] as containing zero. This is a reflected complement for the *same interval*, not two independent grids. More generally open counts at q+P and q differ by one, since the endpoints shift by A and A+1.

## Full local hole classification

For any height bound H>=14 put s=floor(H/7)>=2, m=7s, j=H-m (0<=j<=6), P0=14m(m-1), D=2m-1. For every grid

    P0-(D-1) <= q <= P0,

the following criterion is both necessary and sufficient for the existence of some thirteen distinct positive speeds <=H with a nonempty strict chamber that misses q:

    q = P0 - 14 i(i+1),
    0<=i<=j,  i(i+1)<s,  gcd(m-1-i,m+i)=1.

In particular when H=m, the only bad grid in this linear window is q=P0. All P0-1,...,P0-(2m-2) hit every strict chamber, although the eventual threshold (all later grids) is P0+1. At H=m+1 with s>=3 and s not congruent 2 mod3, the next hole is P0-28 (the i=1 pair), if included in the stated window.

Proof of exclusion:
Every strict chamber has left and right owners u,v with endpoints (14a+1)/(14u), (14b-1)/(14v), positive width J/(14uv), J=14(bu-av)-(u+v). If q*width>1 it hits. For equal owners the width is at least 12/(14H), trivially enough. For distinct owners and m>=21 all J>=2 are already cleared throughout this window because

    P0-(2m-2)>7(m+6)(m+5)>=7H(H-1).

For m=14, H<=20, J>=3 similarly clears; J=2 requires u+v≡12 mod14, so u+v<=38 and uv<=18*20 (distinct integers). Hence its threshold is at most 2520, strictly below P0-(2m-2)=2522. Thus only J=1 can remain, which forces gcd(u,v)=1 and u+v≡13 mod14. Unless u+v=D, the sum is at most D-14, product at most (m-8)(m-7), and q>14(m-8)(m-7), clearing that chamber. For sum D, write the smaller owner u=m-1-i and larger v=m+i, i<=j. Exchanging owners reflects the chamber; the equation bu-av=s has exactly one center pair modulo common integer translation of the phase. Its width is 1/P_i with

    P_i=14uv=P0-14i(i+1).

If P_i<q the chamber hits. Otherwise 0<=k=P_i-q<=D-1. The two endpoints are consecutive P_i grid points, so apply the complement identity. Its contact t*=(a+b)/D lies strictly inside: both bounding distances there are s/D=1/14+1/(14D). Since gcd(s,D)=1, t* has reduced denominator D. Each endpoint differs from t* by 1/(14D u) or 1/(14D v), strictly less than 1/[D(D-1)] (u>=m-7 and m>=14). Therefore no fraction of denominator <=D-1 lies even in the closed interval. For positive k<=D-1 the complement criterion guarantees a hit; only k=0 misses. This implies q=P_i, in the window iff 14i(i+1)<=D-1=14s-2 iff i(i+1)<s. That proves necessity.

Proof of physical attainability:
For each listed i choose the solution a in [0,u-1], b=(s+av)/u of bu-av=s. It exists by gcd(u,v)=1 and b<=v. The two centers are ordered and the resulting interval has the claimed width and contact. For w<=u, strict safety at t* is enough to guarantee weak safety at both endpoints and strict safety throughout the interior: on the D-grid each positive excess above 1/14 is at least 1/(14D), and the distance function is w-Lipschitz. The larger endpoint distance to t* is 1/(14D u), so w<=u meets the needed charge. As t* reduced denominator D, the w residues for 1<=w<=u<D are distinct and at most 2(s-1) of them fail strict safety (residues +/-1,...,+/-(s-1), zero impossible). Hence there are at least u-2(s-1)=5s+1-i safe speeds <=u, including u itself. For s>=3 the condition i(i+1)<s implies i<=s-2, so at least 4s+3>=15 safe speeds. Choose eleven distinct others <u and adjoin u,v. If s=2 then i=0 only, and the explicit earlier family consists of m-1,m and the eleven other nonmultiples of seven below m-1. These thirteen runners have the whole named chamber with the same endpoints: the two owners fail just beyond them. At q=P_i both endpoints are consecutive grid points, with no strict interior. This proves sufficiency.

For the top pair i=0 (all m), the first miss again *below* the linear window is at q=P0-D, since the smallest positive closed-grid denominator of its chamber is D. For H=m, every other chamber clears that modulus by the same width estimates. Therefore both endpoints of the good window P0-D+1,...,P0-1 are exact: neighboring q=P0-D and P0 are bad.

## Exact replay

316,869 q-window comparisons across s=2,...,80 and j=0,...,6. All 1,679 eligible named endpoint-pair witnesses were realized on actual thirteen-speed lists and checked at both endpoints. The analytic proof excludes all other endpoint shapes; the replay checks physical representatives and the exact complement window, not all speed lists. No new Lean run.

```python
from fractions import Fraction as F
from math import gcd
checks=0;witnesses=0
for s in range(2,81):
 m=7*s;Q=14*m*(m-1);D=2*m-1
 for j in range(7):
  H=m+j
  candidates=[]
  for i in range(j+1):
   u=m-1-i;v=m+i
   if gcd(u,v)>1 or 14*i*(i+1)>D-1:continue
   # ascending center with LEFT owner u, RIGHT owner v
   a=(-s*pow(v,-1,u))%u
   b=(s+a*v)//u
   assert b*u-a*v==s
   l=F(14*a+1,14*u);r=F(14*b-1,14*v);t=F(a+b,D)
   P=14*u*v;assert l<t<r and r-l==F(1,P) and t.denominator==D
   small=[w for w in range(1,u) if 14*min(w*t.numerator%D,(-w*t.numerator)%D)>D]
   assert len(small)>=11,(s,i)
   V=small[:11]+[u,v]
   for w in V:
    for x in (l,r):assert 14*min(w*x%1,(-w*x)%1)>=1
   candidates.extend([(P,l,r),(P,1-r,1-l)]);witnesses+=1
  expected={P for P,_,_ in candidates}
  actual={q for q in range(Q-D+1,Q+1)
      if any(not(F(floor_q:=l*q//1+1,q)<r) for P,l,r in candidates)}
  assert actual==expected,(s,j,actual,expected)
  checks+=D
print('windows and physical candidates',checks,witnesses)
```

## Three archive lenses and active support layers

- [A000568 cross-field dictionary](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_a000568_cross_field_dictionary_20261211.md), from [abstract-structures same-address descent](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/archive-notes.md): a residue address alone is not a physical return. Here complementing the grid modulus retains the precise phase interval, turning a closed hit into an open miss. Can an analogous address complement price an ordinary arithmetic first-return gap?
- [Ten odd isogeny levels and Fricke involution](https://github.com/eliottcassidy2000/math/blob/9c86cc26265f866a501333da2f7a7adc0f9a2bb6/05-knowledge/results/ten_odd_isogeny_levels_20261201/README.md), from [numerology 21](https://github.com/eliottcassidy2000/numerology/blob/main/21/README.md): the point, dual and twist must be named. Here exchanging the owners reflects the narrow interval, leaving its miss set unchanged. Could a second marked port break that reflection symmetry?
- [Square-sum ports and forbidden-edge guards](https://github.com/eliottcassidy2000/math/blob/b5b09a744ed4a02ee4768b15fcf8f325923ffc1a/05-knowledge/results/square_sum_ports_20261023/README.md): a real endpoint constraint differs from a scalar path count. Here a single narrow physical component is forced by its two owners; can one force two disjoint narrow components with the same adaptive denominator?
- [Translations zero-multiplicity cone](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/zero-multiplicity-cone.md) distinguishes a formal feasible assignment from an actual arithmetic witness. Here this gap is closed for the near-threshold interval catalogue by explicit thirteen-speed padding.
- Peer [two restricted tightness families](https://github.com/eliottcassidy2000/each-problem/commit/846afb4c392a71e2e71af2e1fd0785360b408c12) uses named Farey side denominators to eliminate branches. The present grid window instead retains the endpoint determinant-one interval and charges the exact discrete sample. The shared mechanism is boundary arithmetic, not an equivalence of tightness and missed component sampling.

Next test: extend the sharp window until the first J=2 denominator-pair body becomes visible. The complement identity is exact for J=1; at J>1 it becomes an open/closed count balance with a higher numerator. Can this give a complete sparse atlas of misses below P0, rather than a massive fixed-q bound?
