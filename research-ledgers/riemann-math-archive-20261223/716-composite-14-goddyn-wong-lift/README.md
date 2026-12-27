# Transfer 716: composite-14 Goddyn–Wong lift orbit, all primes p>182

Source: [S128c88 acceptance test](https://github.com/eliottcassidy2000/math/commit/d8c532895280bfceeca3111016d819a6f6ae507b). The source actually enumerated 1,280, 25,711 and 260,568 minimal normalized covers at p=43,61,71, and found capacity/run cuts only 1.00,1.03,1.06 times better in node count than MRV. Therefore the new test concerns **lift-level attrition**, not the claim that level-one improperness has an AP classification. In particular it targets the second tight family explicitly listed in the original source.

**Theorem.** Let V=(1,2,...,11,13,24), p a prime >182. Every integer tuple w with w_i congruent to V_i modulo p is (13,p,14)-proper in the sense of [Sungkawichai–Trakulthongchai, Definition 2.1](https://arxiv.org/html/2604.23906v1). The same holds under unit scaling, independent signs and permutation of the residue tuple. This removes the entire Goddyn–Wong residue orbit, in addition to the AP orbit handled in [transfer 715](https://github.com/eliottcassidy2000/each-problem/commit/0316f0e00b77b3358322c03f03014512bf2c4596). Neither theorem exhausts I(13,p,1).

## Proof as a finite integer certificate

Write b_i=w_i mod2 and a_i=w_i mod7. If either register has fewer than two nonzero entries, the gcd clause makes the tuple proper. Otherwise CRT lets witness phases be written independently as

    V_i r/p + epsilon b_i/2 + s a_i/7  (mod 1),

where r runs through Z/p, epsilon through {0,1}, s through F7. All the distances must be at least 1/14. This is the same literal phase bank as transfer 715; the integer velocity vector changes, not the test.

First take epsilon=1 and s=0. For each of the 8,178 nondegenerate parity masks, intersect the thirteen banks

    [(14j+1-7b_i)/(14V_i), (14j+13-7b_i)/(14V_i)].

The endpoints are on Q=14*lcm(V)=5,045,040. The maximal interval length is positive for every mask except **3413**, the aligned word b_i=V_i mod2 (least significant bit at V_1). The least positive maximal interval length is **1/245**. For p>=245 this ensures an r/p witness, and for 182<p<245 the exact integer grid check leaves just (p,b)=(193,7341), besides the aligned mask. This is stronger parity attrition for GW than for AP (four exceptional pairs there).

The persistent mask combines epsilon and r into the full 2p time grid u/(2p). For s=1,...,6 the bad-label word at a fixed time has exactly one F7 label per coordinate in each open cell (the seven phases tile the circle by open bad arcs of length 1/7, with endpoints distinguished). If a tuple has no witness in a cell then its mod7 word agrees with the bad-label word in at least one coordinate. Normalize the first nonzero entry to 1, using the F7 scalar action that permutes s.

Keep cells strictly wider than 1/366; for p>182 each contains a point of the physical 2p grid, because the smallest prime is 191. There are **120 cells, 343 distinct clauses**. Branch exhaustively on the thirteen digits. The number of still-uncovered clauses cannot exceed the sum of the largest single-label coverage among each remaining coordinate. This exact capacity inequality costs 3,681,038 visited nodes, 3,155,110 capacity prunes, leaving **55 normalized words**.

Intersect the full safe interval banks for all six s for each remaining word. Exactly one has maximal length zero:

    (1,2,3,4,5,6,0,1,2,3,4,6,3) = V mod7.

Its aligned parity and a=V mod7 give a unit-time witness directly: at r=0, epsilon=1, s=1, the phase is 9V_i/14; all V_i are nonmultiples of 14. Equivalently the merged grid u=p (tau=1/2) is a witness. Every other survivor has an interval of width at least **1/245**, larger than 1/(2p) for all target primes. Finally the exceptional (193,7341) is checked by the exact unmerged physical grid of (epsilon,r,s): 1,130 distinct clauses, 917,109 visited nodes, no survivor. Independent literal aligned test at p=191: 1,028 clauses, 1,197,116 visited nodes, no survivor. This completes the claimed orbit, with a fixed continuum bank plus one physical exceptional case.

The AP and GW tuple share a tight real max but their exact lift attrition differs: 103 vs 55 wide-bank survivors, 4 vs 1 finite parity exceptions, 5/1848 vs 1/245 minimum positive width. The width statistic is a certificate of grid transfer, not a measure of generic level-one abundance.

## Cross-archive lenses

* [S13 blend codec](https://github.com/eliottcassidy2000/math/commit/ae289ae7b4f1ce15899b1e315f7d54ae9d718a33): the decoder uses the actual causal context rather than a costly extra classification map. Here the parity atlas is derived from the named velocity tuple, not a guessed cover family. Can a similar context-conditioned elimination select a smaller wide bank automatically?
* [S197 self-converse backbone](https://github.com/eliottcassidy2000/math/commit/76613231b66a6c262d7e6687ee683c6ac67b3c4d): the corrected blue-only parity skeleton and full flip graph differ; the quotient only works for the appropriate transitions. Here combining the two parity phases is legal only for the aligned mask. Can nonaligned masks with a large matching subskeleton use a partial phase merge?
* [S373 endpoint protection cycles](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59879-L59887): prior speed-first disproof searches exposed higher-denominator leaks; the endpoint-first method suggests searching physical safe cells first. Wide-cell clauses are exactly that reversal of the search order.
* Peer [carry-weighted Collatz window bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798394798477559) likewise chooses physically admissible windows before counting. Analogy: counting abstract windows or phases without verifying the actual time/height can manufacture a false certificate. Our width threshold is an exact grid-presence condition, not a Brownian approximation or a Collatz theorem.

Supporting repo searches CRT lift (abstract-structures), 1848 (numerology), Goddyn Wong (translations) had no indexed matches. Research question next: can the wide bank eliminate broad one-defect families without enumerating the 191-level cover sea? The result does not certify LRC(14) or the full ×7 lift census.

## Replay: C++ exact Hamming clause bank
Compile with g++ -O3 -std=c++17 -march=native and run first. Then run Python below. The bitset pruning is necessary-only; all non-pruned branches are explored. Both programs use exact integer arithmetic.

```cpp
#include <bits/stdc++.h>
using namespace std;
using U=unsigned long long;const int K=13,L=7,W=64;
struct Mask{array<U,W>a{};};
Mask bank[K][L];int M,nb;long long nodes=0,prunes=0,leaves=0,survivors=0;int choices[K];ofstream fout;
int pop(const Mask&m){int n=0;for(int j=0;j<nb;j++)n+=__builtin_popcountll(m.a[j]);return n;}
int common(const Mask&m,const Mask&b){int n=0;for(int j=0;j<nb;j++)n+=__builtin_popcountll(m.a[j]&b.a[j]);return n;}
Mask sub(const Mask&m,const Mask&b){Mask z;for(int j=0;j<nb;j++)z.a[j]=m.a[j]&~b.a[j];return z;}
void dfs(Mask m,int d,int nz){
 ++nodes;int u=pop(m);
 if(nz+K-d<2)return;
 if(d==K){
   if(!u){++survivors;if(fout.is_open()){for(int i=0;i<K;i++)fout<<choices[i];fout<<"\n";}}
   else ++leaves;return;
 }
 int cap=0;
 for(int i=d;i<K;i++){int mx=0;for(int w=0;w<L;w++)mx=max(mx,common(m,bank[i][w]));cap+=mx;}
 if(cap<u){++prunes;return;}
 for(int w=0;w<(nz?L:2);w++){choices[d]=w;dfs(sub(m,bank[d][w]),d+1,nz+(w!=0));}
}
void run(const set<array<int,K>>&words){
 M=words.size();nb=(M+63)/64;assert(nb<=W);int j=0;
 memset(bank,0,sizeof(bank));nodes=prunes=leaves=survivors=0;
 for(auto word:words){for(int i=0;i<K;i++)if(word[i]>=0)bank[i][word[i]].a[j/64]|=U(1)<<(j%64);j++;}
 Mask m;for(int i=0;i<M;i++)m.a[i/64]|=U(1)<<(i%64);
 dfs(m,0,0);
 cout<<"constraints "<<M<<" nodes "<<nodes<<" prunes "<<prunes<<" leaves "<<leaves<<" survivors "<<survivors<<"\n";
}
int vels[K]={1,2,3,4,5,6,7,8,9,10,11,13,24};
int main(){
 long long Q=5045040;
 set<long long> cuts{0,Q};
 for(int i:vels)for(int j=1;j<14*i;j+=2)cuts.insert(j*(Q/(14*i)));
 vector<long long> cs(cuts.begin(),cuts.end());set<array<int,K>> words;int cells=0;
 for(int j=1;j<(int)cs.size();j++){
  if(366LL*(cs[j]-cs[j-1])<=Q)continue;
  cells++;long long m=cs[j]+cs[j-1],den=2*Q;
  for(int s=1;s<7;s++){
   array<int,K> word;word.fill(-1);
   for(int i=0;i<K;i++)for(int w=0;w<7;w++){
    long long v=(7*m*vels[i]+den*s*w)%(7*den);
    if(min(v,7*den-v)*2<den){assert(word[i]<0);word[i]=w;}
   }
   for(int v:word)assert(v>=0);
   words.insert(word);
  }
 }
 cout<<"wide cells "<<cells<<"\n";fout.open("r716wide.txt");run(words);fout.close();assert(survivors==55);
 for(auto [p,bmask]:vector<pair<int,int>>{{191,3413},{193,7341}}){
  words.clear();
  for(int s=1;s<7;s++)for(int e=0;e<2;e++)for(int r=0;r<p;r++){
   array<int,K> word;word.fill(-1);
   for(int i=0;i<K;i++)for(int w=0;w<7;w++){
    int v=(14*r*vels[i]+7*p*e*((bmask>>i)&1)+2*p*s*w)%(14*p);
    if(min(v,14*p-v)<p){assert(word[i]<0);word[i]=w;}
   }words.insert(word);
  }
  cout<<"p "<<p<<" parity "<<bmask<<" ";run(words);assert(survivors==0);
 }
}

```

## Replay: interval atlas and residual verification

```python
from math import lcm
from fractions import Fraction as F
from collections import Counter
v=list(range(1,12))+[13,24]
Q=14*lcm(*v)
def safe(b,a=None,s=0,e=1):
 L=[(0,Q)]
 for i,x in enumerate(v):
  z=(7*e*((b>>i)&1)+2*s*(a[i] if a else 0))%14;d=Q//(14*x)
  B=[(max(0,(14*j+1-z)*d),min(Q,(14*j+13-z)*d)) for j in range(x+2)]
  L=[(max(l,c),min(r,f)) for l,r in L for c,f in B if max(l,c)<=min(r,f)]
 return L
def width(L):return max((r-l for l,r in L),default=0)
def prime(p):return p>=2 and all(p%d for d in range(2,int(p**.5)+1))
def grid(L,p):return any(-(-p*l//Q)<=p*r//Q for l,r in L)
S={b:safe(b) for b in range(8192) if b.bit_count()>=2}
z=[b for b,L in S.items() if not width(L)]
m=min(width(L) for L in S.values() if width(L));cut=(Q+m-1)//m
print('Q',Q,'persistent',z,'aligned',sum((x%2)<<i for i,x in enumerate(v)),'minimum',F(m,Q),'cut',cut,flush=True)
bad=[(p,b) for p in range(183,cut) if prime(p) for b,L in S.items() if b not in z and not grid(L,p)]
print('exceptions',len(bad),bad,flush=True)
open('r716cases.txt','w').write('\n'.join(f'{p} {b}' for p,b in bad))
b=z[0]
# merged tau -> e=0 and all s. The aligned parity grants the 2p grid.
rows=[]
for line in open('r716wide.txt'):
 a=list(map(int,line.strip()))
 L=[(l,r,s) for s in range(1,7) for l,r in safe(0,a,s,0)]
 m=max((r-l for l,r,s in L),default=0)
 rows.append((m,a,L))
print('survivors',len(rows),'zero',[(a,[(F(l,Q),s) for l,r,s in L]) for m,a,L in rows if m==0],flush=True)
w=min(m for m,a,L in rows if m);cut=(Q+2*w-1)//(2*w)
print('min positive',F(w,Q),'prime cutoff',cut)
bad2=[(p,a) for p in range(183,cut) if prime(p) for m,a,L in rows if m and not grid([(l,r) for l,r,s in L],2*p)]
print('bad positive',bad2)

assert z==[3413] and F(min(width(L) for L in S.values() if width(L)),Q)==F(1,245)
assert bad==[(193,7341)]
assert len(rows)==55 and [a for m,a,L in rows if not m]==[[x%7 for x in v]]
assert F(w,Q)==F(1,245) and not bad2
```
