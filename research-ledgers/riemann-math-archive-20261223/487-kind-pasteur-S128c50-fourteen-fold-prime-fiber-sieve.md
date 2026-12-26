# Transfer 487 — the fourteen-fold prime-fiber sieve: strict witnesses at all p≥29

Source [S128c50](https://github.com/eliottcassidy2000/math/commit/27cd0da913e49cf223060214f2c82da150d646f2), [THM-995 IX–X and maintained corrections](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-995-trapped-cut-excludes-tight-locus.md). The elementary missed-q bound is correctly attributed to earlier THM-523. The source's 1/9 covering-floor sample missed the known deep-well example at 14/183; the general covering-min is not proved. Extend the [peer's oriented missed-modulus filter](https://github.com/eliottcassidy2000/each-problem/commit/52391af28d3dd674435040d8cf89c4e65e68a16f) to composite denominators 14m, retaining both the strict-low band and the signed equality pinches. This does not prove the unrestricted covering assertion.

## 1. Exact conditional residue counts for every m coprime to 14

Let V be a finite family of positive integer speeds. Desired clearance is 1/14. Assume m≥2 and gcd(m,14)=1; use q=14m and unit multipliers a mod q. If q divides a speed, this entire unit grid fails trivially, so assume no speed divisible by q.

Fix one of the six units u mod14. Its fiber of unit multipliers is a≡u mod14, a mod m∈U(m); size φ(m). Write g=gcd(v,m), d=m/g.

A runner v with g<m is strictly bad precisely when av mod q has a signed representative r in (−m,m) (so |r|/q<1/14). The exact count in this fiber is

```
N_v(u) = φ(m)/φ(d) · #{ r in Z : −m<r<m, r≡vu (mod14), gcd(r,m)=g }.
```

Proof: r is the unique residue in this short interval for each bad value. Its mod14 class is fixed by u. As a mod m ranges over the units, v a mod m ranges over the residues of gcd exactly g with constant multiplicity φ(m)/φ(d). Indeed a reduction U(m)→U(d) is onto and v/g is a unit mod d. CRT combines r mod14 and r mod m without changing the multiplicity. This is an exact row count, not an independence model across different runners.

For v with g=m, v=mw, the clearance at every unit multiplier in the fiber equals ||wu/14||≥1/14 because 14∤w. Equality is possible only at wu≡±1 mod14. Conversely no runner with g<m can hit the exact equality ±m mod q, since unit multiplication preserves divisibility by m. Thus the whole fiber has the same oriented active-sign set:

    R_m = {w mod14 : v=mw in V};
    pinch(u) iff both u^{-1} and −u^{-1} are in R_m.

For a nonpinched fiber there is a strict witness, or a strict infinitesimal improvement of a floor witness, if and only if the union of the bad sets of the g<m runners is not the entire fiber. Every surviving multiplier has all inactive values >1/14, and every equality-active slope has the same sign. Move a little in that favorable direction. If there are no active equality runners the grid time itself is strict. Explicitly with H=max(V), moving by 1/(2qH) in the favorable direction leaves inactive clearance at least 1/14+1/(2q) and raises each equality-active clearance by at least 1/(2qH). Every such success gives M≥1/14+1/(28mH).

Consequently the easily computed sufficient test is

    NOT pinch(u) and Σ_(v:g<m) N_v(u) < φ(m).

It is enough to check u=1,3,5, since reflection gives the other three identical budgets. If this count fails, the literal union (in U(m)) may still work. A full set of three pinched reflected fibers costs at least six m-divisible speeds, realizing all six signed unit classes mod14. Such a local pinch does not imply global maximality.

## 2. Prime m=p: handle the two exact-cover exceptions and obtain a uniform result

Suppose p≥29 is prime; p divides at least seven of the thirteen speeds, no speed is divisible by 14p, and at least one reflected fiber is not pinched. Then **M(V)>1/14**.

For p∤v the count is just the number of integers −p<r<p, r≠0, in the residue vu mod14. There are at most six such runners, and each has at most b(p)=ceil((2p−1)/14) failures. For p≥47, 6b(p)≤(6p+36)/7<p−1 (use the integer ceiling bound ceil(k/14)≤(k+13)/14). For p=29,41,43 the exact maximum row counts are respectively 4,6,6, all giving strict deficiency. The only remaining primes p≥29 are 31 and 37. At p31 the maximum is 5; at p37 it is 6. In either case a complete fiber cover with ≤6 runners would have to be a perfect partition into six maximum rows.

The maximum signed-low blocks can be listed explicitly. Work in the multiplicative group F_p^×. For a fixed u, divide the block of r values by v mod p to get the bad mask. All possible maximum masks are multiplicative translates of the following two types (sign-reflected residue classes need no extra type):
* p=31: residue r mod14 of absolute class 1 or 2, yielding 60 distinct 5-subsets of the 30 units.
* p=37: residue absolute class 6 or 7, yielding 54 distinct 6-subsets of the 36 units.

Here is a full exact-cover certificate, independent of actual v choices (it relaxes them to arbitrary choices of translates). At each node choose an uncovered unit having the fewest remaining masks disjoint from the already covered set; recurse over those masks. Completeness follows because a perfect partition must put that unit in exactly one of the available disjoint masks. The exact depth vectors (0..6 masks) are
```
p31 : 1,10,15,8,5,0,0
p37 : 1, 9,12,0,0,0,0
```
Thus neither exceptional bank has a perfect cover. The uniform prime statement follows. The refinement is a literal packing proof, not merely the number of unit residues.

For **covering** families (all q≤14 divide some speed) the p31 and p37 exclusions can even be seen without search: a multiple of 14 must be a non-p runner since 14p is missed. In any fiber that runner's count is only 4, so totals are bounded respectively by 4+5·5=29<30 and 4+5·6=34<36. In addition **p19** works for covering families under the same prime-majority, missed-14p, nonpinched assumptions, since the multiple-of-14 row is 2, all others at most 3, and 2+5·3=17<18. No primality-density estimate is needed.

## 3. Why the cutoff cannot be moved to p23 by this unit-grid argument

There is a literal local obstruction at p=23 with all small moduli covered. Take

    V=[6126120,48,90,21,133,91,46,69,92,115,138,207,253].

The first six numbers are not divisible by 23, the final seven are divisible by 23, none are divisible by 14·23, all thirteen are distinct, and the first speed is a multiple of lcm(2,...,14). Among the p-divisible speeds normalized by 23, residues 3,5,9,11 provide both opposite active signs in the ±3 and ±5 fibers. The ±1 fibers are unpinched. At u=1, the six non-p speeds have bad masks in U(23) exactly

    {9,14}
    {3,10,12,19}
    {4,11,13,20}
    {1,8,15,22}
    {5,6,17,18}
    {2,7,16,21}.

These partition the 22 units. Thus every unit multiplier at q=322 either has a strict-low runner or an opposite-sign floor pinch. This is an actual covering packet and exact local failure of our unit-grid-or-perturbation witness test. It does not show that the global maximum is ≤1/14; other denominators and nonunit grid points remain available. Nor is it claimed to satisfy every trapped-core geometry restriction.

## 4. Replay and cross-source lenses

56,628 exact composite-fiber row-count comparisons (m<60, gcd(m,14)=1) with direct unit-grid tests of the full strict-or-perturb criterion, the two tiny complete packing replays and the explicit p23 local obstruction.

* [Repunit quartet 27/41/1009](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md), read through [CRT-columns](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/repunit-crt-columns/archive-notes.md): it keeps actual exponent classes and prime-order labels before doing a sieve. Can a profile of unpinched fibers similarly price higher prime powers without collapsing their aligned residues?
* [A5 Hecke-order cone with thirteen integral generators](https://github.com/eliottcassidy2000/math/commit/be8789d1d566cf985fe7794d166c88f0ac790cef), via [numerology/13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md), separates nonnegative charges from realizability. Here the strict-bad counts are a necessary coverage budget; equality requires a literal set partition, checked separately.
* [13-adic lifted hexagons and newborn states](https://github.com/eliottcassidy2000/math/commit/d482e07920e6fc5e948768d31ca122e08e67e459) distinguishes finite lifted states from a new field. Here keeping the literal u mod14 fiber is essential; quotienting the signed residue would erase the opposite active slope.
* The [Paley score tower translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/paley-score-tower.md) likewise needs the paired mark and actual data; averaging both signs erases useful information. This is an analogy, not an implication for GRH.
* The [peer's oriented missed-modulus correction](https://github.com/eliottcassidy2000/each-problem/commit/52391af28d3dd674435040d8cf89c4e65e68a16f) provided the sign-pinching principle. The new 14m fiber budget supplements it with the divisible-core register and a sharp local packing obstacle. The [peer's affine expensive-menu witness](https://github.com/eliottcassidy2000/each-problem/commit/c25d9c287510aa9f1623a6c95922972fb4d104fc) similarly reminds us to check whether apparently adequate row budgets cover actual names.

Next: allow fewer than seven p-divisible speeds by using actual pair-overlap and conditional residue masks, or use one normalized p-core time other than 1/14 to break all three pinched classes. The unrestricted primitive covering margin and LRC14 remain open.

## Python replay
```python
from fractions import Fraction as F
from math import gcd,lcm
from random import Random
from collections import Counter
from itertools import product
rng=Random(487)
U=(1,3,5,9,11,13)
def phi(m):return sum(gcd(x,m)==1 for x in range(m))
def cap(m,v,u):
 g=gcd(v,m)
 if g==m:return 0
 return phi(m)//phi(m//g)*sum(gcd(r,m)==g and r%14==v*u%14 for r in range(-m+1,m))
def badmask(m,v,u):
 return {a%m for a in range(u,14*m,14) if gcd(a,m)==1 and min(v*a%(14*m),-v*a%(14*m))<m}
def signpin(m,V,u):
 W={v//m%14 for v in V if v%m==0}
 return pow(u,-1,14) in W and -pow(u,-1,14)%14 in W
checks=0
for m in range(2,60):
 if gcd(m,14)!=1:continue
 for trial in range(30):
  V=rng.sample(range(1,5*m*14),13)
  if any(v%(14*m)==0 for v in V):continue
  for u in U:
   for v in V:
    assert len(badmask(m,v,u))==cap(m,v,u)
    checks+=1
   live=False
   bad=set().union(*(badmask(m,v,u) for v in V))
   predicted=not signpin(m,V,u) and len(bad)<phi(m)
   for a in range(u,14*m,14):
    if gcd(a,m)>1:continue
    ds=[v*a%(14*m) for v in V]
    if min(min(d,14*m-d) for d in ds)>=m and not (m in ds and 13*m in ds):live=True
   assert live==predicted
print('composite fiber count checks',checks)

def exact_cover(p):
 U=range(1,p)
 S={r:{x%p for x in range(-p+1,p) if x and x%14==r} for r in range(8)}
 b=max(map(len,S.values()))
 M=sorted({sum(1<<((a*x)%p-1) for x in s) for s in S.values() if len(s)==b for a in U})
 by=[[m for m in M if m>>i&1] for i in range(p-1)]
 full=(1<<(p-1))-1;nodes=[0]*7
 def dfs(c,k):
  nodes[k]+=1
  if c==full:return True
  opts=min(([m for m in by[i] if not m&c] for i in range(p-1) if not c>>i&1),key=len)
  return any(dfs(c|m,k+1) for m in opts)
 assert not dfs(0,0)
 return b,len(M),nodes
for p in (31,37):
 print('perfect-cover exclusion',p,exact_cover(p))
# high-prime inequality, finite prelude
for p in (29,41,43):
 assert 6*max(cap(p,r,1) for r in range(8) if r%p)<p-1
# construct sharp local obstruction at p23, with all 2..14 covered.
p=23;q=14*p;target=[(0,{9,14}),(6,{3,10,12,19}),(6,{4,11,13,20}),(7,{1,8,15,22}),(7,{5,6,17,18}),(7,{2,7,16,21})]
V=[]
for r,S in target:
 v0=next(v for v in range(1,q) if v%14==r and v%p and badmask(p,v,1)==S)
 v=v0
 if r==0:
  a=lcm(*range(2,15))
  v=a*next(k for k in range(1,p) if a*k%q==v0)
 V.append(v)
V+=[p*w for w in (2,3,4,5,6,9,11)]
assert len(set(V))==13 and all(any(v%k==0 for v in V) for k in range(2,15))
assert sum(v%p!=0 for v in V)==6 and all(v%q for v in V)
assert not signpin(p,V,1) and signpin(p,V,3) and signpin(p,V,5)
for u in U:
 assert signpin(p,V,u) or len(set().union(*(badmask(p,v,u) for v in V)))==p-1
print('p23 local obstruction',V)

```
