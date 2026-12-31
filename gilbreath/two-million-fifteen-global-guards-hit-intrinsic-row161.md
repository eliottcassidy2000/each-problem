# Fifteen extra global primes reach the intrinsic two-million-gap row 161

This extends the [six-guard obstruction at 2^21](https://github.com/eliottcassidy2000/each-problem/commit/c2c46789ce86cbdad3c3c1510dc196fe085d4166) and Weil's exact displacement compiler. No indexed gap reads, no prefix-start freedom; initial prime 3; original mod105 restrictions and the actual half-gap parity and dyadic buckets; no final-position pin. Let the six additional baseline primes be 11,13,23,29,41,193. The nine new global guards are
17,19,31,47,97,131,157,401,827.
The exact complete replay with all fifteen added primes gives:
```
2097152 400 34136077 160 1094423 2625 9929267 2625 10809715
```
Therefore every compatible tape is binary by row161. The actual tape itself has a depth160 apex 2 on indices 1319791..1319951 between primes 20828609 and 20831717 (direct replay below), independently matching Ramanujan's physical scan. Thus no truthful strengthening can force an earlier blanket binary row. Fifteen guards suffice to attain this intrinsic target; **no claim of minimal guard cardinality**.

## Exact comparison of full-panel guard choices

All entries are full exact forward/backward displacement scans, not inferred from eliminating one witness.

|Extra additions to original six|First universal binary row|Peak states|
|---|---:|---:|
|none|201|32101|
|31|193|14337|
|131|201|26264|
|31,131|190|13887|
|31,131,17|190|9180|
|31,131,109|188|11014|
|31,131,157|184|13887|
|31,131,109,157|184|11014|
|31,131,157,17,401|179|9180|
|previous +19|172|3951|
|previous first five +47 instead of19|172|7977|
|previous six including19 +827|164|3951|
|previous +47|164|3354|
|previous +97|161|2625|

The following actual displaced composite carriers explain the adaptation without claiming each prime individually essential:
- After adding 31, the depth192 carrier at 1320043 changes gap sites 1319936/37 and 1319954/55. Displaced positions 20831227=131*159017 and 20831749=17*1225397. Adding 131 alone leaves depth200: a different replacement at the first cluster instead gives 20831231=157*277*479.
- After 31+131, the depth189 carrier changes first cluster to 20831231 and later to 20831753=109*383*499.
- After adding 157, the depth183 carrier uses changes 1319943:105->99, 1319944:12->14, 1319945:18->22, 1319954:16->10, 1319955:21->27, with the composites 20831521=1433*14537, 20831549=401*51949, 20831749=17*1225397.
- After adding 17+401, the depth178 carrier spans indices 1094243..1094421; its single changed gap in that cone is 1094419:90->96. It deliberately ends with nonzero displacement +12. The exact suffix immediately restores balance via 1094422:23->17. Thus the whole word keeps the same eventual endpoint, but the cone alone does not. Intermediate displaced sites are 17051899 (an actual prime), 17051911=19*897469, 17051929=47*461*787. The relevant failure would be lost by incorrectly imposing both cone endpoints exact.
- After adding 19, the depth171 failure changes half-gaps 1319941:9->11,1319942:12->10; displaced site 20831303=827*25189.
- After adding 827, depth163 has isolated splice 1094414:20->18,1094415:9->11, displaced 17051647=47*362801. After adding 47 another depth163 splice remains, 1094421:9->11,1094422:23->21, displaced 17051921=97*367*479. Add 97 and the full panel reaches intrinsic row161.

The exact witness extractor uses the same arithmetic guards as the full replay and reconstructs only changed positions, and checks absolute-difference potentials on literal cones. This is a finite prime-gap relaxation, not a statement about all primes.

## Physical lower bound
```python
from math import isqrt,gcd
M=35000000
s=bytearray(b'\1')*(M+1);s[:2]=b'\0\0'
for p in range(2,isqrt(M)+1):
 if s[p]:s[p*p::p]=b'\0'*((M-p*p)//p+1)
P=[p for p in range(3,M+1,2) if s[p]][:2097153]
assert len(P)==2097153 and P[-1]==34136077
L,R=1319791,1319951
assert (P[L],P[R+1])==(20828609,20831717)
X=[(P[i+1]-P[i])//2 for i in range(L,R+1)]
while len(X)>1:X=[abs(a-b) for a,b in zip(X,X[1:])]
assert X==[2]
print(X)

```

## Full guard replay
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 int N=atoi(argv[1]);vector<bool>b(22*N+50000);vector<int>x,P={3};int prev=3;
 for(int p=3;p<int(b.size())&&int(x.size())<N;p+=2)if(!b[p]){
 if(p>3){x.push_back((p-prev)/2);P.push_back(p);}prev=p;
 if(1LL*p*p<b.size())for(int j=p*p;j<int(b.size());j+=2*p)b[j]=true;}
 assert((int)x.size()==N);
 vector<int>G={3,5,7,11,13,17,23,29,31,41,19,47,97,157,131,193,401,827}; 
 auto ok=[&](int p){for(int g:G)if(p%g==0&&p!=g)return false;return p>0;};
 vector<vector<int>> bank(N+1);bank[0]={0};
 for(int i=0;i<N;i++){int top=1;while(top<x[i])top*=2;auto &next=bank[i+1];
 for(int h=top/2+1;h<=top;++h)if((h-x[i])%2==0)for(int d:bank[i]){int e=d+(h-x[i])/2;if(ok(P[i+1]+4*e))next.push_back(e);}
 sort(next.begin(),next.end());next.erase(unique(next.begin(),next.end()),next.end());assert(!next.empty()&&next.size()<=64);}
 for(int i=N-1;i>=0;--i){int top=1;while(top<x[i])top*=2;auto &now=bank[i];auto &next=bank[i+1];vector<int>keep;
 for(int d:now){for(int h=top/2+1;h<=top;++h)if((h-x[i])%2==0){int e=d+(h-x[i])/2;if(binary_search(next.begin(),next.end(),e)){keep.push_back(d);break;}}} now.swap(keep);assert(!now.empty());}
 cerr<<"forward/backward exact offsets ready"<<endl;
 vector<int>pos={0},next;uint64_t mask=1;
 unordered_map<string,uint64_t>A,B;A[""]=1;unsigned char parity[4096]={},pnew[4096],buf[4096];
 int R=atoi(argv[2]),last=-1,at=-1;long long peak=0,total=0,trans=0,maxkeys=0;
 for(int i=0;i<N;i++){
  int top=1;while(top<x[i])top*=2;vector<int>hs;pos=bank[i];next=bank[i+1];for(int h=top/2+1;h<=top;++h)if((h-x[i])%2==0)hs.push_back(h);
  vector<vector<uint64_t>>maps;
  for(int h:hs){vector<uint64_t> m;for(int d:pos){int e=d+(h-x[i])/2; auto k=lower_bound(next.begin(),next.end(),e);
    m.push_back(k!=next.end()&&*k==e&&ok(P[i+1]+4*e)?(1ULL<<(k-next.begin())):0);
  }maps.push_back(move(m));}
  int len=min(i,R);pnew[0]=x[i]&1;for(int j=0;j<len;++j)pnew[j+1]=parity[j]^pnew[j];B.clear();
  for(auto &[s,bits]:A)for(int u=0;u<(int)hs.size();u++){
    uint64_t b=bits,nb=0;while(b){int k=__builtin_ctzll(b);b&=b-1;nb|=maps[u][k];}
    if(!nb)continue;int h=hs[u],high=h>1?0:-1,prevlen=s.size();buf[0]=h;
    for(int j=0;j<len;++j){if(h<=1&&j>=prevlen){h=pnew[len];break;}
      h=abs(h-(j<prevlen?(unsigned char)s[j]:parity[j]));buf[j+1]=h;if(h>1)high=j+1;}
    if(h>1){cout<<"FAIL "<<i<<" "<<len<<" "<<h<<endl;return 2;}
    if(high>last){last=high;at=i;cout<<"RECORD "<<at<<" "<<last<<endl;}
    B[string((char*)buf,high+1)]|=nb;++trans;
  }
  assert(!B.empty());swap(A,B);swap(pos,next);copy(pnew,pnew+min(i+1,R),parity);
  long sum=0;for(auto &[s,bits]:A)sum+=__builtin_popcountll(bits);
  peak=max<long long>(peak,sum);total+=sum;maxkeys=max<long long>(maxkeys,A.size());
  if((i+1)%262144==0)cerr<<i+1<<" "<<sum<<" "<<maxkeys<<" "<<pos.size()<<endl;
  if(A.size()>2000000){cerr<<"resource limit "<<i<<endl;return 3;}
 }
 cout<<N<<" "<<R<<" "<<prev<<" "<<last<<" "<<at<<" "<<peak<<" "<<total<<" "<<maxkeys<<" "<<trans<<endl;
}
```
To replay another table row replace the constant vector G with the corresponding union with {3,5,7}. All offsets are exact integers in units of four, forward propagated then pruned by exact suffix viability. The subsequent compressed string+offset mask retains every nonbinary diagonal prefix, with binary tail determined by actual parity. The scanner aborts rather than silently trim a nonbinary tail at its chosen cap. Peak states in the final replay 2625, substantial improvement over initial six. No assertion of an optimal 15-prime hitting set or infinite-wall proof.
