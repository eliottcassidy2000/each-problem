# Realizing the last 238 differences as a suffix language, not individual samples

[Four splices](https://github.com/eliottcassidy2000/each-problem/commit/dbda7cb8c2201072ead55f57452743e97473e36e) settle the minimum sum of additional guards on the parity + dyadic 2²⁴ prime half-gap model, but not the minimum number. The cheapest possible pair by sum is now {17,43}. Use base primes 3,5,7 and the same convention as in that note: 0-based right half-gap index i, starting from 3, and 238 iterated adjacent absolute differences.

**Scoped result:** this pair suffices on the following **1,572,864** right sites, even with arbitrary incoming phase at the start of a 500-gap collar before the first required cone of each 262144-site block. All gap values throughout the cones and collars range over their complete observed menus. The endpoint is not pinned. This is not a pass on the full tape.

|right test range, exclusive end|blocks|maximum nonbinary depth through range|one attaining right index|
|---|---:|---:|---:|
|10000000–10524288|2|189|10036290|
|11010048–11272192|1|191|11095754|
|12058624–12582912|2|212|12455935|
|13107200–13369344|1|196|13178644|

These are the six completed blocks of longer runs stopped at a resource cutoff. The maxima are cumulative on each line, and refer to paths in the local relaxation. The replay takes the two integers in each line as separate arguments with C++17, assertions on, e.g. g++ -O3 -march=native. Only completed ranges are reported. Memory-cap or interrupted output is not a PASS.

## Why the test covers the continuum of discrete alternatives

For each block keep the full reachable set of cumulative endpoints modulo 76755=3·5·7·17·43. Begin with all coprime residues and trim backward from the end of the right collar, retaining each phase with at least one viable outgoing edge. At these locations every physical endpoint exceeds 43 even with unit half-gaps. This includes every actual global choice, but can allow paths not globally attainable.

At the next stage keep, **per phase**, all right-boundary columns at depths 0 through 237, represented by a shared prefix trie with interned suffixes. Adding gap g emits the value g at depth zero, then z←|z−old[d]| to obtain the value at depth d+1. At depth 238 record failure if any emitted value exceeds 1. The map operates recursively on the whole language. Along a fixed incoming arc equal suffixes with equal z have identical futures. Different incoming arcs to the same endpoint take a trie union, not a coordinatewise maximum or a Cartesian product of separate marginal ranges. The implementation compares full keys, not hashes alone.

Sentinel −1 is empty. Sentinel 0 denotes the unique suffix consisting only of binary values: all paths at this date have identical column parity because parity evolves by XOR. Thus prepending a binary value to an all-binary suffix can collapse the whole output suffix, and cannot hide a nonbinary descendant on that step. Warm up with a common zero column before the first cone, discarding alerts before 238 previous input gaps; imaginary initialization cannot influence the tested entries. This proves the test by induction on the date and the emitted depth. The full code follows.

```cpp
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

const int G=76755;
B unit[G];int seen[G];
long long total=0,edges=0;int maxk=0,at=0;size_t peak=0;


// -1 no words; 0 single binary suffix at current depth.
// Positive nodes are lists of different labels in increasing order.
struct Node{int d,a,c,s;};
struct Cache{int a,b,c,i;};
const int M=(1<<23)-1;
vector<Node> oldc,out;
int ht[M+1];Cache mg[M+1],tr[M+1];vector<int> touched;
B par[D+1],nx[D+1];
int date59;bool bad;long long visits=0;int high;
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
 if(out.size()>=5900000){cerr<<"limit "<<date59<<" depth "<<d<<endl;exit(3);}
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
 if(!x && z<=1)return 0;
 if(z>1)high=max(high,d);
 if(d==D){if(z>1&&date59>=0)bad=true;return 0;}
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
int main(int argc,char**argv){
 init();
 for(int i=0;i<G;i++)unit[i]=gcd(i,G)==1;
 int base=atoi(argv[1]),end=atoi(argv[2]);
 assert(base>=D&&end<=N);
 for(int R=base;R<end;){
 fill(seen,seen+G,0);int E=min(R+262144,end),L=max(0,R-238-500),J=min(E+500,N);
 vector<vector<int>> A(J-L+1);
 if(L==0)A[0].push_back(3);else for(int x=0;x<G;x++)if(unit[x])A[0].push_back(x);
 for(int i=L;i<J;i++){
 auto &w=A[i+1-L];
 for(int x:A[i-L])for(int g=lo[i];g<=hi[i];g+=2){
 int y=x+2*g;if(y>=G)y-=G;
 if((unit[y]||(i<16&&(y==5||y==7||y==17||y==43)))&&seen[y]!=i+1){w.push_back(y);seen[y]=i+1;}
 }
 sort(w.begin(),w.end());assert(!w.empty());
 }
 for(int i=J-1;i>=R-D;i--){
 auto &w=A[i-L],&a=A[i+1-L];
 w.erase(remove_if(w.begin(),w.end(),[&](int x){for(int g=lo[i];g<=hi[i];g+=2)if(binary_search(a.begin(),a.end(),(x+2*g)%G))return false;return true;}),w.end());
 assert(binary_search(w.begin(),w.end(),pr[i]%G));
 }


 memset(par,0,sizeof(par)); vector<int> roots(A[R-D-L].size(),0);oldc={{}};out={{}};
 for(int i=R-D;i<E;i++){
  ++date59;bad=false;high=0;
  nx[0]=lo[i]&1;for(int d=0;d<D;d++)nx[d+1]=par[d]^nx[d];
  auto &a=A[i-L],&b=A[i+1-L];vector<int>nr(b.size(),-1);
  // resetting scratch tables by time stamp
  for(int h:touched)ht[h]=0;
  touched.clear();out.resize(1);
  for(int r=0;r<a.size();r++){
   for(int g=lo[i];g<=hi[i];g+=2){
    int y=(a[r]+2*g)%G;auto it=lower_bound(b.begin(),b.end(),y);
    if(it==b.end()||*it!=y)continue;
    int t=it-b.begin();int u=emit(0,roots[r],g);nr[t]=join(0,nr[t],u);edges++;
   }
  }
  assert(find(nr.begin(),nr.end(),-1)==nr.end());
  if(bad&&i>=R){cerr<<"ALERT "<<i<<endl;return 2;}
  if(i>=R&&high>maxk)maxk=high,at=i;
  peak=max(peak,out.size());total+=out.size();
  if(out.size()>1000000||i>=4567870&&i<4567910||i==E-1||i%16384==0)
    cerr<<"through "<<i<<" size "<<out.size()<<" max "<<maxk<<" at "<<at<<" peak "<<peak<<" total "<<total<<" visits "<<visits<<endl;
  roots.swap(nr);oldc.swap(out);memcpy(par,nx,D+1);
 }
 R=E;
 }
 cout<<"PASS "<<base<<" "<<end<<" "<<maxk<<" "<<at<<" "<<peak<<" "<<total<<" "<<visits<<endl;
}

```

The unresolved bank includes the other right sites and eight other possible pairs. This is a finite observation result, not a proof of Gilbreath.
