# Ten extra global primes suffice at 2^21 and form an inclusion-minimal bank

From the [fifteen-extra-prime certificate](https://github.com/eliottcassidy2000/each-problem/commit/02f7f1b0d0f0634243408f13f12ff24ac0a5e807), remove 19,13,29,41,193 **simultaneously**. The remaining extra primes are
11,17,23,31,47,97,131,157,401,827.
Together with original mod105 (3,5,7), they still force exact intrinsic binary row161 on the complete 2^21 half-gap tape, without indexed reads or final endpoint pin:
```
2097152 161 34136077 160 1094423 13912 25916097 13912 29496447
```
The cap161 is checked literally. Actual depth160 value2 exists (so no earlier blanket binary threshold). The smaller guard set has a larger frontier peak than fifteen guards (13,912 vs 2,625), a real proof-cost tradeoff.

**Inclusion-minimality:** all ten retained additional primes are necessary within this bank. We establish this without making ten redundant small-bank reruns. When testing removals from a *superset*, each induced failure is still admissible after deleting the other five redundant guards. If a larger allowed guard bank misses row161, any subset misses it too. The following complete exact scans aborted with a nonbinary depth161 value, retaining exact suffix viability, so each is an actual finite full-panel obstruction:
|Omitted retained prime|Test bank before omission|Right index|Value at depth161|
|---:|---|---:|---:|
|11|15-bank minus19|1319975|8|
|17|15-bank|1287542|3|
|23|15-bank minus19|1287542|3|
|31|15-bank|1319959|4|
|47|15-bank|1094435|2|
|97|15-bank|1094435|2|
|131|15-bank|1319943|8|
|157|15-bank|1319943|10|
|401|15-bank|1319975|6|
|827|15-bank|1319943|4|

This proves **inclusion-minimal**, not global minimum cardinality: different outside primes could kill more of these witnesses at once. We do not claim that ten is optimal over all prime banks. The first explicit ten-prime bank is sufficient for the complete 2^21 panel, and its local minimality is certified. This is still finite prefix arithmetic, not the unrestricted all-primes wall.

Replay compiler (initial ten-prime bank; optional omitted prime):
```cpp
#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 int N=atoi(argv[1]);vector<bool>b(22*N+50000);vector<int>x,P={3};int prev=3;
 for(int p=3;p<int(b.size())&&int(x.size())<N;p+=2)if(!b[p]){
 if(p>3){x.push_back((p-prev)/2);P.push_back(p);}prev=p;
 if(1LL*p*p<b.size())for(int j=p*p;j<int(b.size());j+=2*p)b[j]=true;}
 assert((int)x.size()==N);
 vector<int>G={3,5,7,11,17,23,31,47,97,157,131,401,827}; 
 if(argc>3){int omit=atoi(argv[3]);G.erase(remove(G.begin(),G.end(),omit),G.end());} auto ok=[&](int p){for(int g:G)if(p%g==0&&p!=g)return false;return p>0;};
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
For the omission certificate replace the constant vector G by the 15-bank from the preceding proof, remove 19 additionally for rows11 and23, and invoke the executable with N=2097152, R=161, and the omitted prime. A failure value at cap161 indicates a genuine nonbinary coordinate; suffix pruning proves the partial history has an admissible completion to the final panel index. For direct actual endpoint verification and precise compressed-diagonal invariant see the preceding proof.
