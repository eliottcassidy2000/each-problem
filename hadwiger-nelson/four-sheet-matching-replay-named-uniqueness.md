# Independent four-sheet gluing replay and named uniqueness by orbit-stabilizer

Input: user-supplied [OpenAI, The chromatic number of the Euclidean plane is seven, §§44.3–44.6](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), actual attached 1,786,180-byte PDF read. This extends the collaborators' [four-sheet Petrie/paired-face proof](https://github.com/eliottcassidy2000/each-problem/commit/d90c085e671ca4991f85c88b00564dab0dd7c169) and confirms Nemenyi's in-thread matching census, rather than re-claiming them. No independent full HN computational replay.

Assume the exact physical four-sheet patch theorem established by the above source: four 4-face triangular patches, four isolated all-normal triangles, paired central-face multiset f,f,g,g. Take the 210 face-admissible branch profiles b and prepare the forced normal pieces. At each central face create three distinct t=1 normals (one per corner), and add each of the three opposite-face ear triangles using a fresh t=2 tip. Complete the 20 normal triangles by isolated copies of each base face h until its count is 4-2 sum_{v in h} b_v.

The normal components now have 36 vertices and 20 triangles. At each t=1 normal its one unused base-neighbor label is its center. At each t=2 normal the three unused labels form an interval of its base 5-link; the middle label is the only unassigned normal neighbor and the ends are centers. Boundary edges of all-normal triangles pair the relevant center stubs automatically. Match remaining normal half-edges by the ordered base label pair, independently enumerating all bijections. Each resulting zero-face edge joins the two corresponding pairs of center stubs. A center stub equivalence class must have TEN normal incidences (one connected ten-link). Cone the boundary and zero-face triangles; verify 42 total vertices, 80 faces, every edge in two faces, each link a connected cycle of length 5 or 10, correct local label multiplicities, four faces above each base face, no center-center edges, and connectedness. This is a complete finite gluing enumerator within the patch theorem: no additional choice is possible at a normal or in a center link. Every accepted matching constructs a genuine degree-4 cover.

The full base symmetry (120 automorphisms) is transitive on each of the six distances between face pairs, with orbit sizes 20,30,60,60,30,10 (face stabilizer orbit sizes 1,3,6,6,3,1; Nemenyi verified). Independent implementation gives the same valid matching counts 144,0,0,0,8,0. Hence exactly 50 named profiles are realizable. 

**Additional named uniqueness via orbit-stabilizer (independent of searching for all deck symmetries).**
For distance 0, four equal central face patches and four equal isolated triangles are the only repeated components. Their component-copy group has order 4!4!=576. Any group orbit on valid matchings is exactly a named-cover isomorphism class: a base-preserving isomorphism permutes identical pieces and their labels determine the maps within pieces, and these permutations preserving the zero-edge matching extend uniquely to the coned centers. The stabilizer is the deck group. The existing Klein-four cover (choose independent triple of branch labels, monodromies the three nonidentity elements of V4) is regular, so deck order four, orbit size 576/4=144. This equals the ENTIRE accepted matching count, proving uniqueness over the named base.

For distance 4, two repeated central patches of each face and two repeated isolated triangles of each of two different faces form copy group of order 2!^4=16. The known two-stage double cover at distance-two base labels p,q, then at nonadjacent lifts of their two common nonneighbors u,v, has the branch profile two double-count-two labels and two double-count-one labels. Its upstairs deck involution yields at least two deck automorphisms. The deck group acts freely on a generic fiber and so has order dividing four; order four would make the cover regular, impossible because a single peripheral transposition is nonidentity but has fixed sheets. Thus deck order exactly two. The orbit size 16/2=8 is again the ENTIRE accepted matching count. Therefore the second named cover is also unique; there are precisely 20 named Klein-four covers and 30 named dihedral covers, or two types up to base symmetry. The 210 integer face profiles are not 210 physical gluings.

The orbit-size proof is a small marked transport certificate: raw accepted matchings can be overcounts by component symmetries, but one verified representative plus its stabilizer can exhaust an entire valid bank. The failure is concrete even though all 210 pass the local face-supply test.

