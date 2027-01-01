# Shell-full packet-gap layers at all stranger heights, core spread 32

2027-01-01, chronological transfer codex June 20 S44. Actual [source log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53862-L53890) and [HYP-2670](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2670-lrc14-shellfull-packet-gap.md) read. The source stratifies near strangers into finite <=14, new 15..24, tail 25..30 and records a later B36 counterexample to the tail 1/4 conjecture. We replace its near-stranger scan by the all-height row-specific cutoff from [S43](https://github.com/eliottcassidy2000/each-problem/commit/347a16f8f7e6a2fd4e81ecb772233768a75960a5), extending through B32. No claim beyond that bounded core spread.

For E'={0,1,2,4,8} plus three distinct positive extras <=32, write P=p1(E') and K the number of merged consecutive one-miss cells retaining the literal missing sector. The exact centered-primitive oscillation argument yields Delta_w^+/P<=6K/(49wP), for all integer w>max(E'). For each layer use its own proposed maximum t as cutoff, w<=floor(6K/(49Pt)), then enumerate the literal centered primitive on those cells as in the previous proof. Tests include the old eight near heights as a check even when the cutoff is shorter.

| core layer | exact finite evaluations | threshold | above threshold | actual maximum, all heights |
|---|---:|---:|---:|---:|
| <=14 | 3736 | 1/3 | 1 | 997/2562 |
| 15..24 | 51403 | 1371/4319 | 0 | 1371/4319 |
| 25..32 | 221095 | 932669/4085893 | 0 | 932669/4085893 |

Thus the finite pocket has exactly one high row for ALL w; both older margins are unchanged on the larger all-height register. First layer leader (0,1,2,4,6,7,8,10), w=12; second (0,1,2,4,8,12,16,20), w=24; third (0,1,2,4,5,8,27,28), w=31. The largest cutoff is 226. The later documented B36 counterexample is outside this range and expressly prevents promoting the last bound to unrestricted spread. These are exact all-height results for a finite core bank, not general LRC.

Replay C++17, compile with -O3. Output:

    layer 0 tests 3736 above 1 top 997/2562 w 12 1 2 4 6 7 8 10
    layer 1 tests 51403 above 0 top 1371/4319 w 24 1 2 4 8 12 16 20
    layer 2 tests 221095 above 0 top 932669/4085893 w 31 1 2 4 5 8 27 28
    1010824870255200 3276 276234 26208 226 0 0 1 top 997/2562 12 1 2 4 6 7 8 10

```cpp
#include <bits/stdc++.h>
using namespace std; using I=__int128_t; using L=long long;
struct Cell{L a,b; int j;};
int main(){int B=32; L D=7;for(int e=1;e<=B;e++)D=lcm(D,7LL*e);vector<L> b;for(int e=1;e<=B;e++)for(int i=0;i<=7*e;i++)b.push_back(i*(D/(7*e)));sort(b.begin(),b.end());b.erase(unique(b.begin(),b.end()),b.end());int n=b.size()-1;vector<vector<int>> h(B+1,vector<int>(n));for(int e=1;e<=B;e++)for(int j=0;j<n;j++)h[e][j]=1<<((7*e*(b[j]+b[j+1])/(2*D))%7);
vector<int>A;for(int i=1;i<=B;i++)if(i!=1&&i!=2&&i!=4&&i!=8)A.push_back(i);
L layerN[3]={},layerD[3]={1,1,1},layerTests[3]={},layerBad[3]={}; vector<int> layerE[3]; int layerW[3]={}; L tests=0,cores=0,maxcap=0,bad=0,ties=0,nearbad=0,oldchecks=0;L topnum=0,topden=1;vector<int> top;int topw=0;auto F=[&](L r,int j){return 7*min(D/7,max(0LL,r-j*(D/7)))-r;};
for(int ii=0;ii<(int)A.size();ii++)for(int jj=ii+1;jj<(int)A.size();jj++)for(int kk=jj+1;kk<(int)A.size();kk++){vector<int>E={1,2,4,8,A[ii],A[jj],A[kk]};sort(E.begin(),E.end());vector<Cell> C;L P=0;for(int t=0;t<n;t++){int m=1;for(int e:E)m|=h[e][t];if(__builtin_popcount((unsigned)m)==6){int j=__builtin_ctz((unsigned)(127^m));P+=b[t+1]-b[t];if(!C.empty()&&C.back().b==b[t]&&C.back().j==j)C.back().b=b[t+1];else C.push_back({b[t],b[t+1],j});}}
cores++;if(!P)continue;int layer=E.back()<=14?0:E.back()<=24?1:2; L tn=layer==0?1:layer==1?1371:932669,td=layer==0?3:layer==1?4319:4085893; L cap=(I(6)*td*D*C.size())/(I(49)*tn*P);maxcap=max(maxcap,cap);L lo=E.back()+1;for(L w=lo;w<=max(cap,lo+7);w++){L raw=0;for(auto c:C){raw+=F((I(w)*c.b)%D,c.j)-F((I(w)*c.a)%D,c.j);}L den=7*w*P;tests++;layerTests[layer]++; if(I(raw)*td>I(tn)*den)layerBad[layer]++; if(I(raw)*layerD[layer]>I(layerN[layer])*den){layerN[layer]=raw;layerD[layer]=den;layerE[layer]=E;layerW[layer]=w;} if(w<lo+8)oldchecks++;if(I(raw)*2562>I(997)*den){bad++;if(w<lo+8)nearbad++;}if(I(raw)*2562==I(997)*den)ties++;if(I(raw)*topden>I(topnum)*den){topnum=raw;topden=den;top=E;topw=w;}}
}
for(int i=0;i<3;i++){L g=gcd(layerN[i],layerD[i]);cout<<"layer "<<i<<" tests "<<layerTests[i]<<" above "<<layerBad[i]<<" top "<<layerN[i]/g<<"/"<<layerD[i]/g<<" w "<<layerW[i];for(int e:layerE[i])cout<<" "<<e;cout<<"\n";} L g=gcd(topnum,topden);cout<<D<<" "<<cores<<" "<<tests<<" "<<oldchecks<<" "<<maxcap<<" "<<bad<<" "<<nearbad<<" "<<ties<<" top "<<topnum/g<<"/"<<topden/g<<" "<<topw;for(int e:top)cout<<" "<<e;cout<<"\n";
}
```
