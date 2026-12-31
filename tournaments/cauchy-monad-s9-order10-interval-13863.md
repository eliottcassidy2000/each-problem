# Monad S9: extending the order-ten Hamilton interval through 13863

[Actual archived S9](https://github.com/eliottcassidy2000/math/commit/f39d85e82001e2933b38ac08d2c8db5a9c862d14) had already observed all 157 high order-nine gaps unlock at order ten by biased sampling. The preceding [S7 transfer](https://github.com/eliottcassidy2000/each-problem/commit/e77c395fff9495cbc7175d372317d56320eb0f3e) independently gave masks, exact minimum order, and a faster quadratic apex compiler. Rather than duplicate this result, apply that compiler to the new interval 3359..13863.

**Result:** every one of its 5253 odd integers is represented by a ten-vertex tournament, with exact named mask in the [witness file](https://github.com/eliottcassidy2000/each-problem/blob/5930c5cfc01f145203c137803a34c12edeb238f4/tournaments/cauchy-monad-s9-order10-3359-through-13863-witnesses.tsv). Each row lists H then ten vertex out-neighbor integer bitmasks in site order 0..9. Each was checked by a separate C++ predecessor recurrence, not merely by the quadratic estimator. In combination with S7 and the archived exhaustive lower spectrum, every odd H<=13863 except 7,21 is realized already at n=10, and at every n>=10 by source padding. The new interval begins above the archived n=9 maximum, so all 5253 have exact unlock size ten given that source census. This does not exclude any other number or independently prove the two older exclusions.

## Exact search specification

Start unsigned 32-bit LCG state s=987654321. For each of 5000 founders on 9 vertices, visit pairs i<j lexicographically; before each pair update s=(1664525*s+1013904223) mod 2^32. Write i->j if s/2^32<p, otherwise reverse; p cycles through .50,.54,.58,.62,.66,.70,.74,.78,.82. Use the two endpoint subset DPs and C_ij as in linked S7. Evaluate all nonzero apex masks in ascending numerical order, and keep first witness per odd H in [3359,15001]. Zero mask only pads the founder, so cannot enter the new interval. After 500,1000,1500,2000,2500,4000,5000 founders, the first not-yet-found odd was respectively 12897,13777,13789,13795,13845,13865,13865. The last one is merely missing from this search, not a claimed forbidden value. A few further values above the contiguous endpoint were found, but the certificate here is the complete interval only.

## Independent exact checker

```cpp
#include <iostream>
#include <cstring>
using namespace std;
int main(){
 int H,A[10],f[1024][10],count=0,expected=3359;
 while(cin>>H){
  for(int i=0;i<10;i++)cin>>A[i];
  if(H!=expected)return 1;expected+=2;
  for(int i=0;i<10;i++){
   if(A[i]>>i&1)return 2;
   for(int j=i+1;j<10;j++)
    if(((A[i]>>j&1)+(A[j]>>i&1))!=1)return 3;
  }
  memset(f,0,sizeof f);
  for(int s=1;s<1024;s++)for(int i=0;i<10;i++)if(s>>i&1){
   int r=s^(1<<i);
   if(!r)f[s][i]=1;
   else for(int j=0;j<10;j++)if((r>>j&1)&&(A[j]>>i&1))
    f[s][i]+=f[r][j];
  }
  int h=0;for(int i=0;i<10;i++)h+=f[1023][i];if(h!=H)return 4;count++;
 }
 if(count!=5253)return 5;
 cout<<count<<" verified, through "<<expected-2<<"\n";
}
```
Compile with C++17 and feed the TSV to stdin. Verified output: 5253 verified, through 13863.

The [rooted size-change](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) and [marked path jets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md) clarify why source padding preserves positive witnesses but says nothing about gaps. [Finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) is a separate boundary observation; a sampled missing value is not a forbidden value. No full order-ten spectrum is claimed.
