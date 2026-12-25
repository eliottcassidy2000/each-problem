# Transfer 335/5047 — Codex S19: denominator-resolved endpoint compiler closes all owner heights through slow diameter 30

Source [chronological S19](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L74087-L74112), [HYP-7084](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/hypotheses/HYP-7084-owner-packet-parallel-class-current.md), [source replay](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/04-computation/lrc14_owner_packet_parallel_class_current_codex_S19.py). The synchronized wall term is already sharply bounded. The subsequent noncommon wall term has only finite evidence, and does not stay within the earlier small-bank observed range. We retain the actual reduced denominator of each wall, combine it before maximizing, and prove an all-height reduction.

## Exact result

For every primitive five-mover core E={0,e1,...,e5} with max E≤30 and every integer owner t>max E,

    −31/1029 ≤ Δ_(E∪{t})(2t) ≤ 2173/27440.

Both ends occur on literal cores: (1,2,3,5,6),t=7 and (3,4,5,6,7),t=8, respectively (initial 0 implicit). The upper end is the original S18 witness, and the precise minimum is verified independently below. Thus the *actual packet* is strictly within 0.097 on this finite core box with **no upper bound on t**. There are 139,246 primitive cores; 4,770,766 height rows suffice to certify all remaining heights. The largest exact cutoff is only 184. We also independently checked 120 phase integrals against the denominator representation with random cores and t including 300. Common dilations preserve the packet by the map x→dx, so the same holds for all dilates of these primitive cores.

This is an all-owner-height theorem in a bounded core box, not an assertion for every primitive core or arbitrary multiplier. The integer interval bound gives the sharp extrema of the declared box (not their uniqueness).

## Denominator-separated exact formula

For a slow missed-label set m⊆{1,...,6}, define H_m(q)=[q mod7 is the surviving unique missed label]−1/7 after adding source q//2, and zero if the remaining miss set has size different from one. Let P_m(y) be the zero-at-zero periodic primitive of H_m−mean(H_m), linear on each of the 14 cells. Source formula (4) is

    Δ(t)=C_2(E)+(1/t) Σ_p (P_(m−)({tp})−P_(m+)({tp})).

Write each interior distinct physical wall p in reduced form a/d, with gcd(a,d)=1. The whole contribution at that wall is assigned to d; simultaneous moves use their actual combined before/after mask, not one charge per owner. For each d define the d-entry integer-residue table

    W_d(r)=Σ_(p=a/d) [P_(m−)({ar/d})−P_(m+)({ar/d})],   r∈Z/d.

At d=7 this is exactly the synchronized deck (primitive gcd=1 ensures no other simultaneous common-owner walls; even for nonprimitive cores the formula remains true). Every d divides 7 times at least one speed, hence d≤7D. The full identity is

    Δ(t)=C_2(E)+t⁻¹ Σ_d W_d(t mod d).

This does not turn distinct denominator tables into independent random variables. But replacing each table by its max/min is now a certified outer envelope *after* all contributions sharing that denominator have canceled. Let U=Σ_d max_r W_d(r) and L=Σ_d min_r W_d(r). For every positive t,

    C+L/t ≤ Δ(t) ≤ C+U/t.

If targets A<C<B are declared, every integer t strictly greater than

    T=max(floor(U/(B−C)), floor(−L/(C−A)))

satisfies A<Δ(t)<B; for a term whose signed numerator is already favorable, a nonpositive cutoff causes no restriction. Testing t from D+1 through T suffices for non-strict target inequalities at all heights. Here A=−31/1029, B=2173/27440. We verify A<C<B for each core before using the cutoff. Both extremal values are attained in the actual checked bank; no assumption that the independent table extrema are jointly achievable is made.

## Conditional synchronized clock saves more than a factor two

For any conditioning modulus h and residue b, set

    U_h(b)=Σ_d max_{r ≡ b mod gcd(h,d)} W_d(r),
    L_h(b)=Σ_d min_{r ≡ b mod gcd(h,d)} W_d(r).

Generalized CRT says exactly those entries are compatible with t≡b mod h. Thus every t in that congruence has the narrower envelope C+[L_h(b),U_h(b)]/t. If h|h', a refined residue gives a nested interval, and at h=lcm(all d) it is exact. This is explicit branch-and-bound on common residue fibers; a new h need not be chosen globally. At h=7 the synchronized deck is evaluated exactly before paying the other denominator maxima. Tested on the 15,246 primitive cores through D=20, the same all-height sharp interval requires only 158,903 rows instead of 403,691 using the unconditional denominator cutoff. Both approaches keep the same finite extrema. At slack 0.097 rather than the sharp target the unconditional cutoff through D=20 is at most 43. A purely termwise wall supremum is never smaller than the denominator envelope, and conditional envelopes can tighten further.

