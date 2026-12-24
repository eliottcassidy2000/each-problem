# S276: exact failure of the capped resonance sum; CRT conditional pair moment replacement

Source [Klein S276](https://github.com/eliottcassidy2000/math/commit/06c3b6a5ab76114021cc6949c859e2867dba9fa7). The source explicitly says its coupled per-offset cap is empirical. We show it is false even in its prime off-integer regime, then give a rigorous *average* statistic that keeps precisely the weighted endpoints the source's unweighted Koksma sum discards.

## Literal finite counterexample to HYP-6350

For integer w and positive e, e||w/e||=min(w mod e,e−w mod e). Thus the proposed capped resonance R is a sum of reciprocals of integer distances (with zero distance assigned weight one). The [S275 two-sheet theorem](https://github.com/eliottcassidy2000/each-problem/commit/7194d741505636a45f32264a45e556fc591c4ca2) already proves wEΦ~const·d for fixed K and d→∞, while all e grow and min||w/e||>1/10, so R=O(1/d). These ratios wEΦ/R grow quadratically in d along prime far speeds. No coefficient independent of the core can fix the proposed inequality.

Here is a small exact signed integration certificate. At d=2940, C={0,2940,5880,8820,11760,14700,2941}, w=22051 (prime by trial division through 148), K=15. All boundary points of the old mask have denominators dividing D=420d(d+1). The scaled signed error wEΦ is
    1796796046939/457574896800 > 3.926,
while
    R=215193546929/69683702622456 < .003089.
Their ratio is 5216975058670907015477591/4102798542835963830300 >1271, as opposed to the proposed .61. Even the weaker .61(k−1)=3.66 fails. This is not a crossing of the actual Φ cap; the unscaled error is only about .000178. Lower d=840,1680 already show ratios 104,414. The exact C++ replay below evaluates all old-sector intervals and the true periodic primitive; no finite quadrature is used. At d=4620 and prime w=34651 the scaled correction is 48790465827809/7908530968800≈6.16935.

## Corrected finite-period energy

For each fixed core let the actual missing-sector mask on a cell (a,b) be M, size N. Define β_N=ψ(N−1)−ψ(N), with ψ the archived cubic. Write
    G_s(x)=(B₂({x−(s+1)/7})−B₂({x−s/7}))/2
with B₂(t)=t²−t+1/6. This is a continuous periodic mean-zero primitive of the centered sector indicator. The signed integer coefficient h at a marked endpoint (a/d,s), reduced a/d, is the sum of 252β_N from interval right endpoints minus corresponding left endpoints, after identifying endpoints modulo one. Let T be the nonzero list. Then for every positive integer w (also for the periodic extension to w=0)
    C(w)=w EΦ(C,w)= (1/252) Σ_(a,d,s,h in T) h G_s(aw/d).
Here EΦ at repeated speeds is understood as the correction for adjoining the duplicate phase, which leaves the observed mask unchanged but is still compared to an independent new phase. This identity retains ownership weights and has exact period dividing L=lcm(d).

The following evaluation of the first two moments over all residue classes of w modulo L does **not** require enumerating L. For g|d set
    M_(a,d,s;g)(r)= [(B₂({ar/g−(d/g)(s+1)/7})−B₂({ar/g−(d/g)s/7}))]/[2(d/g)²].
Indeed condition on w≡r mod g. Because gcd(a,d)=1, the remaining sample of aw/d is a complete translate of a grid of size d/g. The Bernoulli multiplication identity gives the displayed conditional mean, with no weights thrown away. Also M is identically zero if 7|d/g.

For a pair of endpoint denominators d,e set g=gcd(d,e). Given w mod g, the two fine residues mod d,e are independent by the CRT (each compatible pair occurs exactly once modulo lcm(d,e)). Therefore the exact pair moment is
    E[G_s(aw/d) G_t(bw/e)] = (1/g) Σ_(r=0..g−1) M_(a,d,s;g)(r) M_(b,e,t;g)(r).
Consequently the signed mean of C is the h-weighted sum of M at g=1, and the second raw moment is the sum of these pair products weighted by h_i h_j/252². Subtract the squared mean to get variance. The cost is governed by gcd denominators, not L; negative cross terms are retained. This is a real CRT conditional-independence statement; it is not the source's false inference that the physically marked endpoints are an unweighted equidistributed bank. Markov's inequality gives, for every B>0, a rigorous fraction ≤E[C²]/B² of residues with |C|>B. It does not give a pointwise bound, nor by itself any bound for the sparse prime subsequence.

Three exact independent direct-period checks:

| core | period L | marked terms | mean | variance | max absolute C |
|---|---:|---:|---|---|---|
|0..6|420|174|−31/17640|95270753231/2058386904000|38483/52920|
|0,1,2,3,4,5,7|2940|204|1/1960|188892882581/2401451388000|431251/432180|
|0,1,2,3,4,6,8|168|186|295/74088|1214274055/16467095232|4679/6174|

The same Bernoulli conditional law generalizes to every sector count q by replacing 7 by q. For prime q the veto condition is a surviving q-adic denominator grade. In particular an upper endpoint grade cannot couple to a lower one when the ratio d/g includes q. This makes a conductor-energy attack precise at finite level, independent of any conjectural uniform discrepancy constant.

## Connections

- [Prime-clock time tomography](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/prime-clock-time-tomography/README.md), [rational offset source](https://github.com/eliottcassidy2000/math/blob/f853369b09e10a99c2d673d4662b9f862d6f852c/research/lagrange_prime_heat_clock_rational_time_tomography_20261212.md): common lifts are specified by an actual residue relation, not marginal reachability.
- [49: two Bernoulli registers](https://github.com/eliottcassidy2000/numerology/blob/main/49/erdos-prime-adic-seven-sector-boundary-martingale.md), [height filtration theorem](https://github.com/eliottcassidy2000/each-problem/commit/2b3ab24ea068978e446b406a583077467f04cbef): conditional height-two vanishing extends here to pairs with arbitrary gcd, not merely adjacent prime-adic layers.
- [Mixed modular height as bit-reversal phase integral](https://github.com/eliottcassidy2000/translations/blob/main/one-apex-mixed-modulus-height-to-bit-reversal-phase.md), [original phase law](https://github.com/eliottcassidy2000/each-problem/commit/347c809e34feab134384587794ba608c77f03ac1): a selected phase cannot be replaced by the uniform marginal.
- [Boxeph S68 conductor energies](https://github.com/eliottcassidy2000/each-problem/commit/f856a7f2171c47c2c82279f3ac0da620df781cc5) uses Ramanujan-sum class data to sum named conductor energies. Here the direct conditional gcd identity evaluates cross moments without the full frame and includes their signs. The precise useful target is a uniform bound on this *weighted* energy or actual tail mass, not the false 0.61R cap. General LRC14 remains open.

## Exact replay: counterexample


```cpp
#include <bits/stdc++.h>
using namespace std;using I=__int128_t;using ll=long long;
string out(I a){if(!a)return "0"; bool neg=a<0;if(neg)a=-a;string s;while(a){s+='0'+a%10;a/=10;}if(neg)s+='-';reverse(s.begin(),s.end());return s;}
I gcd128(I a,I b){if(a<0)a=-a;if(b<0)b=-b;while(b){I t=a%b;a=b;b=t;}return a;}
bool prime(ll v){for(ll p=2;p*p<=v;p++)if(v%p==0)return false;return v>=2;}
int main(){for(ll d=420;d<=5040;d+=420){ll w=15*d/2+1;if(!prime(w))continue;vector<ll>C={0,d,2*d,3*d,4*d,5*d,d+1};ll D=420*d*(d+1);vector<ll> cuts={0,D};for(ll e:C)if(e)for(ll j=1;j<7*e;j++)cuts.push_back(j*(D/(7*e)));sort(cuts.begin(),cuts.end());cuts.erase(unique(cuts.begin(),cuts.end()),cuts.end());
 auto G=[&](ll x,int s)->I{ll T=((I)w*x%D-s*(D/7)+D)%D;return (T<=D/7)?-3*(I)D+42*(I)T:4*(I)D-7*(I)T;};
 int weight[8]={0,168,74,10,-24,-28,-2,54};I val=0;for(size_t j=1;j<cuts.size();j++){ll a=cuts[j-1],b=cuts[j];int mask=0;for(ll e:C)mask|=1<<((I)7*e*(a+b)/(2*D)%7);int N=7-__builtin_popcount((unsigned)mask);for(int s=0;s<7;s++)if(!(mask>>s&1))val+=(G(b,s)-G(a,s))*weight[N];}
 I den=(I)49*252*D,g=gcd128(val,den);double R=0;for(ll e:C)if(e>=2){ll h=min(w%e,e-w%e);R+=1.0/max(1LL,h);}
 cout<<d<<" "<<w<<" cells="<<cuts.size()-1<<" scaled="<<out(val/g)<<"/"<<out(den/g)<<" decimal="<<(double)val/(double)den<<" R="<<R<<" ratio="<<(double)val/(double)den/R<<"\n";
 }}

```

## Exact replay: moments

```python
from fractions import Fraction as F
from functools import lru_cache
from collections import Counter
from math import gcd,lcm
W=(0,168,74,10,-24,-28,-2,54)
def terms(C):
 cuts=sorted({F(0),F(1)}|{F(j,7*e) for e in C if e for j in range(1,7*e)})
 T=Counter()
 for a,b in zip(cuts,cuts[1:]):
  t=(a+b)/2;M={int(7*(e*t%1)) for e in C};N=7-len(M)
  for s in set(range(7))-M:
   T[(b%1,s)]+=W[N]
   T[(a,s)]-=W[N]
 return [(a.numerator,a.denominator,s,h) for (a,s),h in T.items() if h]
def B2(x):
 x=x%1;return x*x-x+F(1,6)
@lru_cache(None)
def cond(a,d,s,g):
 q=d//g
 return tuple((B2(F(a*r,g)-F(q*(s+1),7))-B2(F(a*r,g)-F(q*s,7)))/(2*q*q) for r in range(g))
def moments(C):
 T=terms(C);Q=lcm(*(t[1] for t in T));m=sum(h*cond(a,d,s,1)[0] for a,d,s,h in T)/252
 E2=F(0)
 for i,(a,d,s,h) in enumerate(T):
  for j,(b,e,t,k) in enumerate(T[:i+1]):
   g=gcd(d,e);v=cond(a,d,s,g);u=cond(b,e,t,g)
   E2+=h*k*(2 if j<i else 1)*sum(x*y for x,y in zip(v,u))/g
 E2/=252**2
 # direct complete period with integer common denominator
 z=[]
 for w in range(Q):
  num=0
  for a,d,s,h in T:
   v=(w*a*(Q//d)-s*(Q//7))%Q
   num+=h*((-3*Q+42*v) if v<=Q//7 else (4*Q-7*v))
  z.append(F(num,49*252*Q))
 assert sum(z)/Q==m and sum(x*x for x in z)/Q==E2
 print(C,'period',Q,'terms',len(T),'mean',m,'variance',E2-m*m,'max',max(abs(x) for x in z),flush=True)
for C in [list(range(7)),[0,1,2,3,4,5,7],[0,1,2,3,4,6,8]]:moments(C)

```
