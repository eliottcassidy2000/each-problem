# Corpus passage 23: sharp reflection debt of the 2,000 cut-preserving Petersen codes

The source passage proposed a reversible Petersen tree code with a distinguished selected spoke, a subset of four other spokes, and one deleted edge marked on each pentagonal rail. It gave 25|S| trees for fixed nonempty spoke set S and checked matchings for the two absent-cut marks. We retain those physical marks and resolve the obstruction to a rule simultaneously respecting rotations and reflections, rather than just assigning numerical addresses.

## Main theorem

Use labels Z/5 on each rail, outer edges i--i+1, inner edges i--i+2, spokes joining equal labels. A code (S,r,e,f) has r in S and e,f any outer and inner rail edges, respectively; compatible spanning trees have spoke subset S and omit both e and f. Let rho be the simultaneous rotation by 1 and sigma the reflection i -> -i.

There is a bijection from all 2,000 codes to the 2,000 trees that is compatible, exactly rho-equivariant, and has precisely **40 code addresses** for which sigma-equivariance fails. **No rho-equivariant bijection can have fewer than 40 failures**, even if compatibility is dropped. This applies equally to any selected reflection. Thus a completely dihedral natural local rule respecting these registers cannot exist. The residual 2% of addresses must lose reflection equivariance. No matching-free local surgery has yet been obtained: the upper bound uses a small exact orbit matching. We supply the complete reproducible Python certificate below.

### Why each S has 25|S| trees

Contract a distinguished spoke r, and omit all unspecified spokes. Initially the two five-cycles meet at a vertex, with 25 spanning trees. The Gram for the remaining |S|-1 selected spokes is I+J: on the zero-sum space of five labels the two rail Laplacians sum to 5I and their product equals 5I, so their pseudoinverses sum to I on that space. Cauchy–Binet/matrix-tree coefficient extraction for the added edges gives det(I+J)=|S|. This is the count for requiring every added spoke, not merely allowing it. Sum over S to get 2,000.

### Exact fixed-point obstruction (no computation needed)

The reflection fixes the two rail vertices labeled zero. A reflection-invariant tree must contain the entire path between them pointwise, so requires their connecting spoke. In such a tree an edge connecting two exchanged vertices is impossible: their distances from the fixed root are equal. Therefore the two reflection-fixed rail edges cannot occur in the tree.

Contract the fixed central spoke. The remaining vertices occur in four exchanged pairs. Quotient by reflection. Each rail becomes a path of length two from the root, with orders of pair labels reversed: outer 0,A,B, inner 0,B,A where A={1,4}, B={2,3}. An invariant tree is precisely a tree in this quotient retaining the demanded paired spokes. To see the reverse, lift any quotient tree: each edge orbit consists of exactly two edges, and each orbit vertex has a unique path toward the root orbit, so both representative vertices are connected and the lifted tree is acyclic by its edge count.

If 0 is absent from S there are no fixed trees. Otherwise let j be the number of exchanged spoke pairs in S. For j=0 the unique tree uses both quotient rail paths. For j=1 there is a single cycle of length four with the paired spoke required, so choose which of three rail orbit edges to omit, giving 3. For j=2 contract both required paired spokes: the quotient is a root with edges to A and B, and two parallel A--B edges; its tree count is 1+2+2=5. Thus each invariant S containing 0 has 2j+1=|S| fixed trees. There are 1,3,3,5 for S={0},{0,1,4},{0,2,3},all five. Total 12. The code, by contrast, is fixed iff S is invariant, r=0, and both rail cuts are the unique reflection-fixed rail edges; exactly one for each of those four S. Total 4. Both rotation actions are free: code root moves, and a 9-edge tree cannot be a union of five-edge rotation orbits.

There are 400 rotation orbits on each set. Reflection acts on them and fixes exactly 12 tree orbits and 4 code orbits. Indeed each reflection-invariant rotation orbit has exactly one sigma-fixed point (since 2 is invertible mod 5); and conversely every fixed point gives one such orbit. A rotation-equivariant bijection induces a bijection of these orbit sets. At least eight nonfixed code orbits must be sent to fixed tree orbits; on all five elements of each such orbit reflection fails. Hence the lower bound 40, without any compatibility assumption. Equivalently there are 202 code dihedral orbits versus 206 tree orbits.

### Sharp upper bound