Computing one table is O(d times the number of walls of denominator d); total O(D²), not O(lcm(E)), because the number of walls is at most 7Σ e_i and every d≤7D. The cutoff can still grow with core diameter; this is not a proof of a universal fixed height cutoff. Exact all-t extremization is also possible by scanning only the least t>D in each full period residue and taking C as the limiting alternative, but that would pay the enormous lcm period; the denominator envelopes avoid it.

## The older observed noncommon range does not extrapolate

For E=(0,1,7,14,21,28), t=42, the synchronized term is zero, C=239/28812 and the noncommon remainder is **1357/28812≈0.0471**, with total 19/343. This exceeds the archived observed bound 269/6860≈0.0392. Likewise E=(0,5,10,11,15,20),t=30 has C=89/12936, synchronized −1/1029, noncommon 7023/150920, total 424/8085. These are genuine arithmetic cores. They do not violate 0.097; they show why an independent fixed cap calibrated only on the old D≤10 bank would be unsafe. The finite extrema of the noncommon term printed by the scan are observations over scanned rows, not all-height sharp extrema for that term; only the total packet is certified across the infinite tails.

## Exact integer replay

Scale P=lcm(7e_i). Let H7_m=7H_m integer, and G_m(j)=Σ_(q<j)(14 H7_m(q)−Σ_q H7_m(q)). Then P_m(j/14)=G_m(j)/1372, and between adjacent knots use exact interpolation. At a/d and t, let z=(ta mod d), k=floor(14z/d), v=14z mod d; the signed potential difference multiplied by 1372d is

    (G_before(k)−G_after(k))(d−v)
    +(G_before(k+1)−G_after(k+1))v.

Since every d divides P, storing integer 1372P times the table sum is exact. The limit C has denominator 98P, computed by the physical slow interval sweep. All numerical comparisons in the reported D≤30 range fit signed 64-bit for intermediate table totals/cutoffs; cross-products in ratio comparisons use 128-bit integers. The program below certifies the sharper target rather than merely checking t≤4D.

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
int main(int argc,char**argv){init();int D=argc>1?atoi(argv[1]):20;ll count=0,checked=0,maxcut=0;Fr best(-1),worst(1),bestnc(-1),worstnc(1),maxratio;array<int,5>maxE{},minE{},maxNC{},minNC{};int maxT=0,minT=0,maxNT=0,minNT=0;for(int a=1;a<=D-4;a++)for(int b=a+1;b<=D-3;b++)for(int c=b+1;c<=D-2;c++)for(int d=c+1;d<=D-1;d++)for(int e=d+1;e<=D;e++){if(gcd(gcd(a,b),gcd(c,gcd(d,e)))!=1)continue;array<int,5>E{a,b,c,d,e};auto A=build(E);auto ps=tables(A);ll U=0,L=0;for(auto &p:ps){U+=*max_element(p.vals.begin(),p.vals.end())*(A.P/p.d);L+=*min_element(p.vals.begin(),p.vals.end())*(A.P/p.d);} // C2=cn/(98P), W/(1372P)
ll lim=1372*A.P;ll base=14*A.cn; // Delta=(base*t+w)/(lim*t).
assert(abs(base)*1000<97*lim);
ll cut=max(27440*U/(2173*lim-27440*base),-1029*L/(31*lim+1029*base));
assert(2173*lim>27440*base && 31*lim>-1029*base);
// Need strict inequality beyond cut. Scan through cut inclusive. For observed extrema compare through max(cut,4D) for bank consistency.
maxcut=max(maxcut,cut);int tmax=max((ll)e+1,cut);
for(int t=e+1;t<=tmax;t++){ll w=val(A,ps,t);Fr f(base*t+w,lim*t);if(lessf(best,f)){best=f;maxE=E;maxT=t;}if(lessf(f,worst)){worst=f;minE=E;minT=t;}
ll nc=w;for(auto &p:ps)if(p.d==7)nc-=p.vals[t%7]*(A.P/7);
Fr h(nc,lim*t);if(lessf(bestnc,h)){bestnc=h;maxNC=E;maxNT=t;}if(lessf(h,worstnc)){worstnc=h;minNC=E;minNT=t;}
if(I(base*t+w)*27440>I(2173)*lim*t || I(base*t+w)*1029 < -I(31)*lim*t){cerr<<"VIOLATION ";for(int x:E)cerr<<x<<",";cerr<<" t="<<t<<" "<<f.a<<"/"<<f.b<<endl;return 3;}
checked++;}
count++;}
auto out=[](const char*s,Fr f,array<int,5>E,int t){cout<<s<<" "<<f.a<<"/"<<f.b<<" at ";for(int x:E)cout<<x<<",";cout<<" t="<<t<<endl;};
cout<<"D "<<D<<" cores "<<count<<" checked "<<checked<<" max cutoff "<<maxcut<<endl;out("best finite",best,maxE,maxT);out("worst finite",worst,minE,minT);out("best noncommon",bestnc,maxNC,maxNT);out("worst noncommon",worstnc,minNC,minNT);}

