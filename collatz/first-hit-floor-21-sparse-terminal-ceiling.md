# Sparse positive Collatz floor certificate at block length 21

The [three-parent floor compiler](https://github.com/eliottcassidy2000/each-problem/commit/6ca42647cda8e98022c9850a5d724e1b140d007d) extends to the next modulus. On all 3^21=10,460,353,203 residues the 21-step budget **44 suffices**, by a literal sparse replay that checks **7,156,044** candidates and finds zero exceptions. Thus

    m_(r+21) ≤ m_r+44       for r≥4,
    m_r ≤ (44r+81)/21       for r≥1.

The first bound follows from the positive first-hit minimum-root rewrite. The second uses m_4=10 and the prior exact remainder costs through 20, with max_j(21 W_j−44j)=47 at j=8. This is an upper bound for the block: tightness at 44 is not asserted here.

## Exact certificate size

For c_k the no-alternate exponent cost with initial 4x+1 shifts allowed, write H_k(v)={x:c_k(x)>v}. The ceiling-44 test separates the three possible starting residues before doing either of the final cost tests:

| Initial residue mod 3 | Pull back from | Number of candidates |
|---|---|---:|
| 0 | H_20(41) | 7,046,364 |
| 1 | H_20(42) | 109,637 |
| 2 | H_20(43) | 43 |

The maps for the pullbacks, with y the corresponding child, are (3y−3)/8, (3y+1)/4 and (3y+1)/2 modulo 3^21. Each is bijective onto its named residue class. Both full budget inequalities are tested on every resulting parent. The high-cost sets at intermediate layers are generated recursively via the two cheapest inverse branches and the first shift out of a multiple of three. The only dense byte array is c_18; in particular no 3^20 or 3^21 cost array is allocated. The replay also reproduces the two exact tight counts for the preceding layers (77 at k=19, 17 at k=20).

The next computational bottleneck is the H_20(41) tail, not the total number of starting residues. This matches the distinction between (i) [sparse Rule 126 inverse errors](https://github.com/eliottcassidy2000/math/commit/3dbc8adc31383ce4f1c7fa8f802d1875381cb684), where the named columns at a tail control the cost, (ii) [sparse Hamilton two-observer sufficiency](https://github.com/eliottcassidy2000/math/commit/00b97c572be932c9ad4b456f14fde9a31b721a77), where one needs the actual two observables rather than marginal estimates, and (iii) [the exact golden-ratio capacity threshold](https://github.com/eliottcassidy2000/math/commit/498bf03eccd50978c52b53e5d4878c314a0000da), where a finite bound and its analytic endpoint have separate proofs. No limiting floor slope or pointwise Collatz convergence is implied.

## Replay

Build with g++ -std=c++20 -O3. Defaults to the k=21 certificate and deliberately does not scan the lower k=21 ceiling.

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
 int K=argc>1?atoi(argv[1]):21;
 for(int k=19;k<=K;k++){
  int t=2*k+2;if(test(k,t,false))return 3;if(k<=20)test(k,t-1,false);
 }
}
```
