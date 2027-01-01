# All stranger heights on the shell-full quotient through core spread 32

2027-01-01, chronological transfer codex June 20 S43. Actual [source log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53891-L53907), [HYP-2669](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2669-lrc14-shellfull-p1-tax-quotient-stability.md) and [source script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_shellfull_p1_tax_quotient_codex_s43.py) read. The source checks w=max(E')+1,...,+8 through spread24. We remove the stranger-height restriction completely on a larger core bank.

**Theorem (finite core bank, unbounded stranger):** If E'={0,1,2,4,8} union three distinct positive extras at most 32, and integer w>max(E'), then Delta_w^+/p1(E') <= 997/2562 < 2/5, with unique equality E'=(0,1,2,4,6,7,8,10), w=12. Here p_i is the probability of missing i of sectors 1,...,6, and Delta_w=p0(E' union {w})-p0(E')-p1(E')/7. A row with p1=0 has Delta_w=0 identically; no ratio is needed.

Proof/cutoff. Partition x into maximal consecutive cells on which precisely one named sector j is missed by E'. Let K be their number, P=p1 total length. For each such cell [a,b], adding w fills the missing sector with probability integral of 1_{[j/7,(j+1)/7)}({w x}) on that cell. Its centered periodic primitive F_j(u)=min(1/7,max(0,{u}-j/7))-{u}/7 has oscillation width 6/49. Exactly,

    w Delta_w = sum_cells [F_j(w b)-F_j(w a)],
    Delta_w^+/P <= 6 K/(49 w P).

Hence to certify the sharp constant 997/2562 one needs only w<=floor(6*2562 K/(49*997 P)). This is a row-specific finite cutoff, not an assumption about height. If p1=0 no cells contribute. Compute all cell endpoints in an integer common denominator D. F_j(r/D) scaled by 7D is exactly 7*clamp(r-jD/7,0,D/7)-r; hence no trigonometry/approximation is used. Consecutive identical one-miss labels are merged before charging K. The all-w tail is strictly below the constant.

At B=24 the compiler checks 1,140 cores, 40,946 finite (core,w) rows including the 9,120 old near rows. Largest analytic cutoff 110. Zero exceedances and precisely one equality. At B=32, 3,276 cores, 144,660 finite rows including 26,208 near rows; largest cutoff 133. Zero exceedances and one equality, the same old leader. The finite core restriction remains essential; no result for unrestricted core spreads or full LRC is asserted.

Replay g++ -O3 -std=c++17 then run. Set B=24 or B=32 in the first line of main. Expected output (D, cores, tests, old checks, maximum cutoff, bad, old bad, ties, top ratio, w, positive core):
    37479602160 1140 40946 9120 110 0 0 1 top 997/2562 12 1 2 4 6 7 8 10
    1010824870255200 3276 144660 26208 133 0 0 1 top 997/2562 12 1 2 4 6 7 8 10

```cpp
#include <bits/stdc++.h>
using namespace std; using I=__int128_t; using L=long long;
struct Cell{L a,b; int j;};
int main(){int B=32; L D=7;for(int e=1;e<=B;e++)D=lcm(D,7LL*e);vector<L> b;for(int e=1;e<=B;e++)for(int i=0;i<=7*e;i++)b.push_back(i*(D/(7*e)));sort(b.begin(),b.end());b.erase(unique(b.begin(),b.end()),b.end());int n=b.size()-1;vector<vector<int>> h(B+1,vector<int>(n));for(int e=1;e<=B;e++)for(int j=0;j<n;j++)h[e][j]=1<<((7*e*(b[j]+b[j+1])/(2*D))%7);
vector<int>A;for(int i=1;i<=B;i++)if(i!=1&&i!=2&&i!=4&&i!=8)A.push_back(i);
L tests=0,cores=0,maxcap=0,bad=0,ties=0,nearbad=0,oldchecks=0;L topnum=0,topden=1;vector<int> top;int topw=0;auto F=[&](L r,int j){return 7*min(D/7,max(0LL,r-j*(D/7)))-r;};
for(int ii=0;ii<(int)A.size();ii++)for(int jj=ii+1;jj<(int)A.size();jj++)for(int kk=jj+1;kk<(int)A.size();kk++){vector<int>E={1,2,4,8,A[ii],A[jj],A[kk]};sort(E.begin(),E.end());vector<Cell> C;L P=0;for(int t=0;t<n;t++){int m=1;for(int e:E)m|=h[e][t];if(__builtin_popcount((unsigned)m)==6){int j=__builtin_ctz((unsigned)(127^m));P+=b[t+1]-b[t];if(!C.empty()&&C.back().b==b[t]&&C.back().j==j)C.back().b=b[t+1];else C.push_back({b[t],b[t+1],j});}}
cores++;if(!P)continue;L cap=(I(6)*2562*D*C.size())/(I(49)*997*P);maxcap=max(maxcap,cap);L lo=E.back()+1;for(L w=lo;w<=max(cap,lo+7);w++){L raw=0;for(auto c:C){raw+=F((I(w)*c.b)%D,c.j)-F((I(w)*c.a)%D,c.j);}L den=7*w*P;tests++;if(w<lo+8)oldchecks++;if(I(raw)*2562>I(997)*den){bad++;if(w<lo+8)nearbad++;}if(I(raw)*2562==I(997)*den)ties++;if(I(raw)*topden>I(topnum)*den){topnum=raw;topden=den;top=E;topw=w;}}
}
L g=gcd(topnum,topden);cout<<D<<" "<<cores<<" "<<tests<<" "<<oldchecks<<" "<<maxcap<<" "<<bad<<" "<<nearbad<<" "<<ties<<" top "<<topnum/g<<"/"<<topden/g<<" "<<topw;for(int e:top)cout<<" "<<e;cout<<"\n";
}
```
