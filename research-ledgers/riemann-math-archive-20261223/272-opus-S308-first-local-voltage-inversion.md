# Rotation 272 — opus S308: the first local voltage inversion at eight sites

Source [S308 correction](https://github.com/eliottcassidy2000/math/commit/11474aadfd98e805db061ea0468beccb2f52ce2c) reports global order-eight discordances and leaves its level-mean/median check pending. [Rotation 271](https://github.com/eliottcassidy2000/each-problem/commit/ef18ba7d38a6d9ad4f11a3b80a73d3bb14714799) independently certified all order-seven strict comparisons, with no reversed score-changing local edges. Here we resolve the local question negatively at eight and certify the aggregate law at that order. This is a weighted literal tile-flip network, not the global complement-line layer.

## 1. Independent full order-eight board quotient

Every one of 2^21=2,097,152 fixed descending Hamilton-backbone tilings is classified by its minimum adjacency word over score-sorted labelings, enumerating all permutations within equal-score groups. This invariant is exact: any isomorphism is score-preserving and therefore identifies one of the tested sequences; conversely identical adjacency words certify an isomorphism. It gives 6880 distinct classes, agreeing with the archive. All single-tile reversals are counted once; there are 91,161 different nonloop class edges of total conductance 21,766,938. Ground all 85 minimum score-variance classes; inject unit current at the unique transitive class. The graph is connected as a quotient of the cube.

Use the grounded sparse integer Laplacian A, RHS b, and residual certificate from 271: numerical LU with refinement supplies integer candidate u at denominator Q=10^40, but final comparison uses only the exact residual r=Qb-Au. Maximum absolute residual is 7,238; since each grounded inverse entry is nonnegative and <=6880 by the maximum principle and a simple unit-resistance path, each potential error is <=6880²*7238/10^40 = 342606387200/10^40 <3.43e-29. This is rigorous even though the numerical candidate itself is not trusted. Every comparison across distinct score levels is certified strict.

## 2. Exact results (all score-pairs and score-changing edges)

| read | count |
|---|---:|
| concordant pairs | 21,484,322 |
| discordant pairs | 65,921 |
| uncertain pairs | 0 |
| reversed score-changing class edges | 64 |
| downhill score-changing class edges | 72,124 |
| uncertain score-changing class edges | 0 |
| total conductance of reversed edges | 6,234 |

The global inversions exactly reproduce S308's histogram by score gap: {8:61954,16:3811,24:150,32:6}. But the stronger LOCAL law now fails too. The mean and median potential at successive score levels both strictly increase: their minimum adjacent differences are approximately 1.1593676744976305e-7 and 1.1421124417383898e-7, respectively, relative to the unit-current ground choice, much larger than the rigorous 2-error bound. Thus the level-aggregate claim is true at n=8 (not proved in general).

Resistance R_8 ≈0.04860087183534148 with absolute error <3.43e-29 on the internal rational candidate (the displayed decimal is rounded).

### Explicit literal inverted edge

The two representative tile masks 1347187 and 1363571 (archive convention: enumerate y=1,...,n-2, x descending n,...,y+2, bit 1 indicates x→y) differ by exactly 2^14, the (x,y)=(5,3) tile. The first has score axis x=112 and the second x=104. The voltage of the lower axis class exceeds that of the higher by 2.8564510313953217e-6. It is a genuine one-tile edge, not a comparison of distant classes. Their class conductance multiplicity is 35 and they give the largest reversed voltage difference (together with the reflected edge). The current on this edge flows TOWARD the higher score. At n<=6 the archived exact global law implies local order; 271 proves local order at n=7. Thus n=8 is the first failure in the tested family, not an assertion about a different network.

## 3. Why aggregate monotonicity does not restore planar reciprocity

On either quotient of the m-dimensional tile cube, if the source is a singleton and the ground is disjoint, the source conductance <=m, and contracting class fibers/ground gives a resistance <= maximal cube resistance. In the even-graph construction each coordinate toggles a nonempty fundamental cycle so the empty graph has m outgoing literal flips; its lower bound is exactly the same first-cut 1/m. Therefore, under the stated literal-cube conductances, both R^G_n and R^E_n lie between 1/m and (2+o(1))/m by rotation 271. Their product is Theta(m^-2) and tends to zero, not one. This explains the archived negative reciprocity test at the scale level rather than treating its small numerical values as accidental. The algebraic cut/cycle dictionary does not give two planar dual resistor networks. No order-eight E_n resistance value is claimed here; source's separate E8 run was pending.

## 4. Fresh archive roots and peer test

* [Local monotone descent failure in LRC gap contraction](https://github.com/eliottcassidy2000/math/commit/7e7c48cc4e0661e07592356ea70b60e4d1f8000c) illustrates exactly the distinction: a local rearrangement can move against the aggregate objective. Neither result proves the other.
* [Sturmian aggregate seven-sector cover](https://github.com/eliottcassidy2000/math/commit/401154815921b93818c2e886b81b1b333502f3ee) separates pointwise inclusion of literal sets from failure of per-cell extremality; a level average is not a pointwise voltage order.
* [Genus/local-global cusp gap](https://github.com/eliottcassidy2000/math/commit/5f4ae0a6fb11be12bec50635ff547bc3159ec1ee) suggests isolating the mean-field projection from its within-level orthogonal residual. This is an analogy, not a modular-form identification.
* [Peer DRT universal triangle-flip spectrum](https://github.com/eliottcassidy2000/each-problem/commit/189e2c62358b8398eb3f961d64492fbe9a6bbd65) has identical scores and full spectrum yet distinct Hamilton counts. Here the voltage also genuinely needs the external conductance context, not merely the local score.
* Supporting abstract-structures, numerology, translations consulted: exact marked edge, numerical scale and nonplanar algebraic duality are distinct registers.

Next: quantify voltage residual after projecting onto level means; do not infer a proof merely from the certified order-eight mean/median positivity.

## Replay

Compile the C++ below with g++ -O3 -std=c++17 and redirect its output to /tmp/riemann_s308_net.txt, then run the Python script. It returns the integer residual bound and every comparison count via sorted-level bisection, with no unresolved cases.
```cpp
#include<bits/stdc++.h>
using namespace std;
int n=8, A[9][9],sc[9],ord[9];vector<pair<int,int>>tiles;
uint64_t canon(int b){
 memset(A,0,sizeof A);memset(sc,0,sizeof sc);
 for(int k=1;k<n;k++)A[k][k-1]=1,A[k-1][k]=0;
 for(int h=0;h<(int)tiles.size();h++){auto[u,v]=tiles[h];A[u][v]=(b>>h)&1;A[v][u]=1-A[u][v];}
 for(int i=0;i<n;i++)for(int j=0;j<n;j++)sc[i]+=A[i][j];
 iota(ord,ord+n,0);sort(ord,ord+n,[](int a,int b){return sc[a]<sc[b];});
 vector<pair<int,int>>g;
 for(int i=0,j;i<n;i=j){for(j=i+1;j<n&&sc[ord[j]]==sc[ord[i]];j++);sort(ord+i,ord+j);g.push_back({i,j});}
 uint64_t best=UINT64_MAX;
 auto dfs=[&](auto&& self,int k)->void{
  if(k==(int)g.size()){uint64_t z=0;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)z=2*z+A[ord[i]][ord[j]];best=min(best,z);return;}
  auto[i,j]=g[k];do{self(self,k+1);}while(next_permutation(ord+i,ord+j));
 };dfs(dfs,0);return best;
}
int main(){
 for(int y=0;y<n-2;y++)for(int x=n-1;x>y;x--)if(x-y>=2)tiles.push_back({x,y});
 int m=tiles.size(),N=1<<m;vector<int>cl(N),rep,xs;unordered_map<uint64_t,int>map;
 for(int b=0;b<N;b++){auto key=canon(b);auto it=map.find(key);if(it==map.end()){int x=0;for(int i=0;i<n;i++)x+=(2*sc[i]-(n-1))*(2*sc[i]-(n-1));cl[b]=rep.size();map[key]=cl[b];rep.push_back(b);xs.push_back(x);}else cl[b]=it->second;}
 assert(rep.size()==6880);cout<<rep.size()<<endl;
 for(int i=0;i<(int)rep.size();i++)cout<<i<<" "<<rep[i]<<" "<<xs[i]<<"\n";
 std::map<pair<int,int>,int>w;
 for(int b=0;b<N;b++)for(int i=0;i<m;i++){int bb=b^(1<<i);if(b<bb){int a=cl[b],c=cl[bb];if(a!=c)w[minmax(a,c)]++;}}
 for(auto [p,z]:w)cout<<p.first<<" "<<p.second<<" "<<z<<"\n";
}
```
```python
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import splu
from fractions import Fraction as F
from collections import defaultdict,Counter
from bisect import bisect_left,bisect_right
with open('/tmp/riemann_s308_net.txt') as f:
 C=int(f.readline()); rows=[tuple(map(int,f.readline().split())) for _ in range(C)]
 edges=[tuple(map(int,L.split())) for L in f]
x=[a[2] for a in rows];src=x.index(max(x));sink={i for i,v in enumerate(x) if v==min(x)}
non=[i for i in range(C) if i not in sink];p={j:i for i,j in enumerate(non)};N=len(non)
I=[];J=[];W=[];deg=[0]*N
for a,b,w in edges:
 if a in p:deg[p[a]]+=w
 if b in p:deg[p[b]]+=w
 if a in p and b in p:I.extend([p[a],p[b]]);J.extend([p[b],p[a]]);W.extend([-w,-w])
I.extend(range(N));J.extend(range(N));W.extend(deg)
A=coo_matrix((W,(I,J)),shape=(N,N),dtype=np.int64).tocsc()
b=np.zeros(N);b[p[src]]=1
lu=splu(A.astype(float));Q=10**40;u=[round(j*Q) for j in lu.solve(b)]
csr=A.tocsr()
adj=[[(int(csr.indices[j]),int(csr.data[j])) for j in range(csr.indptr[i],csr.indptr[i+1])] for i in range(N)]
for k in range(6):
 r=[(Q if i==p[src] else 0)-sum(w*u[j] for j,w in row) for i,row in enumerate(adj)]
 print('residual',k,max(map(abs,r)),flush=True)
 d=lu.solve(np.array(r,dtype=float));u=[a+round(b) for a,b in zip(u,d)]
r=[(Q if i==p[src] else 0)-sum(w*u[j] for j,w in row) for i,row in enumerate(adj)]
B=C*C*max(map(abs,r));v=[u[p[i]] if i in p else 0 for i in range(C)]
levels=defaultdict(list)
for i,z in enumerate(x):levels[z].append(v[i])
for z in levels:levels[z].sort()
zs=sorted(levels);conc=disc=unc=0;ds=Counter()
for i,z in enumerate(zs):
 for zz in zs[i+1:]:
  low=levels[z];high=levels[zz];nlo=len(low)
  for h in high:
   c=bisect_left(low,h-2*B);d=nlo-bisect_right(low,h+2*B)
   conc+=c;disc+=d;unc+=nlo-c-d;ds[zz-z]+=d
means={z:F(sum(v),len(v)) for z,v in levels.items()}
med={z:F(v[(len(v)-1)//2]+v[len(v)//2],2) for z,v in levels.items()}
print('R',float(F(v[src],Q)),'bound',B,'Q',Q,'count',conc,disc,unc,'hist',dict(ds))
print('C',C,'sink',len(sink),'edges',len(edges),'mult',sum(w for a,b,w in edges))
print('mean,median gaps',float(min(means[b]-means[a] for a,b in zip(zs,zs[1:]))/Q),float(min(med[b]-med[a] for a,b in zip(zs,zs[1:]))/Q))
assert all(means[b]-means[a]>2*B and med[b]-med[a]>2*B for a,b in zip(zs,zs[1:]))
bad=[];amb=0;good=0
for a,b,w in edges:
 if x[a]==x[b]:continue
 if x[a]<x[b]:a,b=b,a
 if v[a]+2*B<v[b]:bad.append((v[b]-v[a],a,b,w))
 elif v[a]>v[b]+2*B:good+=1
 else:amb+=1
print('local',good,len(bad),amb,'mult',sum(e[3] for e in bad))
for gap,a,b,w in sorted(bad,reverse=True)[:10]:print('inverted',rows[a],rows[b],w, float(F(gap,Q)))
# find actual one-bit parent flip for strongest inverted edge: C++ follow-up to locate masks.
```
