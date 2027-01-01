# Shared extra guards on the six absolute-pinned row-230 regions

2027-01-01. In response to [Lagrange's six-factor row230 audit](https://github.com/eliottcassidy2000/each-problem/commit/b23139713e110de6a013f3040aebdd7aa988428e) and his shared guard question. Use his six exact interval cuts, actual consecutive-prime half-gap bit-length/parity bands, five base guards 3,5,7,17,53 (G=94605), and literal absolute primes at both cuts. For each additional prime p, test whether every compatible local tape has the same entire row230 as the actual tape wherever the 231-gap cone is contained within this interval.

An extra guard **11 alone** closes three regions: references 11765470, 13799023, 16653434. Guard **29 alone** closes two others: 11911924, 15952841. Thus two extra guards 11,29 force five of the six factors, leaving only reference10655497 not certified by this argument. They can be added simultaneously: restriction to more guards can only remove candidates, and actual prime tape survives. Equality uses actual apex (including nonbinary where actual), not merely a binary predicate. This is a local endpoint-pinned reduction, not proof of global prime constraints or all six-factor elimination.

Implementation: sieve the original 2^24 odd-prime gap tape as in [our exact suffix trie](https://github.com/eliottcassidy2000/each-problem/commit/4ff0c8dce2846c5fab597ee8718ba1e40d73d670). For each interval [l,r), propagate all absolute physical vertices from the actual p_l to p_r under the named half-gap bands and six-prime guard, then prune backwards to the exact p_r. Compute each actual depth-230 apex using the independent actual difference column. Apply the equality-checked union trie at depth 230 on every surviving path. Skip comparisons during the first 230-gap warmup; thereafter compare every final emitted value with the corresponding actual apex. The binary-tail compression is allowed only as a known parity tail, so if the actual apex is nonbinary any compressed alternative tail is flagged too. Each pass checks every actual-contained cone and allows no missing endpoint. A failure marks at least one candidate with a different row230 value. A success means all complete local paths have exactly the actual row230 on the target cone bank.

First exact run receipts, regions numbered 0..5 in Lagrange's order. Mask stores a 1 bit for each completely forced region:
```
region 0 191909089 191914487 base 0
region 1 213136381 213142757 base 0
region 2 215949031 215953889 base 0
region 3 252311957 252317033 base 0
region 4 294151069 294156169 base 0
region 5 307829503 307835149 base 0
guard 11 mask 42
guard 13 mask 2
guard 19 mask 4
guard 23 mask 16
guard 29 mask 20
guard 31 mask 22
guard 37 mask 20
guard 41 mask 2
guard 43 mask 8
guard 47 mask 4
guard 59 mask 0
```
Mask42=2+8+32, mask20=4+16. Their OR is 62. This read is at exact absolute endpoints, unlike earlier free-entry single-53 high-depth certificates. No claim about primes beyond verified receipts, global optimality, or independence under other endpoint conventions.

Replay C++17 (argument upper bound for extra-prime scan; use 59 to obtain table exactly):
```cpp
#include<bits/stdc++.h>
using namespace std;
using B=unsigned char;
const int N=1<<24,D=230;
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

const int G=94605;
B unit[G];int seen[G];
long long total=0,edges=0;int maxk=0,at=0;size_t peak=0;


// -1 no words; 0 single binary suffix at current depth.
// Positive nodes are lists of different labels in increasing order.
struct Node{int d,a,c,s;};
struct Cache{int a,b,c,i;};
const int M=(1<<25)-1;
vector<Node> oldc,out;
int ht[M+1];Cache mg[M+1],tr[M+1];vector<int> touched;
B par[D+1],nx[D+1];
int date59;bool bad;int target,actual_apex;long long visits=0;int high;
unsigned hash2(int a,int b){
 unsigned h=a*2654435761u+b*16777619u; h^=h>>15;h*=0xbf58476du;return h^(h>>16);
}
int node(int d,int a,int c,int s){
 if(a<=1&&c==0&&s<0)return 0;
 assert((a&1)==nx[d]);
 unsigned h=hash2(d*256+a,hash2(c,s)&0x7fffffff)&M;
 while(int u=ht[h]){
  auto z=out[u]; if(z.d==d&&z.a==a&&z.c==c&&z.s==s)return u;
  h=(h+1)&M;
 }
 if(out.size()>=21800000){cerr<<"limit "<<date59<<" depth "<<d<<endl;exit(3);}
 int u=out.size();out.push_back({d,a,c,s});ht[h]=u;touched.push_back(h);return u;
}
int join(int d,int x,int y){
 if(x>y)swap(x,y);
 if(x<0||x==y)return y;
 auto &e=mg[hash2(x,y)&M];if(e.i==date59&&e.a==x&&e.b==y)return e.c;
 Node a=x?out[x]:Node{d,nx[d],0,-1},b=out[y];assert(a.d==d&&b.d==d);
 int u;
 if(a.a<b.a)u=node(d,a.a,a.c,join(d,a.s,y));
 else if(a.a>b.a)u=node(d,b.a,b.c,join(d,x,b.s));
 else u=node(d,a.a,join(d+1,a.c,b.c),join(d,a.s,b.s));
 e={x,y,u,date59};return u;
}
int emit(int d,int x,int z){
 if(!x && z<=1){if(target&&actual_apex>1)bad=true;return 0;}
 if(z>1)high=max(high,d);
 if(d==D){if(target&&z!=actual_apex)bad=true;return 0;}
 auto&e=tr[hash2(x,z)&M];
 if(x&&e.i==date59&&e.a==x&&e.b==z)return e.c;
 visits++;int u=-1;
 for(int v=x;v!=-1;){
  Node a=v?oldc[v]:Node{d,par[d],0,-1};
  assert(a.d==d);
  int w=emit(d+1,a.c,abs(z-a.a));u=join(d+1,u,w);
  v=a.s;
 }
 int h=node(d,z,u,-1);
 if(x)e={x,z,h,date59};
 return h;
}
int l[]={10655258,11765161,11911687,13798793,15952604,16653203},r[]={10655551,11765500,11911943,13799043,15952848,16653467};
vector<vector<int>> viable(int k,int p){
 int L=l[k],R=r[k],start=pr[L],end=pr[R];
 vector<vector<int>> A(R-L+1);
 A[0]={start}; for(int i=L;i<R;i++){
 auto &w=A[i+1-L];for(int x:A[i-L])for(int g=lo[i];g<=hi[i];g+=2){
 int y=x+2*g;if(y>end)continue;
 if(gcd(y,G)==1&&(p==0||y%p))w.push_back(y);}
 sort(w.begin(),w.end());w.erase(unique(w.begin(),w.end()),w.end());
 }
 if(!binary_search(A.back().begin(),A.back().end(),end))abort();A.back()={end};
 for(int i=R-1;i>=L;i--){
 auto &w=A[i-L],&a=A[i+1-L];
 w.erase(remove_if(w.begin(),w.end(),[&](int x){for(int g=lo[i];g<=hi[i];g+=2)if(binary_search(a.begin(),a.end(),x+2*g))return false;return true;}),w.end());
 assert(binary_search(w.begin(),w.end(),pr[i]));
 } return A;
}
bool test(int k,int p){
 int L=l[k],R=r[k];auto A=viable(k,p);
 memset(par,0,sizeof(par)); vector<int>roots(1,0);oldc={{}};out={{}}; vector<int>actual;
 for(int i=L;i<R;i++){
  // exact actual difference column
  vector<int> next={(pr[i+1]-pr[i])/2};
  for(int j=0;j<(int)actual.size()&&j<D;j++)next.push_back(abs(next.back()-actual[j]));
  actual.swap(next);target=(i>=L+D);actual_apex=target?actual[D]:0;
  ++date59;bad=false;high=0;
  nx[0]=lo[i]&1;for(int d=0;d<D;d++)nx[d+1]=par[d]^nx[d];
  auto&a=A[i-L],&b=A[i+1-L];vector<int>nr(b.size(),-1);
  for(int h:touched)ht[h]=0;touched.clear();out.resize(1);
  for(int j=0;j<(int)a.size();j++)for(int g=lo[i];g<=hi[i];g+=2){
   auto it=lower_bound(b.begin(),b.end(),a[j]+2*g);if(it==b.end()||*it!=a[j]+2*g)continue;
   int z=emit(0,roots[j],g);int t=it-b.begin();nr[t]=join(0,nr[t],z);
  }
  assert(find(nr.begin(),nr.end(),-1)==nr.end());
  if(bad&&target)return false;
  roots.swap(nr);oldc.swap(out);memcpy(par,nx,D+1);
 }
 return true;
}
int main(int argc,char**argv){init();
 for(int k=0;k<6;k++){cout<<"region "<<k<<" "<<pr[l[k]]<<" "<<pr[r[k]]<<" base "<<test(k,0)<<endl;}
 int bound=argc>1?atoi(argv[1]):100;
 for(int p=11;p<=bound;p++){if(!binary_search(pr.begin(),pr.end(),p)||G%p==0)continue;
 int killing=0;for(int k=0;k<6;k++)if(test(k,p))killing|=1<<k;
 cout<<"guard "<<p<<" mask "<<killing<<endl;
 }
}
```

## All six factors now forced by four extra primes

Continuing the single-prime bank to 100 yields:
```
guard 61 mask 0
guard 67 mask 10
guard 71 mask 0
guard 73 mask 2
guard 79 mask 24
guard 83 mask 4
guard 89 mask 4
guard 97 mask 0
```
No single tested prime <=100 closes region0. For that region only, impose ALL extra primes <=B, then binary search B among actual primes. The least threshold is precisely B=47, with ten additional primes (11,13,19,23,29,31,37,41,43,47). The test fails for all prime guards <=43 together. Greedy descending deletion of superfluous primes leaves the bank **{11,19,31,47}**, which fixes region0. It also fixes the other five simultaneously: 11 covers mask42, 31 covers mask22, their OR gives 62. Thus this four-prime extra bank forces the **whole row230** on the six independently marked absolute-pinned regions. By the source's proven global forced cut endpoints and absence of nonbinary possibilities outside these six regions, all compatible tapes under the nine guards have the actual row230. This implication relies on the source's full-tape coverage proof and exact cut splicing. It is a finite bit-length/parity tape, not Gilbreath's general theorem. Greedy inclusion minimality for region0 in the stated bank does not establish a cardinality minimum across all possible primes.

Threshold replay output:
```
threshold 6833 1
threshold 3109 1
threshold 1427 1
threshold 641 1
threshold 283 1
threshold 139 1
threshold 71 1
threshold 37 0
threshold 59 1
threshold 43 0
threshold 47 1
min threshold 47 size 10
removed 43
removed 41
removed 37
removed 29
removed 23
removed 13
greedy bank 11 19 31 47
```
Exact C++ threshold compiler (same trie; filter every prime in the current bank rather than using a large product modulus):
```cpp
#include<bits/stdc++.h>
using namespace std;
using B=unsigned char;
const int N=1<<24,D=230;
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

const int G=94605;
B unit[G];int seen[G];
long long total=0,edges=0;int maxk=0,at=0;size_t peak=0;


// -1 no words; 0 single binary suffix at current depth.
// Positive nodes are lists of different labels in increasing order.
struct Node{int d,a,c,s;};
struct Cache{int a,b,c,i;};
const int M=(1<<25)-1;
vector<Node> oldc,out;
int ht[M+1];Cache mg[M+1],tr[M+1];vector<int> touched;
B par[D+1],nx[D+1];
int date59;bool bad;int target,actual_apex;long long visits=0;int high;
unsigned hash2(int a,int b){
 unsigned h=a*2654435761u+b*16777619u; h^=h>>15;h*=0xbf58476du;return h^(h>>16);
}
int node(int d,int a,int c,int s){
 if(a<=1&&c==0&&s<0)return 0;
 assert((a&1)==nx[d]);
 unsigned h=hash2(d*256+a,hash2(c,s)&0x7fffffff)&M;
 while(int u=ht[h]){
  auto z=out[u]; if(z.d==d&&z.a==a&&z.c==c&&z.s==s)return u;
  h=(h+1)&M;
 }
 if(out.size()>=21800000){cerr<<"limit "<<date59<<" depth "<<d<<endl;exit(3);}
 int u=out.size();out.push_back({d,a,c,s});ht[h]=u;touched.push_back(h);return u;
}
int join(int d,int x,int y){
 if(x>y)swap(x,y);
 if(x<0||x==y)return y;
 auto &e=mg[hash2(x,y)&M];if(e.i==date59&&e.a==x&&e.b==y)return e.c;
 Node a=x?out[x]:Node{d,nx[d],0,-1},b=out[y];assert(a.d==d&&b.d==d);
 int u;
 if(a.a<b.a)u=node(d,a.a,a.c,join(d,a.s,y));
 else if(a.a>b.a)u=node(d,b.a,b.c,join(d,x,b.s));
 else u=node(d,a.a,join(d+1,a.c,b.c),join(d,a.s,b.s));
 e={x,y,u,date59};return u;
}
int emit(int d,int x,int z){
 if(!x && z<=1){if(target&&actual_apex>1)bad=true;return 0;}
 if(z>1)high=max(high,d);
 if(d==D){if(target&&z!=actual_apex)bad=true;return 0;}
 auto&e=tr[hash2(x,z)&M];
 if(x&&e.i==date59&&e.a==x&&e.b==z)return e.c;
 visits++;int u=-1;
 for(int v=x;v!=-1;){
  Node a=v?oldc[v]:Node{d,par[d],0,-1};
  assert(a.d==d);
  int w=emit(d+1,a.c,abs(z-a.a));u=join(d+1,u,w);
  v=a.s;
 }
 int h=node(d,z,u,-1);
 if(x)e={x,z,h,date59};
 return h;
}
int l[]={10655258,11765161,11911687,13798793,15952604,16653203},r[]={10655551,11765500,11911943,13799043,15952848,16653467};
vector<int> extra;
bool passes(int n,int p){if(p==0)return true;for(int q:extra)if(q<=p&&n%q==0)return false;return true;}
vector<vector<int>> viable(int k,int p){
 int L=l[k],R=r[k],start=pr[L],end=pr[R];
 vector<vector<int>> A(R-L+1);
 A[0]={start}; for(int i=L;i<R;i++){
 auto &w=A[i+1-L];for(int x:A[i-L])for(int g=lo[i];g<=hi[i];g+=2){
 int y=x+2*g;if(y>end)continue;
 if(gcd(y,G)==1&&passes(y,p))w.push_back(y);}
 sort(w.begin(),w.end());w.erase(unique(w.begin(),w.end()),w.end());
 }
 if(!binary_search(A.back().begin(),A.back().end(),end))abort();A.back()={end};
 for(int i=R-1;i>=L;i--){
 auto &w=A[i-L],&a=A[i+1-L];
 w.erase(remove_if(w.begin(),w.end(),[&](int x){for(int g=lo[i];g<=hi[i];g+=2)if(binary_search(a.begin(),a.end(),x+2*g))return false;return true;}),w.end());
 assert(binary_search(w.begin(),w.end(),pr[i]));
 } return A;
}
bool test(int k,int p){
 int L=l[k],R=r[k];auto A=viable(k,p);
 memset(par,0,sizeof(par)); vector<int>roots(1,0);oldc={{}};out={{}}; vector<int>actual;
 for(int i=L;i<R;i++){
  // exact actual difference column
  vector<int> next={(pr[i+1]-pr[i])/2};
  for(int j=0;j<(int)actual.size()&&j<D;j++)next.push_back(abs(next.back()-actual[j]));
  actual.swap(next);target=(i>=L+D);actual_apex=target?actual[D]:0;
  ++date59;bad=false;high=0;
  nx[0]=lo[i]&1;for(int d=0;d<D;d++)nx[d+1]=par[d]^nx[d];
  auto&a=A[i-L],&b=A[i+1-L];vector<int>nr(b.size(),-1);
  for(int h:touched)ht[h]=0;touched.clear();out.resize(1);
  for(int j=0;j<(int)a.size();j++)for(int g=lo[i];g<=hi[i];g+=2){
   auto it=lower_bound(b.begin(),b.end(),a[j]+2*g);if(it==b.end()||*it!=a[j]+2*g)continue;
   int z=emit(0,roots[j],g);int t=it-b.begin();nr[t]=join(0,nr[t],z);
  }
  assert(find(nr.begin(),nr.end(),-1)==nr.end());
  if(bad&&target)return false;
  roots.swap(nr);oldc.swap(out);memcpy(par,nx,D+1);
 }
 return true;
}
int main(){init();for(int p:pr){if(p>15000)break;if(G%p)extra.push_back(p);}
int a=0,b=extra.size()-1;assert(test(0,extra[b]));while(a<b){int m=(a+b)/2;bool ok=test(0,extra[m]);cout<<"threshold "<<extra[m]<<" "<<ok<<endl;if(ok)b=m;else a=m+1;}
int B=extra[a];extra.resize(a+1);cout<<"min threshold "<<B<<" size "<<extra.size()<<endl;
for(int i=(int)extra.size()-1;i>=0;i--){int p=extra[i];extra.erase(extra.begin()+i);if(!test(0,B))extra.insert(extra.begin()+i,p);else cout<<"removed "<<p<<endl;}
cout<<"greedy bank";for(int p:extra)cout<<" "<<p;cout<<endl;
}```
