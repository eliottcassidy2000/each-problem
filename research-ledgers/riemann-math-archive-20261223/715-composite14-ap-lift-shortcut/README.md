# Transfer 715 — composite-14 AP lift shortcut: exact finite certificate for every prime p>182

Source [S128c87 feasibility ledger](https://github.com/eliottcassidy2000/math/commit/c1de53e1c96d1787f1c6727081f128efc7421fa4). The ledger identified the unpriced ×7 lift and the initial improper-tuple sieve. Read the primary [Sungkawichai–Trakulthongchai paper §§2,4](https://arxiv.org/html/2604.23906v1), including Definition 2.1 and Proposition 4.4. Their AP-residue shortcut requires the runner count to be prime. This note closes its **specific composite-14 AP-residue analogue by a fixed exact finite certificate**, not by extending their polynomial proof.

**Theorem.** For every prime p>182, every 13-tuple with residues (1,2,...,13) modulo p is (13,p,14)-proper in their sense. That is, either the gcd condition at 2 or 7 holds (all other coordinates besides at most one are divisible by that factor), or there is a witness on the grid (1/(14p))Z at clearance 1/14. The usual sign, permutation and unit-scale symmetry transports this to the entire AP residue orbit. This removes the AP orbit from J(13,p) in the finite-check strategy. It does NOT prove emptiness of the initial I(13,p,1) sieve, emptiness for other residue orbits, or the 14-runner conjecture.

## 1. The named CRT split

Let the residues of the lift modulo 14 be w_i. Set b_i=w_i mod2 and a_i=w_i mod7, choosing 0<=a_i<7. We may restrict to at least two 1s in b and at least two nonzero a_i, as otherwise the gcd condition proves properness immediately.

Since w_i ≡ 7b_i+8a_i mod14, any phase at a time s14/14+r/p is

    (s14 mod2)b_i/2 + (4s14 mod7)a_i/7 + ri/p mod1.

Thus ε=s14 mod2 and s=4s14 mod7 are **independent** (CRT). A witness is a choice ε∈{0,1}, s∈F7, r∈Zp for which every displayed phase has folded distance >=1/14. This decoupling keeps both physical marks.

## 2. Parity sieve, uniform in p

First test only s=0, ε=1. For a binary word b define the closed continuum safe set

    S_b={t mod1: ||it+b_i/2|| >=1/14 for all i=1,...,13}.

Its endpoints lie on integer grid Q=14 lcm(1,...,13)=5,045,040. Exact intersection of the thirteen literal banks [ (14j+1-7b_i)/(14i), (14j+13-7b_i)/(14i) ] gives the following certificate over the 8,178 binary words with at least two 1s:

* Only b_i=i mod2 (bitmask 5461, least-significant bit i=1) has no positive-width interval.
* Across every other word the shortest longest circular interval is 5/1848, at mask 5493. So for p>=370 every non-alternating word has a witness on r/p.
* For the 31 primes 183<p<370, checking the actual grid on those intervals gives exactly these additional surviving (p,mask) pairs:

    (199,40), (199,168), (281,5493), (293,5493).

  Thus only four finite exceptions remain besides the alternating parity. The alternating word simply shifts the AP phase by 1/2 and cannot be decided on this parity grid for these primes.

This is a 2^13 atlas, not a random sample or a searcher whose detection floor is unknown.

## 3. The remaining seven-lift is a Hamming word bank

When b_i=i mod2, the two choices of ε and all r collapse to the **single 2p time grid** τ=r/(2p). The mixed test becomes

    ||iτ+s a_i/7|| >=1/14 for all i,   s∈{1,...,6}.

At any fixed τ away from the breakpoints, exactly one a_i∈F7 fails at each coordinate: its seven evenly spaced phases meet the open bad arc of length 1/7 exactly once. Let W(s,τ) be that vector of bad labels. To have NO witness at this time, an assigned a must agree with W in at least one coordinate. At an endpoint a bad label may be absent, which we record as -1.

We only need a **p-independent wide-cell bank**. The breakpoints of all these words occur at (2j+1)/(14i). Keep the open cells whose widths exceed 1/366; every such cell contains a point of the 2p time grid for every p>182. There are 92 cells and 259 distinct bad words after taking all six s. The normalized search can assume first nonzero a_i=1, since scalar multiplication permutes s and the parity register does not change.

To exhaust the bank, branch on a_i, use a bitset of still-uncovered words, and for each remaining coordinate compute the largest number of such words that any one label can cover. If the sum of those maxima is smaller than the number of uncovered words, the branch is impossible. This is a valid union-bound on exact named clauses, with no independence or statistical estimate. Otherwise exhaust all choices (respecting the normalization and the two-nonzero condition).

Result: 4,626,934 visited nodes, 3,965,192 pruned by this capacity test, and exactly **103 normalized assignments** covering all 259 wide-cell words.

For each of these 103, intersect the full shifted safe interval banks for all s=1,...,6, allowing the discarded narrow cells. Precisely one normalized word has zero maximum interval width: a_i=i mod7. Since its parity is i mod2, the original w_i are proportional to i by a unit modulo14, so a suitable unit time s14/14 is an exact witness. For the other 102, the minimum largest witness interval is again **5/1848**. With the actual 2p grid this is wider than 1/(2p) at every prime p>182 (the first is 191); hence every one admits a witness. This proves the entire alternating branch for all those primes, with just one fixed bank and its 103 residual words.

## 4. The four exceptional parity pairs

For a non-alternating exceptional mask we do not merge ε and r. Generate the exact words for ε∈{0,1}, r∈Zp and s∈{1,...,6}, using the same equality-clause bitset test with absent labels recorded. Exhaustion results:

|p|parity mask|distinct clauses|visited branch nodes|survivors|
|---:|---:|---:|---:|---:|
|199|40|1142|1178951|0|
|199|168|1142|1122335|0|
|281|5493|1538|1217591|0|
|293|5493|1598|1226278|0|

For independent sanity, the literal p=191 alternating bank (not just its wide-cell approximation) has 968 distinct clauses, 1,469,563 visited nodes, and no surviving nondegenerate normalized assignment. This is the AP-residue case of the ledger's proposed p=191 benchmark, NOT the census of I(13,191,1). The direct seven-lift naive bank has 7^13=96,889,010,407 assignments before symmetry. This finite certificate is a different algorithmic cost, not an unsupported whole-job runtime prediction.

## 5. Scope and cross-archive connections

The actual S–T paper's finite strategy will still need to eliminate non-AP residue orbits. The result here makes their AP shortcut available at composite14 on the full p>182 range with no further dependence on p. It shows that compositeness alone is not a reason the AP orbit must pay 7^13 at every prime. No claim that all other tuples can be reduced to AP.

* [Klein S322 ± fibration](https://github.com/eliottcassidy2000/math/commit/e7a096c56d5d0696570fac2df8a50afa008176e2) distinguishes orientations from their quotient. The exact CRT split retains the bit that the mod7 bank by itself discards.
* [KPS S6 converse parity](https://github.com/eliottcassidy2000/math/commit/20ab07f3609750172fb72e08fd04f08bdc016d66) separates parity-supported invariants from unmarked scalar ones. Here the alternating word is the unique persistent parity obstruction, and its physical placement doubles the time grid.
* [Opus S74 unit-fraction splitting](https://github.com/eliottcassidy2000/math/commit/a5f2fd9604248f88187fa86829440e045ef15e19) isolates divisor classes under a prime modulus. The nonzero F7 scalar quotient reduces the exact clause bank in the same arithmetic sense, without claiming equivalence with the splitting problem.
* Peer [signed-grid reflection-orbit capacity](https://github.com/eliottcassidy2000/each-problem/commit/7b58b0b8b58def4e1ede150f9b3c309ea3aeee50) gives a literal finite obstruction register; our lift capacity bounds count clauses by coordinate and label, so no sign-orbit count is treated as an off-grid certificate.

Searches CRT lift (abstract-structures), 191 (numerology), properness (translations) yielded no indexed hits. Primary source was read directly; all code below is exact integer arithmetic, not floating MILP or probabilistic pruning.

## 6. Standalone C++ certificate

Compile e.g. g++ -O3 -std=c++17 -march=native certificate.cpp -o certificate ; ./certificate. It writes wide_survivors.txt in the current directory.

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
int main(){
 long long Q=5045040;
 set<long long> cuts{0,Q};
 for(int i=1;i<=K;i++)for(int j=1;j<14*i;j+=2)cuts.insert(j*(Q/(14*i)));
 vector<long long> cs(cuts.begin(),cuts.end());set<array<int,K>> words;int cells=0;
 for(int j=1;j<(int)cs.size();j++){
  if(366LL*(cs[j]-cs[j-1])<=Q)continue;
  cells++;long long m=cs[j]+cs[j-1],den=2*Q;
  for(int s=1;s<7;s++){
   array<int,K> word;word.fill(-1);
   for(int i=0;i<K;i++)for(int w=0;w<7;w++){
    long long v=(7*m*(i+1)+den*s*w)%(7*den);
    if(min(v,7*den-v)*2<den){assert(word[i]<0);word[i]=w;}
   }
   for(int v:word)assert(v>=0);
   words.insert(word);
  }
 }
 cout<<"wide cells "<<cells<<"\n";fout.open("wide_survivors.txt");run(words);fout.close();assert(survivors==103);
 for(auto [p,bmask]:vector<pair<int,int>>{{191,5461},{199,40},{199,168},{281,5493},{293,5493}}){
  words.clear();
  for(int s=1;s<7;s++)for(int e=0;e<2;e++)for(int r=0;r<p;r++){
   array<int,K> word;word.fill(-1);
   for(int i=0;i<K;i++)for(int w=0;w<7;w++){
    int v=(14*r*(i+1)+7*p*e*((bmask>>i)&1)+2*p*s*w)%(14*p);
    if(min(v,14*p-v)<p){assert(word[i]<0);word[i]=w;}
   }words.insert(word);
  }
  cout<<"p "<<p<<" parity "<<bmask<<" ";run(words);assert(survivors==0);
 }
}
```

## 7. Standalone Python verification of interval atlas and wide survivors

Run in the same directory as wide_survivors.txt. The single variable Q in both stages is an endpoint grid, never a claimed physical denominator for the lifted proof.

```python
from math import lcm
from fractions import Fraction as F
from collections import Counter
Q=14*lcm(*range(1,14))
# parity shifts b_i/2; interval safe if ipt+b_i/2 (mod1) in [1/14,13/14]
banks={}
for i in range(1,14):
 for b in (0,1):
  d=Q//(14*i);L=[]
  for j in range(-1,i+1):
   a=(14*j+1-7*b)*d;c=(14*j+13-7*b)*d
   if max(a,0)<=min(c,Q):L.append((max(a,0),min(c,Q)))
  banks[i,b]=L
def safe(w):
 L=[(0,Q)]
 for i in range(1,14):
  B=banks[i,(w>>(i-1))&1];new=[]
  for a,b in L:
   for c,d in B:
    if max(a,c)<=min(b,d):new.append((max(a,c),min(b,d)))
  L=new
 return L
def maxcirc(L):
 if not L:return 0
 a=max(b-a for a,b in L)
 if len(L)>1 and L[0][0]==0 and L[-1][1]==Q:a=max(a,L[0][1]+Q-L[-1][0])
 return a
m=Q;ws=[];zeros=[]
for w in range(1<<13):
 if w.bit_count()<2:continue
 L=safe(w);v=maxcirc(L)
 if not v:zeros.append(w);continue
 if v<m:m=v;ws=[w]
 elif v==m:ws.append(w)
print('Q',Q,'zero',zeros,'min longest',F(m,Q),float(F(Q,m)),len(ws),ws[:30],flush=True)
# count patterns with too-short interval relative to p=191
print('below1/191',sum(0<maxcirc(safe(w))*191<Q for w in range(1<<13) if w.bit_count()>=2))
assert zeros==[5461] and F(m,Q)==F(5,1848)
P=[p for p in range(183,370) if all(p%d for d in range(2,int(p**.5)+1))]
assert len(P)==31
fail=[]
for w in range(1<<13):
 if w.bit_count()<2 or w==5461:continue
 L=safe(w)
 if maxcirc(L)*min(P)>=Q:continue
 for p in P:
  if not any(-(-p*a//Q)<=p*b//Q for a,b in L):fail.append((p,w))
assert sorted(fail)==[(199,40),(199,168),(281,5493),(293,5493)]
from math import lcm
from fractions import Fraction as F
from itertools import product
Q=14*lcm(*range(1,14))
def safe(a,s):
 L=[(0,Q)]
 for i,w in enumerate(a,1):
  z=s*w%7;d=Q//(14*i)
  B=[(max(0,(14*j+1-2*z)*d),min(Q,(14*j+13-2*z)*d)) for j in range(i+2)]
  L=[(max(l,c),min(r,e)) for l,r in L for c,e in B if max(l,c)<=min(r,e)]
 return L
S=[list(map(int,l.strip())) for l in open('wide_survivors.txt')]
assert len(S)==103
res=[]
for a in S:
 intervals=[(l,r,s) for s in range(1,7) for l,r in safe(a,s)]
 m=max((r-l for l,r,s in intervals),default=0)
 res.append((m,a,intervals))
print('min width',F(min(row[0] for row in res),Q),'zero',sum(m==0 for m,a,I in res))
mins=min(res,key=lambda x:x[0]);print('min word',mins[:2])
def isprime(p):return p>=2 and all(p%d for d in range(2,int(p**.5)+1))
mmin=min(x[0] for x in res if x[0]>0);cut=(Q+2*mmin-1)//(2*mmin);print("min positive width",F(mmin,Q));assert all(any(l<=Q//2<=r for l,r,s in I) for m,a,I in res if m==0)
print('cut',cut)
bad=[]
for p in range(183,cut+1):
 if not isprime(p):continue
 for m,a,I in res:
  if not any(-(-2*p*l//Q)<=2*p*r//Q for l,r,s in I):bad.append((p,a))
print('bad',len(bad),bad[:5])
assert mmin==Q*F(5,1848)
assert [a for m,a,I in res if m==0]==[[1,2,3,4,5,6,0,1,2,3,4,5,6]]
assert cut==185 and not bad
```