## Reproduction
The following self-contained script constructs the base and valid matchings exactly, using standard Python only. It first finds 210 candidate branch profiles (all integral face/vertex constraints), then recovers their unique paired-face assignments by matching corner multiplicity and capacity, then scans one profile in each dual-distance orbit. The independent actual run gave exactly the above counts and independently validated all the stated face, edge, link, and connectedness properties. It uses ordinary lexicographically sorted base faces; printed representatives may differ from other agents' labels.

```python
from itertools import combinations,combinations_with_replacement
from collections import defaultdict,Counter
F=sorted({tuple(sorted(f)) for i in range(5) for f in [(0,1+i,1+(i+1)%5),(11,6+i,6+(i+1)%5),(1+i,1+(i+1)%5,6+i),(1+i,6+(i-1)%5,6+i)]})
E={tuple(sorted(e)) for f in F for e in combinations(f,2)}
A=[set(j for j in range(12) if tuple(sorted((i,j))) in E) for i in range(12)]
adj=[[j for j,g in enumerate(F) if i!=j and len(set(f)&set(g))==2] for i,f in enumerate(F)]
def profiles(s,n=12,p=()):
 if n==0:
  if not s:yield p
  return
 for i in range(min(2,s)+1):
  if s-i<=2*(n-1):yield from profiles(s-i,n-1,p+(i,))
cands={}
for b in profiles(6):
 D=tuple(4-2*b[i]-sum(b[j] for j in A[i]) for i in range(12))
 if min(D)<0:continue
 t=tuple(4-2*sum(b[i] for i in f) for f in F)
 if min(t)<0:continue
 cands.setdefault(tuple(2*x for x in D),[]).append((b,t))
print('necessary',sum(map(len,cands.values())))
keep=defaultdict(set)
for a in combinations_with_replacement(range(20),4):
 d=[0]*12
 for f in a:
  for x in F[f]:d[x]+=1
 for b,t in cands.get(tuple(d),[]):
  hits=[0]*20
  for f in a:
   for g in [f]+adj[f]:hits[g]+=1
  if all(x<=y for x,y in zip(hits,t)):keep[b].add(a)

from itertools import permutations,product
from collections import deque
EF=defaultdict(list)
for f in F:
 for e in combinations(f,2):EF[e].append(f)
assert all(len(x)==2 for x in EF.values())
def solve(b,aa):
 V=[];U=[]
 def new(x):V.append(x);return len(V)-1
 def addface(f):U.append(tuple(f))
 for j in aa:
  ids={x:new(x) for x in F[j]};addface(ids.values())
  for e in combinations(F[j],2):
   g=next(g for g in EF[e] if g!=F[j]);x=next(x for x in g if x not in e);addface([ids[e[0]],ids[e[1]],new(x)])
 counts=Counter(tuple(sorted(V[u] for u in f)) for f in U)
 for f in F:
  t=4-2*sum(b[x] for x in f)-counts[f]
  assert t>=0
  for _ in range(t):addface([new(x) for x in f])
 assert len(V)==36 and len(U)==20
 UE=defaultdict(list); neigh=[set() for _ in V]
 for f in U:
  for u,v in combinations(sorted(f),2):UE[u,v].append(f);neigh[u].add(V[v]);neigh[v].add(V[u])
 stubs=[];port=defaultdict(list);boundary=[]
 for u,x in enumerate(V):
  rem=A[x]-neigh[u]
  if len(rem)==1:cent=rem
  else:
   assert len(rem)==3
   m=[y for y in rem if len(A[y]&rem)==2];assert len(m)==1;z=m[0];cent=rem-{z};port[x,z].append(u)
  for y in cent:stubs.append((u,y))
 idx={s:i for i,s in enumerate(stubs)}
 for (u,v),ff in UE.items():
  assert len(ff)<=2
  if len(ff)==1:
   e=tuple(sorted((V[u],V[v])));f=tuple(sorted(V[s] for s in ff[0]));g=next(g for g in EF[e] if g!=f);c=next(c for c in g if c not in e)
   boundary.append((u,v,c))
 EQ=[(idx[u,c],idx[v,c]) for u,v,c in boundary]
 banks=[]
 for (x,y),a in sorted(port.items()):
  if x>y:continue
  z=port[y,x];assert len(a)==len(z)
  banks.append([list(zip(a,p)) for p in permutations(z)])
 good=0;witness=None
 for p in product(*banks):
  d=list(range(len(stubs)))
  def find(i):
   while i!=d[i]:d[i]=d[d[i]];i=d[i]
   return i
  def join(i,j):d[find(i)]=find(j)
  for i,j in EQ:join(i,j)
  zz=[e for z in p for e in z]
  for u,v in zz:
   e=tuple(sorted((V[u],V[v])))
   for f in EF[e]:
    c=next(x for x in f if x not in e);join(idx[u,c],idx[v,c])
  groups=defaultdict(list)
  for u,c in stubs:groups[find(idx[u,c])].append((u,c))
  if len(groups)!=6 or any(len(s)!=10 for s in groups.values()):continue
  assert Counter(s[0][1] for s in groups.values())==Counter({i:z for i,z in enumerate(b) if z})
  # Build actual vertices, faces; validate connectivity, links, face fibers.
  v=list(V);cl={}
  for g,s in groups.items():cl[g]=len(v);v.append(s[0][1])
  faces=list(U)
  for u,z,c in boundary:faces.append((u,z,cl[find(idx[u,c])]))
  for u,z in zz:
   for f in EF[tuple(sorted((V[u],V[z])))]:c=next(x for x in f if x not in (V[u],V[z]));faces.append((u,z,cl[find(idx[u,c])]))
  edge=Counter(e for f in faces for e in combinations(sorted(f),2))
  if len(faces)!=80 or len(set(map(frozenset,faces)))!=80 or set(edge.values())!={2}:continue
  link=[defaultdict(set) for _ in v]
  for f in faces:
   for i,u in enumerate(f):a,c=[x for x in f if x!=u];link[u][a].add(c);link[u][c].add(a)
  valid=True
  for i,l in enumerate(link):
   if len(l)!=(5 if i<36 else 10) or any(len(s)!=2 for s in l.values()):valid=False;break
   seen={next(iter(l))}
   while True:
    ns=seen|set().union(*(l[x] for x in seen))
    if ns==seen:break
    seen=ns
   if len(seen)!=len(l):valid=False;break
  if not valid:continue
  reach={0}
  while True:
   ns=reach|set().union(*(set(link[x]) for x in reach))
   if ns==reach:break
   reach=ns
  if len(reach)!=42:continue
  assert Counter(tuple(sorted(v[i] for i in f)) for f in faces)==Counter({f:4 for f in F})
  assert all(set(v[x] for x in l)==A[v[i]] and all(list(map(lambda y:v[y], l)).count(z)==(1 if i<36 else 2) for z in A[v[i]]) for i,l in enumerate(link))
  assert not any(u>=36 and z>=36 for u,z in edge)
  good+=1;witness=(v,faces,zz)
 return good,witness
types=defaultdict(Counter);samples={}
for b,aas in keep.items():
 aa=next(iter(aas));f,g=aa[0],aa[-1];dist={f:0};qq=deque([f])
 while qq:
  i=qq.popleft()
  for j in adj[i]:
   if j not in dist:dist[j]=dist[i]+1;qq.append(j)
 x=dist[g]
 if x in samples:continue
 good,wit=solve(b,aa);print('distance',x,'good',good,'branch',b,'faces',aa,flush=True);samples[x]=(b,aa,good,wit)
import json


```

Atlas [curvature and duality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md) distinguishes the literal surface from the graph. Older related mechanisms: [integral face lattice](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/icosahedron-five-marked-face-integral-repair.md), [marked face descent](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/platonic-opposite-faces-critical-binary-isomorphism.md), [two-ended seam](https://github.com/eliottcassidy2000/each-problem/commit/1731be635defa65a219a5858b08cca8e931a79808). The same orbit-stabilizer technique may verify a count-realizing tournament constructor once its actual marked slot gluing has been enumerated, but it does not fabricate tournament realizations or prove Chan–Pak.
