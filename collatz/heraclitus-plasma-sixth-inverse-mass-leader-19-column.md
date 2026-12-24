# Sixth strict Plasma inverse-mass leader, all n≥83

After [our top four](https://github.com/eliottcassidy2000/each-problem/commit/938ee4f02415d2d8ad5c1d8638fcef34d237c3ae), [Lagrange's fifth](https://github.com/eliottcassidy2000/math/blob/a42f9ff53811db38459614e5b04d979a48a6573b/research/lagrange-plasma-fifth-inverse-mass-leader.md) left sixth open. Using its sharper omitted-weight treatment and a new 19-column compressed integer observer, **for every n≥83 the sixth class is x_(n−6)**, behind −1,x_(n−3),x_(n−2),x_(n−4),x_(n−5). Gap sixth to every other lower class >4·10^(−6) in normalized inverse mass. Not positive-basin convergence.

## Memory and precision change

The source's update on a unit modulo 3^h is p←floor(p/2)+previous-row contribution at x≡1 mod3, then x←x/2. Because odd/even unit classes alternate modulo three, the preceding-row errors enter at most every other update; geometrically their total carries ≤1+1/4+…=4/3. Rounding contributes ≤1 unit in all subsequent updates, and after 50 warmup the initial bound U=1.463 in units S=2^30 contributes <1 unit. Thus uniform lower-table errors are e_h/S where e_0=0 and e_h=ceil(4e_(h−1)/3)+3, not the source's much looser 2^h recursion. In particular e_19=2278. The subsequent full orbit of 2 on units visits every unit, zero off units. Since U S<2^31, uint32 storage suffices. Keep only the previous row and current row, each packed by units; use 64/128-bit weighted sums and explicit wide addition for modular halving. This enables 3^19=1162261467 without an 80-bit full-row table.

For all small h≤19, use the same retained tree of 487438 vertices, W=1570026883/1073741824, source omission Δ<41/10^6, U=1.463. Retained R_h is represented by integer r_h/(2^64); C_h lower by integer c_h/2^30; B_h lower = 3c_h/(4·2^30)+r_h/2^64, and upper adds (3/4+W)e_h/2^30+UΔ. For n≥83 every relevant retained summand at h≤19 occurs (r=n−h≥64). For h>19, use Lagrange's bound charging omitted mass once:
```
B(h,r) ≤ 3(W+Δ)/4+U(R_19,ret+W e_19/2^30+Δ)
< 1.096792344 .
```
Here R_19,ret=579537574136507/2^64, e_19=2278. At h=6, lower >1.096796396. All h=1,7,…,19 upper <1.096733. Nonfamily mass <1.045858 from earlier proof. Exact integer-rational comparisons (see replay output, below) yield gap >0.000004 from all those cases. Lagrange established first five, now sixth follows. Seventh not resolved.

## C++ exact table generator
```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using W=__uint128_t;const int L=19,E=34,K=64;const U S=1ULL<<30;
int T[L+1];W sums[L+1];U w=0,n=0;vector<pair<long long,U>> targets;
void visit(U y,int k,int e){n++;U wt=1ULL<<(E-e);w+=wt;if(y>3){long long z=(1LL<<(e-1))-y;targets.push_back({z,wt});}if(k<K&&y%3)for(int g=(y==1?3:y%3);g<=E-e+1;g+=2)visit(((y<<g)+1)/3,k+1,e+g-1);}
size_t pos(int x){return 2ULL*(x/3)+(x%3)-1;}
string out(W x){string s;while(x){s+=char('0'+x%10);x/=10;}if(s.empty())s="0";reverse(s.begin(),s.end());return s;}
int main(){visit(1,0,0);cout<<n<<" "<<w<<"\n";T[0]=1;vector<uint32_t> prev(1,S);U err=0;for(int h=1;h<=L;h++){int m=T[h]=3*T[h-1];vector<uint32_t> a(2ULL*T[h-1]);int x=1;U p=0;for(int i=0;i<50+2*T[h-1];i++){int u=(x-1)/3;U q=x%3==1?(h==1?S:(u%3?prev[pos(u)]:0)):0;p=p/2+q;x=x%2==0?x/2:(x+(long long)m)/2;a[pos(x)]=p;}err=(4*err+2)/3+3;W r=0;for(auto [z,wt]:targets){int j=z%m;if(j<0)j+=m;if(j%3)r+=(W)wt*a[pos(j)];}cout<<h<<" "<<out(r)<<" "<<a[pos(m-1)]<<" "<<err<<endl;prev.swap(a);}}

```
Exact output (h, retained numerator, mode numerator, error integer):
```
1 1685785165233140739 1431655765 3
2 972984132679340176 1499829849 7
3 640919867173709643 1526011580 13
4 424286169801268154 1541636341 21
5 251624697870950010 1552236872 31
6 158641846644255337 1557922657 45
7 101451587026143537 1561575436 63
8 68130231315440807 1564168813 87
9 42300412323278246 1566232660 119
10 27779297197463028 1567402006 162
11 17946283350683643 1568321136 219
12 11425825019693362 1569019565 295
13 7327556285666598 1569425947 397
14 4749376038742681 1569644522 533
15 3086787596648886 1569788733 714
16 2048988073028520 1569878497 955
17 1342197301230606 1569942165 1277
18 876487626699406 1569981275 1706
19 579537574136507 1570006491 2278
```
Tree count and integer weight: 487438, 25120430128. For exact check of the separation (Python Fraction):
```python
from fractions import Fraction as F
W=F(1570026883,1073741824);D=F(41,10**6);U=F(1463,1000);S=2**30
rows=[
(1,1685785165233140739,1431655765,3),
(2,972984132679340176,1499829849,7),
(3,640919867173709643,1526011580,13),
(4,424286169801268154,1541636341,21),
(5,251624697870950010,1552236872,31),
(6,158641846644255337,1557922657,45),
(7,101451587026143537,1561575436,63),
(8,68130231315440807,1564168813,87),
(9,42300412323278246,1566232660,119),
(10,27779297197463028,1567402006,162),
(11,17946283350683643,1568321136,219),
(12,11425825019693362,1569019565,295),
(13,7327556285666598,1569425947,397),
(14,4749376038742681,1569644522,533),
(15,3086787596648886,1569788733,714),
(16,2048988073028520,1569878497,955),
(17,1342197301230606,1569942165,1277),
(18,876487626699406,1569981275,1706),
(19,579537574136507,1570006491,2278),
]
lo=lambda r:F(3*r[2],4*S)+F(r[1],2**64)
hi=lambda r:lo(r)+(F(3,4)+W)*F(r[3],S)+U*D
r=rows[-1];tail=F(3,4)*(W+D)+U*(F(r[1],2**64)+W*F(r[3],S)+D)
assert all(lo(rows[5])-hi(r)>F(4,10**6) for r in rows if r[0]==1 or r[0]>=7)
assert lo(rows[5])-tail>F(4,10**6)
```
Archive connections: S20bc ternary coordinate fibres, S20an exact adaptive marked observer, S20bl finite Stieltjes tail separation. Here a genuine alternating recurrence halves memory and keeps rounding error subcritical, versus inflating the same 80-bit table. Source's uniform bound and omission certificate explicitly used as premises.
