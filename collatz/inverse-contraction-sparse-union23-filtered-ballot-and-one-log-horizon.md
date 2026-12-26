# First inverse contraction: auditable union, filtered tail, and one-log physical horizon

This is a limitation on proving descent using a smaller inverse endpoint at the same root, not a counterexample to Collatz. The [positive rolling credit bank](https://github.com/eliottcassidy2000/each-problem/commit/c17d23c5360344dfaaa39a73932b83f887534d2e) saves against cost 2 per odd inverse step; slope contraction needs the distinct threshold log₂ 3. The original exact union at depth 21 was replayed, and a separate verifier reaches depth 23 without allocating a full dense ternary ring.

## Root code and rotation cutoff

For inverse depth d≥1 the actual step is (2^d y−1)/3, and for D_j=sum_(i≤j)d_i,
```
x_r = (2^D_r y−A_r)/3^r,
y ≡ A_r 2^(−D_r)=Σ_(j=1)^r 3^(j−1)2^(−D_j) mod 3^r.
```
Divisibility at r forces all intermediate divisibilities by reducing the same congruence. Starting positive odd, each integral child is positive odd. No unit condition is placed on the final child. Write a_j=floor(j log₂3), obtained as bit_length(3^j)−1. A first strict contraction has D_j≥a_j+1 for j<r and D_r=a_r: the previous total plus one is at least a_r (and the r=1 case is direct). An even d_1 places the root in class 1 mod 3.

Encode each inverse step by d−1 upward symbols followed by a downward symbol, assigning symbol increments 1 and 1−log₂3. A first crossing has all proper binary prefixes positive and its total negative. A cyclic orbit can contain at most one such rotation: two successful starts would make both complementary proper intervals positive. It is primitive since a smaller period would itself have negative drift. So the number of first-crossing words is at most binom(a_r,r)/a_r≤binom(a_r,r)/r. The elementary inequality binom(a_r,r)t^r≤(1+t)^a_r with t=12/7 and log₂3<317/200 gives mass <0.947^r/r. The rational check is (19/7)^317 < (947/1000)^200 (36/7)^200, with 3^200<2^317. The all-word tail r>200 is bounded by 0.947^201/[201(1−0.947)]<0.000001656.

## Sparse union and an exact filtered tail

Enumerate the first-crossing compositions in increasing r, add the congruence residues above, and insert a terminal only if neither that address nor a shorter prefix is already in the union. This stores the antichain of newly covered cylinders. At r=21 independently reproduced 1,407,440,554 class-1 residues out of 3^20. At r=23 there are 25,003,102 words, 8,718,757 new cylinders, and 12,675,683,743 covered class-1 residues out of 3^22, matching the separate replay. Use mass 12,675,683,743/3^23 before conditioning on class 1.

For a length m prefix filter, work in the *normalized starting residue* z=A_j 2^(−D_j) mod 3^m and total E=D_j. With the next new total E′, the carry is simply
```
z′ = z + 3^j 2^(−E′) mod 3^m .
```
For each E′ take a prefix sum of all old rows E<E′ at that same z, then apply the indicated cyclic shift once. Discard already crossed prefixes at each j. At depth m remove all states whose z is in the exact earlier union. The future residue of every extension lies above the same z, so an address already covered needs no tail charge. Now sum by E′, and use the scalar ballot continuation through r=200; a final crossing contributes its word mass 3^(−r). No independence of words or residues is assumed. The filter has O(m·317·3^(m−1)) arithmetic operations up to the projection step and uses only class-1 addresses.

| m | class-1 prefix cylinders already covered | Unconditional filtered mass, r=24,…,200 |
|--:|--:|--:|
| 6 | 92/243 | 0.0013205521408715 |
| 8 | 852/2187 | 0.0012414572505861 |
| 10 | 7752/19683 | 0.0011980630732116 |
| 12 | 70742/177147 | 0.0011237352433459 |

With m=12, add the exact union23 and the rational geometric tail. The unconditional class-1 covered mass is <0.135768006, so more than **59.26959% of class 1** and **29.63479% of all odd units** avoid every strict multiplier contraction. Decimals above for intermediate values are for display; the bound is compared as a rational.

## Gain one log in the physical CRT budget

Suppose y∈[X/2,X] and a first actual smaller endpoint occurs at r. All earlier x_j≥y, so their multipliers are >1 (the subtracted affine term is positive). If the last multiplier were also >1, then
```
A_r / 2^D_r = Σ_(j=1)^r 3^(j−1)/2^D_j < r/3.
```
With d=2^D_r−3^r>0, the smaller endpoint requires y< (r/3)(1+3^r/d). At r=1 a noncontracting inverse depth cannot yield a smaller positive endpoint. At r≥2, the noncontracting total has D_r≥3, so d≡−3^r mod 8 implies d≥5. Thus y<r(3^r+5)/15. This is impossible for all sufficiently large X if
```
r ≤ h = floor(log₃(7 X / (2^k log₃ X))),
```
because r≤(1+o(1))log₃ X and the right side is ≤(7/15+o(1))X/2^k<X/2. Therefore every first smaller endpoint in this horizon is one of the counted strict multiplier crossings. This argument uses an exact affine gap rather than a real rounded drift.

Condition on any named odd residue mod 2^k with 1≤k≤δ log₂ X, fixed δ<1. Counting the union through h in one complete residue bank modulo 3^h gives a relative integer rounding error O(2^k3^h/X)=O(1/log X), uniformly in the named residue, including a named forward parity cylinder. Thus the avoidance fraction transfers uniformly to actual integer roots with **one logarithm**, rather than two, in the joint rounding budget. It cannot certify that an arbitrary *further subset* of the parity cylinder avoids both forward and backward descent, and it does not test longer joins or a different inverse anchor.

Three distinct archive lenses: [nested Kraft demand](https://github.com/eliottcassidy2000/math/commit/3439be7e2d5347a04c76ef508ddca9e9e75d2917) motivates summing an antichain rather than all reported words; [relative boundary structure](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375) distinguishes raw multiplicity from residual directions after quotienting, as here a prefix residue survives or is removed before the tail is counted; [exact trapezoid-area ledger](https://github.com/eliottcassidy2000/math/commit/f7f8b4387caa45baba41b8b462dbde214fd03615) separates a bulk fraction from endpoint placement, as the CRT count does from its one-log boundary error. These are analogies, not implications.

## Independent C++20 prefix recurrence

Write output to `wide.out`, then run the integer-fraction integration below. The underlying depth-m prefix count is at most 317^m, so 128-bit accumulators at m≤12 are sufficient.

```cpp
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <unordered_set>
#include <string>
#include <vector>
using U=uint64_t; using W=__uint128_t;
constexpr int L=23,N=317;
std::array<U,L+1>P;std::array<int,L+1>a;
std::array<std::unordered_set<U>,L+1> marks;
std::array<std::array<U,38>,L> c;
U countWords=0,countNew=0;
void first(int d,int E,U z,int r){
 if(d==r){
  ++countWords;
  for(int k=2;k<r;k++)if(!marks[k].empty()&&marks[k].count(z%P[k]))return;
  countNew+=marks[r].insert(z).second;return;
 }
 const int hi=a[r]-E-(r-d-1);
 int lo=d+1==r?hi:std::max(1,a[d+1]+1-E);
 if(lo<1)return;
 if(d==0&&lo%2)++lo;
 for(int t=lo;t<=hi;t+=d?1:2)
   first(d+1,E+t,(z+c[d][E+t])%P[r],r);
}
void filtered(int m){
 const U Q=P[m],K=Q/3;std::vector<U> inv(N+1,1);
 for(int e=1;e<=N;e++)inv[e]=inv[e-1]*((Q+1)/2)%Q;
 std::vector<W> dp((N+1)*K), next(dp.size()), pref(K);
 // Use index (residue-1)/3; even first exponent ensures residue 1 modulo 3.
 for(int e=2;e<=N;e+=2)dp[e*K+(inv[e]-1)/3]=1;
 for(int j=1;j<m;j++){
  std::fill(pref.begin(),pref.end(),0);
  std::fill(next.begin(),next.end(),0);
  for(int e=1;e<=N;e++){
   const U shift=(P[j]*inv[e]%Q)/3;
   for(U r=0;r<K;r++){pref[r]+=dp[(e-1)*K+r];
    if(e>a[j+1]){U s=r+shift;if(s>=K)s-=K;next[e*K+s]=pref[r];}}
  }
  dp.swap(next);
 }
 std::vector<unsigned char> bad(K);
 U ct=0;for(U i=0;i<K;i++){
   U z=3*i+1;for(int k=2;k<=m;k++)if(marks[k].count(z%P[k])){bad[i]=1;ct++;break;}
 }
 std::cout<<"filter "<<m<<" "<<ct<<"/"<<K<<"\nH";
 for(int e=0;e<=N;e++){W s=0;for(U i=0;i<K;i++)if(!bad[i])s+=dp[e*K+i]; std::string digits; do{digits+=char('0'+s%10);s/=10;}while(s);std::reverse(digits.begin(),digits.end()); std::cout<<" "<<digits;}
 std::cout<<"\n";
}
int main(){
 P[0]=1;for(int r=1;r<=L;r++){P[r]=3*P[r-1];a[r]=63-__builtin_clzll(P[r]);}
 U total=0;
 for(int r=1;r<=L;r++){
   U inv=1;for(int e=0;e<=a[r];e++){for(int j=0;j<r;j++)c[j][e]=U(W(P[j])*inv%P[r]);inv=U(W(inv)*((P[r]+1)/2)%P[r]);}
   countWords=countNew=0;
   if(r>=2)first(0,0,0,r);
   total=3*total+countNew;
   std::cout<<r<<" "<<countWords<<" "<<countNew<<" "<<total<<"\n"<<std::flush;
 }
 filtered(12);
}
```

```python
from pathlib import Path
from fractions import Fraction as F
p=Path("wide.out").read_text().splitlines()
assert [int(x) for x in p[22].split()]==[23,25003102,8718757,12675683743]
assert p[23]=="filter 12 70742/177147"
v=[int(x) for x in p[24].split()[1:]]
assert len(v)==318
mass=F(12675683743,3**23)
for j in range(13,201):
    w=[];z=0
    for x in v:w.append(z);z+=x
    a=(3**j).bit_length()-1
    if j>=24:mass+=F(sum(w[:a+1]),3**j)
    v=[x if i>a else 0 for i,x in enumerate(w)]
q=F(947,1000)
mass+=q**201/(201*(1-q))
assert mass<F(135768006,10**9)
print(float(mass))
```
