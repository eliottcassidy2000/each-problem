# A 20-step positive Collatz floor block by three sparse parent maps

The [independent 19-step sparse certificate](https://github.com/eliottcassidy2000/each-problem/commit/ea7fa419e0c69e9e6b71717f18555336c6f0d2e1) gives cost 40. At depth 20 the full 3^20=3,486,784,401 residue bank gives **cost 42**, exactly **17** tight classes, first representative **132730293**. Independently the three-parent sparse test checks **5,044,541** candidates for ceiling 42 and finds zero exceptions. At ceiling 41 it checks **40,727,504** candidates and finds exactly those 17 exceptions. The earlier layer independently reproduces cost 40, 77 tight classes and first representative 1252956.

Therefore the positive first-hit minimum m_r satisfies

    m_(r+20) ≤ m_r+42  (r≥4),
    m_r ≤ (42r+76)/20 (r≥1).

For the intercept write r=4+20n+j and use m_4=10 and the certified remainder costs j=0,…,19: 0,3,5,8,10,12,14,16,19,21,23,25,27,29,31,32,34,36,38,40. The maximum of 20 times the remainder cost minus 42j is 44 at j=8. The three smaller depths follow from the original exact floors. Nothing here addresses descent for arbitrary starts.

## Why the sparse test is exhaustive

Use the [18-step normal-form note](https://github.com/eliottcassidy2000/each-problem/commit/f2afa9d25570f57a14c8138c532b7868b8b7570d) for the physical interpretations of c_k(x), G(x)=4x+1, F(x)=2x+1 and P_e(y)=(2^e y−1)/3. A violation of ceiling t at k requires c_k(x)>t and c_k(Fx)>t−1. In the three residue classes of x modulo 3, keep one of the cheapest required children:

| x mod 3 | child y | required c_(k−1)(y) | parent map mod 3^k |
|---|---|---|---|
| 0 | P_2(Fx) | >t−3 | (3y−3)/8 |
| 1 | P_2(x) | >t−2 | (3y+1)/4 |
| 2 | P_1(x) | >t−1 | (3y+1)/2 |

Each is a bijection between its specified parent residue class and y modulo 3^(k−1). For each resulting candidate evaluate both inequalities, using c_k(x)=min_a[2a+g_k(G^a x)] and simply stopping at the first successful shift, or after the cost cap. To recursively compute H_k(t)={x:c_k(x)>t} itself, use P_1 and P_2 on the unit classes, and P_2(Gx) with threshold t−4 on the zero class. Then apply the full one-sided cost test. The dense replay and sparse replay use different carriers: the former tabulates every c_(20), the latter never builds a k≥19 full array.

## Replays

Dense replay, with k=20 requiring space for the adjacent byte arrays:

```cpp
#include <cstdint>
#include <cstdlib>
#include <cstdio>
#include <vector>
#include <algorithm>
int main(int argc,char**argv){
 int K=argc>1?atoi(argv[1]):19;std::vector<uint8_t>C(1);uint64_t M=1;
 for(int k=1;k<=K;k++){
  uint64_t m=M;M*=3;std::vector<uint8_t>D(M);
  uint64_t x=0, m4=M&3; unsigned r=0,f=254;
  for(int64_t i=-(4*k+4);i<int64_t(M);i++){
   unsigned g=254;
   if(r){
    unsigned e=3-r;
    uint64_t a=((x<<e)-1)/3;
    if(a>=2*m)a-=2*m;if(a>=m)a-=m;
    g=e+C[a];
   }
   f=std::min(g,f+2);
   if(i>=0)D[x]=f;
   uint64_t y=x-1;
   x=(y+(((-y*m4)&3)*M))>>2;
   r=r==0?2:r-1;
  }
  int hi=-1,baseMax=-1;uint64_t count=0,first=0;uint64_t fs=1;
  uint64_t hist[256]={};
  for(uint64_t y=0;y<M;y++){
   int a=D[y],b=D[fs]+1,h=std::min(a,b);
   hist[a]++;
   if(h>hi){hi=h;count=0;first=y;}if(h==hi)count++;
   baseMax=std::max(baseMax,a);
   fs+=2;if(fs>=M)fs-=M;
  }
  if((k==17&&(hi!=36||count!=639))||(k==18&&(hi!=38||count!=277)))return 2;
  printf("k=%d M=%llu max=%d ties=%llu first=%llu baseMax=%d tail=",k,(unsigned long long)M,hi,(unsigned long long)count,(unsigned long long)first,baseMax);
  for(int i=hi-4;i<=baseMax;i++)if(i>=0)printf(" %d:%llu",i,(unsigned long long)hist[i]);
  puts("");fflush(stdout);
  C.swap(D);
 }
}
```

Sparse threshold replay, explicitly selecting k≤20 by default:

```cpp
#include <cstdint>
#include <cstdlib>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <map>
#include <array>
#include <functional>
using U=uint64_t;
std::vector<uint8_t>C;
std::array<U,24>M;
constexpr int base=18;
std::map<std::pair<int,int>,std::vector<uint32_t>> memo;
void init(){
 int K=18;C.assign(1,0);uint64_t M=1;
 for(int k=1;k<=K;k++){
  uint64_t m=M;M*=3;std::vector<uint8_t>D(M);
  uint64_t x=0, m4=M&3; unsigned r=0,f=254;
  for(int64_t i=-(4*k+4);i<int64_t(M);i++){
   unsigned g=254;
   if(r){
    unsigned e=3-r;
    uint64_t a=((x<<e)-1)/3;
    if(a>=2*m)a-=2*m;if(a>=m)a-=m;
    g=e+C[a];
   }
   f=std::min(g,f+2);
   if(i>=0)D[x]=f;
   uint64_t y=x-1;
   x=(y+(((-y*m4)&3)*M))>>2;
   r=r==0?2:r-1;
  }
 C.swap(D); }
}
U inv(U a,U b,U m){
 return (a+((-(a&(b-1))*(m&(b-1)))&(b-1))*m)/b;
}
bool bad(int k,int t,U x){
 if(t<k)return true;
 if(k==base)return C[x]>t;
 U m=M[k],q=M[k-1];
 for(int a=0;2*a<t;a++){
  int r=x%3,e=r?3-r:0;
  if(e&&2*a+e<=t){
   U x1=((x<<e)-1)/3;if(x1>=2*q)x1-=2*q;if(x1>=q)x1-=q;
   if(!bad(k-1,t-2*a-e,x1))return false;
  }
  x=(4*x+1)%m;
 }
 return true;
}
void high(int k,int t,const std::function<void(U)>& take){
 if(k==base){for(U x=0;x<C.size();x++)if(C[x]>t)take(x);return;}
 auto key=std::make_pair(k,t);auto i=memo.find(key);
 if(i==memo.end()){
  std::vector<uint32_t>x;
  for(int j=0;j<3;j++){
   U d=j==0?2:4;int a=j==2?2:0,e=j==0?1:2;
   high(k-1,t-a-e,[&](U y){U w=inv(3*y+1,d,M[k]);if(a)w=inv(w-1,4,M[k]);if(bad(k,t,w)){if(w>=uint64_t(1)<<32)abort();x.push_back(w);}});
  }
  printf("H(%d,%d) %zu\n",k,t,x.size());fflush(stdout);
  i=memo.emplace(key,std::move(x)).first;
 }
 for(U x:i->second)take(x);
}
U test(int k,int t,bool stop){
 U count=0,first=M[k],tested=0;
 for(auto v: {std::array<int,3>{3,8,3},std::array<int,3>{-1,4,2},std::array<int,3>{-1,2,1}}){
  high(k-1,t-v[2],[&](U y){
   if(stop&&count)return;
   int64_t z=int64_t(3*y)-v[0];if(z<0)z+=M[k];U x=inv(z,v[1],M[k]);tested++;
   if(bad(k,t,x)&&bad(k,t-1,(2*x+1)%M[k])){count++;first=std::min(first,x);}
  });
  if(stop&&count)break;
 }
 printf("k=%d ceiling=%d tested=%llu violations=%llu first=%llu\n",k,t,(unsigned long long)tested,(unsigned long long)count,(unsigned long long)first);fflush(stdout);
 return count;
}
int main(int argc,char**argv){
 M[0]=1;for(int k=1;k<24;k++)M[k]=3*M[k-1];
 init();puts("base ready");fflush(stdout);
 int K=argc>1?atoi(argv[1]):20;
 for(int k=19;k<=K;k++){
  int t=2*k+2;while(test(k,t,false))t++;test(k,t-1,false);
 }
}
```

Archive lenses:
- [Delayed affine sieve charts](https://github.com/eliottcassidy2000/math/commit/200a9dd68d4b1b8911e2065c61e64a488ce6a379) charge only the exact activated support; the sparse replay likewise keeps a named necessary union before checking the stricter rule.
- [The fixed-hub Hamilton inverse grammar](https://github.com/eliottcassidy2000/math/commit/f89358d4c65b29fbb1f4864204cb6f94b2803abe) keeps literal inverse feasibility rather than comparing abstract growth modes. Here each affine parent is a genuine modular preimage, and the full lifted word acts on positive first hitters.
- [Rule 30 inverse fibers](https://github.com/eliottcassidy2000/math/commit/f8bbf0ab7232167820cf4e61e8fcb539afd1a223) separate local inverse ambiguity from the full carrier. Here each named branch is single-valued; the hard part is the exact overlap of the two final cost tests.
