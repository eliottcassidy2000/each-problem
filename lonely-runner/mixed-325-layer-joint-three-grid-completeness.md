# The mixed 325 layer is individually blockable, but not jointly with 25 and 65

**Finite computer-assisted theorem.** Suppose twelve positive speeds have all distinct nonzero classes modulo 13, exactly eleven units modulo 25, and none divisible by 25. Then some reduced time of denominator **25, 65, or 325** has clearance at least $2/25$. In particular the [distinct-13 first-clearing example](https://github.com/eliottcassidy2000/each-problem/commit/168777bf4518631b57221b86c8ddab433d47c48e) cannot be extended to hide 325 while retaining both earlier obstructions. The assertion concerns all twelve speeds together. No special scale or unscaled spectator is required.

The 325 layer **alone** can be hidden. For
$$V=(5,1,23,172,54,281,168,58,141,111,87,173)$$
all twelve nonzero residues mod 13 occur, and 5 is the sole nonunit mod 25. At denominators $5,13,25,65,325$ the respective maximum minimum distances in numerator units are $0,1,1,11,24$. Thus 25 and 325 both fail, but 65 detects the row. A direct test:

```python
from math import gcd
V=[5,1,23,172,54,281,168,58,141,111,87,173]
def num(q):
    return max(min(min(v*t%q,-v*t%q) for v in V)
               for t in range(1,q) if gcd(t,q)==1)
assert sorted(v%13 for v in V)==list(range(1,13))
assert [v for v in V if v%5==0]==[5]
assert list(map(num,[5,13,25,65,325]))==[0,1,1,11,24]
```

## Exhaustive reduction

Multiplying all residues by a unit mod 325 permutes the reduced times at each tested denominator. The unique multiple of 5 is $5u$ with $u$ a unit mod 65, hence can be normalized to 5. Independently negating any speed preserves all distances, so work in signed classes (choose representative 1 through 162). The exact mod-13 requirement becomes two entries in each of six signed classes: every such list can be signed to realize all twelve residues.

If the 25-grid never clears $2/25$, every signed unit class mod 25 is represented. Otherwise rotate an absent class to 1; no numerator distance is 0 or 1. Thus the eleven units contain one representative for each of ten classes, plus a spare. Designate a representative in each class in increasing class order. There are 12 options per class: six signed classes mod 13 with two relative signs each. No signed class mod 13 may exceed capacity two, including the normalized 5.

After ten selections only one signed mod-13 slot remains, determined by its label sum $2(1+\cdots+6)-5-\sum h_i=37-\sum h_i$. The number of selection leaves is $11!\,2^{10}/(2!)^5=1,277,337,600$: distribute the eleven remaining class labels including the final spare slot, then choose relative signs on the first ten. Counting some final speed sets more than once is harmless.

There are 120 signed unit times at 325 and 24 at 65. To hide every such time, some speed must have numerator distance at most 25 or 5 respectively (exactly the thresholds for strict failure). Mark which times have **not** been hidden by 5 and the ten selected speeds. For the last mod-13 slot there are exactly 20 possible signed unit speeds mod 325. At each still visible time keep only the subset of those 20 that block it. The intersection is empty at every leaf.

## Replay

Compile as C++17 with unsigned 128-bit integer support, optimization recommended. Output: `1277337600 0`. The second count is the number of leaves admitting at least one spare. All operations are on integers. No solver or catalogue of candidate boards is assumed.

```cpp
#include <cassert>
#include <cstdint>
#include <numeric>
#include <iostream>
#include <algorithm>
using namespace std;
int mag(int a,int q){a%=q;return min(a,q-a);}
int sizes[13],cls[13][12],c[163],cnt[7];
unsigned can[7][144],indexInClass[7];
uint64_t leaves=0,ok=0;
using U=__uint128_t;
U missed[163];unsigned sm[163];
void visit(int a,int left,U x,unsigned y){
 if(a==13){
  leaves++;
  assert(1<=left&&left<=6);
  unsigned opts=(1u<<20)-1;
  while(y && opts){ opts &= can[left][120+__builtin_ctz(y)]; y&=y-1; }
  while(x && opts){
   uint64_t low=x;
   int h=low ? __builtin_ctzll(low) : 64+__builtin_ctzll(uint64_t(x>>64));
   opts &= can[left][h];x&=x-1;
  }
  if(opts)ok++;
  return;
 }
 if(a==5||a==10){visit(a+1,left,x,y);return;}
 for(int v:cls[a]){
  int h=c[v];
  if(cnt[h]>=2)continue;
  ++cnt[h]; visit(a+1,left-h,x&missed[v],y&sm[v]); --cnt[h];
 }
}
int main(){
 for(int v=1;v<=162;v++)if(v%13){
   int h=c[v]=mag(v,13);
   unsigned bit=0;
   if(v%5){int a=mag(v,25);cls[a][sizes[a]++]=v;bit=1u<<indexInClass[h]++;}
   int j=0;
   for(int q:{325,65})for(int z=1;z<=q/2;z++)if(gcd(z,q)==1){
    if(mag(z*v,q)<=q/13)can[h][j]|=bit;
    else if(q==325)missed[v]|=U(1)<<j;
    else sm[v]|=1u<<(j-120);
    ++j;
   }
   assert(j==144);
 }
 for(int a=1;a<=12;a++)if(a%5)assert(sizes[a]==12);
 for(int h=1;h<=6;h++)assert(indexInClass[h]==20);
 cnt[5]=1;visit(1,37,missed[5],sm[5]);
 cout<<leaves<<" "<<ok<<"\n";
}
```
