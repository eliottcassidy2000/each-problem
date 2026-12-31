# Independent uniform descent through 2^39 and a ranked 47-block exclusion

The stronger latest [50-block exclusion](https://github.com/eliottcassidy2000/each-problem/commit/bd3e5cabc2921f2de3fa2b782d82c4ef3c0ff156) uses a conditional prefix cap for huge periods. This note supplies a separate **unconditional finite uniform descent check** through 2^39, and an all-height 47-block exclusion without a period-dependent descent floor. It extends Lagrange's actual [2^36 replay and ranked-run argument](https://github.com/eliottcassidy2000/each-problem/commit/bc3d634e7127d161cca2e6de8f833f34eab9ca3d); we independently reran exactly its 36-bit code and obtained 286581 live residues, 2230786018 table jumps, max hops 34. At 39 bits the same compiler returns 286581, 17845717741, 39. Every positive odd n<2^39 other than 1,5,17 eventually drops below n. This excludes new cycles with minimum below that threshold; it is not a proof of convergence from arbitrary starts.

## Exact replay

The shortcut map T(y)=y/2 for even y, (3y−1)/2 for odd y. On a known length-j parity word containing q odds, T^j(r+2^j h)=T^j(r)+3^q h. When 3^q<2^j and r>0, the entire residue cylinder strictly descends, since the negative additive constant only reduces height. Remaining 24-bit residues have distinct computed prefix output and multiplier; the 15-bit table follows each actual lift until it drops, with checked overflow and hop cap. The three known minima are explicitly excluded. C++17 with -O3, no probabilistic choices.

```cpp
#include <cstdio>
#include <cstdint>
#include <cstdlib>
using U=unsigned long long;using W=__uint128_t;
constexpr int d=15,M=1<<d;U A[M],B[M];
int main(){
 for(U r=0;r<M;++r){U y=r,a=1;for(int i=0;i<d;i++){if(y&1){y=(3*y-1)/2;a*=3;}else y/=2;}A[r]=a;B[r]=y;}
 U count=0,hops=0,maxh=0;const int t=24;const U stop=1ULL<<39;
 for(U r=1;r<(1ULL<<t);r+=2){U a=1,z=r;bool omit=false;
 for(int j=1;j<=t;j++){if(z&1){a*=3;z=(3*z-1)/2;}else z/=2;if(a<(1ULL<<j)){omit=true;break;}}
 if(omit)continue;++count;
 for(U n=r,h=0;n<stop;n+=1ULL<<t,++h){if(n==1||n==5||n==17)continue;
 W x=z+W(a)*h;U u=0;
 while(x>=n){if((x>>103)||u==5000){printf("fail %llu\n",n);return 2;}U low=U(x)&(M-1);x=(x>>d)*A[low]+B[low];++u;}
 hops+=u;if(u>maxh)maxh=u;}}
 printf("39 %llu %llu %llu\n",count,hops,maxh);
}
```

Output exactly **39 286581 17845717741 39**. Independent executed check, not an estimate extrapolated from 36 bits.

## Ranked inequalities with b-tariff

Let z_i=log₂(x_i−1), α=log₂3, r_i exponent-one run length including its final long valuation, b_i≥1 extra exponent. Then r_i≤z_i and z_(i+1)<α z_i−b_i≤α z_i−1 (see [literal two-sided block equations](https://github.com/eliottcassidy2000/each-problem/commit/84e5284e869ec5cd4b8054cebc19ffac8826218e)). Put S_t=Σ_{j<t}α^j and T_t=Σ_{j<t}S_j. A length-t gap starting at z≤z_j contributes at most S_t z_j−T_t to the sum of run lengths. At rank j, cut at the j+1 smallest block starts. The increments of t↦S_t z_j−T_t increase, since z_j≥39 and (α−1)z_j>1. Thus with k blocks the maximal sum is j z_j+S_(k−j) z_j−T_(k−j), with one largest gap and all other gaps length one. For any k≤47 this gives

    z_j ≥ max(39,(m+T_(47−j))/(j+S_(47−j))) for 0≤j<k.

Extending the gap length to 47−j can only increase the right-hand upper bound on m because the increment α^t z_j−S_t>0. Extend the sum of positive upper-bound factors to 47 terms. The exact log multiplier obeys Λ<Σ_i 2^(−z_i), hence the ranked envelope below. Use rational α bounds 1.584962500<α<1.584962501, and for z=i+f with integer i and 0≤f<1, the upper bound 2^(−z)≤2^(−i)/Σ_{h=0}^9 (0.693147180 f)^h/h!; cap at 2^−140 for larger z.

Every Farey bracket p/q<α<P/Q with determinant one forces, for q≤m<q+Q, Λ≥q log3−p log2. The exact upper envelope decreases in m. The rational mediant replay tests every successive bracket through 10^25. For m≥10^25 use the [explicit two-log bound](https://link.springer.com/content/pdf/10.1007/s40590-021-00312-8.pdf#page=5), log Λ>−6·10^8(1+log(2m)), against rank zero's actual uncapped exponential log Λ<log47−m log2/S_47. The script certifies the base inequality with conservative log(2·10^25)<60 and log47<5; the upper bound decreases faster thereafter. Consequently only the known cycles occur with ≤47 long valuations, regardless of total odd visits.

```python
from fractions import Fraction as F
from math import floor
def logint(x):
 y=F(x-1,x+1);s=sum(2*y**i/i for i in range(1,400,2));return s,s+2*y**399/(1-y*y)
a,b=logint(2);c,d=logint(3)
assert a>F(693147180,10**9) and d<F(1584962501,10**9)*a and c>F(1584962500,10**9)*b
S=[F(0)];Sl=[F(0)];Tl=[F(0)]
for j in range(70):
 S.append(1+F(1584962501,10**9)*S[-1])
 Sl.append(1+F(1584962500,10**9)*Sl[-1])
 Tl.append(Tl[-1]+Sl[-2])
# floor from peer, minimum > 2^36
M=10**25
# log(2M)<60, log k<5
def bound(z):
 i=int(z)
 if i>=140:return F(1,2**140)
 a=F(693147180,10**9)*(z-i); t=F(1);den=t
 for j in range(1,10): t*=a/j;den+=t
 return F(1,2**i)/den
def upper(m,k):
 return sum(bound(max(F(39),(m+Tl[k-j])/(j+S[k-j]))) for j in range(k))
for k in range(47,48):
 if F(693147180,10**9)*M/S[k] <= 5+600000000*61:
  print('tail fails',k);break
 p,q,P,Q=1,1,2,1;n=0
 while True:
  assert P*q-p*Q==1 and P*a>Q*d and q*c>p*b
  U=upper(q,k);G=q*c-p*b
  if U>=G:
   print('FAIL',k,'at',q,'upper',float(U),'lower',float(G));break
  n+=1
  if q+Q>M:
   print('PASS',k,n,'last',q,Q);break
  if (q+Q)*c>(p+P)*b:p,q=p+P,q+Q
  else:P,Q=p+P,q+Q
```

Output: **PASS 47 320 last 3473229337418774934657366 8698648824056032456078193**. All assertions enabled. With same floor k=48 fails the envelope at lower denominator 65470613321. The stronger 50-block result uses a different period-dependent physical prefix cap, so this is complementary verification.

Archive analogies: [marked cutoff tokens](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [separated phase accounting](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), and [physical return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60). A hard physical minimum floor is independent of the parity template.
