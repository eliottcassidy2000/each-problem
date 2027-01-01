# Two extra primes suffice and are necessary: full 2²⁴ tape, left wall and deep run maxima

**Finite computer-assisted theorem.** Index the primes starting at 3 by p₀=3, p₁=5, …, p_N=310248343, N=2²⁴. At each site keep only the parity and the least power of two ≥ the original half-gap (p_(i+1)−p_i)/2. A completion chooses any positive integer g_i with those observations, starts at 3 and adds 2g_i successively. Each tested prime must divide no endpoint except itself.

With mandatory guards 3,5,7, the minimum number of **extra** prime guards forcing the whole row 238 binary is **two**. Among sufficient pairs the least sum is **70**, achieved by **17 and 53**. No claim of uniqueness among all sufficient pairs or minimality for the wall alone. Cost by sum over unrestricted cardinalities is a different question.

For every such completion with these five guards, let H₀(i)=g_i and H_(d+1)(i)=|H_d(i)−H_d(i−1)| with i the rightmost index.

* H_d(i) is binary everywhere 238≤d≤i<N. Also H_i(i) is binary for 0≤i<238.
* Prepending 2 to the list of endpoints, **the first entry of every positive-depth absolute-difference row is 1**, through depth N+1. This includes the actual consecutive primes.
* On the entire triangle 238≤d≤i<N, the longest horizontal one-run has length **45** at (d,i)=(4984578,15824445). The longest zero-run has length **44** at (4984579,15824446). Thus the half-gap parity maximum is 45 and for *each* odd prime the divisibility maximum is 44, also for doubled gaps. The parity statement does not apply after doubling.

This covers 140,733,503,794,731 deep positions, without postulating independent bits. It is neither an infinite prime theorem nor an unrestricted bound on runs before row 238.

## Necessity and the wall

