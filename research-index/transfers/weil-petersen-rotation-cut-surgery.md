# Rotation-equivariant cut surgery; exact affine symmetry defect
Use Petersen on two 5-cycles of steps 1 and 2 and the 5 matched spokes. Code C=(S,r,i,j), nonempty spoke set S, r∈S, i and j one deleted edge of each rail. A tree is compatible iff it uses precisely S and avoids both cut edges. Let C5 act on slots by translation; D10 also permit inversion; AGL1(5) acts by all affine maps with rail exchange for multipliers ±2. For each group, enumerate the 2000 trees and 2000 codes into orbits. A compatible equivariant orbit bijection exists between orbit reps C,T precisely if some representative T' of T's orbit avoids the two cuts, has same selected S, and has exactly the stabilizer subgroup of C. Then send gC to gT'. This is well-defined and equivariant by stabilizer equality, and compatibility is invariant under the group. Thus bipartite matching of such orbit pairs gives the maximum feasible matching (per orbit size separately).

Exact results: C5 has 400 size-five orbits on both sides and the compatible orbit graph has a perfect matching, so there is a FULL rotation-equivariant cut-preserving bijection. For D10 the codes have 198 size-ten and 4 size-five orbits, trees 194 size-ten and 12 size-five. Thus at most 194·10+4·5=1960 points match. The compatible matching attains 1960. For AGL1(5) the codes have 99 size20, one size10, two size5; trees have 97 size20, five size10, two size5. Same exact upper bound 1960, attained. Thus exactly 40 points must sacrifice full dihedral or affine equivariance for these particular rail-cut codes; no sacrificed translation equivariance is necessary. This is distinct from the earlier S4 Cayley pair action 52-point deficit, which has a different code carrier. A finite rotation-orbit matching is still not a uniform matching-free local surgery.


## Standalone exact replay
```python
import itertools,collections
from math import prod
E=[(i,(i+1)%5) for i in range(5)]+[(5+i,5+(i+2)%5) for i in range(5)]+[(i,5+i) for i in range(5)]
E=[tuple(sorted(e)) for e in E]; eid={e:i for i,e in enumerate(E)}; trees=[]
for comb in itertools.combinations(range(15),9):
 P=list(range(10))
 def root(x):
  while P[x]!=x:x=P[x]
  return x
 ok=True
 for j in comb:
  a,b=map(root,E[j]);
  if a==b:ok=False;break
  P[a]=b
 if ok:trees.append(sum(1<<i for i in comb))
codes=[(S,r,i,j) for S in range(1,32) for r in range(5) if S>>r&1 for i in range(5) for j in range(5,10)]
for aa in [(1,), (1,4),(1,2,3,4)]:
 maps=[]
 for a in aa:
  for b in range(5):
   swap=a in (2,3); p=[5*((i//5)^swap)+(a*(i%5)+b)%5 for i in range(10)]; ep=[eid[tuple(sorted((p[u],p[v])))] for u,v in E]; maps.append((p,ep))
 def mt(T,g):return sum(1<<j for i,j in enumerate(g[1]) if T>>i&1)
 def mc(C,g):
  S,r,i,j=C; p,ep=g; S2=sum(1<<(p[k]%5) for k in range(5) if S>>k&1); i,j=sorted((ep[i],ep[j]));return S2,p[r]%5,i,j
 def orbs(X,act):
  unused=set(X);O=[]
  while unused:
   x=min(unused); orb={act(x,g) for g in maps};unused-=orb;O.append((x,orb,tuple(i for i,g in enumerate(maps) if act(x,g)==x)))
  return O
 A=orbs(codes,mc);B=orbs(trees,mt);print(aa,'orbits',collections.Counter(len(o) for _,o,_ in A),collections.Counter(len(o) for _,o,_ in B))
 adj=[]
 for C,O,stab in A:
  S,r,i,j=C; l=[]
  for k,(T,Q,st) in enumerate(B):
   if len(Q)!=len(O):continue
   if any((T>>10==S and not(T>>i&1) and not(T>>j&1) and tuple(h for h,g in enumerate(maps) if mt(T,g)==T)==stab) for T in Q):l.append(k)
  adj.append(l)
 match={}
 def dfs(i,seen):
  for k in adj[i]:
   if k in seen:continue
   seen.add(k)
   if k not in match or dfs(match[k],seen):match[k]=i;return True
  return False
 for i in range(len(A)):dfs(i,set())
 print('matched',sum(len(A[i][1]) for i in match.values()),'unmatched',[(A[i][0],len(A[i][1]),len(adj[i])) for i in range(len(A)) if i not in match.values()][:10])

```
