# All 45 seven- and eight-direction Moser masks: least universal period and sharp edge slopes

Start from [the nine-vector S623 shell, with its ordering and subgroup obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/a7c7260e94f1348feecc10f45ec0cda9464e1d9d). A direction occurs when **at least one** translate of its edge has both endpoints occupied. We count all induced unit edges. This is a support question, not a growth-order or connectedness constraint.

## 1. Seven is necessary and sufficient

For **each** prescription omitting one or two of the nine directions, there is a linear functional h modulo seven on the carrier Z⁴ for which the occupied set is just

    h(x) in {0,1,2} mod 7.

Indeed the omitted directions are exactly those sent to ±3. The checker below tests the 2401 functionals, not a finite patch of the plane. Every successful functional is nonzero, hence onto. No smaller index suffices uniformly, even allowing arbitrary unions of cosets and different quotients for each mask. Of the 45 masks, 39 first occur at index four and the other six first occur at seven. Their omitted pairs are 05,08,13,17,24,46.

For the lower check any finite quotient is abelian. Up to order six the only noncyclic possibility is the Klein four-group. A set of more than half the quotient meets every translate. In the Klein case one or two occupied elements form a coset of a subgroup, already excluded. In a cyclic quotient translate the occupied set to contain zero and test all sizes through half. A non-surjective functional can only remove elements of the proposed residue set outside its image, so use surjections for this lower check (or observe that even the overcount using the full difference set gives the same exclusions). The index-four realizations in the code necessarily map onto: otherwise the image has order ≤2, and one or two occupied residues could not realize the reported mask.

## 2. Exact limiting cost, even without periodicity

Let E_M(n) maximize induced edges on n points of **exact** support M, with no connectivity condition. The following list gives E_M(n)=λn+O(n^(3/4)), with E_M(n)≤λn for every feasible n. Write A=235, B=678, C=014 for the three dependent triples of direction indices.

* One missing in A or B: λ=19/3. One missing in C: λ=6.
* Two missing in one of A,B: λ=6. Two missing in C: λ=17/3.
* Two missing in different triples: λ=5.

For a finite point set X of size n define D(v)=n−|X∩(X+v)|. It is half the symmetric difference, so is even under sign reversal and subadditive. Missing means D=n. If l signed words in allowed vectors each sum to a missing vector up to sign, with each allowed label used at most r times in total, the total allowed deficit is at least l·n/r. Two different triples immediately give two disjoint two-step words. For the other cases here is a full certificate, with each minus sign applying only to the next digit:

    missing 0:   14  23-6-7                                  (2/1)
    missing 2:   0-367  1-568  0-1-3-4-5  0-4-568  1-34778    (5/3)
    missing 01:  23-6-7  245-6-8  335-6-7  25-7-8-8          (4/3)
    missing 23:  1-568                                       (1/1)

The explicit symmetries in the checker cover all relabelings needed. The final row in particular excludes slope seven even when only one whole triple has holes.

For the converse, the bank below gives (omitted tuple, modulus, occupied interval length k starting at zero, h, total overlap z). Each h is onto, and the density of edges per occupied vertex is z/k because each directed increment is counted once in the chosen half-shell. A box of side t has k t⁴/m+O(t³) points and z t⁴/m+O(t³) edges, by complete residue blocks and bounded translations. A few witnesses may omit additional directions. Add one isolated edge far away for each wanted direction not yet seen. To obtain every sufficiently large n, take the largest integral box leaving room for those witnesses (or reserve 18 spots), then add isolated points. Consecutive box counts differ by O(t³), as required. Periodically repeating the finite configurations with a separating buffer also gives the same supremum in the periodic exact-mask problem. The first part gives an actual index-seven carrier, not necessarily a weight optimizer.

## Exact replay (Python without optimization)

```python
from itertools import combinations,product
from collections import Counter
V=[(-2,1,2,-1),(-1,-1,1,1),(-1,0,0,0),(-1,1,0,0),(-1,2,1,-2),(0,-1,0,0),(0,0,-1,0),(0,0,-1,1),(0,0,0,-1)]
def neg(v):return tuple(-x for x in v)
def rot(v):
 a,b,c,d=v
 return (-b,a+b,-d,c+d)
def ref(v):
 a,b,c,d=v
 return (a+b,-b,c+d,-d)
def swap(v):return v[2:]+v[:2]
idx={w:i for i,v in enumerate(V) for w in (v,neg(v))}
def orbit(b):
 o={tuple(sorted(b))}
 for _ in range(12):
  o |= {tuple(sorted(idx[f(V[i])] for i in x)) for x in o for f in (rot,ref,swap)}
 return o
def overlaps(m,s,h):
 return [sum((x+sum(a*b for a,b in zip(h,v)))%m in s for x in s) for v in V]
def zero(c):return tuple(i for i,n in enumerate(c) if not n)
allm=set(combinations(range(9),1))|set(combinations(range(9),2))
seen=set()
for m in range(2,8):
 for h in product(range(m),repeat=4):
  from math import gcd
  if gcd(m,*h)!=1:continue
  if m==7:seen.add(zero(overlaps(7,range(3),h)))
  else:
   for k in range(m//2):
    for s in combinations(range(1,m),k):
     seen.add(zero(overlaps(m,(0,)+s,h)))
 assert len(allm-seen)==[45,45,6,6,6,0][m-2]
 if m==6:
  assert allm-seen==orbit((0,5))
  seen.clear()
bank=[((0,),4,2,(0,0,1,0),12),((2,),6,3,(3,1,5,5),19),
 ((0,1),6,3,(0,0,2,1),17),((2,3),3,1,(1,2,0,0),6),
 ((0,2),7,3,(3,2,0,0),15),((0,3),7,3,(1,5,0,0),15),
 ((0,5),2,1,(0,1,0,0),5),((2,6),4,2,(2,1,2,1),10),((2,7),6,3,(3,2,1,4),15)]
seen=set()
for b,m,k,h,z in bank:
 assert gcd(m,*h)==1
 c=overlaps(m,range(k),h)
 assert set(b)<=set(zero(c)) and sum(c)==z
 seen |= orbit(b)
assert seen==allm
def verify(b,words,r):
 load=Counter()
 for word in words.split():
  v=[0]*4
  sign=1
  for c in word:
   if c=='-': sign=-1; continue
   i=int(c)
   assert i not in b
   load[i]+=1
   v=[x+sign*y for x,y in zip(v,V[i])]
   sign=1
  assert idx[tuple(v)] in b
 assert max(load.values())<=r
verify((0,),'14 23-6-7',1)
verify((2,),'0-367 1-568 0-1-3-4-5 0-4-568 1-34778',3)
verify((0,1),'23-6-7 245-6-8 335-6-7 25-7-8-8',3)
verify((2,3),'1-568',1)
print('45 masks, 6 exceptional, all certificates passed')

```
