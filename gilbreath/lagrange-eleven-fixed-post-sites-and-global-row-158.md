# A single 11-site test kills every mod-105 word behind the marked row-171 failure

The [million-gap panel](https://github.com/eliottcassidy2000/each-problem/commit/2d5282ac047321ddd3c5a42f45b714a00da8c96d) has a mod-105 completion giving a nonbinary cell at row 171, right index 415155. The [collars and 19-edit witness](https://github.com/eliottcassidy2000/each-problem/commit/083bdc5c760e20c085b0f138fb1ade413a147e31) give boundary residues 26 and 32 and one short failure. This note quantifies over **all** bad local words, not just optimal edits or one witness.

Use local half-gap indices 0…171 starting at global index 414984, and call the position **after** gap i the post-site i. Demand the actual parity at each gap, the full least dyadic bucket, entry 26 mod 105, all post-sites units mod 105, exit 32 mod 105. Do not fix the total half-gap sum. There are exactly **1,078,272 bad local words** (apex >1), with 22 distinct final column states. All of them in fact have sum 1578. This independently confirms the bad count from the [single-gap audit](https://github.com/eliottcassidy2000/each-problem/commit/1fc1603ff48cb23fd714b05b4347eaab2a8559ae) and resolves its endpoint caveat: every bad local word retains the physical total, so the lower witnesses for insufficient single-gap audits also apply at fixed physical endpoints.

For every bad word the following eleven post-sites have fixed cumulative sums. Here we display the corresponding positions in the chart starting at 6032801. Rows are ordered by their residue modulo 11, from 0 through 10.

    index:       75      67      68      69      73      66      74      51      65      64      58
    position: 6034127 6033919 6033931 6033943 6034109 6033901 6034111 6033661 6033893 6033883 6033763

In particular, in the actual chart a single additional check at post-site 75 excludes every bad word (6034127=11·548557). More strongly, **even with completely unknown mod-11 origin**, the eleven sites still hit all residues after any common translation. They lie inside the 25-site interval 51…75. Testing just those sites for nondivisibility by 11 is enough. This is minimum cardinality for a fixed post-site test in that unanchored model: with fewer than eleven sites, take any bad word, choose a translate avoiding zero on all tested sites, and retain the mod-105 start by CRT. This does not show 25 is the shortest span among arbitrary adaptive criteria or remove any other cell without its own check.

## Verification

Keep cumulative half-gap sum u (bounded above by twice 1578, so 4000 is safe) and the literal rightmost column of the entire difference triangle. The backward table tests only viability for a mod-105 exit, not exact sum: its value is minimal suffix cost, and testing ≤172 merely discards infeasible states. At a merge add multiplicities and intersect bitsets of agreements against the reference word and its cumulative sums. The code verifies addition does not wrap. Equal keys have identical future choices, so no path is lost. Intersect again across all bad keys. The chosen witness supplies reference values only; it imposes no preference on any word. This also shows the listed 25-site span is the smallest found using globally fixed post-site values for prime 11.

Peak 218075 keys, sum 3125018, terminal 4301, bad 22. In the following C++17 replay the first line gives the cumulative sums at all bad keys, then counts (run with argument 172), then shortest covers by fixed post-sites for the listed primes. The final loop checks the eleven indicated post-sites.

```cpp
#include <bits/stdc++.h>

using namespace std;
using cpp_int=unsigned long long;
struct Node{int c=999;cpp_int count=0;string w;bitset<172> gaps,sites;};
int main(int argc,char**argv){
 int L=argc>1?atoi(argv[1]):28;
 vector<int>x={10,6,18,11,15,15,4,2,30,4,3,5,22,5,1,15,5,13,5,7,2,7,8,1,5,7,5,18,10,5,6,3,12,13,3,2,10,12,20,1,17,7,8,3,9,6,7,2,4,11,3,7,6,17,15,1,2,9,1,12,15,2,1,17,13,5,4,15,8,6,39,22,14,6,1,8,1,9,9,15,3,14,3,73,2,3,4,11,13,11,6,3,15,4,6,17,4,5,3,7,18,15,8,12,7,5,10,5,34,9,8,27,1,9,5,1,5,9,12,1,23,9,1,6,18,3,2,21,1,5,3,1,21,20,4,6,5,3,10,3,12,20,3,3,1,15,6,14,15,4,17,4,15,11,7,30,6,2,7,5,7,9,5,6,1,14,4,5,25,17,9,3};
 int n=x.size(),N=4000;
 vector<vector<int>> opt(n),f(n+1,vector<int>(N+1,999));for(int d=1578%105;d<=N;d+=105)f[n][d]=0;
 for(int i=n-1;i>=0;--i){
  int b=1;while(b<x[i])b*=2;
  for(int z=b/2+1;z<=b;z++)if((z-x[i])%2==0)opt[i].push_back(z);
  for(int u=0;u<=N;++u)if(gcd(6032801+2*u,105)==1)
   for(int z:opt[i])if(u+z<=N)f[i][u]=min(f[i][u],int(z!=x[i])+f[i+1][u+z]);
 }
 unordered_map<string,Node>A,B;
 vector<int>w=x;for(auto [i,h]:vector<pair<int,int>>{{67,9},{68,6},{70,47},{71,18},{72,12},{77,11},{79,9},{81,10},{83,87},{87,9},{88,15},{89,15},{92,11},{100,24},{101,9},{103,10},{104,5},{105,7},{106,12}})w[i]=h;
 int X[173]={};for(int j=0;j<n;++j)X[j+1]=X[j]+w[j];
 A[string(2,0)]={0,1,""};
 long peak=0,tot=0;
 for(int i=0;i<n;++i){
  B.clear();
  for(auto &[s,v]:A){
   int u=(unsigned char)s[0]+256*(unsigned char)s[1];
   for(int h:opt[i]){
    int d=u+h;if(d>N||f[i+1][d]>n)continue;
    string key(i+3,0);key[0]=d%256;key[1]=d/256;key[2]=h;
    for(int j=0;j<i;j++)key[j+3]=abs((int)(unsigned char)s[j+2]-(unsigned char)key[j+2]);
    auto &t=B[key];
    auto g=v.gaps,p=v.sites;g[i]=h==w[i];p[i]=d==X[i+1];
    if(t.c==999)t={0,v.count,"",g,p};
    else {t.gaps&=g;t.sites&=p;assert(t.count+v.count>=t.count);t.count+=v.count;}
   }
  }
  A.swap(B);peak=max(peak,(long)A.size());tot+=A.size();
  if(peak>500000)return 3;
 }
 Node best;int bad=0;
 for(auto &[s,v]:A)if((unsigned char)s.back()>1){
  cout<<((unsigned char)s[0]+256*(unsigned char)s[1])<<' ';++bad;if(best.c>v.c)best=v;
  else {best.gaps&=v.gaps;best.sites&=v.sites;assert(best.count+v.count>=best.count);best.count+=v.count;}
 }
 cout<<endl<<L<<" "<<peak<<" "<<tot<<" "<<A.size()<<" "<<bad<<" "<<best.c<<" "<<best.count<<endl;
 for(int p:{11,13,17,19,23,29,31,37,41,43,47,53,59,61}){
   vector<int>L(p,-1);int B=999,left=-1;
   for(int i=0;i<n;i++)if(best.sites[i]){
    L[X[i+1]%p]=i;int j=*min_element(L.begin(),L.end());
    if(j>=0&&i-j<B){B=i-j;left=j;}
   }
   if(left>=0)cout<<p<<" "<<left<<" "<<left+B<<endl;
 }
 int r=0;
 for(int i:{75,67,68,69,73,66,74,51,65,64,58}){
  assert(best.sites[i] && (6032801+2*X[i+1])%11==r++);
  cout<<i<<" "<<6032801+2*X[i+1]<<endl;
 }
 assert(best.count==1078272 && bad==22);
}
```

## Independent full-panel consequence

What if every partial site is tested also against 11? Use the linked million-gap shared-spine induction with a 1,155-residue mask. The first four singleton steps through 13 are forced and the wheel applies from 13 onwards. In this strengthened language **row 158 is sharp**. The entire leading edge remains binary, and the first right end with a possible 157 defect is 733742. This global result needs the extra replay, not just elimination of one local cone.

C++17, arguments 1048576 192. Same output columns as the linked scan, with 111975 peak and 30201276 total expanded states:

```
1048576 192 16290089 157 733742 111975 30201276 6 111876 35575491 1311585214
```

```cpp
#include <bits/stdc++.h>
using namespace std;
constexpr int M=1155;
using Mask=bitset<M>;
Mask one(int i){Mask x;x.set(i);return x;}
Mask unit;
Mask sh(Mask a,int t){ t=(t%M+M)%M;return (a<<t)|(a>>(M-t)); }
long pop(Mask a){return a.count();}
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
  if(i>=4)ok[i]&=unit;
 }
 assert(ok[0][3]); // first four singleton steps: starts 3,5,7,11
 unordered_map<string,Mask> A,B;A[""]=one(3);
 unsigned char parity[4096]={},d[4096],buf[4096];assert(R<4095);
 int last=-1,at=-1;long long total=0,peak=0,trans=0,bytes=0,maxkeys=0;
 for(int i=0;i<N;++i){
  int len=min(i,R);
  d[0]=x[i]&1;
  for(int j=0;j<len;++j)d[j+1]=parity[j]^d[j];
  B.clear();if(B.bucket_count()>2000&&A.size()<100)B.rehash(64);
  for(auto &[s,mask]:A){
   opts(i,[&](int h){
    Mask r=sh(mask,2*h)&ok[i+1];if(r.none())return;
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
