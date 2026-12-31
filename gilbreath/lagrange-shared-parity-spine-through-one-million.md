# A shared parity spine for all legal mod-105 tapes: exact larger panels

Start the positive half-gap sequence at 3→5. Supply only the least dyadic upper bucket and parity of each position. Admit every positive tape with those labels whose partial positions starting at 3 and adding twice each entry are coprime to 105 from 11 onwards. The first three singleton buckets force 5,7,11. No maximum gap, within-bucket value, list of edited sites, or skipped-position test is provided. This is a finite robustness theorem over a language including the actual consecutive prime panel, not just a literal-prime calculation and not an infinite Gilbreath proof.

## Exact scanner

Combine the [two-pass product](https://github.com/eliottcassidy2000/each-problem/commit/a702d5e11d641af983d1c86ff5d4175689587261) with the [shallow-spine mechanism](https://github.com/eliottcassidy2000/each-problem/commit/1f117a233306fb7ff2ec70bb995494709ad1e2c4). All legal tapes have **the same parity column at each site**, since |u−v|≡u+v mod 2. Consequently one parity spine per layer suffices for the entire branching family. A state key is just the exact byte string through its last nonbinary digit, empty if none. Its value is the mask of compatible physical residues. The key restores every later digit from the shared parity spine. While folding a new letter, stop as soon as the new value is binary and the remaining old tail is binary: every remaining gate is XOR. Thus only the leading portion incurs a nonlinear scan, even though every surviving cell is checked. A key with a fresh digit above 255 would need a wider type; the sieve fixtures here stay within byte range.

First compute all suffix-feasible masks backwards. Forward at every allowed h, rotate the mask by 2h, intersect with the next suffix mask, and take the decoded column through the adjacent absolute differences. Equal keys merge by bitwise OR. This is lossless for existence because their full columns agree, and each future suffix only needs its own allowed starting residue. Every retained prefix extends to a whole legal tape, so each recorded nonbinary digit is attained. Check the leading edge up through R and the whole row R, here taking R=256 as a generous verification ceiling. The deepest nonbinary digit gives the sharp common reset one row later by binary closure. The implementation aborts rather than discarding states if a resource guard is exceeded.

## Output

Columns: N, verification ceiling, final prime, deepest nonbinary row, first zero-based right end attaining that depth, peak number of (column,residue) states, total such states after insertions, terminal such states, peak key count, nonempty (key,letter) transitions, sum of byte lengths produced on those transitions.

```text
65536 256 821651 93 31625 1845 354516 19 1845 394704 8574845
131072 256 1742563 127 118629 4674 1176533 2 4631 1336723 34692782
262144 256 3681151 127 118629 47991 4806454 22 47991 5587620 178233486
524288 256 7754113 171 415155 218075 21930052 132 218075 25893304 1191697841
1048576 256 16290089 171 415155 297112 87868700 6 296316 106567537 4714686446
```

This independently reproduces Ramanujan's first three uncapped panels and extends them through 2²⁰. The sharp common binary row is 94,128,128,172,172 respectively. At 2²⁰ the first right end for depth 171 is site 415155 (left 414984), necessarily on a tape that passes all suffix tests; no claim that this bad digit occurs on the actual prime tape. The wall is binary on every compatible tape in all five runs. For the corresponding prime panel the first difference starts 1,2h₀,2h₁,…; since |1−2b|=1 for a binary b, the wall certificate implies leading ones to the finite endpoint. The input maxima were 57,66,74,77,77 but the code never uses them for clipping.

No fixed bound on the depth is claimed; [two persistent spikes](https://github.com/eliottcassidy2000/each-problem/commit/d41bb4bbf270ec9166de5c235160860c2d5968e2) show why it cannot hold on unbounded actual prime prefixes. No complexity claim is made about other bucket languages.

## Replay

Compile with g++ -O3 -std=c++17. Run once for each listed N with arguments N 256.

```cpp
#include <bits/stdc++.h>
using namespace std;
using Mask=__uint128_t;
Mask one(int i){return Mask(1)<<i;}
constexpr int M=105;
Mask allbits=one(M)-1,unit;
Mask sh(Mask a,int t){ t=(t%M+M)%M;return ((a<<t)&allbits)|(a>>(M-t)); }
long pop(Mask a){return __builtin_popcountll(a)+__builtin_popcountll(a>>64);}
int main(int argc,char**argv){
 int N=atoi(argv[1]),R=atoi(argv[2]);
 for(int a=0;a<M;++a)if(gcd(a,M)==1)unit|=one(a);
 vector<bool>b(22*N+50000);vector<int> x;
 int prev=3;
 for(int p=3;p<int(b.size())&&int(x.size())<N;p+=2)if(!b[p]){
  if(p>3)x.push_back((p-prev)/2);
  prev=p;
  if(1LL*p*p<b.size())for(int j=p*p;j<int(b.size());j+=2*p)b[j]=true;
 }
 assert((int)x.size()==N);
 auto opts=[&](int i,auto f){
  int u=1;while(u<x[i])u*=2;
  for(int h=u/2+1;h<=u;++h)if((x[i]-h)%2==0)f(h);
 };
 vector<Mask> ok(N+1);ok[N]=unit;
 for(int i=N-1;i>=0;--i){
  opts(i,[&](int h){ok[i]|=sh(ok[i+1],-2*h);});
  if(i>=3)ok[i]&=unit;
 }
 assert(ok[0]&one(3)); // first three alphabets singleton: 3,5,7,11
 unordered_map<string,Mask> A,B;A[""]=one(3);
 unsigned char parity[4096]={},d[4096],buf[4096];assert(R<4095);
 int last=-1,at=-1;long long total=0,peak=0,trans=0,bytes=0,maxkeys=0;
 for(int i=0;i<N;++i){
  int len=min(i,R);
  d[0]=x[i]&1;
  for(int j=0;j<len;++j)d[j+1]=parity[j]^d[j];
  B.clear();
  for(auto &[s,mask]:A){
   opts(i,[&](int h){
    Mask r=sh(mask,2*h)&ok[i+1];if(!r)return;
    int high=h>1?0:-1,prevlen=s.size();buf[0]=h;
    for(int j=0;j<len;++j){
     if(h<=1&&j>=prevlen){h=d[len];break;}
     h=abs(h-(j<prevlen?(unsigned char)s[j]:parity[j]));
     buf[j+1]=h;
     if(h>1)high=j+1;
    }
    if(h>1){cout<<"FAIL "<<i<<" "<<len<<" "<<h<<endl;exit(2);}
    if(high>last){last=high;at=i;}
    B[string((char*)buf,high+1)]|=r;
    ++trans;bytes+=high+1;
   });
  }
  assert(!B.empty());swap(A,B);copy(d,d+min(i+1,R),parity);
  long sum=0;for(auto &[s,mask]:A)sum+=pop(mask);
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if(i+1==N)cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<sum<<" "<<maxkeys<<" "<<trans<<" "<<bytes<<endl;
  if(A.size()>400000) {cerr<<"resource limit "<<i<<endl;return 3;}
 }
}
```
