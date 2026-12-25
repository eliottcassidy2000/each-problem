# Transfer 355 / 5047 — parallel-class book max-cut: all n, uniqueness, exact second tier

Source [death-star S27 / THM-913](https://github.com/eliottcassidy2000/math/commit/68c20ed1ed919a7f8a464e0d3aa57d5fd5d23c68). Source leaves general odd max-cut and even class structure open. The later archival S28 handles odd existence via the row formula and the external two-page theorem; here a direct gap-concavity proof additionally establishes uniqueness and the second tier at both parities.

## 1. Exact class pair matrix including even n

Put n spine sites on a cyclic order indexed by Z_n. Assign chord {a,b} to sum class a+b mod n. For distinct s,t write d=t−s mod n∈{1,…,n−1}, w(d)=(d−1)(n−d−1)/2. The count of crossing chord pairs with these class labels is

X(s,t)=w(d) for odd n or odd d;
X(s,t)=w(d)+(-1)^s/2 for even n and even d.
X(s,s)=0.

Proof: a crossing pair has endpoints in cyclic order a,b,c,e, with clockwise gaps x,y,z,w'>0, totaling n. First chord {a,c} has sum s, second {b,e} sum t. Then x+z=d and y+w'=n−d, and 2a=s−x−y mod n. Each crossing pair with specified s,t is represented twice (either endpoint of first chord can be a). For odd n the equation uniquely determines a, so divide the (d−1)(n−d−1) positive compositions by two. For even n there are two solutions iff x+y≡s mod2. If d is odd both ranges have balanced parities, otherwise their odd/even count differences are one. Counting compatible compositions gives the formula. The same argument shows no crossing within a class: x+z is strictly between 0,n. Hence total pair class weight is binom(n,4) and minimizing monochromatic weight is exactly maximizing the class cut.

## 2. Exact gap penalty for any color shore

For k≥2 marked classes S in cyclic order, let gaps g_i≥1 sum to n, z_i=g_i−1, sum z_i=n−k. For k=0,1 set baseline and penalty zero. Let F_n(k)=Σ_{d=1}^{k−1}(k−d)w(d). The base internal weight of S (ignoring the even parity correction) is exactly

F_n(k) + (1/2) Σ_{i<j} (j−i)(k−j+i) z_i z_j.

Indeed the forward arc distance between any two classes is a sum of consecutive g_i. The gap simplex with fixed total z is the convex hull of vectors concentrating all z at one index. Each such vertex corresponds to a contiguous set. The strictly concave quadratic w at a convex combination has Jensen excess one-half its argument variance. A given forward arc containing total extra gap z_I yields variance z_I(n−k−z_I). Sum over directed arcs and divide by two (each unordered pair has two complementary arcs). For distinct gap indices i,j at separation t, exactly t(k−t) arcs contain i but not j, and the same number contain j but not i. Summing the variance terms gives the displayed exact polynomial.

Thus the only minimizing shores at each k are contiguous (k=0,1 tautological, k=n all sites). Every noncontiguous proper shore of size k≥2 with n−k≥2 pays at least (k−1)(n−k−1)/2; equality occurs when two adjacent gap slots carry 1 and n−k−1. This comes from t(k−t)≥k−1 and Σ_{i<j} z_i z_j≥n−k−1 for nonnegative integral z with at least two positive entries.

## 3. Balanced blocks are exactly the optimizers, and the gap to second tier is explicit

Odd n=2m+1, n≥5: minimize F_n(k)+F_n(n−k). The first difference F_n(k+1)−F_n(k)=Σ_{d=1}^k w(d), so the minimum is at k=m or m+1, and strict away from those sizes (w(d)>0 for 2≤d≤n−2). Both shores contiguous attain that bound. Direct summation gives m²(m−1)²/4=Z(n). There are exactly 2n labeled binary colorings attaining it (choice of which page gets the short interval and its initial label). The next distinct crossing value exceeds Z by m(m−1): unbalanced contiguous sizes m−1,m+2 pay w(m)+w(m+1)=m(m−1); balanced noncontiguous shores each pay at least m(m−1)/2. The latter can attain the gap using cyclic blocks A^{m−1},B^m,A,B. No larger imbalance can tie because the first-difference increments are strictly positive in the interior.

Even n=2m, m≥3: the even parity contribution for any S of size k, complement T, is
(1/2)[binom(E,2)−binom(O,2)+binom(m−E,2)−binom(m−O,2)]
=(E−O)(k−m)/2,
where E,O count even/odd labels in S. Thus every balanced coloring has zero parity correction, not just an interval. Balanced contiguous shores give crossing weight 2F_n(m)=m(m−1)^2(m−2)/4=Z(n). They are the only optimizers and there are n labeled colorings. Indeed take k=m−t≤m; t≥1. The base penalty relative to balance is
Σ_{j=0}^{t−1} Σ_{d=m−j}^{m+j} w(d) ≥ t(m−1)^2/2.
Parity correction ≥−(m−t)t/2. For m≥3 the base excess strictly dominates, since (m−1)^2>m−1.

The exact next distinct level exceeds Z by floor((m−1)^2/2). At t=1 a contiguous shorter shore has E−O=0 if m odd and ±1 if m even. Choose the positive sign when possible, giving precisely the stated excess. Noncontiguous t=1 shores pay at least (m−2)m additional base debt and their parity benefit relative to the best contiguous shore cannot exceed (m−1)/2; thus they are worse. At t≥2 the lower bound above is at least (m−1)^2−m+2 > (m−1)^2/2. Balanced noncontiguous colorings pay at least (m−1)^2. This completes the exact second-tier gap without enumerating all colorings.

This is a proof within the page assignments that keep each sum class intact; no assertion of uniqueness among unrestricted edge-by-edge assignments. The independent [Ábrego–Aichholzer–Fernández-Merchant–Ramos–Salazar theorem](https://arxiv.org/abs/1206.5669) proves the 2-page crossing number equals Z(n). Therefore our explicit family attains the global two-page minimum, not the unrestricted Harary–Hill/Guy conjecture.

## 4. Independent unpruned sector-cap check

The archival scan's 1/20 allowance for all higher relation mass and transient is not established as a uniform bound, so a pruned scan cannot by itself certify every omitted runner. We independently evaluated ALL 127,385 primitive ordered increasing quadruples of maxspeed ≤44 by exact integer wall sweep with lcm denominator; 93,466 lie above 32. No violations of A≤1/12 or B≤5/42. Both global maxima reproduce the source witnesses. In the previously pruned range the true maxima are A=2/41 at (4,5,6,41), B=5/98 at (7,11,22,44), larger than the source's reported maxima of the 132 evaluated rows. The finite cap statement is therefore now certified without that allowance; the universal caps and the five-runner cap beyond the previous finite range remain open.

## Cross-archive lenses

- [BSD pinned Vandermonde gap simplex](https://github.com/eliottcassidy2000/math/blob/e23551b54af1408ebefdc654d23731284e2e267c/research/euler-bsd-vandermonde-pinned-gap-simplex.md): concavity pushes the gaps to simplex corners; here quadratic variance gives the literal first excess.
- [Steiner deep scheduling](https://github.com/eliottcassidy2000/math/blob/e23551b54af1408ebefdc654d23731284e2e267c/05-knowledge/results/steiner_deep_s208.out): a round-robin relation becomes a named class, not just a count; compare this factorization's exact inter-class crossings.
- [Monotone frontier gap entropy](https://github.com/eliottcassidy2000/math/blob/e23551b54af1408ebefdc654d23731284e2e267c/05-knowledge/results/hadamard_monotone_frontier_gap_entropy_20261211.md): expected gap preservation and strict rigidity can be separated by an explicit deficit; here the deficit has all positive pair coefficients.
- Peer [parity token lift and signed triangle rotations](https://github.com/eliottcassidy2000/each-problem/commit/7788e24bb694cb6f6c41cf787a05e1f9d7ea9d09) distinguish literal action from numerical register. The even class correction depends on the actual parity of each color shore, not solely its pair-distance histogram.
- [Abstract structures triangle capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/triangle-capacity-saturation/archive-notes.md): same pages cannot be charged as independent; the exact shore penalty avoids this. [Numerology 36](https://github.com/eliottcassidy2000/numerology/tree/main/36) records unrelated 36G in the elliptic multiples tree; order nine yields 36 crossings, a numerical echo only. [Translations](https://github.com/eliottcassidy2000/translations) principle: class-level book drawing ↔ weighted cut is reversible within the marked family, not a converse for all drawings.

## Exact replays

All 16,352 labeled class colorings n=5..13 and every class-pair matrix entry independently tested, including parity and gap penalties, counts of optimizers and second gap.

```python
from itertools import combinations
from fractions import Fraction as F
from math import comb
from collections import Counter
def w(n,d):return F((d-1)*(n-d-1),2)
def X(n,s,t):
 d=(t-s)%n
 return w(n,d)+(F((-1)**s,2) if n%2==0 and d%2==0 else 0) if d else 0
def base(n,k):return sum((k-d)*w(n,d) for d in range(1,k))
def debt(n,S):
 k=len(S)
 if k<2:return 0
 z=[(S[(i+1)%k]-S[i])%n-1 for i in range(k)]
 return sum(F((j-i)*(k-j+i)*z[i]*z[j],2) for i,j in combinations(range(k),2))
N=0
for n in range(5,14):
 C=Counter()
 for a,b,c,d in combinations(range(n),4):
  s,t=sorted(((a+c)%n,(b+d)%n));C[s,t]+=1
 for s,t in combinations(range(n),2):assert C[s,t]==X(n,s,t)
 H=Counter();Z=F((n//2)*((n-1)//2)*((n-2)//2)*((n-3)//2),4)
 for mask in range(1<<n):
  S=[i for i in range(n) if mask>>i&1];T=[i for i in range(n) if not mask>>i&1]
  Q=sum(X(n,s,t) for U in [S,T] for s,t in combinations(U,2))
  D=sum(debt(n,U)+base(n,len(U)) for U in [S,T])
  if n%2==0:D+=F((sum((-1)**s for s in S))*(len(S)-n//2),2)
  assert Q==D;H[Q]+=1;N+=1
 assert min(H)==Z
 opts=H[Z]
 assert opts==(n if n%2==0 else 2*n)
 print(n,'minimum',Z,'opt labeled',opts,'first excess',sorted(H)[1]-Z)
print('page masks',N)

```

Unpruned sector check (compile g++ -O3; all comparisons exact):

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;using i128=__int128_t;
int main(){ll cnt=0,viol=0,highcnt=0;ll an=0,ad=1,bn=0,bd=1,han=0,had=1,hbn=0,hbd=1;int xa[4]={},xb[4]={},ha[4]={},hb[4]={};
int SA=(1<<1)|(1<<3)|(1<<5)|(1<<6),SB=(1<<2)|(1<<3)|(1<<4)|(1<<6),SC=(1<<1)|(1<<2)|(1<<4)|(1<<5);
for(int d=4;d<=44;d++)for(int c=3;c<d;c++)for(int b=2;b<c;b++)for(int a=1;a<b;a++){
if(gcd(gcd(a,b),gcd(c,d))!=1)continue;
int v[]={a,b,c,d};ll P=7;for(int x:v)P=lcm(P,7LL*x);
vector<ll> w;for(int x:v)for(int j=0;j<=7*x;j++)w.push_back(P/(7*x)*j);
sort(w.begin(),w.end());w.erase(unique(w.begin(),w.end()),w.end());
ll A=0,B=0;
for(int i=1;i<(int)w.size();i++){
 int mask=0;for(int x:v)mask|=1<<((7LL*x*(w[i]+w[i-1])/(2*P))%7);
 if(mask==SA||mask==SB)A+=w[i]-w[i-1];
 if(mask==SC)B+=w[i]-w[i-1];
}
cnt++;if(d>32)highcnt++;
if(12*A>P||42*B>5*P)viol++;
if((i128)A*ad>(i128)an*P){an=A;ad=P;copy(v,v+4,xa);}
if((i128)B*bd>(i128)bn*P){bn=B;bd=P;copy(v,v+4,xb);}
if(d>32&&(i128)A*had>(i128)han*P){han=A;had=P;copy(v,v+4,ha);}
if(d>32&&(i128)B*hbd>(i128)hbn*P){hbn=B;hbd=P;copy(v,v+4,hb);}
}
auto pr=[](ll n,ll d,int*v){ll g=gcd(n,d);cout<<n/g<<"/"<<d/g<<" at";for(int i=0;i<4;i++)cout<<" "<<v[i];cout<<endl;};
cout<<cnt<<" total "<<highcnt<<" above32 "<<viol<<" violations\n";pr(an,ad,xa);pr(bn,bd,xb);pr(han,had,ha);pr(hbn,hbd,hb);
}

```
