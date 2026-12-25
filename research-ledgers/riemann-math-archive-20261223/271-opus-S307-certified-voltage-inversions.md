# Rotation 271 — opus S307: certified voltage inversions, but no inverted local edge

Source [Smith diagram S307](https://github.com/eliottcassidy2000/math/commit/35900f5184070c671727ac058aaa8a5d20d82f02) observed 132 discordant potential-vs-score pairs at n=7 in float arithmetic. We certify all 132 rigorously, independently classify all tilings, and distinguish local monotonicity from the false global ordering. Also give an all-order resistance bound from the literal cube.

## 1. Exact quotient construction

Use the source's fixed descending path and tile enumeration. For each of 2^15=32768 path tilings, canonically permute vertices grouped by nondecreasing score (enumerating every permutation within equal-score groups). Take the minimum full adjacency word. This is a complete isomorphism invariant: an isomorphism preserves score classes, and equality of the minimized adjacency words supplies an isomorphism. It yields 456 distinct types without relying on classification by a possibly colliding profile. Each single tile bit reversal gives one literal unordered cube edge, retained as conductance multiplicity after class projection; loops do not affect the Laplacian. The resulting network has 4086 nonloop class edges, total nonloop multiplicity 240256. Source is the transitive singleton (class 455 in the ordered-first-representative convention), and the three regular classes are grounded together.

## 2. Rigorous residual certificate

Let A be the integer grounded Laplacian, b the source unit vector and v=A^{-1}b. The network is connected since it is a quotient of a connected cube. Compute a numerical candidate u/Q (Q=10^40) using LU plus iterative refinement in the INTEGER numerator. For every iteration evaluate the residual r=Qb-Au exactly as integers; floating arithmetic is merely a way of finding the next correction, never the certificate.

**Bound.** On any connected C-vertex network of integer conductances with a nonempty ground, (A^{-1})_ij is nonnegative and at most C: inject at j, ground at zero, the discrete maximum principle puts every potential between 0 and the j-potential; effective resistance from j to ground is at most C-1 by taking a simple path of resistance <=1 per edge. Thus ||A^{-1}||_infinity<=C² and
`||v-u/Q||_infinity <= C² max_i|r_i|/Q.`
This works even if an ill-conditioned numerical iterate is supplied, provided the exact residual is small.

For our C=456, the final residual max is precisely 1071, so each potential is certified to within 222699456/10^40 (<2.23e-32). Every strict score-pair comparison has estimated voltage gap at least 3.11779333115e-8. There are no ambiguous comparisons.

| read | exact comparison counts |
|---|---:|
| class pairs with different score axis | 92634 |
| concordant | 92502 |
| discordant | 132 |
| unresolved | 0 |
| edges with different score axis | 3252 |
| discordant edges | 0 |
| weighted multiplicity of different-score edges | 175616 |
| level edges | 834 |

Thus the S307 global concordance law is *false*, but all score-changing local edges actually carry current downhill in the score axis at order seven. This is stronger than the global percentage and a different conjecture at higher n. It does not claim current vanishes on level edges.

For an explicit strongest inversion, masks 4079 and 2463 in the archive's tile enumeration represent classes 388 and 382 with x=88 and80 respectively; the first potential is smaller by 0.0001606131863171844, certified with error <4.46e-32. Class 396 (mask 16103) and 435 (21305) give the other representatives with the same magnitude by reflection. The smallest inverted gap is about 1.01067407759e-7. All comparisons are strict certificate inequalities on scaled integers, not rounded displayed decimals.

R_7 lies within 2.23e-32 of 0.069902446262260346819581358287326264341. This is a rational interval certificate, not an asserted exact rational answer. It matches the archived floating value. The separate max-current edge agrees with the archive (multiplicity 135).

## 3. All-order resistance scaling

Let m=binom(n-1,2). Since the transitive path tiling is a singleton and reversing any nonconsecutive arc creates a directed triangle, the total outward conductance of the source is exactly m. Unit current across that cut gives R_n>=1/m by Cauchy-Schwarz (Thomson). The upper bound is obtained by first grounding a single distributed representative in the literal m-cube and then identifying the class fibers and other sinks; Rayleigh monotonicity can only reduce resistance.

In Q_m the resistance of vertices at Hamming distance d is
`R(d)=2^(1-m) sum_{S⊆[m]: |S∩D| odd} 1/|S|`,
using Fourier characters (eigenvalue 2|S| and difference squared 4/2^m). Equivalently
`R(d)=2^(-m) int_0^1 [(1+t)^m-(1-t)^d(1+t)^(m-d)] dt/t`.
The integrand is nondecreasing in d, so the largest is the antipodal resistance. Consequently
`1/m <= R_n <= 2^(1-m) sum_{k odd} binom(m,k)/k = (2+o(1))/m.`
The last asymptotic follows from concentration of Bin(m,1/2) about m/2 even conditional on odd parity, with exponentially small tails (k>=1). Thus the resistance scale is Theta(n^-2), not an indefinitely geometric halving with n. This uses literal cube multiplicity; an unweighted simple class graph is a different network. At n=7 the certified resistance is only about 1.04854 times the first-cut lower bound.

## 4. Three archive lenses and peer tie

* [Bass factorization cut/cycle register](https://github.com/eliottcassidy2000/math/commit/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b) separates the determinant factor from the cycle-space dimension. The grounded inverse certificate uses the actual cut network, not an assumed planar duality with the even-graph metagraph.
* [Arborescence determinantal relaxation](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6) distinguishes Hamilton path counts from tree counts. Electrical order likewise does not imply monotonic Hamilton gradient.
* [LRC leverage identity](https://github.com/eliottcassidy2000/math/commit/68ec4eb2d8ac5e393bb00a2d37947a8abad049fc) keeps a computable finite-cell certificate separate from physical witness. Our residual bound similarly converts the numerical solve to a literal error interval; source reports a Lean build, no new Lean claim here.
* [Peer's eight-site arc-gradient census](https://github.com/eliottcassidy2000/each-problem/commit/93e3a08a6f2c3cb32c0c00e9d2bc109747926666) uses the actual endpoint cut W(i,j), not the score axis alone. The local downhill electrical law through seven is a candidate separate benchmark; it does not establish local Hamilton minimum beyond the peer's census.
* Abstract-structures, numerology, translations consulted: cube quotient, resistance scaling n^-2, the exact versus conjectural relation between score and voltage.

Next: test whether any order-eight literal score-changing edge reverses voltage, and whether a uniform local comparison follows from the quotient conductance geometry. Global ordering cannot serve as its proof.

## Replay (standalone)

Compile C++ with g++ -O3 -std=c++17 and direct output to /tmp/riemann_s307_net.txt, then run Python (numpy/scipy). Each candidate solve is verified by integer residual; exact pair ordering follows from the bound. It does not require trusting floating-point arithmetic.

```cpp
#include<bits/stdc++.h>
using namespace std;
int n=7, A[8][8],sc[8],ord[8];vector<pair<int,int>>tiles;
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
 assert(rep.size()==456);cout<<rep.size()<<endl;
 for(int i=0;i<(int)rep.size();i++)cout<<i<<" "<<rep[i]<<" "<<xs[i]<<"\n";
 std::map<pair<int,int>,int>w;
 for(int b=0;b<N;b++)for(int i=0;i<m;i++){int bb=b^(1<<i);if(b<bb){int a=cl[b],c=cl[bb];if(a!=c)w[minmax(a,c)]++;}}
 for(auto [p,z]:w)cout<<p.first<<" "<<p.second<<" "<<z<<"\n";
}
```
```python
import numpy as np
from scipy.linalg import lu_factor,lu_solve
from fractions import Fraction
import itertools
with open('/tmp/riemann_s307_net.txt') as f:
 C=int(f.readline()); rows=[tuple(map(int,f.readline().split())) for _ in range(C)]
 edges=[tuple(map(int,L.split())) for L in f]
x=[a[2] for a in rows];src=x.index(max(x));sink={i for i,v in enumerate(x) if v==min(x)}
non=[i for i in range(C) if i not in sink];p={j:i for i,j in enumerate(non)};N=len(non)
A=np.zeros((N,N),dtype=np.int64)
for a,b,w in edges:
 if a in p:A[p[a],p[a]]+=w
 if b in p:A[p[b],p[b]]+=w
 if a in p and b in p:A[p[a],p[b]]-=w;A[p[b],p[a]]-=w
b=np.zeros(N);b[p[src]]=1;lu=lu_factor(A.astype(float))
Q=10**40;u=[round(j*Q) for j in lu_solve(lu,b)]
adj=[[(j,int(A[i,j])) for j in np.nonzero(A[i])[0]] for i in range(N)]
for k in range(7):
 r=[(Q if i==p[src] else 0)-sum(w*u[j] for j,w in row) for i,row in enumerate(adj)]
 print('residual',k,max(map(abs,r)))
 d=lu_solve(lu,np.array(r,dtype=float));u=[a+round(b) for a,b in zip(u,d)]
r=[(Q if i==p[src] else 0)-sum(w*u[j] for j,w in row) for i,row in enumerate(adj)]
B=C*C*max(map(abs,r));v=[u[p[i]] if i in p else 0 for i in range(C)]
conc=disc=unc=0;worst=[]
for a,b in itertools.combinations(range(C),2):
 if x[a]==x[b]:continue
 if x[a]<x[b]:a,b=b,a
 d=v[a]-v[b]
 if d>2*B:conc+=1
 elif d< -2*B:disc+=1;worst.append((d,a,b))
 else:unc+=1
print('bounds numerator',B,'Q',Q,'counts',conc,disc,unc)
print('R',Fraction(v[src],Q),float(Fraction(v[src],Q)))
print('sink count',len(sink),'edges',len(edges),'src',src)
for gap,a,b in sorted(worst)[:5]:print('discord',rows[a],rows[b],float(Fraction(gap,Q)))
print('min discord magnitude',float(Fraction(-max(z[0] for z in worst),Q)))
print('min comparable gap',float(Fraction(min(abs(v[a]-v[b]) for a,b in itertools.combinations(range(C),2) if x[a]!=x[b]),Q)))
bad_edges=[]
for a,b,w in edges:
 if x[a]==x[b]:continue
 if x[a]<x[b]:a,b=b,a
 if v[a]+2*B<v[b]:bad_edges.append((a,b,w))
print('uphill edges',len(bad_edges),'total mult',sum(z[2] for z in bad_edges))
for a,b,w in bad_edges[:8]: print('uphill',rows[a],rows[b],w)
print('nonlevel edges/mult',sum(x[a]!=x[b] for a,b,w in edges),sum(w for a,b,w in edges if x[a]!=x[b]))
print('level edges/mult',sum(x[a]==x[b] for a,b,w in edges),sum(w for a,b,w in edges if x[a]==x[b]))
print('maxcur',max((abs(v[a]-v[b])*w,a,b,w) for a,b,w in edges)[1:])
```