For proper S select one of the seven reflection-invariant representative types across rotation, including all five as its own type. Proper S is handled at the literal address level; for all five, first quotient by free rotation. Match fixed code orbits to fixed tree orbits using fixed representatives (which uniquely fix the phase on a rotation orbit). Pair the nonfixed reflection orbits via ordinary bipartite matching with the actual absent-cut rule. If extra fixed tree orbits remain, sacrifice the minimal number of code pairs (one pair for each two extra trees) and match their individual members to the extra fixed tree orbits. Remaining code pairs and tree pairs must match as whole reflected pairs, lifting a compatible orientation and propagating it through reflection. Then propagate through rotation. The small exact search over the sacrificed pairs and fixed matches succeeds for ALL seven types; every individual edge-prescription and every rotation equivariance relation is rechecked below. For the two size-three types there are exactly two failed addresses per representative (five rotations each); for S=all five there are 20 failures. All other types have zero. Sum 40.

| S representative | codes | reflection-fixed codes | fixed trees | failures per literal S |
|---|---:|---:|---:|---:|
| {0} | 25 | 1 | 1 | 0 |
| {1,4} | 50 | 0 | 0 | 0 |
| {2,3} | 50 | 0 | 0 | 0 |
| {0,1,4} | 75 | 1 | 3 | 2 |
| {0,2,3} | 75 | 1 | 3 | 2 |
| {1,2,3,4} |100|0|0|0|
| all five |125|1|5|20|

This is a proof of optimal symmetry debt, not a claim that a lexicographic solver is a local circuit.

## Three archive connections and the next unification

