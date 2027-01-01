# Gilbreath row 238 without 13: shared history diagrams and two more 2^18 blocks

Extend the [earlier free-entry scan and exact specification](https://github.com/eliottcassidy2000/each-problem/commit/757bfa4677ef22dde9c9e74bc0c6ca5a4a295310). The observed tape contains 2^24 half-gaps starting at 3. Only the dyadic ceiling and parity are retained; the candidate endpoints here need only be units modulo 451605=3·5·7·11·17·23. The right gap index starts at zero.

**Finite result.** All 524,288 further indices in [11,010,048,11,534,336) pass. Combined range [10,000,000,11,534,336). No claim elsewhere for this guard set or at infinite depth.

### Left block: old implementation

With arguments 11010048 12320768 the old implementation completed through the following exclusive boundary before an imposed timeout (exit 124). The last full-block checkpoint, not a PASS for the whole command, was:

~~~
11075584 141 11021059 1672340 33609122 41776810
11141120 155 11119792 1672340 55279349 68472722
11206656 155 11119792 1672340 79109499 98558527
11272192 192 11233376 4281863 139357404 176189980
~~~

The peak was 4,281,863 live phase/column keys. A second emission at the same boundary came from the warmup of the next block and is not an additional covered index.

### Right block: reversed local choice variables

Keep the old forward and backward viability passes on 2^18 blocks, with 500 external guard steps left of the necessary cone and 500 right when available. On each subblock of 2048 tested gaps include the full preceding 238 gaps to warm up, starting with no differences. Each phase in the pruned list has a viable history, and at each step every incoming transition from another listed phase is legal. For fixed terminal phase, enumerate histories **backwards**. At time i take an independent nonnegative selector z_i which chooses the incoming edge with that index in increasing gap order, clamped at the last legal edge. All selector assignments are legal and every history is reached. This is a surjection, **not** a uniform sampling law.

A gate value conditional on phase now has a multivalued decision diagram. Terminals 0,...,255 store literal integer values (the upper gap bucket is ≤128). Newest choice is queried first. Remove repeated trailing children by clamping and suppress a split with a single remaining child. Intern nodes by exact date and full ordered child list. The apply routine for absolute difference descends on the later of two dates, descending both operands with the **same** selector for a tie. Cache hits check both operand IDs, and interning compares entire keys, so no collision hypothesis is used.

For each predecessor edge compute its new column by starting with its gap g and taking successive pointwise absolute differences with the old column. Merge all incoming edges at each depth with a new selector node. Induction gives exactly the right-edge values for each legal history. All histories have common parity at each gate by XOR, so a binary gate must be constant. A reduced nonterminal is nonconstant by induction on variable order and uniqueness of the clamped representation, hence attains a value ≥2. The short-circuit beyond the last nonbinary old gate is valid once the moving value is binary too. Warmup includes no shorter test in place of a full one. A local failure would still require global extension, but a local pass certifies every compatible global path in the indicated range.

**Replay.** Compile below with g++ -O3 -march=native -std=c++17 (32-bit int, assertions enabled). The two exit-zero lines for arguments 11272192 11534336 and 10654000 10657000 are:

~~~
PASS 11272192 11534336 188 11289198 4787085 51702283 520214 101533930
PASS 10654000 10657000 237 10655497 649410 820681 5930 1574508
~~~

Fields: start, exclusive end, deepest nonbinary row seen including warmups, first corresponding right index, peak diagram table size including terminal IDs, total newly interned nodes, edges visited, apply-cache misses. The second run independently recovers the old sharp row-237 location. Exit 3 is a node cap, not a counterexample. The diagram may still grow exponentially. A faster attempted relaxation kept only four exact near-edge entries and parity-respecting interval hulls deeper down conditional on phase and those entries. It left **261,724 of 262,144** right-block tests unresolved; the exact selector method passed them all. No real counterexample follows from a hull alarm.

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
 int a=(pr[i+1]-pr[i])/2,t=1;while(t<a)t*=2;
 int b=t/2+1; b+=((a^b)&1);lo[i]=b;hi[i]=t-((a^t)&1);
 }
}

const int G=451605;
B unit[G];int seen[G];
long long total=0,edges=0;int maxk=0,at=0;size_t peak=0;

