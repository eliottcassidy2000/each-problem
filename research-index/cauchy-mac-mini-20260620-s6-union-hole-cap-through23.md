# S6 transfer: simultaneous small deletion certificates close every span through 23

Actual [mac-mini 2026-06-20 S6](https://github.com/eliottcassidy2000/math/commit/75815b10bf39d4f0ff0a878302971845b779ac5d), especially [Angle C hole floor](https://github.com/eliottcassidy2000/math/blob/75815b10bf39d4f0ff0a878302971845b779ac5d/04-computation/lrc14_angleC_pairfloor_opus_0620.py) and its exact results. This is a strictly stronger finite certificate than the archive's maximum of minimum individual partial-deletion probabilities, and extends the verified span to 23 for the archived cap values, not to unbounded span.

Fix full E={0,...,N} and a deleted set H subset {1,...,N-1}, |H|=N+1-k. Thus both anchor and span endpoints are kept. On each physical interval where full E hits all seven colors define its seven color classes C_j (nonempty sets of literal runner labels). After deleting H the interval is lost iff some entire color class C_j is contained in H.

For an integer d>=0 define U_d(H) to be the measure of full-covered intervals where no class C_j of size at most d is contained in H. Then
p0(E\H) <= U_d(H), and U_d(H)=p0(E\H) at d>=|H|.
For d<=|H|, one moreover has the exact event identity
U_d(H)=measure(intersection_{J subset H, |J|=d} {E\J covers all colors}).
Indeed a killed color class of size<=d can be extended to such a J; conversely any killing J contains a class of size<=d. Consequently replacing the intersection by the *minimum* of its marginal probabilities (the archive's j-hole floor) loses information. Here we compute the weighted union of small monochromatic classes first, not the maximum single deletion loss.

## Exact finite theorem
For k=8,9,10 let archived cap values be 2243/5880, 1979/4004, 55/91 respectively. For every anchored k-point E' of integer span N<=23, its seven-color coverage stays below its cap. A common bound using only classes of size THREE suffices across all these spans, with the exact *smallest* d at which this method certifies the cap by max_H U_d(H), as follows:

| k | d=0 | d=1 | d=2 | d=3 |
|---|---|---|---|---|
|8|7|8–11|12–17|18–23|
|9|8|9–12|13–19|20–23|
|10|9–10|11–13|14–19|20–23|

This is 1,552,661 anchored endpoint-pinned candidate masks (218,347 over N=8..19, 1,334,313 over N=20..23, plus the N=7 singleton). Each uses only one precomputed physical full-board cell bank per N. At N=23, this bank has 1012 covered cells. Worst U_3 values there: k8 11391191597/37479602160, k9 3004368313/7495920432, k10 1835603501/3747960216. All below cap. For comparison, source at N=13,k8 needed four-hole marginal floor, ours two-hole union suffices (6821/28665); k9 source needed three, ours two (226399/630630). At N=18,k8 the pair-only union first fails: 33882859/85765680 > 2243/5880, while triple union gives 24193/99960.

The finite check is not an unlimited-span argument. In fact for fixed d, equidistribution of almost every irrational phase implies as N->infinity each full color class eventually has >d members. The fraction of such phase intervals tends to 1 by bounded convergence. This fraction is a lower bound on EVERY U_d(H), so the fixed-order test is ultimately powerless for caps below 1. The source's separate wide-span contraction remains essential. This identifies precisely why a fixed ternary local floor can extend a finite region but cannot by itself prove LRC(14).

## Exact replay
The C++ uses a common denominator L=lcm(7,14,...,7N). All physical walls are integers on this grid and midpoints are evaluated with integer division. The full-board color class contains literal labels encoded as bitmasks. Endpoint-containing classes cannot be killed. For each H, find the smallest wholly deleted color class and accumulate precisely U_0..U_3. The runs N=8..19 and N=20..23 used separate identical binaries with range changes; N=7 verified independently by exact Python rational grid. Independent Python reproduced all N<=13 values. Below combined loop is direct reproduction, not a floating-point approximation.

```cpp
#include <bits/stdc++.h>
using namespace std; using I=long long;
int main(){for(int N=7;N<=23;N++) {I L=7;for(int e=1;e<=N;e++) L=lcm(L,7LL*e);set<I> wall{0,L};for(int e=1;e<=N;e++)for(int i=0;i<=7*e;i++)wall.insert(i*L/(7*e));vector<I> w(wall.begin(),wall.end());vector<pair<I,vector<unsigned>>> cells;for(int l=1;l<(int)w.size();l++){I a=w[l-1],b=w[l];array<unsigned,7> c{};for(int e=0;e<=N;e++)c[7*((e*(a+b))%(2*L))/(2*L)]|=1u<<e;if(find(c.begin(),c.end(),0)!=c.end())continue;vector<unsigned> live;for(auto x:c)if(!(x&((1u<<N)|1)))live.push_back(x);cells.push_back({b-a,live});}for(int k=8;k<=10;k++){if(k>N+1)continue;int h=N+1-k;array<I,4> best{};long long count=0;for(unsigned H=0;H<(1u<<(N-1));H++){if(__builtin_popcount(H)!=h)continue;count++;unsigned mask=H<<1;array<I,4> v{};for(auto&[mass,cs]:cells){int s=100;for(auto c:cs)if((c&mask)==c)s=min(s,__builtin_popcount(c));for(int j=0;j<=3;j++)if(j<s)v[j]+=mass;}for(int j=0;j<=3;j++)best[j]=max(best[j],v[j]);}cout<<k<<' '<<N<<' '<<count<<' '<<cells.size();for(auto z:best){auto d=gcd(z,L);cout<<' '<<z/d<<'/'<<L/d;}cout<<endl;}}}

```

Compare rational outputs against caps. The recent peer's marked odd-cycle ports have the analogous exact difference between intersection of obligations and their separate scalar minima; connections: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). This is a finite cap certificate for the historical sector model; it neither proves general LRC nor establishes the source's consecutive-set maximizer beyond the tested box.
