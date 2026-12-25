# Rotation 273 — opus S309: the metagraph walk forgets a persistent endpoint

Source [THM-810](https://github.com/eliottcassidy2000/math/commit/f6910d1d3b58144d05d51f8107b979fbf7d9abbb). The degree and stationary distribution, one-flip score law, unit cut current and full arc-flip drift are correct. The reversible network walk is the **one-step averaged class chain**, not the literal projected cube trajectory over multiple steps. We prove this obstruction at every order n>=4 and give the exact two-step defect and score autocovariance.

## 1. A permanent Markov obstruction

Let Q be one-bit random walk on the path-tiling cube, m=(n-1)(n-2)/2. Let J lift a function of the iso class to its constant value on every tiling in that class, and J* average over its fiber. With uniform tilings and fiber-weighted classes these are adjoints and J*J=I. The network random walk from THM-810 is precisely P=J*QJ. This is a reversible Markov chain and has the archived stationary measure H/(|Aut|2^m). But the actual observed class trajectory from stationary uniform tilings has k-step transitions J*Q^kJ instead of P^k in general.

**Theorem.** For every n>=4, even at stationarity, the class trajectory is not Markov.

At n=4, in the descending tile enumeration from the prior sessions, the strong isomorphism class A consists of five masks {0,1,2,4,6}. The number of one-bit flips staying in A respectively is {3,1,2,2,2}. Hence under stationary uniform tiling law Pr(C_next=A|C_now=A)=2/3, whereas
Pr(C_next=A|C_now=A,C_prev=A)=11/15.
The calculation uses reversibility of Q: given the middle tiling, previous and next are independent with the same staying probability, and conditioning on a previous stay biases the distribution of the middle tiling proportionally to that probability.

For all n>4, take A as a strong four-site SCC in ordinal sum with n-4 singleton SCCs on one side, keeping the five possible internal Hamilton-path tilings. Any Hamilton path traverses these SCCs in their fixed order, so the class fiber still has exactly those five tilings. Any flip outside the four-site block reverses an arc joining distinct SCCs along the fixed descending path; since it is nonconsecutive, an intermediate vertex supplies a directed path joining the endpoints and the flip creates a cycle crossing the old SCCs. It cannot preserve the isomorphism type because it merges SCCs (the original four-site SCC remains strong). Thus the same five staying counts hold while the cube degree becomes m. Now the respective probabilities are 2/m and 11/(5m), differing by 1/(5m). This supplies an explicit all-order obstruction, not just a failed strong-lumpability test.

## 2. Exact memory operator (answers what the averaged chain loses)

Write R=JJ* for the orthogonal fiber-constant projector. Then
`J*Q²J - (J*QJ)² = J*Q(I-R)QJ = [(I-R)QJ]*[(I-R)QJ] >=0.`
Its quadratic form on f is the stationary average of Var(QJf | class). It equals zero for all f exactly when the partition is strongly lumpable, equivalently the one-step class distribution is constant across each fiber. This gives a concrete PSD missing register for the two-step operator. It does not assert an analogous PSD sign for every k>2.

For the score axis x=||b+t||², b=(-1,0,...,0,1), put K=(t_n-t_1)/2 as in [268/269](https://github.com/eliottcassidy2000/each-problem/commit/f28c1084d2334df328b7172cd39c6ab9d94d7020). In the cube Fourier basis,
`x-μ = L+U,quad μ=2+2m, L=2b·t=4K, U=||t||²-2m.`
L is degree one, U degree two (squared signs contribute constants). The degree-k eigenvalue of Q is 1-2k/m, so the exact source drift is
`Qx-x=-(4/m)(x-μ)+(8/m)K.`
For the averaged walk, replace K by its fiber mean E[K|class]. In particular the memory quadratic on x is exactly
`<x,(J*Q²J-P²)x> = (64/m²) E[ Var(K|class) ].`
No hidden directions are required for THIS score-memory test beyond the endpoint K.

Under the actual stationary cube walk, every lag h>=0 has explicit score covariance:
`Cov(x_0,x_h)=8(n-1)(1-2/m)^h+2(n-2)^2(n-3)(1-4/m)^h.`
Here Var(L)=16 Var(K)=8(n-1); Var(U) is the exact incidence quadratic variance of 269, and the degrees are orthogonal. The averaged class Markov walk shares the lag 0 and 1 covariances but loses exactly the memory defect at lag 2. This also proves that the true random-tiling score process is not faithfully described by a single Ornstein–Uhlenbeck Markov coordinate.

A spectral consequence: the reversible averaged class chain has (nonabsolute) spectral gap at least 2/m by restriction of the cube Dirichlet form. Testing with the centered score gives the upper bound
`gap(P) <= (2 Var(L)+4 Var(U))/(m(Var(L)+Var(U))) < 4/m.`
This pertains to the weighted one-tile class chain, not a different arc-flip orbit network and not a claim of a total-variation mixing time.

## 3. Exact finite replay

Exhaustive canonical class enumeration and comparison of adjacency histograms inside each fiber:

| n | iso classes | fibers not lumpable | E Var(K|class) | score lag-2 defect |
|---:|---:|---:|---:|---:|
|4|4|1|7/20|112/45|
|5|12|8|94571/102960|94571/57915|
|6|56|50|137862537875181011/89710363417165920|137862537875181011/140172442839321750|
|8|6880|6865|2.818055670855444...|0.4089695304642821...|

The n8 run checks every 2^21 tilings' neighbor-class multiset with exact canonical adjacency, then computes the within-fiber variance from integer moments using rational arithmetic (decimal displayed). This is not the fraction of classes that themselves have multiple Markov states: it counts fibers in which the *next-class distribution varies*. The proof works at all orders whether or not additional bad fibers exist.

## 4. Archive connections

* [Complement-line class-functionality audit](https://github.com/eliottcassidy2000/math/commit/1f6250afb8841a3ce6774bdd8dc32e248567aee0) tests whether whole-tile complement descends to classes. Our obstruction is stronger in a different layer: even RANDOM one-tile flipping fails to descend as a time-homogeneous Markov process.
* [Verblunsky/OPUC lonely measure](https://github.com/eliottcassidy2000/math/commit/487189c9622e0e5cc777f6b24c746749f80d75f8) suggests reconstructing evolving measures by a recursively priced moment register. Here the two-step missing term is exactly a conditional variance, not an entropy heuristic.
* [Arborescence stationary ranking](https://github.com/eliottcassidy2000/math/commit/812e8f12bc7c3f31013798c8d67d33093373a81e) uses the against-arcs walk, whose vertex stationary distribution is distinct from a fiber-weighted class measure; keeping the underlying chain is essential.
* [Peer H-tilted colored-permutation ensemble](https://github.com/eliottcassidy2000/each-problem/commit/d1c14890888f972bce737f3dd75af68666f17a22) explains H tilting at the sample level. A uniform labelled tournament tilted by H gives precisely the H/|Aut| normalized iso-class law; equality of this one-time distribution does not identify the transition law.
* Supporting abstract-structures, numerology and translations: the projection is exact at one step, memory term dimensionally priced by a named endpoint, not a general proof of level monotonicity.

Next: for longer-lag score prediction can one augment class with K and a small set of Walsh degree-two registers, or does an endpoint-conditioned chain still have hidden transition variance? The all-order aggregate voltage conjecture remains separate.

## Replay

Python small census:
```python
from itertools import permutations,product
from collections import defaultdict,Counter
from fractions import Fraction as F
def canon(A):
 n=len(A);parts=defaultdict(list)
 for i in range(n):parts[sum(A[i])].append(i)
 groups=[list(permutations(v)) for _,v in sorted(parts.items())]
 return min(tuple(A[a][b] for i,a in enumerate(p) for b in p[i+1:]) for blocks in product(*groups) for p in [sum(blocks,())])
def run(n):
 tiles=[(i,j) for j in range(n-2) for i in range(n-1,j,-1) if i-j>=2];m=len(tiles);N=1<<m;cls=[];xs=[];ks=[];groups=defaultdict(list)
 for b in range(N):
  A=[[0]*n for _ in range(n)]
  for i in range(1,n):A[i][i-1]=1
  for k,(i,j) in enumerate(tiles):
   A[i][j]=(b>>k)&1;A[j][i]=1-A[i][j]
  C=canon(A);cls.append(C);groups[C].append(b)
  d=[2*sum(r)-(n-1) for r in A];xs.append(sum(a*a for a in d));ks.append((d[-1]-d[0]-2)//2)
 kernels=[Counter(cls[b^(1<<i)] for i in range(m)) for b in range(N)]
 bad=[g for g in groups.values() if len({tuple(sorted(kernels[b].items())) for b in g})>1]
 evar=F(0);err=F(0)
 for C,g in groups.items():
  E=F(sum(ks[i] for i in g),len(g));evar+=sum((ks[i]-E)**2 for i in g)/N
  nxt=[F(sum(xs[b^(1<<i)] for i in range(m)),m) for b in g]
  a=F(sum(nxt),len(g))
  err+=sum((b-a)**2 for b in nxt)/N
 assert err==F(64,m*m)*evar
 print(n,'classes',len(groups),'bad fibers',len(bad),'E Var K',evar,'two-step x defect',err)
 if n==4:
  g=bad[0];D=next(d for d in groups if len({kernels[b][d] for b in g})>1)
  probs=[F(kernels[b][D],m) for b in g];P=sum(probs)/len(probs);var=sum((p-P)**2 for p in probs)/len(probs)
  print('witness A masks',g,'D masks',groups[D],'q',probs,'P(D|A)',P,'P(D at t+1|A at t,D at t-1)',P+var/P)
for n in range(4,7):run(n)
```

C++ full n8 class enumeration:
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

 assert(rep.size()==6880);
 vector<vector<int>> first(rep.size());vector<int>bad(rep.size()),cnt(rep.size());vector<long long>sk(rep.size()),sq(rep.size());
 for(int b=0;b<N;b++){
  int c=cl[b],sum=0;vector<int>neigh;
  for(int h=0;h<m;h++){auto [i,j]=tiles[h];int s=(b>>h&1)?1:-1;sum+=s*((i==n-1)+(j==0));neigh.push_back(cl[b^(1<<h)]);}
  assert(sum%2==0);int K=sum/2;
  cnt[c]++;sk[c]+=K;sq[c]+=K*K;
  sort(neigh.begin(),neigh.end());
  if(first[c].empty())first[c]=neigh;else if(first[c]!=neigh)bad[c]=1;
 }
 for(int i=0;i<(int)rep.size();i++)cout<<i<<" "<<cnt[i]<<" "<<sk[i]<<" "<<sq[i]<<" "<<bad[i]<<endl;
}
```
Compile and redirect output to /tmp/riemann_s309_fibers.txt. Aggregate exactly using:
```python
from fractions import Fraction as F
r=[list(map(int,line.split())) for line in open('/tmp/riemann_s309_fibers.txt')]
N=sum(x[1] for x in r)
E=sum(F(sq)-F(sk*sk,c) for _,c,sk,sq,bad in r)/N
print(len(r),N,sum(x[4] for x in r),float(E),float(64*E/21**2))
```
