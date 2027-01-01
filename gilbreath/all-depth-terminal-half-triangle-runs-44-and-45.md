# All depths in the terminal half of the 2²⁴ half-gap tape: zero maximum 44, one maximum 45

**Finite theorem.** Let g_i=(p_(i+1)−p_i)/2 with p_0=3, p_1=5, etc., N=2^24 gaps. Observe each positive half-gap's parity and least power-of-two ceiling. Allow every completion starting at 3 whose successive endpoints, adding twice each gap, are not divisible by 3,5,7,17,53 except for equality to the divisor. In particular this includes the actual consecutive primes.

Let H_d(i) be the d-th absolute difference of g indexed by its rightmost gap. Put R=n=2^23. In the **whole triangle**

    d=238+j,   0≤j<n,   R+j≤i<N

all entries are forced binary, and among horizontal runs clipped to these rows:

* The longest one run is **45**, at depth 4984578, starting at right index 15824445.
* The longest zero run is **44**, at depth 4984579, starting at index 15824446.

There are **35,184,376,283,136** tested positions. Consequently the maximum length divisible by any odd prime in this region is 44, even for the unhalved prime gaps, which double each entry. The parity-run maximum 45 is for half-gaps, not doubled gaps. No infinite bound, no earlier left wall and no independence model are asserted.

## Establish the integer row