```

For the mod-7 conditioned replay insert the following after computing tmax, then skip rows t>cuts[t%7] (except always checking t=D+1 as a witness). Run with 20.

```cpp
ll cuts[7];
for(int r=0;r<7;r++){
 ll u=0,l=0;
 for(auto &p:ps){
  ll mx=LLONG_MIN,mn=LLONG_MAX;int g=gcd(p.d,7);
  for(int b=r%g;b<p.d;b+=g){mx=max(mx,p.vals[b]);mn=min(mn,p.vals[b]);}
  u+=mx*(A.P/p.d);l+=mn*(A.P/p.d);
 }
 cuts[r]=max(27440*u/(2173*lim-27440*base),-1029*l/(31*lim+1029*base));
}
```

Independent Python integration (works without the C++ program):

```python
from fractions import Fraction as F
from math import lcm,gcd
from collections import defaultdict
from random import Random
def H(m,q):
 M=m-{q//2}
 return 7*int(q%7 in M)-1 if len(M)==1 else 0
def P(m,y):
 y%=1; a=14*y;j=int(a)
 v=[H(m,q)for q in range(14)];mean=F(sum(v),14)
 return F(sum(v[:j]),98)-j*mean/98+(a-j)*(v[j]-mean)/98
def direct(E,t):
 P0=lcm(*[7*e for e in E],14*t)
 wall=sorted({0,P0}|{k*P0//(7*e)for e in E for k in range(1,7*e)}|{k*P0//(14*t)for k in range(1,14*t)})
 return sum(F((y-x)*H(set(range(1,7))-{7*e*x//P0%7 for e in E},14*t*x//P0%14),7*P0)for x,y in zip(wall,wall[1:]))
def deck(E):
 P0=lcm(*[7*e for e in E]);wall=sorted({0,P0}|{k*P0//(7*e)for e in E for k in range(1,7*e)})
 m=[set(range(1,7))-{7*e*x//P0%7 for e in E}for x in wall[:-1]]
 C=sum(F(y-x,P0)*F(sum(H(s,q)for q in range(14)),98)for (x,y),s in zip(zip(wall,wall[1:]),m))
 groups=defaultdict(list)
 for i,x in enumerate(wall[1:-1],1):
  w=F(x,P0);groups[w.denominator].append((w,m[i-1],m[i]))
 table={d:[sum(P(b,w*r)-P(c,w*r)for w,b,c in rows)for r in range(d)]for d,rows in groups.items()}
 return C,table
rng=Random(335);n=0
for i in range(30):
 E=tuple(sorted(rng.sample(range(1,25),5)));C,T=deck(E)
 U=sum(map(max,T.values()));L=sum(map(min,T.values()))
 for t in [max(E)+1,max(E)+2,rng.randrange(max(E)+1,100),300]:
  val=C+sum(v[t%d]for d,v in T.items())/t
  assert direct(E,t)==val and C+L/t<=val<=C+U/t
  n+=1
print('independent exact direct packet/denominator comparisons',n)
for E,t in [((3,4,5,6,7),8),((1,2,3,5,6),7)]:
 C,T=deck(E)
 print(E,t,'C',C,'common',T.get(7,[F(0)]*7)[t%7]/t,'noncommon',sum(v[t%d]for d,v in T.items()if d!=7)/t,'total',direct(E,t))

```

## Fresh cross-archive lenses

- [Heraclitus representative-aware Collatz forward fence](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/research/heraclitus-collatz-representative-aware-forward-fence.md) checks the first legal representative before extending to its entire cylinder. Here the reciprocal-tail monotonicity supplies an exact height cutoff.
- [Fermat mixed-omission joint lag parity envelope](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/research/fermat_mixed_omission_joint_lag_parity_envelope.md) requires one named parity vector across lag prices. Here the shared residue t is the compatibility mark; conditioning on mod7 jointly restricts all related denominators.
- [Erdős25 least rounded label envelope](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/erdos25_minimal_rounded_envelope_erdos_20261210.md) uses gcd to preserve the right local phase when reducing a label. Here gcd(h,d) exactly determines the permitted subset of each wall table.
- [Abstract structures period versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) distinguishes period from what is actually observed; [numerology 30](https://github.com/eliottcassidy2000/numerology/blob/main/30/README.md) contains the independent square-sum private exit and a prime-gap tape; [translations projective quadratic read cost](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md) keeps separate isotypic charges. No cross-problem equivalence assumed.
- Peer [coupled prime clocks in the tribonacci ribbon](https://github.com/eliottcassidy2000/each-problem/commit/bf99ac61a03a768fa38759f9e8806e194328b510) likewise emphasizes the shared index rather than joint multiplication of marginal frequencies. Our synchronized denominator restriction is the same operational distinction, in an exact wall arithmetic setting.

Next: exploit compatible denominator factors analytically so the cutoff is controlled uniformly in dimensionless height and the all-linked core bank from transfers 333–334 can be reduced beyond a finite scan. No unconditional LRC or uniform bound on the full noncommon sum follows.