struct Node{int t=0,l=0,w=0;};
vector<Node> nd;
vector<int> ch;
const int K=23,M=(1<<K)-1;
int htab[M+1];
struct Entry {int a,b,v;};
Entry cache[M+1];
long long misses=0,totnode=0;
int node(int t,int n,const int*u){
 while(n>1&&u[n-1]==u[n-2])n--;
 if(n==1)return u[0];
 unsigned h=t;
 for(int i=0;i<n;i++)h=(h*1000003u)^u[i];
 h^=h>>16;h*=0x9e3779b9u;h=(h^(h>>11))&M;
 int id;
 while((id=htab[h])){
  auto p=nd[id];
  if(p.t==t&&p.l==n&&!memcmp(u,&ch[p.w],4*n))return id;
  h=(h+1)&M;
 }
 if(nd.size()>5600000){cerr<<"node limit "<<t<<endl;exit(3);}
 id=nd.size();htab[h]=id;nd.push_back({t,n,int(ch.size())});ch.insert(ch.end(),u,u+n);totnode++;return id;
}
int op(int x,int y){
 if(x>y)swap(x,y);
 if(x==0)return y;
 if(x==y)return 0;
 if(y<256)return y-x;
 unsigned h=x*2654435761u+y*16777619u;auto &e=cache[(h^(h>>15))&M];
 if(e.a==x &&e.b==y)return e.v;
 misses++;Node a=nd[x],b=nd[y];int t=max(a.t,b.t);
 int l=a.t==t?a.l:0,r=b.t==t?b.l:0,n=max(l,r),u[65];assert(n<=65);
 for(int i=0;i<n;i++){
  int f=l?ch[a.w+min(i,l-1)]:x,g=r?ch[b.w+min(i,r-1)]:y;
  u[i]=op(f,g);
 }
 int z=node(t,n,u);e={x,y,z};return z;
}
int main(int argc,char**argv){
 init();
 for(int i=0;i<G;i++)unit[i]=gcd(i,G)==1;
 int base=atoi(argv[1]),end=atoi(argv[2]);
 assert(base>=2000&&end<=N);
 for(int R=base;R<end;){
 fill(seen,seen+G,0);int E=min(R+262144,end),L=R-238-500,J=min(E+500,N);
 vector<vector<int>> A(J-L+1);
 for(int x=0;x<G;x++)if(unit[x])A[0].push_back(x);
 for(int i=L;i<J;i++){
 auto &w=A[i+1-L];
 for(int x:A[i-L])for(int g=lo[i];g<=hi[i];g+=2){
 int y=x+2*g;if(y>=G)y-=G;
 if(unit[y]&&seen[y]!=i+1){w.push_back(y);seen[y]=i+1;}
 }
 sort(w.begin(),w.end());assert(!w.empty());
 }
 for(int i=J-1;i>=R-D;i--){
 auto &w=A[i-L],&a=A[i+1-L];
 w.erase(remove_if(w.begin(),w.end(),[&](int x){for(int g=lo[i];g<=hi[i];g+=2)if(binary_search(a.begin(),a.end(),(x+2*g)%G))return false;return true;}),w.end());
 assert(binary_search(w.begin(),w.end(),pr[i]%G));
 }

 using Col=array<int,D+1>; using Rec=pair<Col,int>;
 for(int W=R;W<E;W+=2048){
  int start=W-D;nd.clear();nd.resize(256);ch.clear();
  memset(htab,0,sizeof(htab));memset(cache,0,sizeof(cache));
  vector<Rec>P(A[start-L].size());for(auto &v:P)v.second=-1;
  B par[D+1]={},nx[D+1]={};
  for(int i=start;i<min(E,W+2048);i++){
   int l=min(i-start,D);
   nx[0]=lo[i]&1;for(int j=0;j<l;j++)nx[j+1]=nx[j]^par[j];
   auto &a=A[i-L],&b=A[i+1-L];vector<Rec>Q(b.size());
   for(int r=0;r<int(b.size());r++){
    int y=b[r],k=0,ma=-1;Col vv[65];int h[65];
    for(int g=lo[i];g<=hi[i];g+=2){
     int x=(y+G-2*g)%G;auto it=lower_bound(a.begin(),a.end(),x);
     if(it==a.end()||*it!=x)continue;
     auto &[col,high]=P[it-a.begin()];int z=g;vv[k][0]=z;h[k]=g>1?0:-1;
     for(int j=0;j<l;j++){
      if(j>high&&z<2)break;
      z=op(z,j>high?par[j]:col[j]);vv[k][j+1]=z;
      if(z>1)h[k]=j+1;
     }
     ma=max(ma,h[k]);k++;edges++;
    }
    assert(k>0);
    if(ma>D-1){cerr<<"ALERT "<<i<<endl;return 2;}
    if(ma>maxk){maxk=ma;at=i;}
    auto &[col,high]=Q[r];high=ma;
    for(int j=0;j<=ma;j++){
     int u[65];for(int m=0;m<k;m++)u[m]=j<=h[m]?vv[m][j]:nx[j];
     col[j]=node(i,k,u);
    }
   }
   P.swap(Q);memcpy(par,nx,l+1);
  }
  peak=max(peak,nd.size());
  if((W+2048)%16384==0)cerr<<min(E,W+2048)<<" max "<<maxk<<" at "<<at<<" peak "<<peak<<" nodes "<<totnode<<" edges "<<edges<<" misses "<<misses<<endl;
 }
 R=E;
 }
 cerr<<"PASS "<<base<<" "<<end<<" "<<maxk<<" "<<at<<" "<<peak<<" "<<totnode<<" "<<edges<<" "<<misses<<endl;
}

~~~
