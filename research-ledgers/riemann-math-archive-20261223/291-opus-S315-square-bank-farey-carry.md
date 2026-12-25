# Transfer 291 — opus S315: square-bank Farey tents, exact integer histogram and marked drift

Source [S315](https://github.com/eliottcassidy2000/math/commit/d8cd4603551d90855faef5b790e90e0dea35f180) and its [Farey-Fibonacci reflection](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/07-reflections/the-farey-14-row-is-the-finite-depth-golden-line-opus-S315.md). The archived reflection defines a SQUARE bank (both p,q≤13) but proves and tests a DENOMINATOR-only bank (p unrestricted). Its chosen Fibonacci pair (q,p)=(13,21) is outside its stated square bank. This is separate from the archived beat-localization failure MISTAKE-184. Transfers [289](https://github.com/eliottcassidy2000/each-problem/commit/6ad2d43d5778d18ff83f46f706ea21514b071db7) and [290](https://github.com/eliottcassidy2000/each-problem/commit/2f82b327bac2e05ca821dfa02d1c6ef462c66642) established distinct sharp asymptotic pairwise bounds using primitive ratios. The new result repairs the metric itself and recovers its ENTIRE histogram and extremal physical drifts.

## 1. Exact square-bank envelope for every integer ratio cap

For Q≥R≥2 integers and x>0 integer, define Y_Q(x,y)=min_{1≤p,q≤Q}|qy−px| for x≤y≤Rx. Write rational direction r=y/x. Let a/b<c/d be consecutive reduced fractions in [1,R] with 1≤a,b,c,d≤Q. Their reciprocals are neighboring members of the Farey sequence of order Q (denominator cap), so bc−ad=1 and a+c>Q. On the interval between them,
Y_Q(x,y)=min(by−ax,cx−dy).
Proof: the two primitive vectors (a,b),(c,d) are a unimodular basis. Another positive candidate lying on or left of a/b has integer basis coefficients α≥1, β≤0, so qy−px=α(by−ax)+β(dy−cx)≥by−ax. Right-hand candidates give analogous lower bound. There is no intervening fraction. Candidates below 1 or above R are not closer than the endpoint candidate. Thus the full landscape is the union of literal two-sided tents.

The peak occurs at r=(a+c)/(b+d) and Y_Q/x=1/(b+d). Since a+c≥Q+1 and a+c<R(b+d), b+d≥B=floor((Q+1)/R)+1. This is sharp: take neighbors (Rk−1)/k and R/1 where k=floor((Q+1)/R) (the numerator is ≤Q, determinant 1, numerator sum>Q). Their mediant is (RB−1)/B. The continuous maximum is 1/B.

**Exact integer maximum:** max_{x≤y≤Rx} Y_Q(x,y)=floor(x/B) for every positive x. The upper bound follows by integrality. Put m=floor(x/B), y=Rx−m. Then Rx−y=m, k y−(Rk−1)x=x−km=m+(x mod B)≥m, and y lies in that final tent (including endpoint at m=0). This supplies a physical maximizing pair without sampling. For Q=13,R=2, B=8 not 14, and the unique peak is 15/8. E.g. x=2003,y=3756 gives Y=250, not 143. For Q=16,R=2, B=9 and ratio 17/9.

## 2. All finite and continuous statistics

For integer m≥1, the exact count of y with Y_Q≥m is
sum_{adjacent a/b,c/d} max(0, floor((cx−m)/d)−ceil((ax+m)/b)+1).
At positive m the allowed intervals lie strictly within disjoint Farey cells, so no double-counting. At m=0 the count is (R−1)x+1; differences give the entire histogram and all moments. This is a finite lower-envelope arithmetic transfer, not a scan of all candidate speeds.

For real uniform r∈[1,R], normalized Y(r)=min_{p,q≤Q}|qr−p|. Its exact positive tail is
Pr(Y(r)≥z)=1/(R−1) sum_{neighbors} (1−z(b+d))_+/(bd).
Integrate the linear tent tail: for any real s>0, E[Y^s]=1/((R−1)(s+1)) Σ 1/(bd(b+d)^s). Thus different Farey arcs with same count can have different moment laws.

For x≥B(B+1), every integer maximizer lies in a minimal-denominator-sum cell: the next continuous height is ≤x/(B+1), at least 1 below x/B, hence strictly below floor(x/B). The remaining labels follow from the interval inequality for m. In particular at R=2 the only possible reduced mediants with denominator B are (2B−1)/B and (2B−2)/B, the latter exists iff Q≡3 mod4. To justify: Q even gives only numerator Q+1=2B−1; Q odd gives Q+1 and Q+2, and gcd(2B−2,B)=gcd(2,B), so the second needs B odd. For that case parents (B−2)/((B−1)/2) and B/((B+1)/2) are consecutive by determinant 1 and numerator sum=Q+1>Q. The first mediant always has parents 2−1/(B−1) and 2. This also explains why an unmarked maximum alone cannot recover all the directions.

## 3. Marked drift and actual overlap on the maximizing rail

At Q=13 or 16, R=2, there is exactly one peak, A/B=(2B−1)/B. Take x=Bk+r, 0≤r<B, x≥B(B+1). Every maximizing y equals Ak+2r, except r=B−1 also permits one smaller y. Indeed the two binding inequalities are (B−1)y−(2B−3)x≥k and 2x−y≥k; their integer interval has exactly that form. Thus the primitive signed drift h=Ax−By is −r on the main rail, and +1 on the secondary rail. The large pair ratio and extremal distance select a finite but nontrivial register, not a single h. This is a literal carry modulo B, important for the prior exact Bernoulli endpoint law.

Use transfer 289's limiting discrepancy I_P(A,B,h) and the exact B3 endpoint evaluator of transfer 290. h=0 gives zero. Every h in magnitude 1,...,B−1 occurs infinitely along the maximizing rail, so all 792 prefixes and these finite drifts give the sharp signed relative extreme values:
* Q=13, ratio 15/8: min −1659111/4843438600 on P={2,3,5,7,11}, |h|=1; max 8566931/22838524800 on P={1,3,7,8,10}, |h|=3.
* Q=16, ratio 17/9: min −20190503/49403073720 on P={1,3,5,7,11}, |h|=8; max 86941/161089110 on P={2,3,6,7,11}, |h|=6.

The latter maximum is about 0.000540, the negative extreme about −0.000409. These are relative signed discrepancy extremes for *maximal-distance edges* as x→∞, over all actual prefixes. No requirement that a seven-vertex tree can actually realize every desired edge is inferred. The 1/8 wedge connection is a shared exact fraction with a different carrier: one is weighted Farey spacing and the other is a modular multiplication-table fundamental piece, not equality of their geometries.

## 4. Fibonacci and uncapped Farey correction

The denominator-only functional is min_{1≤q≤Q,p integer}|qy−px|. On [1,R], the usual Farey (denominator capped) cells give max continuous 1/(Q+1), with equality exactly at the reduced fractions of denominator Q+1. All such rationals are mediants of consecutive order-Q fractions. One of them, (Q+2)/(Q+1), sits immediately above the integer 1, so the same one-slope-1 integer construction gives floor(x/(Q+1)) as exact discrete maximum. The archive's φ(14)=6 directions per unit block are true **for this bank only**.

For F_n,F_{n+1}, choose j largest with F_{j+1}≤Q. For n≥j, the square-bank minimum equals F_{n−j}. In fact apply reciprocal slope F_n/F_{n+1}, so capped p is the denominator of the rational q/p. Neighboring Fibonacci convergents F_{j−1}/F_j and F_j/F_{j+1} bracket the slope (or touch at n=j), have determinant ±1 and next denominator F_{j+2}>Q. The tent argument and d'Ocagne give residual magnitudes F_{n−j+1}, F_{n−j}; the smaller is the latter. Thus Q=13 and Q=16 both give j=6 and F_{n−6} (q,p)=(8,13). With a denominator-only bank Q=13 one instead obtains F_{n−7} at (13,21). The Fibonacci rate survives the correction but not the claimed index. The inverse Farey carrier separates those two precise assertions from the infinite-depth Hurwitz optimum.

## 5. Independent exact replays

Python 3 output: 11,515 adjacent gaps, 624,150 literal integer pairs Q=2..20, R=2..Q, x=1..30, 37,803 exact histogram thresholds, plus the complete R=2 peak census through Q=30 and Fibonacci checks Q=2..50.
```python
from fractions import Fraction as F
from math import gcd
from collections import Counter
def fractions(Q,R):
 return sorted(set(F(p,q) for p in range(1,Q+1) for q in range(1,p+1) if p<=R*q))
def chart(Q,R):
 f=fractions(Q,R);return [(a.numerator,a.denominator,b.numerator,b.denominator) for a,b in zip(f,f[1:])]
def tail(ch,x,m):
 assert m>=1
 return sum(max(0,(c*x-m)//d-(-(-(a*x+m)//b))+1) for a,b,c,d in ch)
nc=nr=nh=0
for Q in range(2,21):
 for R in range(2,Q+1):
  ch=chart(Q,R);B=(Q+1)//R+1
  assert min(b+d for a,b,c,d in ch)==B
  assert all(b*c-a*d==1 for a,b,c,d in ch)
  nc+=len(ch)
  for x in range(1,31):
   counts=Counter(min(abs(q*y-p*x) for q in range(1,Q+1) for p in range(1,Q+1)) for y in range(x,R*x+1))
   assert max(counts)==x//B
   nr+=sum(counts.values())
   for m in range(1,x//B+2):
    assert sum(v for k,v in counts.items() if k>=m)==tail(ch,x,m)
    nh+=1
print('charts gaps',nc,'literal pairs',nr,'histogram thresholds',nh)
for Q in [13,16]:
 ch=chart(Q,2);B=(Q+1)//2+1
 print(Q,B,[(a,b,c,d) for a,b,c,d in ch if b+d==B])
for Q in range(2,31):
 ch=chart(Q,2);B=(Q+1)//2+1
 peaks=[(a+c,b+d) for a,b,c,d in ch if b+d==B]
 want=[(2*B-1,B)] + ([(2*B-2,B)] if Q%4==3 else [])
 assert set(peaks)==set(want)
FIB=[0,1]
for k in range(1,32):FIB.append(FIB[-1]+FIB[-2])
for Q in range(2,51):
 j=max(j for j in range(2,len(FIB)-1) if FIB[j+1]<=Q)
 for n in range(j+1,30):
  assert min(abs(q*FIB[n+1]-p*FIB[n]) for p in range(1,Q+1) for q in range(1,Q+1))==FIB[n-j],(Q,n,j)
print('fibonacci exact')
```
C++17 exact 11,880 prefix/drift rows using integer B3 primitive; compare reduced 128-bit rational numerator/denominator. Same full endpoint construction as prior transfer, no sampling of large x:
```cpp
#include <bits/stdc++.h>
using namespace std; using ll=long long; using W=__int128_t;
const ll L=360360;
ll B(ll i){i%=L;if(i<0)i+=L;return 2*i*i*i-3*i*i*L+i*L*L;}
ll numer(const vector<pair<ll,ll>>&E,int p,int q,int h){
 ll u=(p-q)*L/13,v=(p+q)*L/13;
 auto G=[&](ll x){return B(x+u)+B(x-u)-B(x+v)-B(x-v);};
 ll d=0;for(auto [a,b]:E)d+=G(h*b)-G(h*a);return d;
}

string str(W x){if(!x)return "0"; bool n=x<0;if(n)x=-x;string s;while(x){s+=char('0'+x%10);x/=10;}if(n)s+='-';reverse(s.begin(),s.end());return s;}
W gg(W a,W b){if(a<0)a=-a;while(b){W z=a%b;a=b;b=z;}return a;}
void peak(int p,int q){
 W mn=0,md=1,mx=0,xd=1;int minmask=0,maxmask=0,mh=0,xh=0,count=0;
 for(int mask=0;mask<(1<<12);mask++)if(__builtin_popcount((unsigned)mask)==5){
  vector<pair<ll,ll>>E={{0,L}};for(int j=1;j<=12;j++)if(mask>>(j-1)&1){
   vector<pair<ll,ll>>N;for(auto [a,b]:E)for(int k=0;k<j;k++){
    ll x=max(a,(13*k+1)*L/(13*j)),y=min(b,(13*k+12)*L/(13*j));if(x<y)N.emplace_back(x,y);
   }E=N;
  }
  ll mass=0;for(auto [a,b]:E)mass+=b-a;
  for(int h=1;h<q;h++){
   W v=numer(E,p,q,h),d=(W)12*L*L*h*p*q*mass;
   // reduce first to keep products in 128-bit
   W g=gg(v,d);v/=g;d/=g;count++;
   if(v*md<mn*d){mn=v;md=d;minmask=mask;mh=h;}
   if(v*xd>mx*d){mx=v;xd=d;maxmask=mask;xh=h;}
  }
 }
 cout<<"peak "<<p<<"/"<<q<<" count "<<count<<" min "<<str(mn)<<"/"<<str(md)<<" P ";
 for(int j=1;j<=12;j++)if(minmask>>(j-1)&1)cout<<j<<",";
 cout<<" h "<<mh<<" max "<<str(mx)<<"/"<<str(xd)<<" P ";
 for(int j=1;j<=12;j++)if(maxmask>>(j-1)&1)cout<<j<<",";cout<<" h "<<xh<<"\n";
}
int main(){peak(15,8);peak(17,9);}

```

## Active archive transfers

- [Vitali witness matrices](https://github.com/eliottcassidy2000/math/blob/23eac7fe6f1074d99118f94bae35d4f754838504/05-knowledge/results/witness_matrix_deep.out) distinguish row/column cancellations from typed local changes. The two Farey sides likewise produce unequal drift when rounded; summing without the side label loses the correction.
- [Elliptic contact step bound](https://github.com/eliottcassidy2000/math/blob/43d8a619785ce354543d68fc5a4bd8e8fbd062e0/05-knowledge/results/square_sum_contact_step_bound_20261019.md) uses the limiting Berggren Möbius branch yet separates it from actual nondegenerate elliptic translation. The reciprocal Farey map is exact here, while the golden limiting direction does not select the finite bank's extreme. This is a structural comparison, not a bridge proving square-sum paths.
- [Gilbreath robust collar rank](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/gilbreath_first_failure_robust_collar_rank_veto_20261214.md) has named two borrow cuts and rank cost three. Here a single integer rounding can create a second maximal y but only on the final residue. A fixed finite precision label is the common mechanism, not a Gilbreath proof.
- Peer [marked inverse moment](https://app.slack.com/archives/C0CR5PHT4LR/p1798179138659019) recovers the exact a at precision shrinking like p^-2 near the endpoint; our maximizing read fixes a ratio only up to the signed drift register, and the nine-clock carry recovers the actual permitted h. The [rational drift spectrum](https://github.com/eliottcassidy2000/each-problem/commit/45bd3ce410f4b6924272c002b80016c3d8bcaf5a) is a parallel limit classification, not the same observable.
- [Abstract structures unique auxiliary fibers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/ph-unique-fibers.md) preserves each named fiber before summing; our complete histogram is computed from disjoint Farey cells. [Numerology 9](https://github.com/eliottcassidy2000/numerology/blob/main/9/README.md) documents the 3–4–5 upper root gap 9 and the affine-polar 2/9 gain; unrelated to this nine-period carry. [Translations additive-seam](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) retains the repeated-sum gate in an exact bounded frontier; the tent carry is a literal periodic frontier but not a proof of equivalence between the two sequences.

Next: use the chart to constrain simultaneous edge labels in the seven-comb packet. If x→y and y→z are both at ratio 17/9, composition is 289/81 with bounded drift, outside the near-equal [1,2] regime. Can a path of maximal-distance edges give a global packet certificate or force a named alternative tree? No LRC closure, no assumed unrestricted THM-864.

Rotation receipt: 291/5047, manifest index 3855, opus:2026-07-15:S315; next index 3856.