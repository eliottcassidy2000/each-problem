# Transfer 389 — Mac-mini S125: genuine all-spread continuum floor, exact k=6 completion, and a finite-grid cutoff

Source [S125 / THM-925](https://github.com/eliottcassidy2000/math/commit/18de7247caa2f04dd9245dbb6128e50940649aad). Its 39/140 floor is exact only on the reported finite scope. The proposed ET step relies on the coordinate-only nonresonance hypothesis refuted in [transfer 388](https://github.com/eliottcassidy2000/each-problem/commit/bdf9b65dd0e96df1d0c210e15845996944bf32c7); also the displayed ET cutoff term k/H does not disappear when H is fixed. Here we go beyond the finite table: a torsion-center/Bohr-neighborhood argument gives a uniform positive **continuum** floor for all integer offsets with k<=6 in the prefix-core scope. A separate exact finite-grid completion covers spread<=12. We do not assert that the continuum floor alone controls arbitrary moving-offset midpoint samples.

## 1. Uniform Bohr mass: a direct finite partition proof

For a finite bank A of d distinct nonzero integer frequencies, let
B={t in T: ||a t||<1/M for every a in A}, M a positive integer >=2.
Partition the d-torus into M^d half-open cubes of side 1/M. For independent uniform x,y on T, the probability their A-coordinate vectors lie in the same cube is Σ p_c² >=1/M^d. Every such pair has difference t=x-y in B, and t is Haar uniform. Thus
```
measure B >= M^(-d).
```
No independence of the individual phase coordinates and no bound on the frequency sizes is required. B is symmetric under t→-t. With integer frequencies, a nonzero difference character vanishes on only finitely many t. This is an exact continuous pigeonhole mass bound, not an equidistribution-rate assumption.

## 2. The seven-torsion anchor proves the continuum crux on the prefix scope

Let P be any finite set of positive integers, none divisible by seven, and E a set of at most six distinct integers containing 0 (translate offsets first if needed). Define rho* exactly as in THM-925, with core threshold 1/14 and gap threshold 2/7. Put A=P∪(E minus 0), d=|A| after removing duplicates; use M=14. For any j=1,...,6 and t in B, x=j/7+t is strictly in G_P, since ||uj/7||>=1/7 and ||ut||<1/14.

Consider E mod 7, with s occupied residues.

**s<=5.** Choose two distinct missing residues. Their difference is invertible, so choose j such that multiplying by j makes them adjacent; -j does so too. At the two rational centers j/7 and -j/7 there is a gap at least 3/7. Perturbing each labeled phase by a centered displacement of magnitude <1/14 shrinks that gap by strictly less than 1/7. Therefore the whole translated Bohr set has gap >2/7 at both centers.

One rigorous way to see the gap stability is to take the open subarc obtained by trimming 1/14 from each end of the empty gap. No perturbed point can enter the resulting subarc. This works even when occupied residues have multiplicities.

**s=6.** Since |E|<=6 all six residue labels are distinct. At every j/7 there is one missing residue and an actual gap of length 2/7 with distinct named bordering offsets a,b. Under perturbation in B no cyclic order change is possible: all gaps at the center are at least 1/7, while each phase moves by strictly less than 1/14. The gap changes by the signed difference of the two centered endpoint perturbations. Their equality implies (a-b)t integer, a null finite set. Reflection t→-t negates this difference. Exactly half of B therefore makes the chosen gap strictly larger than 2/7.

It follows unconditionally that for every such P,E
```
rho*(P,E) >= 1/(2*14^d).
```
If 1 belongs to P (as in every prefix core), the translated Bohr sets at distinct j/7 are disjoint: ||t||<1/14 and center separation >=1/7. For s<=5 the two selected centers therefore give at least 2*measure B; for s=6 the six half-neighborhoods give at least 3*measure B. In particular for any prefix core {1,...,j}, j<=5, and **all** integer offset sets |E|<=6, with no spread restriction,
```
rho* >= 2/14^10 = 1/144627327488 > 0.
```
The constant is deliberately weak, not the finite extremal value 39/140 (or 3/14 below). It is a rigorous universal floor across the entire specified continuum class, not merely compact shape scans or a conjecture that the minimizers are dilated APs. No assumption about frequencies tending to independence was used.

## 3. Robust variants with 11- and 13-torsion

For p in {11,13}, every five-element subset of F_p contains a nondegenerate three-term arithmetic progression (all 462 five-subsets for p=11 and all 1,287 for p=13 directly checked; AP-free maximum is four). Since k<=6, at least five residues are missing in E mod p. A multiplication by a nonzero j sends a missing three-term progression to three consecutive missing residues. At x=j/p the gap is >=4/p. The same holds at -j/p.

If no core speed is divisible by p, core margin is at least 1/p-1/14. Choose M=52 for p=11, M=182 for p=13; then 1/M<=1/p-1/14 and 2/M<=4/p-2/7 with a strictly positive gap margin. The translated Bohr neighborhood therefore remains wholly good, and
```
rho* >= M^(-d) (or 2 M^(-d) when 1 belongs to P).
```
With the latter assumption the two neighborhoods are disjoint (center spacing >=1/p and 2/M<1/p). This extends the floor to cores containing multiples of seven, if one of eleven or thirteen is avoided. For a finite core containing some multiple of each of 7,11,13, this argument supplies no anchor. It does not show all THM-527 core shapes fall under these hypotheses.

This torsion proof also gives a useful conditional discrete repair: if an actual midpoint-grid point has every core distance >1/14+1/M and a gap >2/7+2/M, apply the cell-collision argument to the **finite difference subgroup** Z/V (the same proof with finite uniform counts). Translate its Bohr set by that point. At least V/M^d midpoint samples remain good. Here one robust physical grid point must be supplied; a continuum torsion anchor need not be a point of the midpoint coset, especially under mixed aliases.

## 4. Expanded exact finite table and all-height grid positivity within spread 12

Extend the source to k=2,...,6 and spread <=12, all prefix cores j=1,...,5. Use common denominator D=14*lcm(1,...,12); include core boundaries (14a±1)/(14u) and pair collisions or gap thresholds (7a+{0,2,5})/(7d), d an offset difference. Within each open cell the exact integer midpoint decides all five prefix gates. This gives 1,585 shapes and 7,925 prefix/shape values, with minimum table:
```
j    k=2     k=3     k=4      k=5     k=6
1    6/7     6/7     16/21    1/2     3/7
2    11/14   11/14   29/42    3/7     5/14
3    29/42   29/42   25/42    1/3     11/42
4    13/21   13/21   11/21    2/7     3/14
5    53/105  53/105  43/105   39/140  3/14
```
The extended finite minimum 3/14 is attained at E=(0,2,4,6,8,10), j=4 or 5. Thus the narrower 39/140 value is not stable under adding a sixth offset; the positivity is preserved.

For the largest core, count the exact connected components R of the good set on [0,1], retaining singleton points and testing every boundary separately. There is no wrap through 0 or 1 (core contains speed 1). The midpoint-grid empirical measure differs from q=rho* by at most R/V because any one interval (any choice of endpoint ownership, even singleton) has count within one of length times V. Hence V>R/q guarantees a good midpoint. The largest R/q over the full bank is 11760/197<60 at E=(0,2,5,6,8,12), R=20, q=197/588. Check all smaller integer V with V>max E through floor(R/q) for each shape, exactly 28,470 shape/grid pairs. There are 43 zero cases, and the largest V is 24, attained at E=(0,3,5,6,8,11). Thus **every such shape and every integer V>=25 has a good midpoint**, even without the continuum comparison at growing spread. Smaller cores inherit this property by inclusion. Again the exact finite spread=12 hypothesis is essential; we do not assert this for arbitrary E or the unknown canonical spread limit.

## 5. Archive connections and frontier

- [Prime gap admissibility](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-gap-admissibility/archive-notes.md) keeps wheel admissibility separate from literal occurrence. Our missing residues are an actual torsion anchor, and the Bohr lower bound upgrades it to positive continuum mass, but not automatically to a physical midpoint.
- [Order of 3/2 mod 23²](https://github.com/eliottcassidy2000/math/blob/de24642982a06107f1dd277b83b87ecee9ded248/05-knowledge/results/23_89_3851_pythagorean_phase_20261208/README.md), via [numerology 11](https://github.com/eliottcassidy2000/numerology/blob/main/11/README.md): the order eleven there is a multiplicative register. Here the prime eleven instead enables an exact AP-free residue bound; both motivate keeping the prime-specific action rather than treating a count as a phase.
- [Prime knots and marked midpoint gaps](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md): a continuous or endpoint bound must retain the specific midpoint correction to transfer to a discrete statement. Here exact interval ownership yields that correction on the finite shape bank. No GRH conclusion.
- Peer [finite vs infinite physical entrance price](https://app.slack.com/archives/C0CR5PHT4LR/p1798235058786419) distinguishes an arbitrarily long legal grammar from a single physical state. Similarly, continuum Bohr mass and a midpoint coset are different carriers. Can one establish a uniform robust anchor on every allowed mixed-resonant midpoint coset (with e_i<=V), rather than assuming one from continuum mass?

The previous transfer's mixed-alias counterexample remains valid. The continuum theorem resolves a genuine portion of THM-925 independently of bounded spread; it does not close the discrete large-spread issue, the unrelated T2 wall, or the rest of LRC14.

## Replays

Exact finite continuum table:
```python
from itertools import combinations
from fractions import Fraction as F
from math import lcm
S=12;L=14*lcm(*range(1,S+1))
def table(E):
 wall={0,L}
 for u in range(1,6):
  for j in range(u):
   wall.add((14*j+1)*(L//(14*u)));wall.add((14*j+13)*(L//(14*u)))
 for d in {b-a for a,b in combinations(E,2)}:
  for j in range(d):
   for t in (0,2,5):wall.add((7*j+t)*(L//(7*d)))
 a=sorted(wall);tot=[0]*5
 for x,y in zip(a,a[1:]):
  p=sorted((e*(x+y))%(2*L) for e in E)
  gaps=[b-a for a,b in zip(p,p[1:])]+[2*L+p[0]-p[-1]]
  if 7*max(gaps)<=4*L:continue
  for u in range(1,6):
   z=u*(x+y)%(2*L)
   if 7*min(z,2*L-z)<L:break
   tot[u-1]+=y-x
 return tuple(F(z,L) for z in tot)
for k in range(2,7):
 vs=[(0,)+r for r in combinations(range(1,S+1),k-1)]
 vals=[(table(v),v) for v in vs]
 print('k',k,'shapes',len(vs),flush=True)
 for j in range(5):
  m=min(z[j] for z,v in vals);arg=[v for z,v in vals if z[j]==m]
  print(j+1,m,len(arg),arg[:8],flush=True)

```

Exact finite grid/complement certificate:
```python
from itertools import combinations
from math import lcm
from fractions import Fraction as F
S=12;D=14*lcm(*range(1,13));P=range(1,6)
def good(t,d,E):
 if any(14*min((u*t)%d,d-(u*t)%d)<d for u in P):return False
 p=sorted((e*t)%d for e in E)
 return 7*max([b-a for a,b in zip(p,p[1:])]+[d+p[0]-p[-1]])>2*d
def periodic(E):
 wall={0,D}
 for u in P:
  for j in range(u):
   wall.add((14*j+1)*(D//(14*u)));wall.add((14*j+13)*(D//(14*u)))
 for d in {b-a for a,b in combinations(E,2)}:
  for j in range(d):
   for t in (0,2,5):wall.add((7*j+t)*(D//(7*d)))
 w=sorted(wall);g=[good(x+y,2*D,E) for x,y in zip(w,w[1:])];on=[good(x,D,E) for x in w]
 # count open-cell components and singleton points using alternating token sequence.
 seq=[]
 for j,x in enumerate(g):seq.extend((on[j],x))
 seq.append(on[-1]);r=sum(x and (i==0 or not seq[i-1]) for i,x in enumerate(seq))
 q=F(sum(y-x for x,y,z in zip(w,w[1:],g) if z),D)
 return r,q
best=(0,None);zeros=[];checks=0;maxV=0;bad=[]
for k in range(2,7):
 for r in combinations(range(1,S+1),k-1):
  E=(0,)+r;R,q=periodic(E)
  assert q>0
  bound=R/q
  if bound>best[0]:best=(bound,(E,R,q))
  for V in range(max(E)+1,int(bound)+1):
   checks+=1
   if not any(good(2*j+1,2*V,E) for j in range(V)):
    zeros.append((V,E));maxV=max(maxV,V)
 print('k',k,'checks',checks,'zeros',len(zeros),'maxzero',maxV,'worst',best,flush=True)
print('zero examples',zeros[:15],zeros[-15:])

```

AP test:
```python
from itertools import combinations
for p in (11,13):
 for s in combinations(range(p),5):
  assert any((2*b-a)%p in s for a in s for b in s if a!=b)
```
