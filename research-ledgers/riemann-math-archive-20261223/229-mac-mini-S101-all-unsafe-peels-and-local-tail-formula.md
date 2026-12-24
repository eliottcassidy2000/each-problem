# Transfer 229 — every first peel can be non-aligned-unsafe

Source [mac-mini S101](https://github.com/eliottcassidy2000/math/commit/70ab1909ca99e15e2a08b92510da1858b9abdb37), THM-751 and addendum. The aligned Lipschitz lower bound is valid; the non-aligned-safe branch is valid at the actual tested speed but not at every integer multiple of that speed. The "unsafe is loose" census is not a theorem. Transfer 220 already gave an unsafe largest-speed example. The present strengthening eliminates **every** possible first-peel choice on a small primitive covering row.

## 1. Exact all-unsafe boundary

Let M(V)=max_t min ||vt||, and call a deletion of w non-aligned-unsafe at all optima if M(V\w)>M(V) and 0<||wt||<M(V\w) at every maximizing time of V\w. This is strictly stronger than failure of one chosen tight point (no safe or aligned choice exists). The witness
\[
V=\{3,6,7,8,9,11,12,13,14,15,16,20,23\}
\]
has exact M=3/26 at t=±1/26. Its gcd is one; every q=8,...,14 divides some member. Its diameter is 20, and nine members lie in [1,14]. All thirteen deletion maxima, times and phases (up to t↔1−t), are:

| deleted | M(core) | only optimum in (0,1/2] | removed phase |
|---:|---:|---:|---:|
|3|6/29|1/29|3/29|
|6|4/31|15/31|3/31|
|7|2/17|5/17|1/17|
|8|3/25|6/25|2/25|
|9|1/7|3/28|1/28|
|11|1/8|3/32|1/32|
|12|3/22|9/22|1/11|
|13|2/17|4/17|1/17|
|14|1/8|5/24|1/12|
|15|5/36|17/36|1/12|
|16|1/7|2/35|3/35|
|20|3/19|1/19|1/19|
|23|1/7|10/21|1/21|

Each maximum is strictly above 3/26; each removed phase is strictly inside the bad band and nonzero. Thus not even an optimized order of aligned-or-safe deletions can begin. This is a counterexample to extending the clean-peel versus loose (M≥0.18) dichotomy as a universal assertion. The row itself is lonely at 1/14.

A complete integer census at heights 13 through 23, restricted to primitive covering 13-sets with M<3/20, finds no earlier all-unsafe example and exactly one at height 23. Number of primitive covering rows (before the M filter) at heights 13,...,23: 0,7,21,84,182,672,1092,4026,5301,20086,22363, total 53834. The independent exact Fraction verifier checks every named maximum on the witness and on the height-24 example {2,3,8,11,13,14,15,17,18,20,21,23,24}, M=2/19. Both are genuine rather than sampled classification.

Completeness of the candidate bank: all distance functions are piecewise linear of slopes ±v. At a positive local maximum of the lower envelope, both an ascending and descending branch are active (or one runner reaches its half-turn). The time is j/(v+w) or j/(2v), with integer j. Include unreduced fractions, reflect into (0,1/2], and scan all. To compute all deletion optima in one pass, record the two smallest distances at every candidate. A deletion improving on the parent value must remove the *unique* least coordinate; its new value is the second minimum. A tie with the current best also updates the zero-phase flag. A deletion with no improvement has a safe optimizer and is not a candidate for the all-unsafe class. This proves the census algorithm; integer products compare fractions exactly.

## 2. Correct scaling and exact far-tail replacement

Even the non-aligned-safe scaling sentence in THM-751 needs a residue mark. For C={1,2}, m=1/3 at t0=1/3, w=4 is safe. But 3w=12 is aligned and M(C∪{12})=4/13<1/3 by the preceding AP theorem. Safe constancy holds for multipliers preserving the safe phase, not all multipliers. The general lower bound remains valid with no alignment: if r=||wt0||<m move outward by (m−r)/(w+B), B=max C, giving M(C∪{w})≥(wm+Br)/(w+B). If r≥m it equals m. This is the S306 repair.

There is an exact eventual formula for **any fixed finite positive core C**, making the far-tail threshold explicit rather than using a loose dichotomy.

Let f(t)=min_{v∈C}||vt|| and m=max f. List its finitely many maximum points a, and its two adjacent downward slopes d_{a,ε}>0, ε=±1. This is possible because f is piecewise linear with no horizontal segment. Choose η_{a,ε}>0 so each marked side is a linear segment and the resulting peak neighborhoods are disjoint, with f(a+εx)=m−d_{a,ε}x for 0≤x≤η. On the complement of their interiors, f≤m−γ for some γ>0. All these numbers are exact rational and computable from the finite tent arrangement (include differences of slopes as well as sums for a complete break-point grid).

For an integer w larger than
\[
N=\max\left(B,\ m B/\gamma,\ \max_{a,\varepsilon} 2m/\eta_{a,\varepsilon}\right)
\]
write σ_a for the signed representative of wa mod 1 in [−1/2,1/2]. If any |σ_a|≥m, M(C∪{w})=m. Otherwise
\[
M(C\cup\{w\})=\max_{a,\varepsilon}\left(m-\frac{d_{a,\varepsilon}(m-\varepsilon\sigma_a)}{w+d_{a,\varepsilon}}\right).
\]
Indeed the global Lipschitz bound gives M≥mw/(w+B)>m−γ, so all maximizers must lie in a marked peak neighborhood. On the side ε the crossing is at x=(m−εσ_a)/(w+d); it is strictly interior by w>N. The tail before that crossing is initially below the decreasing core: if it starts moving towards its nearest integer the absolute phase decreases faster than the core since w>B≥d, then it increases to the crossing. No wrap beyond the next half-turn occurs before the crossing, since the crossing phase is ≤m≤1/2. After the crossing the core itself decreases, so every later point on that side is worse. This proves the exact formula.

The residues of w modulo the lcm of the maximum-time denominators determine all the σ_a. On each residue class the exact answer is eventually a single rational branch m−K/(w+d) (choose smallest K=d(m−εσ_a), then largest d for equal K), or exactly m if a safe maximum exists. The threshold above gives the maximum of a finite set of such branches; their pairwise crossings give an effective final branch cutoff. This is a fixed-core statement, no claim of uniform speed bound. It makes explicit the local mechanism behind the earlier affine-family eventual profile in transfer 207. Eight core charts and 64 exact full-envelope controls included. For a large outsider the maximum cannot silently escape to a different low core peak.

## Cross-archive translations

- [S51n all-bad deletion indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633): a single scalar rank condition does not control every named deletion. Here all thirteen first-peel flags are simultaneously bad, not just one. Analogy, not a homology assertion.
- [Moving-content affine projection](https://github.com/eliottcassidy2000/math/commit/77aed30fb60819b4adf7a1e2b8207d2ab4d8e189): fixed-point normalization retains named endpoint and residue, suggesting the signed σ_a rather than a single aligned flag.
- [Total-variation far-element plateau](https://github.com/eliottcassidy2000/math/commit/b496165fe2f5e6fa3c500d45b997319c6a5578c9): that is a measure-rate result, not a maximum; the present local slope chart gives the exact maximum analogue.
- [Peer unique BONF5 failure core](https://github.com/eliottcassidy2000/each-problem/commit/7ca4a8f20150385de77b156dec17e2774afe9acb) uses subset transforms to distinguish a single irreducible failure core from a larger negative-bound row. Our all-unsafe class concerns actual maximizers and deletion flags, not BONF failure. Both suggest checking the complete named deletion bank before trying induction.

Abstract-structures: named deletion flags plus a locally exact two-wall crossing; numerology: first height 23 and M=3/26 are literal separate readouts; translations: preserve the core's maximum-time residue and two slopes. No unrestricted LRC result. Next target: minimal height of an all-unsafe 13-row with fewer than nine small speeds, or an infinite primitive all-unsafe family with fixed low margin.

## Exact census C++
Compile with C++17 or later. The search is exhaustive by maximum height, with threshold M<3/20, stopping at the first height with any examples.

```cpp
#include <bits/stdc++.h>
using namespace std;
using V=vector<int>;
struct R{int a=0,b=1;bool zero=false;};
bool cov(V v){int g=0;for(int x:v)g=gcd(g,x);if(g!=1)return false;for(int q=8;q<=14;q++){bool ok=false;for(int x:v)ok|=x%q==0;if(!ok)return false;}return true;}
bool scan(V v, bool print=false){set<int> ds;for(int i=0;i<13;i++)for(int j=i;j<13;j++)ds.insert(v[i]+v[j]); R p; R z[13];for(int d:ds)for(int a=1;a<=d/2;a++){int best=d,second=d,ix=-1;for(int i=0;i<13;i++){int x=v[i]*a%d;x=min(x,d-x);if(x<best){second=best;best=x;ix=i;}else second=min(second,x);}if(best*p.b>p.a*d)p={best,d,false};if(ix<0||best==second)continue;auto &r=z[ix];if(second*r.b>r.a*d)r={second,d,best==0};else if(second*r.b==r.a*d)r.zero|=best==0;}
if(p.a*20>=3*p.b)return false;int good=0;for(auto r:z)good+=!r.zero&&r.a*p.b>p.a*r.b;
if(print||good==13){cout<<"good "<<good<<" M "<<p.a<<"/"<<p.b<<" V ";for(int x:v)cout<<x<<",";cout<<endl;if(good==13)return true;}return false;}
int main(){for(int h=13;h<=24;h++){long long hits=0,win=0;V v;function<void(int)> rec=[&](int a){if(v.size()==12){v.push_back(h);if(cov(v)){hits++;win+=scan(v);}v.pop_back();return;} for(int x=a;x<=h-(12-(int)v.size());x++){v.push_back(x);rec(x+1);v.pop_back();}};rec(1);cerr<<"h "<<h<<" hits "<<hits<<" allunsafe "<<win<<endl;if(win)break;}}

```

## Independent Fraction replay

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
def norm(x):return min(x%1,(-x)%1)
def val(V,t):return min(norm(v*t) for v in V)
def opt(V):
 m=F(0);P=set()
 for d in {2*v for v in V}|{v+w for v,w in combinations(V,2)}:
  for a in range(1,d//2+1):
   k=min(min(v*a%d,-v*a%d) for v in V)
   if k*m.denominator>m.numerator*d:m=F(k,d);P={F(a,d)}
   elif k*m.denominator==m.numerator*d:P.add(F(a,d))
 return m,P
def check(V):
 assert gcd(*V)==1 and all(any(v%q==0 for v in V) for q in range(8,15))
 m,P=opt(V);print('parent',V,m,sorted(P))
 for w in V:
  u,T=opt([v for v in V if v!=w]);assert u>m
  assert all(0<norm(w*t)<u for t in T)
  print(w,u,[(str(t),str(norm(w*t))) for t in sorted(T)])
check((3,6,7,8,9,11,12,13,14,15,16,20,23))
check((2,3,8,11,13,14,15,17,18,20,21,23,24))
# exact local formula
def chart(C):
 D={2*v for v in C}|{v+w for v,w in combinations(C,2)}|{w-v for v,w in combinations(sorted(C),2)}
 X=sorted({F(a,d) for d in D for a in range(d+1)})
 Y=[val(C,t) for t in X];m=max(Y);A=[]
 for i,t in enumerate(X):
  if Y[i]!=m:continue
  assert i>0 and i+1<len(X)
  for j,e in [(i-1,-1),(i+1,1)]:
   eta=abs(X[j]-t)/2;d=(m-val(C,t+e*eta))/eta;assert d>0
   A.append((t,e,d,eta))
 gamma=min([m-y for y in Y if y<m]+[d*eta for t,e,d,eta in A])
 N=max(F(max(C)),m*max(C)/gamma,max(2*m/eta for t,e,d,eta in A))
 return m,A,N
def predict(m,A,n):
 z=F(0)
 for t,e,d,eta in A:
  r=n*t%1
  if norm(r)>=m:return m
  s=r if r<=F(1,2) else r-1
  z=max(z,m-d*(m-e*s)/(n+d))
 return z
checks=0
for C in [(1,2),(1,2,3),(1,3,4),(2,5),(1,4,7),(2,3,7),(1,2,4,6),(1,3,5,7)]:
 m,A,N=chart(C)
 for n in range(int(N)+1,int(N)+9):
  assert opt((*C,n))[0]==predict(m,A,n);checks+=1
 print('chart',C,m,N)
print('local exact checks',checks)

```
