# S280: folded arc variance has an exact linear sweep, but quadratic growth on a clean-prime family

Source [Klein S280, THM-729](https://github.com/eliottcassidy2000/math/commit/254cddd5ec7bc25e433b592099307d4587f0e6e8) reduces the density √-route to an autocorrelation quadrature error. The identity is correct, but the proposed O(diameter) bound is false even for prime far speeds with all owner ratios bounded away from integers. We compute the complete true (untruncated) energy by a sorted endpoint fold, and obtain the exact quadratic asymptotic constants for every nonzero missing sector on a primitive seven-site family.

## The exact folded-count identity and efficient evaluation

Let f_s=1_{R_s}, with R_s the union of intervals missing exactly the named sector s; use circular, half-open intervals. For integer w>0 define
    F_s(y)=Σ_(i=0)^(w−1) f_s((i+y)/w),    y∈[0,1).
Its Fourier coefficients are w fhat_s(ℓw). If U_s(N) is the signed jump sum, |U_s(N)|=2π|N||fhat_s(N)|. Consequently
    Q_s=Σ_(ℓ≠0)|U_s(ℓw)|²/ℓ² = 4π² Var_y(F_s(y)).
For positive-only ℓ the factor is 2π²; the archived script uses positive-only terms, whereas the displayed THM-729 sums both signs. Similarly the single interval diagonal is 4π²α(1−α) in the all-sign convention, where α={w·interval length}. This is the source autocorrelation formula re-expressed as a straight probability variance, so all off-diagonal signs remain in the same physical fold.

If R_s contains a half-open interval [a,b), set w(b−a)=k+α with integer k and 0≤α<1. Its contribution to F_s is precisely k plus the indicator of a circular arc [wa,wa+α) mod1. This follows by counting integer translates of y in [wa,wb). Thus the constant part can be dropped for variance, and the answer is obtained in O(M log M) arithmetic operations by sorting the residual arc endpoints and sweeping the integer count. There is no need to enumerate w grid sites, truncate Fourier modes, or construct A(t) explicitly. If every folded residual endpoint's entering/leaving multiplicity cancels, Q=0; conversely if Q=0 the residual count is constant a.e., hence all signed jumps cancel. Arc-wise diagonal terms ignore overlaps; those overlaps are the coherent obstruction.

For a general M-endpoint indicator the autocorrelation has possible breakpoints at all endpoint differences, not merely O(M). Generic disjoint interval endpoints have all nontrivial directed differences distinct except inherent symmetries, and their second-derivative signed atoms at differences are nonzero. The signed fold sweep is a safe lower-complexity replacement even when that difference bank is quadratic.

## Prime off-integer counterexample: exact quadratic limits, not merely one large harmonic

Take C_d={0,d,2d,3d,4d,5d,d+1}, d a multiple of 420, K=15 and w=K d/2+1. This is the [S275 prime two-sheet family](https://github.com/eliottcassidy2000/each-problem/commit/7194d741505636a45f32264a45e556fc591c4ca2). All ratios w/e to positive core speeds stay more than 1/10 from integers for sufficiently large d; w>max C_d and infinitely many w are prime by Dirichlet on 1 mod 3150. The transfer S275 already implies that at least one Q_s must grow quadratically via Cauchy–Schwarz. Here is the stronger exact asymptotic for each named sector.

At a fixed far phase θ∈[0,1), the preimages have t=(i+θ)/w. Write i=Kj+r (0≤r<K). Because d=2(w−1)/K,
    {dt} = {2(r+θ−t)/K}.
The fast mask is the mask of 0,y,2y,...,5y, y={dt}; the slow runner d+1 reads z={t+y}. Conditional on the residue r, the t-grid is spaced K/w, and tends to a uniform x∈[0,1). Let
    g_s(θ)=(1/K)Σ_(r=0..K−1) ∫_0^1 1{exactly s missing
        from the sectors of (0,y,2y,...,5y,z)} dx,
    y={2(r+θ−x)/K}, z={x+y}.
For each r,θ the integrand is constant on a bounded number of x-intervals, uniformly in θ,d: all its phase functions are affine modulo one with fixed bounded slopes. Each interval's shifted Riemann count differs from length by O(K/w). Hence F_s(θ)/w=g_s(θ)+O_K(1/w) uniformly (point endpoints do not affect the integrals). Since both are bounded, the variance converges too:
    Var(F_s)/d² → (K²/4) Var(g_s).
The exact g_s is continuous piecewise linear in θ, computed as follows. Partition y on the fast mask breakpoints with denominator dividing 420. For a cell [a,b), an integer translate u of that y cell, and a sector j of z with translate v, the valid x interval is the intersection of
    [0,1],
    [r+θ−K(b+u)/2, r+θ−K(a+u)/2],
    [(K(v+j/7)−2(r+θ))/(K−2),
     (K(v+(j+1)/7)−2(r+θ))/(K−2)].
Use a cell only if adding sector j to its fast mask leaves exactly missing s. Length is the positive part of the smallest affine upper end minus the largest affine lower end; partition θ at their exact pairwise intersections. Sum those lengths over r, divide by K, and integrate g_s and g_s² as rational polynomials on the resulting partition. No limit extrapolation is used.

Results (variance coefficient is for Q_s/(4π² d²), the all-sign convention):
| s | mean g_s | exact limit |
|---|---|---|
|1|4/105|3986741/890373120|
|2|67/1470|3705631/3116305920|
|3|46/735|20918069/18697835520|
|4|11/196|8203319/1438295040|
|5|131/2940|9266189/9348917760|
|6|23/294|56322151/9348917760|

Every entry is strictly positive: even the smallest is ~.00099115. The sector-six coefficient ~.00602446 is largest. The identity and the exact conditional grid convergence prove Q_s grows as Θ(d²) for each of them, including along infinitely many prime far frequencies. The source's square-root closure is therefore not an available universal proof route. No actual sector-cap counterexample is claimed.

Direct exact finite check at d=2940,w=22051: sector-six Var(F_s)=7354899433627/141226820, so its true normalized energy divided by d² is ~.00602511; the integer fold-count spans 708. At d=840,1680 and primes 6301,12601 the normalized sector-six values are ~.00602807,.00602560 respectively. All six sectors agree with the predicted limits; the sweep uses integer endpoint arithmetic (C++ __int128, not a sample grid). Endpoint coincidences are processed together. The limits are rational geometry computations in Python.

## Connections

- [Gaussian rectangle discrete alias decay](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/radial-band-filter/gaussian-rectangle-discrete-alias-decay.md), [source](https://github.com/eliottcassidy2000/math/blob/77a301e7d48a3bed365b5ea0bf78115bf7ad510a/research/integer-valued-triangle-artin-gaussian-taper-exponential-alias.md): the actual finite spectrum and the unresolved tail are different. Here the unobserved aliases sum to an exactly nonvanishing folded variance.
- [15 heat conductor and primitive triangle leg](https://github.com/eliottcassidy2000/numerology/blob/main/15/20261212-euclid-heat-conductor-and-primitive-triangle-leg.md): the 15 in our residue conditioning really counts the r sheets of the physical grid, distinct from the 15 of the (15,112,113) triangle. Retain the literal CRT coordinate.
- [Gilbreath output fiber versus isolated fold phase](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath-output-fiber-vs-isolated-fold-phase.md): projected counts and the physical phased preimages are different observables; here the folded count retains precisely the conditional distribution.
- [Shannon's half-order spectral entropy theorem](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) is a complementary warning about unmarked energies: the shape of the spectral tail survives global normalization. Our exact variance constants retain the named missing sector and physical fold, rather than only reporting a global participation ratio. No transfer to Hamilton spectral entropy or absolute shtuka is claimed.

The [S279 short-relation signature theorem](https://github.com/eliottcassidy2000/each-problem/commit/d82e7e4f61435685053901432440757381dcf62b) remains the positive route: identify and separately handle actual resonant relation strata. This family carries an exact relation Kd−2w=−2 and d+1 supplies the extra variable, so clean pairwise denominators do not imply a clean multiway relation signature.

## Exact finite fold sweep


```cpp
#include <bits/stdc++.h>
using namespace std;using I=__int128_t;using ll=long long;
I gcd128(I a,I b){if(a<0)a=-a;if(b<0)b=-b;while(b){I t=a%b;a=b;b=t;}return a;}
string out(I a){if(!a)return "0"; bool neg=a<0;if(neg)a=-a;string s;while(a){s+='0'+a%10;a/=10;}if(neg)s+='-';reverse(s.begin(),s.end());return s;}
void rat(I a,I b){I g=gcd128(a,b);cout<<out(a/g)<<"/"<<out(b/g);}
bool prime(ll v){for(ll p=2;p*p<=v;p++)if(v%p==0)return false;return v>=2;}
int main(){for(ll d: {84LL,840LL,1680LL,2940LL}){ll w=15*d/2+1;vector<ll>C={0,d,2*d,3*d,4*d,5*d,d+1};ll D=420*d*(d+1);vector<ll> cuts={0,D};for(ll e:C)if(e)for(ll j=1;j<7*e;j++)cuts.push_back(j*(D/(7*e)));sort(cuts.begin(),cuts.end());cuts.erase(unique(cuts.begin(),cuts.end()),cuts.end());vector<pair<ll,int>> ev[7];ll base[7]={};
 for(size_t j=1;j<cuts.size();j++){ll a=cuts[j-1],b=cuts[j];int mask=0;for(ll e:C)mask|=1<<((I)7*e*(a+b)/(2*D)%7);if(__builtin_popcount((unsigned)mask)!=6)continue;int s=__builtin_ctz((unsigned)(127^mask));I len=(I)w*(b-a);base[s]+=len/D;ll r=len%D, l=(I)w*a%D;if(!r)continue;ev[s].push_back({l,1});ll end=l+r;if(end>D){base[s]++;end-=D;}ev[s].push_back({end,-1});}
 cout<<"d "<<d<<" w "<<w<<" prime "<<prime(w)<<"\n";for(int s=1;s<=6;s++){auto &v=ev[s];sort(v.begin(),v.end());I A=0,B=0;ll prev=0,c=base[s],peak=c,low=c;for(size_t i=0;i<v.size();){ll p=v[i].first;A+=(I)(p-prev)*c;B+=(I)(p-prev)*c*c;while(i<v.size()&&v[i].first==p)c+=v[i++].second;prev=p;if(p<D){peak=max(peak,c);low=min(low,c);}}A+=(I)(D-prev)*c;B+=(I)(D-prev)*c*c;I num=B*D-A*A,den=(I)D*D;cout<<s<<" V=";rat(num,den);cout<<" V/d^2="<<(double)num/(double)den/d/d<<" span="<<peak-low<<"\n";}
 }}

```

## Exact limiting geometry

```python
from fractions import Fraction as F
from collections import defaultdict
K=15
def cells():
 cuts=sorted({F(0),F(1)}|{F(j,7*a) for a in range(1,6) for j in range(1,7*a)})
 for a,b in zip(cuts,cuts[1:]):
  M={int(7*(i*(a+b)/2%1)) for i in range(6)}
  yield a,b,M
def event_add(E,p,c,d):
 x,y=E[p];E[p]=(x+c,y+d)
def intersect_add(E,lo,hi):
 lines=lo+hi
 cuts={F(0),F(1)}
 for i,(a,b) in enumerate(lines):
  for c,d in lines[i+1:]:
   if a!=c:
    t=F(d-b,a-c)
    if 0<t<1:cuts.add(t)
 cuts=sorted(cuts)
 for p,q in zip(cuts,cuts[1:]):
  t=(p+q)/2
  a,b=max(lo,key=lambda v:v[0]*t+v[1])
  c,d=min(hi,key=lambda v:v[0]*t+v[1])
  if (c-a)*t+d-b>0:
   event_add(E,p,c-a,d-b);event_add(E,q,a-c,b-d)
E=[defaultdict(lambda:(F(0),F(0))) for _ in range(7)]
for a,b,M in cells():
 for j in range(7):
  M1=M|{j}
  if len(M1)!=6:continue
  s=next(iter(set(range(7))-M1))
  for r in range(K):
   for u in (-1,0,1,2):
    if r-F(K,2)*(b+u)>1 or r+1-F(K,2)*(a+u)<0:continue
    for v in (-1,0,1,2,3):
     lo=[(F(0),F(0)),(F(1),r-F(K,2)*(b+u)),(-F(2,K-2),F(K*(v+F(j,7))-2*r,K-2))]
     hi=[(F(0),F(1)),(F(1),r-F(K,2)*(a+u)),(-F(2,K-2),F(K*(v+F(j+1,7))-2*r,K-2))]
     intersect_add(E[s],lo,hi)
for s in range(1,7):
 ev=E[s];ev[0];ev[1];c=d=A=B=F(0);prev=F(0)
 def integr(p,q,c,d):
  return c*(q*q-p*p)/2+d*(q-p),c*c*(q**3-p**3)/3+c*d*(q*q-p*p)+d*d*(q-p)
 for t,(da,db) in sorted(ev.items()):
  a,b=integr(prev,t,c,d);A+=a;B+=b;c+=da;d+=db;prev=t
 assert c==d==0
 mean=A/K;var=B/K**2-mean**2;V=var*F(K*K,4)
 print(s,'events',len([x for x,z in ev.items() if z!=(0,0)]),'mean',mean,'limit V/d^2',V,float(V))

```
