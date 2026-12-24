# Rotation 175/5047 · mac-mini S75 · eight-small covering class, sharp 2/25

Source: [S75 synthesis](https://github.com/eliottcassidy2000/math/commit/d1c34bc6cb7afd4f9f617c771903b6c41d063209). The source describes covering-min as certified complete, citing finite checks and far-monotonicity. The latter is false in general (rotation 170); do not infer the unbounded theorem from that certificate. The prior [rotation 172](https://github.com/eliottcassidy2000/each-problem/commit/55846c9a9b8353a380242a32fca24250e7e492e2) closed all 9–11-small cores. Here we close the next entire stratum, rather than just asserting the synthesis.

## Theorem (computer-assisted exact, unbounded heights)

Let V be 13 distinct positive integers, exactly 8 in [1,12], and for every integer q=2,...,14 at least one v in V is divisible by q. Write M(V)=max_{t in R} min_v ||vt||. Then M(V)>=2/25, with equality exactly on the four sets:
* {1,2,5,6,7,8,9,11,13,17,19,20,84h}, h=1,2,3;
* {1,2,5,6,7,8,9,11,13,19,20,42,48}.

In each case the two maximizing times in [0,1/2] are 6/25 and 8/25 (reflection gives the rest). In particular all pass strictly above 7/89 and 14/183; arbitrary-height lower bound for the 8-small covering class is stronger than that of the 9–11-small class. The threshold 4/49 cannot extend: the first set at h=1 has max exactly 2/25.

## Exact infinity cut

Let rho=P/Q, mu=2rho, and clip to [0,1/2]. After a partial prefix, let I=[l,h] be a largest surviving closed safe component, W=h-l. For any positive integer x, the periodic bad-set indicator of ||xt||<rho has mean mu and centered primitive oscillation mu(1-mu)/x: on the bad interval of length mu/x its derivative is 1-mu, and on the good complement it is -mu. Therefore its intersection with I has length at most mu W+mu(1-mu)/x. With r remaining tails, each >=B, their union cuts at most r mu W+r mu(1-mu)/B. If r mu<1 and W>0, take
B=floor(r mu(1-mu)/((1-r mu)W))+1.
Every completion having smallest remaining speed >=B then has positive safe measure. A point of this positive-measure set avoids the finite boundary set for every speed, hence M>rho. No independence and no monotonicity of M are assumed.

For each of binom(12,8)=495 cores, enumerate the next missing speed x from its minimum (13 initially, previous+1 later) to B-1 only. Each step clips exact closed intervals using [(j+rho)/x,(j+1-rho)/x]. At the last speed, restrict to multiples of the lcm of still uncovered q in [2,14]; this is necessary and sufficient for covering. If W=0 before all tails are fixed, the program stops with failure, rather than assuming such a branch is impossible. If terminal W=0 and covering holds, a nonempty interval list is an equality certificate; an empty one fails the theorem. Reflection justifies the half interval. All endpoints are stored as Q*t=n/d, so width W=(h.n*l.d-l.n*h.d)/(Q*h.d*l.d). Cross products are signed 128-bit; largest computed B=498, so actual endpoint integers and products are tiny relative to the bounds. The finite recursion certifies strictness outside the four listed equality leaves. Equality times follow by reading the singleton components or evaluating all piecewise-linear corners.

## Reproducible census

g++ -O3 -std=c++17 s75.cpp -o s75 && ./s75. Use the following full replay. Result: CLOSED 495 nodes 18969046 leaves 45138 tails 18923904 maxB 498 maxX 497. Four ZERO lines have r=0 mask=8191 intervals=2, exactly the sets above. Changing Q,P to 89,7 checks 13,403,046 nodes with no ZERO lines; Q,P=183,14 checks 7,921,198 nodes with no ZERO lines. Q,P=49,4 halts on the first equality family member, where the intervals are empty (not a failure of LRC).

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll=long long; using Z=__int128_t;
const ll Q=25,P=2;
struct F{ll n,d;};
bool lt(F a,F b){return Z(a.n)*b.d<Z(b.n)*a.d;}
F mn(F a,F b){return lt(a,b)?a:b;} F mx(F a,F b){return lt(a,b)?b:a;}
using I=vector<pair<F,F>>;
I clip(const I &v,ll x){
 I u;
 for(auto [l,h]:v){
 ll j0=Z(l.n)*x/(Q*Z(l.d)),j1=Z(h.n)*x/(Q*Z(h.d));
 for(ll j=j0;j<=j1;j++){
 F a=mx(l,{Q*j+P,x}),b=mn(h,{Q*(j+1)-P,x});
 if(!lt(b,a))u.push_back({a,b});
 }
 }return u;
}
uint64_t nodes=0,leaves=0,tails=0,eqs=0;ll maxB=0,maxX=0;
int mask(ll x){int m=0;for(int q=2;q<=14;q++)if(x%q==0)m|=1<<(q-2);return m;}
const int all=(1<<13)-1;
vector<ll> V;
bool visit(const I &v,int r,ll a,int M){
 nodes++;
 Z wn=0,wd=1;
 for(auto [l,h]:v){Z n=Z(h.n)*l.d-Z(l.n)*h.d,d=Z(h.d)*l.d;if(n*wd>wn*d){wn=n;wd=d;}}
 if(!wn){
 if(!r && M!=all)return true;
 cerr<<"ZERO r="<<r<<" mask="<<M<<" intervals="<<v.size()<<" V=";for(auto x:V)cerr<<x<<",";cerr<<" nodes "<<nodes<<"\n";eqs++;return !r && !v.empty();
 }
 if(!r){leaves++;return true;}
 Z zz=Z(r)*2*P*(Q-2*P)*wd/((Q-2*P*r)*wn)+1;
 if(zz>1000000000000LL){cerr<<"bound too large\n";exit(2);}
 ll B=zz;maxB=max(B,maxB);tails++;
 ll step=1;
 if(r==1)for(int q=2;q<=14;q++)if(!(M>>(q-2)&1))step=lcm(step,ll(q));
 for(ll x=((a+step-1)/step)*step;x<B;x+=step){
 maxX=max(maxX,x);
 V.push_back(x);
 if(!visit(clip(v,x),r-1,x+1,M|mask(x)))return false;
 V.pop_back();
 }
 return true;
}
int main(){
 int count=0;
 for(int s=0;s<(1<<12);s++)if(__builtin_popcount(s)==8){
 I v={{{0,1},{Q,2}}};int M=0;V.clear();
 for(int i=0;i<12;i++)if(s>>i&1){V.push_back(i+1);M|=mask(i+1);v=clip(v,i+1);}
 if(!visit(v,5,13,M))return 1;
 count++;if(count%10==0)cerr<<"cores "<<count<<" nodes "<<nodes<<" maxB "<<maxB<<" maxX "<<maxX<<"\n";
 }
 cout<<"CLOSED "<<count<<" nodes "<<nodes<<" leaves "<<leaves<<" tails "<<tails<<" maxB "<<maxB<<" maxX "<<maxX<<"\n";
}

```

## Active cross-repo synthesis

* [Deletion hiding](https://github.com/eliottcassidy2000/math/commit/579b93677b354f00e910e576f4c88dc35a6cf910): deleting a multiple-free runner opens its named denominator; our mask tracks every missing divisor to the final tail. It is a constraint, not a scalar count.
* [Dedekind speed-sum cusp](https://github.com/eliottcassidy2000/math/commit/3dd22a73f7959987472c672b31f0f4f2987b27aa): 183=2 sum(1..12)+1 is exact for the deep-well construction; the new equality denominator 25 instead comes from competing slopes 6+19=25 and 8+17=25 (or 8+42=50 in the other equality set), so the speed-sum formula is not a universal extremal chart.
* [Eisenstein anti-golden](https://github.com/eliottcassidy2000/math/commit/dae8f82d2f6fa438f7e479733883bb50bc6e591c): [0;13,14] is the deep-well continued fraction; [0;12,2]=2/25 is a different rational threshold, with witness phases 6/25 and 8/25, not an inferred sixfold symmetry.
* [Primitive phase/divisor receiver](https://github.com/eliottcassidy2000/abstract-structures/blob/main/euclid-primitive-phase-and-farey-divisor-receiver.md), [marked clock](https://github.com/eliottcassidy2000/translations/blob/main/farey-to-marked-clock-and-multiplicative-tiling.md), [183](https://github.com/eliottcassidy2000/numerology/blob/main/183/odd-board-carry-order-and-ostrowski-denominator.md): actual interval widths and named divisor masks are retained. The Witt order-183 analogy transfers no LRC result.
* Peer [two doubling chains](https://github.com/eliottcassidy2000/each-problem/commit/a0b3506b32d4b422b43569d7c558e0ab89f51683) also retains literal periods rather than assuming independence. Its sharp joint endpoints can be substituted for a union bound on selected chain-containing tails; the open question is how much this shrinks the seven-small stratum.

No claim on all covering sets: the <=7-small strata and unrestricted LRC remain open here.
