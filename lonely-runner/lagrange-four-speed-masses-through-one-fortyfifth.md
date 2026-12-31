# Four-speed safe mass at threshold 1/5: closing the spectrum through 1/45

Follow the [reviewed 1/60 proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/7955eee3ee81aa0540d1faa834e3f034193d324f) with a higher budget. Write M for the same safe measure, V primitive with distinct positive speeds a<b<c<d.

**Result.** The entire spectrum through 1/45 is:

* 0 at {1,2,3,4}, {1,3,4,7};
* 1/60 only at {1,7,8,9};
* 1/50 exactly at {1,3,4,5}, {1,4,5,6}, {2,3,5,8}.

No other quadruple has M≤1/45. This identifies the second strictly positive mass, not the second peak-clearance value.

## Endpoint-safe changes to the proof

The triple bound is in fact **strict** above 1/15. If two ratio-four edges occur the direct 1,4,16 calculation already gives strictness. Otherwise choose the two largest danger overlaps. Each is ≥2/15 by §1. For equality both must be exactly 2/15, and every pair must have overlap ≤2/15. The reduced speed ratios small/large are then all in {1/4,1/3,1/9,2/3}, by the explicit table and strict Fourier bound for reduced product ≥13. Multiplying the two consecutive ratios must give the third; only (1/3)²=1/9 works. But the triple 1,3,9 has safe mass 7/45 by clipping on the 1/45 grid.

Thus triple gcd>1 forces M>1/45. For pair gcd g=5,7 or g≥9 the conditional lower fraction 1−2 ceil(2g/5)/g is >2/27: check 5,7,9 through 15 directly (worst 1/13), then use 1/5−2/g. Multiplying by 3/10 gives strict exclusion. The pair filter is unchanged.

In §4 use ab≥8000 or b≥1000. If ab≥8000 take P≤64/8000. For b≥1000 and a≥8 this is automatic. When b≥1000 and 1≤a≤8 use P≤a/1000 and convexity, checking only 1 and 8. In all cases

    √(3/(ab))/10 + 2P/3 < 2/225.

Hence the same two nonadditive triples imply M>1/25−4/225=1/45.

In the remaining bank change 1/60 to 1/45 in §5. If U is pair mass with K components and W the lower triple mass with J components, retain

    x(U/10−1/90) ≤ 6K/25,   2W≤U+1/45,
    y(3W/5−1/45) ≤ 6J/25.

These imply x<13K, y<14J. With a≤89,b<1000,ab<8000 this gives x<14157, y<214000, and all integer products in the code remain below signed 64-bit limits. Reordering x,y may duplicate but cannot omit a solution.

## Exact replay output

    1 2 3 4 0/120
    1 2 4 3 0/120
    1 3 4 5 6/300
    1 3 4 7 0/420
    1 3 5 4 6/300
    1 4 5 6 12/600
    1 7 8 9 42/2520
    1 7 9 8 42/2520
    2 3 5 8 24/1200
    2 3 8 5 24/1200
    counts 20810 24695797 14240 6065540 10

```cpp
#include <algorithm>
#include <cassert>
#include <cstdio>
#include <numeric>
#include <vector>
using namespace std;
using I=long long;
struct Seg { I l,r; };
using Bank=vector<Seg>;
I clip(const Bank &A, I N, int v, Bank &B, bool last){
 B.clear(); I M=0;
 for(auto t:A){
  I l=t.l*v,r=t.r*v,j=l/N;
  for(;j*N+N/5<r;j++){
   I a=max(l,j*N+N/5), b=min(r,j*N+4*N/5);
   if(a<b) {
    M+=b-a;
    if(!last)B.push_back({a,b});
    else if(45*M>N*v)return M;
   }
  }
 }
 return M;
}
bool ok(int x,int y){
 int g=gcd(x,y);
 return g<=4||g==6||g==8;
}
int main(){
 Bank A,B,X,Y;
 I pairs=0,tests=0,rare=0,finals=0,hits=0;
 for(int a=1;a*a<8000;a++){
  A.clear();
  for(int j=0;j<a;j++)A.push_back({5*j+1,5*j+4});
  for(int b=a+1;b<1000&&a*b<8000;b++){
   if(!ok(a,b))continue;
   ++pairs;
   I N=5LL*a*b,P=clip(A,5*a,b,B,false);
   // x*(P/(10N)-1/90)<=6|B|/25
   for(int x=b+1;5LL*x*(9*P-N)<=108LL*N*(I)B.size();x++){
    if(!ok(a,x)||!ok(b,x)||gcd(gcd(a,b),x)>1)continue;
    ++tests;
    I D=N*x,Q=clip(B,N,x,X,false);
    if(90*Q>45*P*x+D)continue;
    ++rare;
    // y*(3Q/(5D)-1/45)<=6|X|/25
    assert(27*Q>D);
    for(int y=b+1;5LL*y*(27*Q-D)<=54LL*D*(I)X.size();y++){
     if(y==x||!ok(a,y)||!ok(b,y)||!ok(x,y))continue;
     if(gcd(gcd(a,b),y)>1||gcd(gcd(a,x),y)>1||gcd(gcd(b,x),y)>1)continue;
     ++finals;
     I H=clip(X,D,y,Y,true);
     if(45*H<=D*y){
      ++hits;
      printf("%d %d %d %d %lld/%lld\n",a,b,x,y,H,D*y);
     }
    }
   }
  }
 }
 printf("counts %lld %lld %lld %lld %lld\n",pairs,tests,rare,finals,hits);
}
```