Extend the [previous depth-238 certificate](https://github.com/eliottcassidy2000/each-problem/commit/3cd91457bcb2a28a87a2c65f1bb1096ad917dc0e) leftward by 2^21 right indices to cover [8388608,10485760). As before, run the [suffix-language recurrence](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2) with G=94605, assertions enabled, g++ -O3 -march=native -std=c++17. The startup cases are unreachable here. Each global completion is in the free-entry wheel with the 500-step collars. The depth, attaining site and resource counts after each pair of input arguments are as in the preceding certificate. Use only the completed progress line of the interrupted range. BIG changes the table mask to (1<<25)-1 and the node cap to 21800000.

~~~
PASS 10223616 10485760 179 10314855 592503 260986529 204127340
PASS 8388608 8650752 168 8615976 778180 208884717 168065850
PASS 8650752 8912896 215 8854203 1096093 251927054 198816428
PASS 8912896 9175040 195 8978894 808393 236251052 189208916
PASS 9175040 9437184 199 9388791 1324087 259778092 206836031
PASS 9437184 9699328 199 9630572 2302184 286298443 221953045
PASS 9699328 9961472 202 9777551 653879 250817489 199400317
PARTIAL 9961472 10223616
through 9974359 size 4385070 max 172 at 9974348 peak 4489393 total 60529692 visits 44666432
limit 13127 depth 37
BIG PASS 9973800 9976500 179 9974366 8343653 151126500 101575991
PASS 9976500 10223616 189 10036290 1199055 257934530 202689824
~~~

The restart at 9973800 overlaps the completed prefix through 9974359. This and the earlier right half of the proof certify all n initial sites. Later entries remain binary by induction. The residue recursion is XOR for arbitrary integral gaps. Thus the integer result agrees with the parity computation, not just modulo two.

## Exact all-depth scan

A row uses packed bits ordered from low to high, in increasing right index. The update is a left shift by one then XOR, with bit 63 carried into the next word. Inside independent slabs we retain exactly the right cone d−238≤i−R; bits before that cone can be arbitrary because no such bit can enter a valid next position. For a slab starting at increment s, jump directly from row 238 by the product of shifts (1+x^(2^k)) over bits k of s. Every slab starts at a multiple of 65536, hence the shifts are whole words. The same submask identity gets the initial row directly from input parity.

**Why the scan does not miss a maximizer.** Every constant run of length ≥31 contains a complete aligned 16-bit cell (at most 15 initial bits to reach alignment). Test each 512-bit block for such cells of either color. From every detected in-cone cell extend to the maximal run in the actual row. Skip a repeat only if the preceding aligned cell was wholly in the same run. Thus, once both observed maxima reach 31, the threshold filter loses neither maximum. Counts of short runs are not inferred. A partial SIMD block at the initial edge is handled by testing the actual lower bound. For the table below the two parallel scans tiled all 128 slabs without gaps.

~~~
# g++ -O3 -std=c++17 -fopenmp -march=native scan.cpp -o scan
# AVX512BW and VBMI2; first argument R, then half-open increment range
OMP_NUM_THREADS=4 ./scan 8388608 0 262144
MAX 2164663648256 41 26147 12734431 42 26146 12734430
OMP_NUM_THREADS=5 ./scan 8388608 262144 8388608
MAX 33019712634880 44 4984579 15824446 45 4984578 15824445
~~~

The MAX columns are total positions then length, depth, starting right index for each of 0 and 1. A separate direct check computes each bit as XOR of the *original prime half-gap* bits at offsets that are submasks of its full depth. It gives 0 followed by 45 ones then 0, and 1 followed by 44 zeros then 1 on the next row. These are the same causal event. The earlier smaller region R=10485760 with increments 0 through 512 gives 30 zeros at (277,16198911), 31 ones at (276,16198910); these maxima alone would miss the later record. For that short control the 31-run forces the 30 zeros, and a run exceeding either reported length would trigger the filter.

~~~cpp
#include<bits/stdc++.h>
using namespace std;
using B=unsigned char;
const int N=1<<24,D=238;
vector<int>pr;
vector<B>lo(N),hi(N);
void init(){
 int t=310248343; vector<bool> c(t/2+1);
 for(int i=3;i*i<=t;i+=2)if(!c[i/2])for(int j=i*i;j<=t;j+=2*i)c[j/2]=1;
 for(int i=3;i<=t;i+=2)if(!c[i/2])pr.push_back(i);
 assert(pr.size()==N+1);
 for(int i=0;i<N;i++){
 int a=(pr[i+1]-pr[i])/2,t=1;while(t<a)t*=2;assert(t<=128);
 int b=t/2+1; b+=((a^b)&1);lo[i]=b;hi[i]=t-((a^t)&1);
 }
}

#include<immintrin.h>
#include<omp.h>
using U=unsigned long long;
struct Rec{int l=0,d=0,i=0;};
void add(Rec &r,int l,int d,int i){
 if(l>r.l||(l==r.l&&tie(d,i)<tie(r.d,r.i)))r={l,d,i};
}
int main(int argc,char**argv){
 init(); const int R=atoi(argv[1]), n=N-R, start=atoi(argv[2]),end=atoi(argv[3]),stride=65536;
 assert(n%512==0&&start%stride==0&&end<=n&&R>=D);
 vector<U> base(n/64);
 for(int i=0;i<n;i++){
  int c=0;for(int j=D;;j=(j-1)&D){c^=(lo[R+i-j]&1);if(!j)break;}
  base[i/64]|=U(c)<<(i%64);
 }
 Rec best[2];long long tested=0;
 #pragma omp parallel for schedule(dynamic,1)
 for(int s=start;s<end;s+=stride){
  vector<U>a=base,b(a.size());int e=min(end,s+stride);Rec local[2];
  for(int v=s;v;v&=v-1){int k=(v&-v)/64;
   for(int i=n/64-1;i>=k;--i)a[i]^=a[i-k];
  }
  for(int d=s;d<e;d++){
   for(int i=(d/512)*8;i<n/64;i+=8){
    __m512i v=_mm512_loadu_si512(&a[i]);
    __m512i w=i?_mm512_loadu_si512(&a[i-1]):_mm512_setzero_si512();
    if(i==0) w=_mm512_maskz_alignr_epi64(254,v,v,7);
    auto sh=_mm512_shldi_epi64(v,w,1);
    _mm512_storeu_si512(&b[i],_mm512_xor_si512(v,sh));
    unsigned mask=_mm512_cmpeq_epi16_mask(v,_mm512_setzero_si512())|_mm512_cmpeq_epi16_mask(v,_mm512_set1_epi16(-1));
    while(mask){
     int k=i*64+16*__builtin_ctz(mask);mask&=mask-1;
     if(k<d)continue;
     auto bit=[&](int j){return (a[j/64]>>(j%64))&1;};
     int c=bit(k),l=k,r=k+16;
     while(l>d&&bit(l-1)==c)--l;
     if(l<=k-16&&k-16>=d)continue;
     while(r<n&&bit(r)==c)++r;
     add(local[c],r-l,D+d,R+l);
    }
   }
   a.swap(b);
  }
  #pragma omp critical
  {tested+=(long long)(e-s)*(2*n-s-e+1)/2;
   cout<<s<<" "<<e;for(int j=0;j<2;j++){auto r=local[j];cout<<" "<<r.l<<" "<<r.d<<" "<<r.i;add(best[j],r.l,r.d,r.i);}cout<<endl;
  }
 }
 cout<<"MAX "<<tested;for(auto r:best)cout<<" "<<r.l<<" "<<r.d<<" "<<r.i;cout<<endl;
}
~~~