* [Ihara cut/cycle split and golden pentagon](https://github.com/eliottcassidy2000/math/commit/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b): the inverse rail Laplacian identity supplies the scalar count, while the reflection quotient retains a named fixed path.
* [Principal self-converse spine](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) and [tile-diagonal classification](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483): the source passage's corner deletion precisely needs a reflection choice, not just the size of the chart. Here equal scalar cardinalities still fail the dihedral fixed-point count.
* Peer [converse-fixed tiling fiber law](https://github.com/eliottcassidy2000/each-problem/commit/306d2c2f464249c55fec93977f29d0a8ce5e0e35) independently distinguishes physical fixed tiles from SC classes. The present tree/cut result is a quantitative analogue of that distinction. Peer [disjoint-circuit Keller lemma](https://app.slack.com/archives/C0CR5PHT4LR/p1798517306644779) is a welcome extension of S123: an extreme-ray projection even eliminates arbitrary coordinatewise-divisible Keller maps. Those independent, disjoint interfaces are precisely what the shared fixed root in this example lacks; no theorem transferring one to the other is claimed.

Possible next: allow the distinguished spoke to be a richer, reflection-aware register instead of a single element of S (hence reallocate precisely the eight excess fixed rotation orbits). Does such a physically meaningful code permit a fully dihedral cut-preserving bijection with no added total state count?

## Exact executable certificate (standard Python)

```python
from itertools import combinations,product
from collections import defaultdict
N=5
E=[(i,(i+1)%5) for i in range(5)]+[(i+5,(i+2)%5+5) for i in range(5)]+[(i,i+5) for i in range(5)]
E=[tuple(sorted(e)) for e in E];ix={e:i for i,e in enumerate(E)}
def reflect(i):return (-i)%5 if i<5 else (-(i-5))%5+5
def rotate(i):return (i+1)%5 if i<5 else ((i-5+1)%5)+5
def perm(f):return [ix[tuple(sorted(map(f,e)))] for e in E]
rr,pr=perm(rotate),perm(reflect)
def ac(c,g):return (g[c[0]+10]-10,g[c[1]],g[c[2]])
def at(t,g):return tuple(sorted(g[x] for x in t))
def compatible(c,t):return c[1] not in t and c[2] not in t
groups=defaultdict(list)
for es in combinations(range(15),9):
 p=list(range(10))
 def f(i):
  while i!=p[i]:i=p[i]
  return i
 for j in es:
  a,b=map(f,E[j])
  if a==b:break
  p[a]=b
 else:groups[tuple(j-10 for j in es if j>=10)].append(es)
def orbit(x,f):
 o=[x];y=f(x)
 while y!=x:o.append(y);y=f(y)
 return tuple(o)
def orbits(xs,f):
 rem=set(xs);O=[]
 while rem:
  o=orbit(min(rem),f);rem.difference_update(o);O.append(o)
 return O
def match(L,R,ok):
 M={}
 def dfs(x,seen):
  for y in R:
   if y in seen or not ok(x,y):continue
   seen.add(y)
   if y not in M or dfs(M[y],seen):M[y]=x;return True
  return False
 if all(dfs(x,set()) for x in L):return {x:y for y,x in M.items()}
 return None
# generic reflection orbit matching with forced mismatches:
# first higher-level orbits of rotation (if full S); when proper, singleton.
def solve(S):
 C=list(product(S,range(5),range(5,10)));T=groups[S]
 all5=len(S)==5
 C0=orbits(C,lambda c:ac(c,rr)) if all5 else [(c,) for c in C]
 T0=orbits(T,lambda t:at(t,rr)) if all5 else [(t,) for t in T]
 C0=[tuple(sorted(o)) for o in C0];T0=[tuple(sorted(o)) for o in T0]
 RC=lambda o:tuple(sorted(ac(c,pr) for c in o))
 RT=lambda o:tuple(sorted(at(t,pr) for t in o))
 Cs=orbits(C0,RC);Ts=orbits(T0,RT)
 cf=[x[0] for x in Cs if len(x)==1];tf=[x[0] for x in Ts if len(x)==1]
 cp=[x for x in Cs if len(x)==2];tp=[x for x in Ts if len(x)==2]
 def fixedrep(o,fn):return next(x for x in o if fn(x,pr)==x)
 def canfix(a,b):return compatible(fixedrep(a,ac),fixedrep(b,at))
 def canorb(a,b):return any(compatible(a[0],t) for t in b)
 def canpair(a,b):return canorb(a[0],b[0]) or canorb(a[0],b[1])
 print(S,'fixed',len(cf),len(tf),'paired',len(cp),len(tp),'rotation order',len(C0[0]))
 # enumerate assignments of fixed codes to fixed tree orbits
 import itertools
 for chosen in itertools.permutations(tf,len(cf)):
  if not all(canfix(a,b) for a,b in zip(cf,chosen)):continue
  rem=[x for x in tf if x not in chosen]
  gap=len(rem)//2
  assert len(rem)%2==0 and len(cp)-len(tp)==gap
  for sacrifice in combinations(cp,gap):
   mids=[o for pair in sacrifice for o in pair]
   extra=match(mids,rem,canorb)
   if extra is None:continue
   rest=match([x for x in cp if x not in sacrifice],tp,canpair)
   if rest is None:continue
   # build literal equivariant maps.
   M={}
   def extend(a,b):
    for i in range(len(a)):
     assert a[i] not in M
     M[a[i]]=b[i]
   def align(a,b,fix=False):
    c=fixedrep(a,ac) if fix else a[0]
    t=fixedrep(b,at) if fix else next(t for t in b if compatible(c,t))
    assert compatible(c,t)
    if not all5:return (c,),(t,)
    return orbit(c,lambda c:ac(c,rr)),orbit(t,lambda t:at(t,rr))
   for a,b in zip(cf,chosen):extend(*align(a,b,True))
   for a,b in extra.items():extend(*align(a,b))
   for a,b in rest.items():
    bchosen=b[0] if canorb(a[0],b[0]) else b[1]
    ca,ta=align(a[0],bchosen);extend(ca,ta);extend(tuple(ac(c,pr) for c in ca),tuple(at(t,pr) for t in ta))
   assert len(M)==len(C)==len(set(M.values())) and all(compatible(c,t) for c,t in M.items())
   if all5: assert all(M[ac(c,rr)]==at(t,rr) for c,t in M.items())
   bad=sum(M[ac(c,pr)]!=at(t,pr) for c,t in M.items())
   print('  optimum reflected failures',bad)
   return M,bad
 raise Exception('no sharp assignment')

allmap={};globalmap={};badsum=0
for S in sorted(groups):
 if S!=tuple(sorted((-x)%5 for x in S)):continue
 if S in allmap:continue
 M,bad=solve(S)
 V=M
 for shift in range(5 if len(S)<5 else 1):
  S2=tuple(sorted((x+shift)%5 for x in S));assert S2 not in allmap
  allmap[S2]=True
  globalmap.update({(S2,c):t for c,t in V.items()});badsum+=bad
  V={ac(c,rr):at(t,rr) for c,t in V.items()}
assert len(allmap)==31
assert len(globalmap)==len(set(globalmap.values()))==2000
assert all(compatible(c,t) and S==tuple(j-10 for j in t if j>=10) for (S,c),t in globalmap.items())
def move(S,g):return tuple(sorted(g[x+10]-10 for x in S))
assert all(globalmap[move(S,rr),ac(c,rr)]==at(t,rr) for (S,c),t in globalmap.items())
assert sum(globalmap[move(S,pr),ac(c,pr)]!=at(t,pr) for (S,c),t in globalmap.items())==badsum==40
print('total minimum',badsum)
```

Output: total minimum 40, all 2,000 physical maps accepted. No external data are required.
