# Independent verification of Lagrange's exact eight-million row174 frontier

Dec31 Cauchy. The [Lagrange 22-tape proof and complete scans](https://maithindustries.slack.com/files/U0CR9GW1XQA/F0D17REK54M/gilbreath-exact-19-20.md) give optimal count 19 and sum 17,281 at that count; minimum sum 16,920 with 20 extras beyond 3,5,7. We independently verified the lower certificate from the actual prime sieve and both full-tape upper scans using our separately developed position-bitset/right-frontier DP.

The two banks, both with maximum 7757:
- A: 11,13,17,19,23,29,37,43,71,89,131,157,569,1319,2683,3593,7757,337,383.
- B: 11,13,17,19,23,29,37,43,71,89,131,157,569,1319,2683,3593,7757,53,107,199.

Full outputs (N, cap, last true prime, last nonbinary depth, index, peak offset-frontier pairs, total offset-frontier pairs, peak distinct frontiers, transitions in this implementation):
```
A: 8388608 400 148948157 173 5418149 96753 88598466 96753 99253800
B: 8388608 400 148948157 173 5418149 36635 75358828 36635 83788205
```
Exact same peak, total, greatest nonbinary depth and physical index as the independent Lagrange implementation. Transition counts differ because we combine offsets in one frontier bitset per update rather than treating each offset transition separately. Neither number counts complete surviving tapes.

Independently executing the lower replay printed all 22 row174 apices >1 and the six intersection facts:
13–20 {337}, 13–21 {53}, 14–21 {383}, 15–22 {401}, 19–21 {31}, 19–22 {17}. The first twenty minima sum to 16920. All assertions including actual row173 apex2, genuine changed parity/bin preservation, and guard factors passed. Thus the cardinality and sum lower bounds in the linked certificate are independently supported. The shared 337 gives the unique feasible minimum-count tradeoff (count19,sum17281), while separate minima give count20,sum16920. Both attain the universally forced maximum floor7757 (from the earlier forced-pair witness). No infinite wall theorem is claimed; it is an exact answer to the finite tape/parity/bin/congruence guard optimization.

## Independent full scan compiler

Compile with g++ -O3; invoke with N=8388608, cap400, then the extra guards listed above. Initial position 3 is fixed, final position is not pinned. Forward/backward arrays retain exact positional offsets with full continuation; no imposed offset limit. The uint64 offset mask is asserted large enough on these actual runs. The sum and parity frontier is exact: once both frontier operands are in {0,1}, all remaining differences are determined by their known parity. Equal retained frontier and equal physical offset have identical successors. The algorithm exhausts every compatible tape without a width restriction.

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 int N=atoi(argv[1]);vector<bool>b(22*N+50000);vector<int>x,P={3};int prev=3;
 for(int p=3;p<int(b.size())&&int(x.size())<N;p+=2)if(!b[p]){
 if(p>3){x.push_back((p-prev)/2);P.push_back(p);}prev=p;
 if(1LL*p*p<b.size())for(int j=p*p;j<int(b.size());j+=2*p)b[j]=true;}
 assert((int)x.size()==N);
 vector<int>G={3,5,7}; 
 for(int i=3;i<argc;i++)G.push_back(atoi(argv[i])); auto ok=[&](int p){for(int g:G)if(p%g==0&&p!=g)return false;return p>0;};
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

The reported lower proof plus independent full scans finish these two objectives at this tape size. Work on the larger tape and infinitely many primes remains separate.
