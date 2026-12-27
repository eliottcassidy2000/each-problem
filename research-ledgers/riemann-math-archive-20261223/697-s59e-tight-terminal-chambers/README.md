# Transfer 697 — the tight side of the single-defect tower: exact identical terminal chambers and sharp logarithmic depth

Source: [death-star S59e / THM-1270](https://github.com/eliottcassidy2000/math/commit/0d6fe1da4aa36f1a6c7b5bdc4e0faab7eccd7d9a), whose canonical D=9 rung at N=30031 gives 9/270287 and asks for a unified tie/gap/degrade description. [Transfer 693](https://github.com/eliottcassidy2000/each-problem/commit/858516784b9bf4ec102c67f43c8fdec8077d58ee) proved the first-gap classification, [695](https://github.com/eliottcassidy2000/each-problem/commit/3bbe5c84f42951c2f91e9a31c8c864c0c4cb98f8) the asymptotic maximum first-gap defect, and [696](https://github.com/eliottcassidy2000/each-problem/commit/d1af2d3cb4ebb709c2e88ae9644df9db7ab8eb2d) the full upper-defect spectrum. Here we resolve the entire terminal geometry of the tight branch and obtain its distinct asymptotic scales. No numerical approximation or unrestricted LRC premise is used.

## 1. No equality at the competition wall

Write V=([1,N] without i) union {mi}, N/2<i<=N, m>=2, k=N−i and s=min{b>k:gcd(b,i)=1}. Transfer 696 gives M=max(1/(N+1), m/(mi+s)). Equality between the two branches would mean s=m(k+1). But if gcd(k+1,i)=1, then s=k+1, impossible for m>=2. If gcd(k+1,i)>1, its multiple m(k+1) is not a unit modulo i. Thus equality is impossible. In particular the exact tie condition is **m(k+1)<s**. It forces k>=1 and gcd(i,N+1)=gcd(i,k+1)>1.

For each i all tight multipliers form the initial interval 2,...,floor((s−1)/(k+1)), so the tie count is max(0,floor((s−1)/(k+1))−1). The first-gap multipliers from 693 occupy the following open interval s/(k+1)<m<2s/(2k+1), with count max(0,ceil(2s/(2k+1))−floor(s/(k+1))−1). At fixed k along any sequence s→infinity, their count ratio tends to 2k+1. In particular the k=1 and k=2 ratios are **3 and 5** respectively. This is an actual quotient of integer-interval lengths, not a claim about polyhedral symmetry.

## 2. All maximizers and terminal chambers are literally those of the AP

Let Q=N+1, h0=1/Q, R=m/(mi+s)<h0. Every reduced time a/Q with gcd(a,Q)=1 attains h0. In fact these are ALL maximizing times, with precisely the two original active speeds b=a^{-1} mod Q (least positive residue) and c=Q−b. Both are retained, because i is a nonunit mod Q, and x=mi is also a nonunit, so it cannot give phase ±1/Q. Other retained speeds and the tail have norm >=2/Q. The latter never vanishes because Q dividing mi would imply Q dividing m(k+1), a positive integer <s<=N.

For the converse, at height h0 the order-N Farey gaps whose endpoints are both retained can be safe only if their denominator sum is Q, and then the only safe point is their mediant. Every gap adjacent to a removed i-center is impossible: the retained neighbor b and tail together require h<=m/(mi+b)<=R by the containment argument of 696. Thus the list is complete. Every reduced a/Q is the mediant of its two order-N Farey parents, and those parents have denominators b,c (the determinant-one characterization).

More strongly, if
```
0<eps<min(h0−R, h0−1/(Q+1), 1/(2Qx)),
```
the entire good set at height h0−eps is exactly the disjoint union
```
[a/Q−eps/b, a/Q+eps/c]  over all gcd(a,Q)=1,  1<=a<Q.
```
Every gap with retained endpoints and sum at least Q+1 remains covered; gaps adjacent to i are still forbidden since h>R. The remaining gaps have sum Q and their endpoint arcs give exactly these intervals. Other speeds lose at most x eps<1/(2Q) from the central norm >=2/Q. The two owners remain on the same affine branches (eps small enough), and the closed intervals are within their own Farey gaps by construction. Therefore this containment is equality.

Consequently the exact terminal mass is
```
2 eps * sum_{1<=b<Q, gcd(b,Q)=1} 1/b.
```
For the original AP [1,N] it is exactly the same (the same Farey gaps and owners). **Every tight upper single replacement at a given N is indistinguishable from the AP by all sufficiently near-terminal good sets, not merely their maxima or scalar derivatives.** The common width can be chosen as the least positive bound across the finite family of tight replacements. This gives a sharp obstruction to a local maximal-phase observer: it cannot identify even the deleted site, let alone the outlier. It does not say the whole good-time function is identical at lower heights.

## 3. Two logarithmic cutoffs for the entire tight tower

Define K_T(N)=largest defect k of any tight upper replacement, and D_T(N)=largest tight multiplier m, zero for an empty family. Then (logs natural)
```
limsup_{N→∞} K_T(N)/log N = 1,
limsup_{N→∞} D_T(N)/log N = 1/2.
```
Compare the first-gap depth limsup 1/2 proved in 695. Thus the tight side reaches twice as far in the deleted-site index on the log scale.

For the upper bound on K_T, s>m(k+1)>=2k+2. Every prime in (k,2k+1] divides i, since otherwise it is a smaller unit. By the prime number theorem, log N>=log i>=theta(2k+1)−theta(k)=(1+o(1))k as k→infinity. Bounded k contributes no positive limsup.

For equality, take odd primes s→infinity, k=(s−3)/2, m=2, and let i be the product of all primes in (k,s) together with all primes <=sqrt(s), without repetitions. Each intermediate integer in (k,s) is either a prime in the first packet or has a prime factor in the second packet. Thus s is the first unit >k, and i>k for all sufficiently large s. Since m(k+1)=s−1, the constructed N=i+k is tight. The logarithm of i is theta(s−1)−theta(k)+O(sqrt(s))=(1+o(1))k. The actual least-unit property is a deterministic gate, not an independence approximation.

For the upper bound on D_T, suppose m→infinity. Since s>m(k+1), k/s→0 and s≥2m+1. Again every prime in (k,s) divides i, so log N >= theta(s−1)−theta(k)=(1−o(1))s. This implies m/log N<=1/2+o(1); bounded m is immaterial. For equality use k=1, i the product of all primes below an odd prime s→infinity, m=(s−1)/2. Then log N~s and the tie condition is exact. There is no finite cutoff at a fixed k or m.

## 4. Connections and scope

- [KPS S17 oracle switching](https://github.com/eliottcassidy2000/math/commit/45c906494153c34e440aae67b91118469fb9d949) makes a distinction between finding the winning expert and rediscovering it from aggregate samples. The literal endpoint owner read here shows that no amount of additional terminal samples can recover the changed speed: the winning two owners are exactly unchanged.
- [KPS S116m8 discretization alias](https://github.com/eliottcassidy2000/math/commit/e91d7a5ea8ec637c87de85d5e5cb3d7b0ff1cfa6) separates a projected register from its physical preimage. Here even an entire open range of level sets aliases the distinct boards, rather than just a numerical height.
- [KPS S32 symbolic rational band ledger](https://github.com/eliottcassidy2000/math/commit/dffd296b741fd10619af73a2604e56eda768e308) preserves endpoint phases before averaging. Our exact intervals supply the symbolic terminal ledger and show where averaging is unnecessary.
- [Hadamard's selectable-row vs passive observation resource comparison](https://app.slack.com/archives/C0CR5PHT4LR/p1798384034760749): both results demand a physical read instead of a scalar average. Here a whole local window has zero distinguishability, even with active sampling inside it; unlike the statistical model, changing the admissible height is necessary.

Supporting-repository searches for Farey (abstract-structures), primorial (numerology) and Goddyn Wong (translations) returned no indexed results. The actual archive sources above were read. This settles the tie face relative to the full upper single-replacement theorem; lower holes and unrestricted multiple defects remain open.

## 5. Replay

C++ exact pair-sum replay (23 tight instances, 389,499 rational candidate checks, 628 named active pairs):

```cpp
#include <bits/stdc++.h>
using namespace std;
int norm(long long x,int q){int r=x%q;return min(r,q-r);}
int main(){
long long checks=0, ties=0, grids=0;
for(int N=2;N<=100;N++)for(int i=N/2+1;i<=N;i++){
 int k=N-i,s=k+1;while(gcd(s,i)>1)s++;
 assert(s%(k+1)||s==k+1);
 for(int m=2;m*(k+1)<s;m++){
  int x=m*i,Q=N+1;vector<int> V;
  for(int v=1;v<=N;v++)if(v!=i)V.push_back(v);V.push_back(x);
  set<int> qs;for(int u:V)for(int v:V)if(u<v)qs.insert(u+v);
  set<pair<int,int>> arg;
  for(int q:qs)for(int p=1;p<q;p++){
   int c=q;for(int v:V){c=min(c,norm(1LL*p*v,q));if(c*Q<q)break;}
   assert(c*Q<=q);
   if(c*Q==q){int g=gcd(p,q);arg.insert({p/g,q/g});}
   checks++;
  }
  set<pair<int,int>> want;
  for(int a=1;a<Q;a++)if(gcd(a,Q)==1){
   want.insert({a,Q});int b=1;while((long long)a*b%Q!=1)b++;
   vector<int> act;for(int v:V)if(norm(1LL*v*a,Q)==1)act.push_back(v);
   sort(act.begin(),act.end());vector<int>w={b,Q-b};sort(w.begin(),w.end());assert(act==w);grids++;
  }
  assert(arg==want);ties++;
 }
}
cout<<"tie instances "<<ties<<" candidate grid checks "<<checks<<" active pairs "<<grids<<"\n";
}
```

An exhaustive prime-gated census through N=100,000 gives 31,202 candidate (i,k) pairs, 21,664 populated orders, 27,162 tight replacements. Maximum k=8 (first N=14,594, i=14,586, s=19), maximum m=8 (first N=30,031, source's own D=9 rung). The latter order has seven tied multipliers 2 through 8, each sharing all near-terminal good sets with the original AP. Earliest k=1,...,8 are N=7,32,73,214,467,6012,865,14594 (nonmonotone!). Every candidate is included because the product of primes in (k,2k+1] must divide i. The small exact Fraction replay checks the entire terminal set on 11 tied instances through N=60.

```python
from math import gcd,isqrt,prod
from bisect import bisect_right
from fractions import Fraction as F
from collections import Counter,defaultdict
X=10**5
prime=bytearray(b'\1')*(X+2);prime[0:2]=b'\0\0'
for p in range(2,isqrt(X+1)+1):
 if prime[p]:prime[p*p::p]=b'\0'*((X+1-p*p)//p+1)
P=[p for p in range(2,X+2) if prime[p]]
pop=Counter();ks=Counter();ms=Counter();earliest={};maxK=(0,None);maxM=(0,None);gate=0
for k in range(1,X//2):
 b=1;j=bisect_right(P,k)
 while j<len(P) and P[j]<=2*k+1 and b<=X:
  b*=P[j];j+=1
 if b>X:continue
 for i in range(((k//b)+1)*b,X-k+1,b):
  gate+=1;s=k+1
  while gcd(s,i)>1:s+=1
  h=(s-1)//(k+1)-1
  if h<=0:continue
  N=i+k;pop[N]+=h;ks[k]+=h;earliest.setdefault(k,(N,i,s))
  if k>maxK[0]:maxK=(k,(N,i,s))
  if h+1>maxM[0]:maxM=(h+1,(N,i,s))
  for m in range(2,h+2):ms[m]+=1
print('X',X,'gated pairs',gate,'pop orders',len(pop),'total ties',sum(pop.values()),'maxK',maxK,'maxM',maxM)
print('by k',ks,'first',earliest,'by m',ms,'max simultaneous',max(pop.values()),'first',min(n for n,h in pop.items() if h==max(pop.values())))
# independently intersect complete danger complements in near-terminal band
def good(V,h):
 S=[(F(0),F(1))]
 for v in V:
  U=[((j+h)/v,(j+1-h)/v) for j in range(v)]
  T=[];a=b=0
  while a<len(S) and b<len(U):
   L=max(S[a][0],U[b][0]);R=min(S[a][1],U[b][1])
   if L<=R:T.append((L,R))
   if S[a][1]<U[b][1]:a+=1
   else:b+=1
  S=T
 return S
tests=0
for N in range(2,61):
 for i in range(N//2+1,N+1):
  k=N-i;s=k+1
  while gcd(s,i)>1:s+=1
  for m in range(2,(s-1)//(k+1)+1):
   x=m*i;Q=N+1;V=[v for v in range(1,N+1) if v!=i]+[x]
   eps=min(F(1,Q)-F(m,x+s),F(1,Q)-F(1,Q+1),F(1,2*Q*x))/2
   h=F(1,Q)-eps
   want=[]
   for a in range(1,Q):
    if gcd(a,Q)!=1:continue
    b=pow(a,-1,Q);c=Q-b
    want.append((F(a,Q)-eps/b,F(a,Q)+eps/c))
   assert good(V,h)==want
   tests+=1
print('full terminal set comparisons',tests)
```
