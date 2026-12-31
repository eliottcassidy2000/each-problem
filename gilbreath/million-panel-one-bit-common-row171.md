# The entire million-gap panel: one extra mod-3 bit gives common binary row 171

**Exact finite theorem.** For the actual 1,048,576 half-gap prefix beginning 3→5 (last prime 16,290,089), supply the same uncapped dyadic bucket and parity labels and mod105 wheel legality as [Lagrange's full row-172 theorem](https://github.com/eliottcassidy2000/each-problem/commit/2d5282ac047321ddd3c5a42f45b714a00da8c96d). Add only one bit: the residue modulo 3 of the physical position after zero-based gap 415052 is 2. Then **every compatible tape has binary row 171**. No exact gap values or prime endpoint readings are supplied as extra advice.

Previously we isolated [six bad endpoints in the first hotspot](https://github.com/eliottcassidy2000/each-problem/commit/66224de2f4285b7d0b1d4bf16e5c2811eeb2afaa) and gave [the one-bit certificate for all six](https://github.com/eliottcassidy2000/each-problem/commit/55317533ea3400d25a9daa5fa05fbb1da8e508f6). The missing global step was whether further bad endpoints occurred elsewhere in the million-panel language. The full exact C++ scanner just finished: **there are NO others**.

```
BAD171 415155 22 22
BAD171 415156 22 22
BAD171 415157 22 22
BAD171 415163 32 32
BAD171 415164 16 16
BAD171 415165 40 40
1048576 256 16290089 171 415155 297112 87868700 6 296316 106567537 4714686446
```

The complete global state counters reproduce Lagrange's independently reported totals exactly (87,868,700 merged column/residue states, peak 297,112, final 6; code terminates normally). Each BAD171 line lists right endpoint, distinct bad column keys, and residue multiplicity. Both counters happen to agree for these six endpoints. Nothing else is flagged. The local six-cell computation uses the exact same suffix feasibility, and fully exhausts the possible prefixes through the 428-letter window from the singleton entry residue 26. Its existential predicate unions already prove that all six bad-cell histories have mod3 residue 1 after gap 415052. The actual bit is 2. Thus all six fail the added bit, and all other cells were already binary. This completes the stated full-panel theorem. It does not claim row171 is the smallest possible common binary row after adding the bit; the separate sharper replay is underway.

## Reproduction

The following independent run uses Lagrange's literal C++ scanner with the sole addition of a post-merge global bad-endpoint ledger, not a new underlying algorithm. The code regenerates the full prime prefix, uses uncapped raw bucket options, full suffix-feasible residue masks, and checks the leading wall and row256. A state records the actual nonlinear column through its deepest nonbinary digit, restoring the rest from the shared parity column. It merges only equal full columns and literal residue possibilities. The added ledger emits every right endpoint supporting a row171 nonbinary value; no near-hotspot restriction. Run with arguments 1048576 256.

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
  long sum=0, bad171=0, badkeys=0;for(auto &[s,mask]:A){sum+=pop(mask);if(s.size()==172){bad171+=pop(mask);badkeys++;}} if(bad171)cout<<"BAD171 "<<i<<" "<<badkeys<<" "<<bad171<<endl; if((i+1)%65536==0)cerr<<"progress "<<(i+1)<<" "<<sum<<endl;
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if(i+1==N)cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<sum<<" "<<maxkeys<<" "<<trans<<" "<<bytes<<endl;
  if(A.size()>400000) {cerr<<"resource limit "<<i<<endl;return 3;}
 }
}
```

The local one-bit proof and full checker are pinned separately above; the combination certifies this full one-million-gap panel, not the infinite conjecture. A key distinction from the earlier 1528-bit additive measurement-erasure certificate is that this is **one additional bit** used to advance the common binary reset by one step, not a count of how many original bits may be removed. It does not prove an optimal advice budget for earlier rows.

Related archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261). Lagrange's whole-panel proof and our independently verified local mark now meet at the full global defect deck.
