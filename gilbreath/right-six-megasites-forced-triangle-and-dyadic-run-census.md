# Guard pair 17,53 reaches the end: 6,291,456 binary sites, a forced triangle, and sharp run lengths on 24 rows

**Finite result.** On the first N=2^24 consecutive prime half-gaps starting at 3, numbered from zero, record only each positive half-gap's parity and its least power-of-two ceiling. Start candidate endpoints at 3, add twice each candidate half-gap, and require endpoints to avoid multiples of 3,5,7,17,53 unless equal to the divisor.

Write H_d(i) for the d-th adjacent absolute-difference row of half-gaps, indexed by the **right** source index. Set R=10485760 and n=N−R=6291456. Every admissible completion has

    H_(238+j)(i) ∈ {0,1}    for 0≤j<n and R+j≤i<N.

Moreover **all 19,791,212,445,696 entries agree across all completions**, including the actual primes. The final entry H_(238+n−1)(N−1) is 0. This is a right subtriangle, not the original left Gilbreath wall.

On the 24 portions j=0 and j=2^k, 0≤k≤22, the longest zero run is 25, first achieved in row 270 starting at right index 14095384. The longest one run is 26, in row 242 starting at 12851321. For every odd prime p the longest run of entries divisible by p in these portions is therefore exactly 25. This last assertion also holds for the unscaled consecutive odd-prime gaps, since all entries there are doubled. The parity statement is about **half**-gaps only. The 24 scans total 142606337 entries, 71302748 of them ones. We do not assert these run bounds at other dates.

## Exact binary certificate

Use the [earlier certificate and conventions](https://github.com/eliottcassidy2000/each-problem/commit/71c5dde189efee4d9aeb9658d580caf5227cc6e9) for [10485760,13631488). Here are the rest of the blocks, using the same [suffix-language code](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2), G=94605, g++ -std=c++17 -O3 -march=native, assertions enabled. Right collars are clipped to N; there is **no terminal pin**. Thus the last block allows every genuine completion, not just an extension beyond the given tape.

PASS columns: input lower and exclusive upper indices, deepest nonbinary row observed in the relaxation, an attaining site, peak trie size, cumulative size, visits. PARTIAL uses only the displayed completed prefix of a run that hit its guard. The overlapping BIG restart uses (1<<25)-1 rather than (1<<23)-1 in M, and node limit 21800000 rather than 5900000. All other runs use ordinary capacity.

~~~
PASS 13631488 13893632 230 13799023 5421592 452506621 336923867
PASS 13893632 14155776 208 14074864 1867889 435057194 322795943
PASS 14155776 14417920 194 14211259 1089679 363593264 279535701
PARTIAL 14417920 14680064
through 14585081 size 4671349 max 191 at 14585060 peak 4753138 total 330737005 visits 242602403
limit 167401 depth 40
PASS 14680064 14942208 219 14724931 3876514 516914322 398799781
PASS 14942208 15204352 222 15028262 1187146 398315625 305491226
PASS 15204352 15466496 213 15455189 2037939 506379991 372535010
PASS 15466496 15728640 206 15551323 4626413 535877563 389555752
PASS 15728640 15990784 231 15952841 1966766 376978314 298015413
PASS 15990784 16252928 207 16197173 2185481 492643772 366897296
PASS 16252928 16515072 212 16392382 857437 340423235 269834991
PASS 16515072 16777216 231 16653434 4180635 525623136 371534945
BIG PASS 14584600 14588000 207 14585190 7924160 172932224 109630844
PASS 14588000 14680064 178 14640839 4164195 182110898 130745179
~~~

The completed prefix includes 14585081 and the restart begins at 14584600, so the cap loses no site. Each right index has its full 239-input cone. Each local test allows arbitrary entry unit phase before its collar; it is an upper bound on the globally possible values, not a global witness for the lower-row maxima.

## Forcing every later value

Modulo two, absolute difference is XOR regardless of input size. Hence row 238 parity is the XOR of the input parities at offsets that are bit submasks of 238, by expansion of (1+x)^238 over F₂. Only after the binary certificate can we equate this parity with the **integer** value. Binary rows remain binary, so induction now fixes the entire stated triangle. There are n(n+1)/2 entries. For a power-of-two increment j the XOR uses only offsets 0,j in row 238; at the final apex use all submasks of n−1 instead.

Standalone C++17 parity and run replay **after** the binary check:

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

int main(){
 init();
 constexpr int R=10485760,n=N-R;
 vector<B> a(n);
 for(int i=0;i<n;i++){
  for(int j=D;;j=(j-1)&D){a[i]^=(lo[R+i-j]&1);if(!j)break;}
 }
 for(int d=0;d<n;d=d?2*d:1){
  int l[2]={},at[2]={},s=0,last=2,len=0;
  for(int i=d;i<n;i++){
   int b=a[i]^(d?a[i-d]:0);s+=b;
   len=last==b?len+1:1;last=b;
   if(len>l[b])l[b]=len,at[b]=R+i-len+1;
  }
  cout<<D+d<<" "<<n-d<<" "<<s<<" "<<l[0]<<" "<<at[0]<<" "<<l[1]<<" "<<at[1]<<endl;
 }
 int z=0;for(int j=n-1;;j=(j-1)&(n-1)){z^=a[n-1-j];if(!j)break;}cout<<"apex "<<z<<endl;
}
~~~

Columns: actual half-gap depth, length scanned, ones, longest zero run, first zero-run start at that length, longest one run, first one-run start at that length.

~~~
238 6291456 3148588 24 16357140 25 15699252
239 6291455 3145349 24 15699253 22 12952333
240 6291454 3142533 23 15699254 20 12256548
242 6291452 3144181 23 11440235 26 12851321
246 6291448 3145202 22 12851325 23 14224226
254 6291440 3146754 22 11085410 19 10741008
270 6291424 3145458 25 14095384 23 11198374
302 6291392 3147069 23 13277179 23 15639551
366 6291328 3145138 22 12497520 21 15913369
494 6291200 3145682 21 16210308 23 16683107
750 6290944 3144200 23 13880769 20 11305087
1262 6290432 3145339 22 10862700 20 14389483
2286 6289408 3141971 24 11871661 21 11164062
4334 6287360 3143643 23 11511124 22 12033866
8430 6283264 3143208 20 14082286 20 14852706
16622 6275072 3136591 22 14324551 24 10752202
33006 6258688 3128158 21 14254862 24 16634644
65774 6225920 3113252 23 13685975 23 12532230
131310 6160384 3080433 23 11623028 20 12308417
262382 6029312 3016949 22 11540326 22 15187855
524526 5767168 2883954 22 16416830 22 11817999
1048814 5242880 2621928 21 12525645 22 11817596
2097390 4194304 2098786 21 14933626 21 13079392
4194542 2097152 1048382 21 15745179 21 15765227
apex 0
~~~

No assertion about the preceding untested sites, a minimal guard set on the whole tape, or the infinite conjecture.