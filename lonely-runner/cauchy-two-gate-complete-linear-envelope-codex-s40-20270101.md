# Complete linear tax envelope for the bounded two-gate bank

2027-01-01, chronological transfer codex June 20 S40. Actual [session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69193-L69194), [S40 exact script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_two_gate_boundary_currency_codex_s40.py), and S39 definition CAP9=1979/4004 read. The archive tests p0+(1/7+c)p1 at four coefficients through c=3/8 on spread18. We extend to every coefficient t>=0 (write t=1/7+c when applicable) on the spread22 primitive bank E={0} union 7-subsets of [1,22].

Common wall denominator D=1629547920, 1050 cells, 170213 primitive rows, 816 shell-1-full rows (containing 1,2,4,8). Exact maximum of p0+t*p1 is the upper envelope of only four lines. In each row below list the positive elements of E, p0 and p1, then the interval's right endpoint (left endpoint is previous right endpoint, initial 0).

| E without 0 | p0 | p1 | right t |
|---|---:|---:|---:|
| 1,2,3,4,5,6,7 | 481/1470 | 359/1470 | 233/275 |
| 1,2,3,4,5,6,8 | 5/24 | 323/840 | 687/676 |
| 2,4,5,6,7,8,12 | 269/2940 | 979/1960 | 142/61 |
| 1,2,3,5,6,7,9 | 184/2205 | 1109/2205 | infinity |

Each breakpoint is an exact two-row tie. Shell-1-full envelope has only two lines, (1,2,3,4,5,6,8) with p0=5/24,p1=323/840 up to t=161/134, and (1,2,4,5,6,7,8) with p0=83/840,p1=2797/5880 thereafter. The CAP9 maximum tax c is still exactly 388929/718718 on the complete bank and 194226/323323 on the full shell stratum; both agree with the smaller spread18 source, with the same equality witnesses. Thus not only c=3/8 but the whole positive linear family has a finite marked register. This is not a proof of the unbounded bank or of the far Delta estimate.

Proof/compiler: every sector count is constant between the common rational walls. Use the exact precomputed cell length and mask, build the union by seven subset insertions, and count N=0,1. For each interval of the asserted envelope, a comparison with any other row is affine, so testing just the finite interval endpoints suffices. For the last infinite interval compare its starting endpoint and check the proposed winner has maximum slope; the affine difference thereafter cannot decline. Exact replay below checks every row against each prescribed endpoint and final slope and verifies the two cap thresholds. The cell averages are exact integers, not samples.

C++17 enumerator:
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){int B=22; long long D=7;for(int e=1;e<=B;e++)D=lcm(D,7LL*e); vector<long long>b={0,D};for(int e=1;e<=B;e++)for(int a=0;a<=7*e;a++)b.push_back(a*D/(7*e));sort(b.begin(),b.end());b.erase(unique(b.begin(),b.end()),b.end());int L=b.size()-1;vector<long long>w(L);vector<vector<unsigned char>> a(B+1,vector<unsigned char>(L)),m(8,vector<unsigned char>(L,1));for(int j=0;j<L;j++){w[j]=b[j+1]-b[j];for(int e=1;e<=B;e++)a[e][j]=1<<((7LL*e*(b[j]+b[j+1])/(2*D))%7);}
int E[7];long long count=0;cout<<D<<" "<<L<<"\n";function<void(int,int,int,int)> go=[&](int dep,int start,int g,int flag){if(dep==7){if(g!=1)return;long long p0=0,p1=0;for(int j=0;j<L;j++){int n=__builtin_popcount((unsigned)m[dep][j]);if(n==7)p0+=w[j];if(n==6)p1+=w[j];}cout<<flag<<" "<<p0<<" "<<p1;for(int e:E)cout<<" "<<e;cout<<"\n";count++;return;}for(int e=start;e<=B-(6-dep);e++){E[dep]=e;for(int j=0;j<L;j++)m[dep+1][j]=m[dep][j]|a[e][j];int bit=e==1?1:e==2?2:e==4?4:e==8?8:0;go(dep+1,e+1,gcd(g,e),flag|bit);}};go(0,1,0,0);cerr<<count<<"\n";}

```

Save as bank.cpp, compile g++ -O3 -std=c++17 bank.cpp -o bank, then ./bank > bank.out. Exact verifier:
```python
from fractions import Fraction as F
with open('bank.out') as f:
    D,L=map(int,next(f).split())
    rows=[tuple(map(int,l.split())) for l in f]
assert (D,L,len(rows))==(1629547920,1050,170213)
full=[r for r in rows if r[0]==15]
assert len(full)==816
def verify(A,E,t):
    winner=next(r for r in A if r[3:]==E)
    for u in t:
        W=winner[1]*u.denominator+winner[2]*u.numerator
        assert all(x[1]*u.denominator+x[2]*u.numerator<=W for x in A)
    return winner
T=[F(0),F(233,275),F(687,676),F(142,61)]
E=[(1,2,3,4,5,6,7),(1,2,3,4,5,6,8),(2,4,5,6,7,8,12),(1,2,3,5,6,7,9)]
for j,e in enumerate(E):
    w=verify(rows,e,T[j:j+2])
assert w[2]==max(x[2] for x in rows)
w=verify(full,E[1],[F(0),F(161,134)])
w=verify(full,(1,2,4,5,6,7,8),[F(161,134)])
assert w[2]==max(x[2] for x in full)
cap=F(1979,4004)
for A,c in [(rows,F(388929,718718)),(full,F(194226,323323))]:
    t=c+F(1,7)
    assert max(F(x[1],D)+t*F(x[2],D) for x in A)==cap
```
