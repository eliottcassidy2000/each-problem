# Transfer 234 — primitive twelve-block rigidity through 80; the sporadic core's complete free-tail law

Source [mac-mini S106](https://github.com/eliottcassidy2000/math/commit/437661b93ffc73ec29522ee28dbb833f2bcb0d48), following [THM-757](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/01-canon/theorems/THM-757-near-dilate-exact-multi-killer-floor.md). The historical near-dilate uniqueness conjecture was refuted in S106. The revised equality-only-if-tight-twelve-block conjecture was already refuted by the [Boxeph S20 transfer](https://github.com/eliottcassidy2000/each-problem/commit/c12f96877d9b2b2e7e0a146f9d9ee1fa563af742), which found the exact noncompressed carrier V*. The new work here is the twelve-speed rigidity census through height 80, an independent reproduction of the 13-speed classification, and an exact new infinite ray over V*, including all its possible optimal-times responses.

## 1. Clauses for the strict-value obstruction

For k positive distinct speeds in [1,H], every maximum of the tent minimum occurs at a rational a/q with q≤2H: either opposite slopes meet or one runner reaches its apex. Therefore M≤1/13 iff the selected speed set hits every clause

    E_(a,q)={v∈[1,H]: 13 min(va mod q,−va mod q)≤q}

over every reduced rational 0<a/q≤1/2, q≤2H. Reflection covers the other half. For a 13-speed covering row, add the seven clauses {v:q|v}, 8≤q≤14. Remove all supersets of other clauses, since hitting the smaller implies hitting the larger. In fact the seven covering clauses imply the lower-modulus clauses as well. The survivors then have m≤1/13. A separate weak ≥ witness scan proves equality or detects a true subfloor.

The recursive solver works with a selected mask S and available mask A. If an unhit clause has no remaining element, reject. If a collection of disjoint remaining clauses has cardinality greater than the remaining slots, reject (the greedy disjoint collection is merely a sound lower bound, not an optimality claim). Branch on the smallest residual clause; enumerate its elements as the first selected available member, excluding earlier siblings' members. This partitions all completions according to the first selected member of that clause, so there is neither omission nor double counting. Once all clauses are hit, fill the remaining slots, then test primitive gcd. This is an exact finite certificate by complete search, not a random sample or a heuristic solver claim.

The complete run gives:

| H | speeds | clauses | recursive nodes | primitive survivors with M≤1/13 |
|---:|---:|---:|---:|---:|
|29|12|104|606|1|
|40|12|225|6872|1|
|50|12|362|101354|1|
|64|12|604|796263|1|
|80|12|953|12106839|1|
|64|13 covering|582|3111428|5|
|80|13 covering|941|50163492|9|

For twelve speeds the sole survivor at all heights through 80 is {1,...,12}, exact M=1/13. There is no subfloor. The historical THM-757 addendum records a full primitive census through 30; this extends the actual rigidity cutoff to 80 by clause pruning, covering a combinatorial universe of 60,241,046,607,313 primitive twelve-subsets (not brute enumerating all of them). The count follows from inclusion-exclusion by gcd. The 13-covering run covers 26,719,663,991,917 possible primitive covering rows, by independent inclusion-exclusion over the seven moduli and gcd. It reproduces the previous S20 80-height classification exactly: eight AP12-dilate-plus-killer rows, and V* alone. The 13 result is an independent replay, not a claim of a newly discovered bound. The new 12 result is a finite extension, not global rigidity.

## 2. Literal counterexample to necessity of a tight twelve-core

The prior known sporadic carrier is

    V* = {1,4,6,10,13,14,16,17,18,19,22,23,60}.

It is primitive, covering, has M=1/13, and contains no scaled twelve-block. The only optimum times on the half-circle are t=5/26,7/26,35/78. The explicit previous 51-danger-arc chain proves the upper value independently. A new named deletion ledger gives, in the displayed speed order, the thirteen core maxima

    4/27, 4/33, 3/20, 3/19, 2/13, 1/7, 1/8,
    5/41, 3/19, 4/31, 9/73, 2/19, 1/10.

Every one is strictly larger than 1/13, and each deletion is primitive. In particular V* has *no* tight twelve-speed subset of any kind. It is not merely a non-AP representation of a reducible tight core. The equality locus must contain genuine sporadic (irreducible) charts in addition to the free-killer AP family.

## 3. A new all-height free-tail ray from the sporadic chart

Add a distinct positive speed n to V*. Since the old maximum is 1/13, equality holds exactly when n is safe at at least one of the three marked half-circle contacts. The first contact 5/26 is unsafe exactly when n≡0,±5 mod26, while 7/26 is unsafe exactly when n≡0,±11 mod26. Their two-coordinate intersection is n≡0 mod26. Writing n=26j, the third contact 35/78 is safe iff 3 does not divide j. Consequently

\[
M(V^*\cup\{n\})=1/13\quad\Longleftrightarrow\quad78\nmid n.
\]

The complete optimal-time count and least optimizing denominator over n mod78 is

| total maximizing times | least reduced denominator | number of residue classes |
|---:|---:|---:|
|6|26|55|
|4|26|18|
|2|26|2|
|2|78|2|
|0|none at 1/13|1|

There are exactly 77 safe killer residues per period; only the aligned residue remains. This is a different denominator register from the dilated twelve-block's response: two peaks of the same denominator already kill each other's nonzero bad residues, and the longer denominator resolves the common zero. For a general fixed core, the free-tail test is the union of its actual top-peak residue bands, not just the set of top denominators.

**Exact aligned exception for every j≥1.** The three highest core peaks, of height 1/13, have adjacent descending slope pairs (16,10), (4,22), (18,60). The next-largest height is 2/27. On the superlevel region where the core exceeds 2/27, the three peaks are linear on both sides; their next breakpoints all lie below 2/27. The complete finite envelope verifies this as well as the three peak positions. For n=78j, all three top peaks align. On each of these linear sides, its best possible crossing is μn/(n+d), with d that side's slope. The smallest slope is d=4 at 7/26 on the left, giving 3j/(39j+2). Its first crossing x=1/[13(78j+4)] lies on that linear side even at j=1, since the side extends to 15/56, at distance 1/728. For j≥2 the value exceeds 2/27, so every competitor outside these high charts is worse. At j=1 all such crossings are <2/27, and the next core peak at 13/27 retains 2/27 because the extra speed 78 has clearance 4/9 there. Thus exactly

\[
M(V^*\cup\{n\})=
\begin{cases}
1/13&78\nmid n,\\
2/27&n=78,\\
3j/(39j+2)&n=78j,\ j\ge2.
\end{cases}
\]

The theorem concerns a 14-moving-speed extension of a known core; it is not an LRC counterexample. In particular it gives an all-height analogue of free killers which does not even contain an AP12 core.

## Cross-archive translations

* [S113 height-bound conjecture and 169-DFS](https://github.com/eliottcassidy2000/math/commit/4d07367b92269da6f20e3f8bab30eb994b0e2e3c) conjectured an absolute primitive-tight height bound, but density/coherence was not a tightness detector. Our finite height 80 census can discharge a bounded hypothesis, not prove the height bound.
* [Hereditary-primitivity / tooth deck](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/01-canon/theorems/THM-765-safe-component-tooth-deck-and-hereditary-primitivity.md) keeps each peeled core and its actual phase. V* gives irreducibility with every peeled core primitive, not a hidden common-scale explanation.
* [Signed Rédei invariant decoupling](https://github.com/eliottcassidy2000/math/commit/e4c2396cd1810f83b4c12fcf9b363ae7797a4494) shows that equality of coarse observables can coexist with a named extra register. Here equal M=1/13 does not imply equal optimal-time or deletion decks.
* [Peer all-modulus row tariff](https://github.com/eliottcassidy2000/each-problem/commit/e50db2b7322edc4f7c5e496f23b75aa23d05c8de) distinguishes the effective denominator of each named row; [peer sparse ratio inverse](https://github.com/eliottcassidy2000/each-problem/commit/458205ac3860df098ef0ec53d41cf3af5f0c275a) similarly seeks a tiny joint observer. V* has exactly a three-peak free-tail detector, with two marks required to remove the nonzero mod26 bad classes and a third resolving 26 vs 78.

Abstract-structures: exact finite transversal search and named union of physical peak bands; numerology: 26 and 78 are respectively a double and sixfold scaling of the clearance denominator 13, with observable multiplicities; translations: a lower-envelope equality to a Boolean hitting system, and a free-tail equality to a union of actual phase bands. The prior 13 classification and named V* existence are credited, not reannounced as discoveries. The fresh 12 cutoff still leaves the general tightness conjecture open. Next: can the three-peak detector be recognized directly from a minimal retained speed set without scanning every possible rational time?

## Replay A: completed exact clause enumeration (C++17, unsigned 128-bit masks)

```cpp
#include <bits/stdc++.h>
using namespace std;using U=__uint128_t;
int pc(U a){return __builtin_popcountll((uint64_t)a)+__builtin_popcountll((uint64_t)(a>>64));}
int H,K;U ALL;vector<U>E;vector<pair<int,int>> ts;
long long nodes=0,leaves=0,tight=0,below=0;map<int,long long>hist;
void emit(U S){vector<int>V;int g=0;for(int x=1;x<=H;x++)if(S>>(x-1)&1){V.push_back(x);g=gcd(g,x);}if(g!=1)return;leaves++;
 for(auto[a,d]:ts){bool ok=1;for(int v:V){int r=v*a%d;if(13*min(r,d-r)<d){ok=0;break;}}if(ok){tight++;hist[V.back()]++;cout<<"tight "<<K<<" ";for(int v:V)cout<<v<<",";cout<<" t "<<a<<"/"<<d<<"\n";return;}}
 below++;cout<<"below "<<K<<" ";for(int v:V)cout<<v<<",";cout<<"\n";
}
void extend(U S,U A,int k){if(!k){emit(S);return;}while(pc(A)>=k){U b=A&-A;A^=b;extend(S|b,A,k-1);}}
void dfs(U S,U A,int depth){nodes++;int budget=K-depth;if(pc(A)<budget)return;U choice=0;int best=H+1;int lower=0;U used=0;for(U e:E){if(e&S)continue;U x=e&A;int c=pc(x);if(!c)return;if(c<best){best=c;choice=x;}if(!(x&used)){used|=x;if(++lower>budget)return;}}
 if(!choice){extend(S,A,budget);return;}if(!budget)return;
 while(choice){U b=choice&-choice;choice^=b;A^=b;dfs(S|b,A,depth+1);}
}
int main(int argc,char**argv){H=argc>1?atoi(argv[1]):40;ALL=H==128?~U(0):(U(1)<<H)-1;
 for(int d=2;d<=2*H;d++)for(int a=1;a<=d/2;a++)if(gcd(a,d)==1)ts.push_back({a,d});
 for(int k:{12,13}){
 K=k;nodes=leaves=tight=below=0;hist.clear();vector<U> masks;
 for(auto[a,d]:ts){U e=0;for(int v=1;v<=H;v++){int r=v*a%d;if(13*min(r,d-r)<=d)e|=U(1)<<(v-1);}masks.push_back(e);}
 if(K==13)for(int q=8;q<=14;q++){U e=0;for(int v=q;v<=H;v+=q)e|=U(1)<<(v-1);masks.push_back(e);}
 sort(masks.begin(),masks.end(),[](U a,U b){return pc(a)==pc(b)?a<b:pc(a)<pc(b);});
 E.clear();for(U a:masks){bool good=1;for(U b:E)if((a&b)==b){good=0;break;}if(good)E.push_back(a);}
 dfs(0,ALL,0);cout<<"H "<<H<<" K "<<K<<" masks "<<E.size()<<" nodes "<<nodes<<" leaves "<<leaves<<" tight "<<tight<<" below "<<below<<" hist ";for(auto[h,n]:hist)cout<<h<<":"<<n<<",";cout<<endl;
 }
}

```

Run 29,40,50,64,80 as the first argument (128-bit code also covers smaller H). The height-80 runs completed in 12,106,839 and 50,163,492 nodes; no node cutoff was imposed.

## Replay B: named deletion values, 78-residue observer and independent total counts

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,comb
from collections import Counter
V=(1,4,6,10,13,14,16,17,18,19,22,23,60)
def norm(x):return min(x%1,(-x)%1)
def opt(V):
 m=F(0);T=set()
 for d in {2*v for v in V}|{v+w for v,w in combinations(V,2)}:
  for a in range(1,d//2+1):
   k=min(min(v*a%d,-v*a%d) for v in V)
   if k*m.denominator>m.numerator*d:m=F(k,d);T={F(a,d)}
   elif k*m.denominator==m.numerator*d:T.add(F(a,d))
 return m,T
m,T=opt(V);assert (m,T)==(F(1,13),{F(5,26),F(7,26),F(35,78)})
deletions=[]
for w in V:
 C=tuple(v for v in V if v!=w);z,U=opt(C);assert gcd(*C)==1 and z>m
 deletions.append((w,z))
print('deletions',deletions)
counts=Counter()
for n in range(78):
 U=[t for t in T if norm(n*t)>=m]
 assert bool(U)==bool(n)
 counts[(2*len(U),min((t.denominator for t in U),default=0))]+=1
assert counts=={(6,26):55,(4,26):18,(2,26):2,(2,78):2,(0,0):1}
print('killer deck',counts)
# Full envelope high chart slopes
D={2*v for v in V}|{a+b for a,b in combinations(V,2)}|{b-a for a,b in combinations(V,2)}
X=sorted({F(a,d) for d in D for a in range(d//2+1)});Y=[min(norm(v*t) for v in V) for t in X]
P=[(x,y) for i,(x,y) in enumerate(zip(X,Y)) if i in (0,len(X)-1) or (y-Y[i-1])/(x-X[i-1])!=(Y[i+1]-y)/(X[i+1]-x)]
peaks=[(x,y) for i,(x,y) in enumerate(P) if 0<i<len(P)-1 and y>P[i-1][1] and y>P[i+1][1]]
assert max(y for x,y in peaks if x not in T)==F(2,27)
for i,(x,y) in enumerate(P):
 if x in T:
  print('peak sides',P[i-1:i+2])
  assert P[i-1][1]<F(2,27) and P[i+1][1]<F(2,27)
for j in range(1,21):
 assert opt(V+(78*j,))[0]==(F(2,27) if j==1 else F(3*j,39*j+2))
# Independent number of primitive rows represented by the clause engine
H=80;mu={1:1,2:-1,3:-1,4:0,5:-1,6:1}
N12=sum(mu[d]*comb(H//d,12) for d in range(1,H//12+1))
N13=0
for d in range(1,H//13+1):
 for r in range(8):
  for Q in combinations(range(8,15),r):
   a=sum(v%d==0 and all(v%q for q in Q) for v in range(1,H+1))
   if a>=13:N13+=mu[d]*(-1)**r*comb(a,13)
print('primitive universes',N12,N13)

```
