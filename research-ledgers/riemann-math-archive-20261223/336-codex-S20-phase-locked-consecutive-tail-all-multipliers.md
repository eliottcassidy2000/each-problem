# Transfer 336/5047 — Codex S20: phase-locked consecutive-tail family closes for all diameters and all integer owner multipliers

Source [S20 chronological receipt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7185-L7228), [HYP-7085](https://github.com/eliottcassidy2000/math/blob/3d6fea35938eba9784c70b68f808566c04bb462a/05-knowledge/hypotheses/HYP-7085-farey-divisor-sheet-zarankiewicz-guardrail.md). Source's consecutive-tail family A_g=(g−4,...,g), single sheet owner g, t=2g or 4g, refutes constant caps on the unnormalized sheet coefficient. We analyze the **whole finite doubling packet**, including all sheets simultaneously, for this relation-rich family at *every integral multiple* t=kg.

## Main theorem

For every integer g≥5 and every integer k≥2, let E_g={0,g−4,g−3,g−2,g−1,g}, t=kg. Then

    |Δ_(E_g∪{t})(2t)| < 1/25 = 0.04.

This is an unbounded primitive diameter and unbounded multiplier family. It is strictly stronger than the archived 0.097 benchmark in this family. It does not refute the sheet drift (the entire packet is a different object), and says nothing about all t not divisible by g, arbitrary core shapes, or full LRC(14).

In fact the uniform limit L(k) as g→∞ is exactly

    L(k)=421/57624 + A_(k mod42)/k + B_(k mod42)/k².

Its minimum over k≥2 is −583/526848 at k=4; maximum 845/65856 at k=2. The coefficient pair has exact least period 42 (finite rational test). Away from large-g limits we prove the explicit uniform error

    |Δ(2kg)−L(k)| ≤ 1955/(294g), for all k≥2.

This closes the tail directly at g≥245 for the 0.04 target. The remaining 241 cores g=5..245 cost only 970 finite multiplier rows: independent denominator cutoffs certify all omitted multipliers, with maximum multiplier cutoff 7. A small-box positive witness 47/1470 occurs at g=5,k=2; minimum among these checked rows −1049/123480 at g=9,k=4. Those are observed finite extrema, not claimed global extrema. The theorem's strict 0.04 bound covers the infinite complement.

## 1. A two-dimensional marked phase chart for the full packet

Write x=(j+y)/g, 0≤j<g, 0≤y<1. Then {gx}=y, and the slow phases for speed g−i are {y−i x}, i=0,...,4. Since t=kg, owner half-sector is q=floor(14{k y}); critically it depends on y alone, not on j. Define the normalized packet f(x,y;q) as follows: each slow sector is floor(7(y−i x)) mod7, add the stationary sector 0 and owner sector floor(q/2), then if exactly one sector s is missed score [s=q mod7]−1/7, else zero. This is the literal HYP-7083 packet, with signs and half-sector retained.

At fixed y,q, f is a periodic step function of x. The physical integral is

    Δ(2kg) = ∫₀¹ (1/g) Σ_(j=0)^(g−1) f((j+y)/g,y; floor(14{k y})) dy.

The model L(k) is instead the uniform x-integral within this same y-integral. Unlike a naive independence approximation, we can price the exact equispaced quadrature uniformly in k.

For any periodic step function h with circular total variation V(h), the error of any shifted equally spaced g-grid average versus integral is ≤V(h)/(2g): its signed jumps sum to zero, and the discrepancy primitive of grid minus Lebesgue has range at most 1/g, so subtract its midpoint before pairing with the jumps. Measure-zero jumps have no effect on our integrated formula.

Thus

    |Δ−L(k)| ≤ (1/(2g))∫₀¹ max_(q=0..13) TV_x f(x,y;q) dy.

The right side is independent of k. At fixed y, the x-wall lines are x=(y−j/7)/i for i=1,...,4, clipped to [0,1]. Add 0,1. The only y changes of line ordering are pairwise intersections inside the square; also add y=j/7 for speed g itself. This gives exactly 29 distinct rational cuts, including endpoints. All divide 42 in denominator. On each open interval the ordered color sequence is fixed, so each q has constant circular variation, and the maximum is exact. The rational replay below gives the integrated half-variation 1955/294. This is a packet-specific bound, not the much larger sum of separate owner-wall norms. It retains common q across the entire slow chart.

## 2. Explicit all-k Laurent law from the same 29 cuts

On each y interval [a,b], the conditional x-integral for each q is A_q y + B_q, rational coefficients obtained by summing the lengths between adjacent x-lines times the literal signed value. Let α,β be the means of the fourteen A and B coefficients. Let p_A,p_B be the zero-at-zero periodic primitives of A_q−α, B_q−β (q=floor 14u); let μ be the mean of p_A, and R_A the zero-at-zero periodic primitive of p_A−μ.

Integrating in y with q=floor(14{ky}) gives exactly

    ∫_a^b f̄(y,q(ky))dy
     = α(b²−a²)/2 + β(b−a)
       + [b p_A(kb)−a p_A(ka)−μ(b−a)+p_B(kb)−p_B(ka)]/k
       − [R_A(kb)−R_A(ka)]/k².

This is integration by parts on pieces where all functions are linear or quadratic; endpoint cuts have zero mass. Since denominators of a,b divide 42, both bracketed terms depend only on k mod42. Sum the intervals to produce C,A_r,B_r; no fit or asymptotic extrapolation. For each r, C+A_r/k+B_r/k² has derivative zero only at k=−2B_r/A_r, if positive and A_r≠0. Exact extrema on k≥2 in that residue class are obtained by the first legal k, two adjacent lattice sites around this critical point if legal, and C in the infinite limit. Evaluating 42 classes yields the displayed min and max. Independent integration on k=2..99 matches the closed formula exactly. The period of the coefficient pair is 42; this is not necessarily a period of the numerical full L(k) because k itself enters the denominators.

The shared number 42 emerges from the denominators of the *whole* two-dimensional carrier, unlike the 84 period in the source's single-sheet g-recurrence. They are periods of different registers and different arguments.

## 3. A finite tail receipt for the remaining g

With C=845/65856 and B=1955/294, C+B/245<1/25. So every larger g is certified for every k≥2 by the uniform quadrature bound. For g=5..244 (and overlapping g245), use the [S19 reduced-denominator endpoint theorem from transfer 335](https://github.com/eliottcassidy2000/each-problem/commit/7fe2bbcee8719e9306d161bb80de1671e9fac280). For each core, C_2(E) is strictly within ±1/25, compute the exact wall envelope [L,U] after summing all walls of equal reduced denominator, and test k≥2 with kg no larger than max(U/(1/25−C_2),−L/(1/25+C_2)). Checking k=2 even if already past cutoff supplies a literal small witness. Every scan comparison is integer arithmetic, with 128-bit intermediate numerator/denominator cross products; the code checks the 64-bit final fraction denominator fits. None reaches 1/25 in absolute value. This completes the family, with no fixed finite cutoff on g or k used as an assumption.

## Cross-topic comparisons

- [Torus-band rational polygons THM-599](https://github.com/eliottcassidy2000/math/blob/50d80454cb2d7c76a74b7704d7f637ad17942af2/01-canon/theorems/THM-599-torus-band-theorem.md): homogeneous versus target-averaged slices; here the phase synchronizes the owner, so conditional integration comes before uniform averaging.
- [Nemenyi's Andrica rational variation quadrature](https://github.com/eliottcassidy2000/math/blob/50d80454cb2d7c76a74b7704d7f637ad17942af2/research/nemenyi-andrica-three-box-rational-variation-certificate.md): bound the actual integrand variation before rounding. Our signed cyclic step variation is exact; no prime cancellation claim.
- [Shannon rare-hold four-clock quadrature](https://github.com/eliottcassidy2000/math/blob/50d80454cb2d7c76a74b7704d7f637ad17942af2/05-knowledge/results/shannon_switching_rare_holds_four_clock_quadrature_20261211.md): preserve terminal parity before compressing into a quadrature rule. Here the owner half-sector survives the physical grid comparison.
- [Abstract structures exact vs noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) emphasizes locating the actual error interface; [numerology 42](https://github.com/eliottcassidy2000/numerology/blob/main/42/README.md) records the separate Catalan and Rule30 counts; [translations odd-rank mixed spread obstruction](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md) cautions that a projected geometry may not lift. Our exact shifted lattice error supplies the lift where it is needed.
- Peer [Catalan/partition cutoff](https://github.com/eliottcassidy2000/each-problem/commit/4348a71ea81c0f504cccf92057c29815be3faa11) isolates a smooth limiting comparator from exceptional integer ranks. Here the comparator has an explicit periodic rational correction and exact finite residual band. The [heptagon triangulation deck](https://github.com/eliottcassidy2000/each-problem/commit/12eb1b6754ca23196001cdad4595ee6e1ac31768) is another 42-entry carrier, distinct from ours.

## Replay

Python exact rational chart and all-k limit coefficient calculation:

```python
from fractions import Fraction as F
from collections import Counter
from math import floor
from itertools import combinations
# x walls for slow phase y-i*x (i=1..4); i=0 handled separately
def packet(S,q):
 M=set(range(1,7))-set(S)-{q//2}
 return F(7*int(q%7 in M)-1,7)if len(M)==1 else F(0)
# x= a*y+b; endpoints and all phase boundaries
lines={(F(0),F(0)),(F(0),F(1))}
for i in range(1,5):
 for j in range(-7*i,8):
  lines.add((F(1,i),-F(j,7*i)))
cuts={F(j,7)for j in range(8)}
for (a,b),(c,d) in combinations(lines,2):
 if a!=c:
  y=(d-b)/(a-c)
  if 0<y<1 and 0<=a*y+b<=1:cuts.add(y)
cuts=sorted(cuts)
def profile(lo,hi):
 y=(lo+hi)/2
 seq=sorted((a,b)for a,b in lines if 0<=a*y+b<=1)
 seq.sort(key=lambda ab:ab[0]*y+ab[1])
 # ordered x chambers, affine mass for each slow miss pattern
 rows=[];coeff=[(F(0),F(0))for q in range(14)]
 for (a,b),(c,d) in zip(seq,seq[1:]):
  x=((a+c)*y+b+d)/2
  S=tuple(floor(7*(y-i*x))%7 for i in range(5))
  scores=[packet(S,q)for q in range(14)]
  rows.append(scores)
  for q,h in enumerate(scores):
   A,B=coeff[q];coeff[q]=A+h*(c-a),B+h*(d-b)
 tv=max(sum(abs(rows[(i+1)%len(rows)][q]-rows[i][q])for i in range(len(rows)))for q in range(14))
 return coeff,tv
profiles=[(a,b,*profile(a,b))for a,b in zip(cuts,cuts[1:])]
B=sum((hi-lo)*tv/2 for lo,hi,cs,tv in profiles)
print('cuts',len(cuts),'uniform quadrature B',B,float(B),flush=True)
# Integral over y of p_m(y) times owner q(ky), exact at k.
def limit(k):
 s=F(0)
 for lo,hi,cs,tv in profiles:
  # q changes at j/(14k)
  a=lo
  while a<hi:
   j=floor(14*k*a);b=min(hi,F(j+1,14*k));A,C=cs[j%14]
   s+=A*(b*b-a*a)/2+C*(b-a);a=b
 return s
for k in range(2,16): print(k,limit(k),float(limit(k)),flush=True)
# max conditional q vs y, upper integrate envelope bound (can choose midpoint? max lines intersect)
def bound():
 l=u=F(0)
 for lo,hi,cs,tv in profiles:
  pts={lo,hi}
  for (a,b),(c,d) in combinations(cs,2):
   if a!=c:
    t=(d-b)/(a-c)
    if lo<t<hi:pts.add(t)
  pts=sorted(pts)
  for a,b in zip(pts,pts[1:]):
   y=(a+b)/2;vals=[A*y+C for A,C in cs]
   l+=(b-a)*min(vals);u+=(b-a)*max(vals)
 return l,u
print('arbitrary owner wave choice envelope',bound(),list(map(float,bound())),flush=True)
from math import lcm,ceil
period=lcm(*[x.denominator for x in cuts])
def prim(v,x):
 x%=1; j=floor(14*x);z=14*x-j; avg=sum(v)/14
 p=[F(0)]
 for a in v:p.append(p[-1]+(a-avg)/14)
 return p[j]+z*(p[j+1]-p[j])
def pp(v):
 p=[prim(v,F(j,14))for j in range(15)]
 mu=sum(p[:-1])/14 # trapezoidal periodic
 def r(x):
  x%=1;j=floor(14*x);z=14*x-j
  return sum((p[i]+p[i+1]-2*mu)/28 for i in range(j))+(z*(p[j]-mu)+z*z*(p[j+1]-p[j])/2)/14
 return mu,r
def coeff(r):
 C=A=B=F(0)
 for lo,hi,cs,tv in profiles:
  av=[a for a,b in cs];bv=[b for a,b in cs]
  C+=sum(av)/14*(hi**2-lo**2)/2+sum(bv)/14*(hi-lo)
  mu,P=pp(av)
  A+=hi*prim(av,r*hi)-lo*prim(av,r*lo)-mu*(hi-lo)+prim(bv,r*hi)-prim(bv,r*lo)
  B-=P(r*hi)-P(r*lo)
 return C,A,B
rows=[coeff(r)for r in range(period)]
for k in range(2,100):
 C,A,Z=rows[k%period];assert C+A/k+Z/k**2==limit(k)
found=[]
for r,(C,A,Z) in enumerate(rows):
 k0=2+(r-2)%period
 candidates={k0}
 if A:
  critical=-2*Z/A
  j=floor((critical-k0)/period)
  for l in (j,j+1):
   if l>=0:candidates.add(k0+period*l)
 found += [(C+A/k+Z/k**2,k)for k in candidates]+[(C,0)]
print('period',period,'closed limits extrema',min(found),max(found),'mean',rows[0][0],flush=True)
Q=F(1955,294);lim=max(abs(min(found)[0]),abs(max(found)[0]))
G=1+floor(Q/(F(97,1000)-lim))
print('all g>=',G,'all k limit plus quadrature upper',float(lim+Q/G),flush=True)

assert min(d for d in (1,2,3,6,7,14,21,42) if all(rows[i]==rows[i%d]for i in range(42)))==42
assert max(found)[0]+Q/245<F(1,25)
```

Independent C++ finite-height proof (the same denominator-palette construction of transfer 335 specialized to the residual family):

```cpp
#include <bits/stdc++.h>
using namespace std;using ll=long long;using I=__int128_t;
struct Fr{ll a,b; Fr(ll x=0,ll y=1){ll g=gcd(x,y); a=x/g;b=y/g;} };bool lessf(Fr a,Fr b){return I(a.a)*b.b<I(b.a)*a.b;}
int G[128][15],meanK[128];
void init(){for(int m=0;m<128;m++){int H[14]; for(int q=0;q<14;q++){int M=m&~(1<<(q/2));H[q]=__builtin_popcount((unsigned)M)==1?(M&(1<<(q%7))?6:-1):0;meanK[m]+=H[q];}for(int q=0;q<14;q++)G[m][q+1]=G[m][q]+14*H[q]-meanK[m];}}
struct Wall{int a,d,b,c;};
struct Deck{ll P,cn; vector<Wall>W;};
Deck build(array<int,5>E){ll P=7;for(int e:E)P=lcm(P,7LL*e);vector<pair<ll,int>>events;for(int i=0;i<5;i++)for(int k=1;k<=7*E[i];k++)events.push_back({k*(P/(7*E[i])),i});sort(events.begin(),events.end());int mask=126,sec[5]={},cnt[7]={6};ll prev=0,cn=0;vector<Wall> W;
for(int i=0;i<(int)events.size();){ll x=events[i].first;int b=mask;cn+=(x-prev)*meanK[b];while(i<(int)events.size()&&events[i].first==x){int j=events[i++].second;cnt[sec[j]]--;sec[j]=(sec[j]+1)%7;cnt[sec[j]]++;}mask=0;for(int s=1;s<7;s++)if(!cnt[s])mask|=1<<s;if(b!=mask&&x<P){ll g=gcd(x,P);W.push_back({int(x/g),int(P/g),b,mask});}prev=x;}
return {P,cn,W};}
// 1372 * d times signed potential difference.
ll eval(Wall w,int t){int z=(ll)t*w.a%w.d;int k=14*z/w.d,r=14*z%w.d;return (G[w.b][k]-G[w.c][k])*(w.d-r)+(G[w.b][k+1]-G[w.c][k+1])*r;}
struct Period{int d;vector<ll>vals;};
vector<Period> tables(Deck A){map<int,vector<Wall>>m;for(auto w:A.W)m[w.d].push_back(w);vector<Period>Z;
for(auto &[d,ws]:m){vector<ll>v(d);for(int r=0;r<d;r++)for(auto w:ws)v[r]+=eval(w,r);Z.push_back({d,v});}return Z;}
ll val(Deck A,const vector<Period>&ps,int t){ll w=0;for(auto &p:ps)w+=p.vals[t%p.d]*(A.P/p.d);return w;}

int main(){init();Fr mx(-1),mn(1);int maxg=0,maxk=0,ming=0,mink=0;ll checked=0,maxcut=0;for(int g=5;g<246;g++){
 array<int,5>E{g-4,g-3,g-2,g-1,g};auto A=build(E);auto ps=tables(A);ll U=0,L=0;for(auto &p:ps){U+=*max_element(p.vals.begin(),p.vals.end())*(A.P/p.d);L+=*min_element(p.vals.begin(),p.vals.end())*(A.P/p.d);}
 ll lim=1372*A.P,base=14*A.cn;assert(I(abs(base))*1000<I(40)*lim);
 ll cut=max(ll(I(1000)*U/(I(40)*lim-I(1000)*base)),ll(-I(1000)*L/(I(40)*lim+I(1000)*base)));
 maxcut=max(maxcut,cut/g);for(int k=2;k<=max(2LL,cut/g);k++){int t=k*g;ll w=val(A,ps,t);assert(I(lim)*t<LLONG_MAX);Fr f(base*t+w,lim*t);
 assert(I(abs(base*t+w))*1000<I(40)*lim*t);
 if(lessf(mx,f)){mx=f;maxg=g;maxk=k;}if(lessf(f,mn)){mn=f;ming=g;mink=k;}checked++;
 }
}
cout<<"g=5..245, finite checks "<<checked<<" max multiplier cutoff "<<maxcut<<" min "<<mn.a<<"/"<<mn.b<<" at "<<ming<<","<<mink<<" max "<<mx.a<<"/"<<mx.b<<" at "<<maxg<<","<<maxk<<endl;
}

```

Next: carry the 2D torus argument to t=kg+r with a bounded fixed nonzero residual r, then more general offsets. The present theorem requires integer multiple t; it is the first all-height, all-multiplier closure of the S20's specific phase-locked bad-coefficient family, not a replacement for the remaining general divisor-summed proof.