I replayed the [five explicit splices](https://github.com/eliottcassidy2000/each-problem/commit/2700c7a49129558a9bad6feb2e27c03f59ac864a). They preserve observations and endpoint sums but make a row-238 entry nonbinary. To kill the first splice an extra guard must lie in {17,2591,4357}. None of these kills the next three, whose common detectors are {43,53,653}. The fifth leaves only 53 as a second guard. Thus the first two witnesses alone exclude a singleton; all five force a pair sum ≥70.

For the wall, let W_r be the first entry at depth r including 2. Then W₁=1 and W_(d+2)=|W_(d+1)−2H_d(d)|. Either binary value preserves 1. This needs the early diagonal, not just eventual binary rows.

## Completing the integer certificate

The [right-half proof](https://github.com/eliottcassidy2000/each-problem/commit/8d168c7ed15abea4691470d32b0724bc06dd5ebb) covers [8388608,N) at depth 238, with links to the smaller checked runs. Here is the entire missing part [238,8388608). Use the [suffix-language source](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2), G=94605=3·5·7·17·53 and the startup correction below. Build with g++ -O3 -march=native -std=c++17, assertions enabled.

Within each block retain the reachable wheel residues in a 500-gap collar on either side, pruning against the right collar. Except at the very start we allow every incoming unit at the left collar. Each phase keeps a trie of whole right-boundary columns, never a product of coordinate possibilities. A gap z advances the column by writing z, then taking its distance to the former entry at that depth, repeatedly. A wholly binary suffix is unique by parity, so can be represented by one sentinel. With binary incoming z this shortcut cannot mask a failure. Nonempty suffixes are interned with equality checked, and columns merging into one phase take a union. Initializing with fictitious zeros does not affect a depth d with d preceding real gaps. An alert at row 238 is tested only in the requested interval.

Changing the wheel from the original source requires changing the startup exceptions. In the first block only, start at 3, replace i<16 by i<26 and y==43 by y==53. Up to that cutoff even the maximum possible sum 3+26·256 cannot wrap the wheel; thereafter every endpoint exceeds 53 even with all gaps one. Before the existing high update inside emit add

    if(z>1 && d==date59-1) cerr<<"WALLBAD "<<d<<endl;

Run this first block alone with arguments 238 262144: the date starts at 1 when i=0. A binary suffix shortcut is safe for the whole diagonal; shared calls for identical suffix and z on the same date need be inspected only once. No WALLBAD was emitted. Later blocks start far from the startup exception and use no early-wall test.

The following are input intervals [start,end), then maximum observed nonbinary depth, one site, peak trie size, cumulative size and visits. Only the completed prefix **through 6928800 inclusive** of the interrupted block is used. The restart [6928200,6931200) overlaps it and uses the larger table mask (1<<25)−1 and node cap 21800000. All other blocks use the source defaults. The cap is not a proof of failure.

~~~
PASS 238 262144 127 118629 5720 14943392 14226159
PASS 262144 524288 171 415155 149971 29645317 26923987
PASS 524288 786432 157 733742 22231 33804935 31042453
PASS 786432 1048576 158 966391 54194 43010876 38911717
PASS 1048576 1310720 181 1094419 72273 50689101 45665437
PASS 1310720 1572864 203 1319967 111643 59289799 53122799
PASS 1572864 1835008 155 1683132 125455 64879999 56760711
PASS 1835008 2097152 167 2014930 310801 80811010 68589825
PASS 2097152 2359296 184 2279259 121115 79373796 69755031
PASS 2359296 2621440 179 2386572 2320306 122609173 94523496
PASS 2621440 2883584 186 2858118 2670142 116577930 83444702
PASS 2883584 3145728 161 2886687 127304 98163264 84555482
PASS 3145728 3407872 185 3166706 246439 105830729 88609361
PASS 3407872 3670016 221 3506238 150186 108150476 93153310
PASS 3670016 3932160 171 3844460 750584 120101298 98621073
PASS 3932160 4194304 177 4140177 331987 119177117 101051865
PASS 4194304 4456448 165 4394917 174383 128367477 108958235
PASS 4456448 4718592 195 4623829 3855000 190382375 141620345
PASS 4718592 4980736 211 4720977 269866 156162420 131964856
PASS 4980736 5242880 218 5187968 588880 152407290 128375677
PASS 5242880 5505024 187 5296926 1543168 196205638 156113854
PASS 5505024 5767168 180 5633048 291056 147303606 122955135
PASS 5767168 6029312 163 5850973 1146411 161781894 131861704
PASS 6029312 6291456 191 6169912 634622 182356484 149520320
PASS 6291456 6553600 193 6401639 403407 188961243 157450922
PASS 6553600 6815744 180 6628860 1151719 193109421 156088211
PARTIAL 6815744 7077888
through 6928800 size 4876807 max 219 at 6877340 peak 4999248 total 127439722 visits 91353401
PASS 6928200 6931200 220 6928832 7015713 79044681 38815228
PASS 6931200 7077888 216 7021273 828599 107418491 83403778
PASS 7077888 7340032 171 7330419 770696 189614271 153704250
PASS 7340032 7602176 181 7595491 468960 197031244 162363593
PASS 7602176 7864320 208 7811497 1792073 225385019 178558498
PASS 7864320 8126464 167 7954239 365362 190308315 156812260
PASS 8126464 8388608 199 8288263 1109948 215703498 170659668
~~~

The coverage check tiles the 32 left blocks (first clipped at 238, one split as recorded). Subsequent rows stay binary, so XOR now gives their **integer** entries. No completion-dependent data remain in the deep triangle.

## Full all-depth run replay

Pad the first 238 positions of the first binary row with zero. At increment d only indices ≥238+d count. Jump to every slab start s by multiplying the row polynomial over F₂ by (1+x)^s, one shift per set bit of s. Update by XOR with the one-bit shift. Earlier positions do not feed the valid cone. Every constant run of length ≥31 contains an aligned 16-bit cell, and every such cell in the cone is extended in both directions unless an earlier complete cell in the same run already covers it. Short cells need not be enumerated since both records exceed 31. The code below is the full scan, using AVX512BW and VBMI2.

~~~
g++ -O3 -march=native -std=c++17 -fopenmp run.cpp -o run
OMP_NUM_THREADS=6 ./run 0 0 16776978
MAX 140733503794731 44 4984579 15824446 45 4984578 15824445
~~~

I checked that the 256 slab ranges sort to [65536j,min(65536(j+1),N−238)), j=0,…,255; their triangular sizes sum to (N−238)(N−237)/2. Independently XORing the actual source half-gap parities at the submasks of each **full** record depth gives 0, then 45 ones, then 0; and 1, then 44 zeros, then 1. These are the two neighboring entries as well as the witnesses, not just lower bounds from the shift implementation.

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
 assert(n%512==0&&start%stride==0&&end<=n&&R==0);
 vector<U> base(n/64);
 for(int i=D;i<n;i++){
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
     if(k<d+D)continue;
     auto bit=[&](int j){return (a[j/64]>>(j%64))&1;};
     int c=bit(k),l=k,r=k+16;
     while(l>d+D&&bit(l-1)==c)--l;
     if(l<=k-16&&k-16>=d+D)continue;
     while(r<n&&bit(r)==c)++r;
     add(local[c],r-l,D+d,R+l);
    }
   }
   a.swap(b);
  }
  #pragma omp critical
  {tested+=(long long)(e-s)*(2*(n-D)-s-e+1)/2;
   cout<<s<<" "<<e;for(int j=0;j<2;j++){auto r=local[j];cout<<" "<<r.l<<" "<<r.d<<" "<<r.i;add(best[j],r.l,r.d,r.i);}cout<<endl;
  }
 }
 cout<<"MAX "<<tested;for(auto r:best)cout<<" "<<r.l<<" "<<r.d<<" "<<r.i;cout<<endl;
}
~~~
