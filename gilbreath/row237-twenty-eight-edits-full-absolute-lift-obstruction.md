# The +420 defect is not an artifact of short collars: exact separation of two endpoint models

Fix I=14625676, J=I+238, T=J−1, N=2²⁴, with the odd-prime indexing, parity, least-dyadic-ceiling bands and 3,5,7 guards of the [previous witness](https://github.com/eliottcassidy2000/each-problem/commit/7004b30a74a8ea41c75eb7b226f643240a99b6c7). The target is H₂₃₇(T). These are two **different** questions.

* With the true entry and exit **residues** mod 105 pinned outside 500-gap collars, the fewest changed half-gaps for an unswitched left-spike witness is **28**. The first and last changes are at I−52 and I+13. All subsequent endpoints are translated by 420. No claim of minimality for switching paths.
* With **absolute** endpoints p₀ and p_N pinned, *every* legal full tape has H₂₃₇(T)=0. This excludes all rewritten cores, including switching paths, even with the rest of the 2²⁴ tape mutable. It is not just the [unchanged-core collar obstruction](https://github.com/eliottcassidy2000/each-problem/commit/bf27751aa90888cc5f55debfa9e1ae0e9d49ecfe). The result is at this site, not the full million, and concerns a finite model, not Gilbreath's conjecture.

## Sparse witness

Offsets from I paired with replacement half-gaps:

    [(-52, 62), (-46, 15), (-45, 16), (-41, 31), (-37, 12), (-34, 6), (-32, 12), (-29, 28), (-27, 32), (-24, 30), (-23, 29), (-21, 6), (-20, 18), (-16, 27), (-15, 32), (-11, 30), (-8, 15), (-7, 30), (-5, 27), (-4, 30), (-2, 9), (0, 126), (7, 15), (8, 28), (9, 27), (10, 5), (12, 16), (13, 15)]

A direct check starts at 268326101. The core alone sees 52 residues mod 53 (missing absolute residue 49 in this placement), unlike the previous longer witness. Including 114 gaps on either side exhausts all 53; 113 each do not.

The left-spike criterion is h≥2+Σd_j, with h the proposed gap at I and d_j the first entry after j differences on the other 237 gaps (j=0,…,236). It is exact when following this always-dominant branch. Prepay the forced parity sum 116. Once the next gap is proposed, the suffix column determines the next d_j and we deduct its even part. No negative budget can recover. The outer prefix and suffix cost tables use min-plus over phases; a cost plus the unconstrained cheapest suffix ≥ the incumbent cannot improve it. The initial search ceiling of 100 is safe since the search exhibits 28. In particular every eligible h is >66, so its cost is one. The saved suffix edit order is immaterial. Replay prints 116, 1592 nonpruned visits, 28.

```python
from sympy import primerange
from math import gcd
P=list(primerange(268326101,268350098));assert len(P)==1239
g=[(b-a)//2 for a,b in zip(P,P[1:])]
def band(x):
 b=1<<(x-1).bit_length()
 return [v for v in range(b//2+1,b+1) if (x-v)%2==0]
B=list(map(band,g))
def step(T,j,e):
 S={}
 for p,(w,Z) in T.items():
  for h in B[j]:
   y=(p+e*2*h)%105
   if gcd(y,105)!=1:continue
   pair=w+(h!=g[j]),Z+[(j-500,h)] if h!=g[j] else Z
   if y not in S or S[y]>pair:S[y]=pair
 return S
L={P[0]%105:(0,[])}
for j in range(500):L=step(L,j,1)
T={1238:{P[-1]%105:(0,[])}}
for j in reversed(range(501,1238)):T[j]=step(T[j+1],j,-1)
a=g[501:738];bits=0
while a:bits+=a[0]&1;a=[abs(u-v) for u,v in zip(a,a[1:])]
best=100;ct=0
def dfs(j,x,m,Z,a,b):
 global best,ct
 if x not in T[j] or T[j][x][0]+m>=best or b<0:return
 ct+=1
 if j==738:
  best=T[j][x][0]+m
  print(best,Z+T[j][x][1],b,flush=True)
  return
 for h in sorted(B[j],key=lambda h:h!=g[j]):
  y=(x+2*h)%105
  if y not in T[j+1]:continue
  v=[h]
  for u in a:v.append(abs(u-v[-1]))
  dfs(j+1,y,m+(h!=g[j]),Z+[(j-500,h)] if h!=g[j] else Z,v,b-(v[-1]&~1))
for x,(m,Z) in L.items():
 for h in reversed(B[500]):
  dfs(501,(x+2*h)%105,m+1,Z+[(0,h)],[],h-2-bits)
print(bits,ct,best)
from itertools import accumulate
G=g[:]
for j,h in [(-52, 62), (-46, 15), (-45, 16), (-41, 31), (-37, 12), (-34, 6), (-32, 12), (-29, 28), (-27, 32), (-24, 30), (-23, 29), (-21, 6), (-20, 18), (-16, 27), (-15, 32), (-11, 30), (-8, 15), (-7, 30), (-5, 27), (-4, 30), (-2, 9), (0, 126), (7, 15), (8, 28), (9, 27), (10, 5), (12, 16), (13, 15)]: G[500+j]=h
A=list(accumulate([P[0]]+[2*x for x in G]))
assert all(gcd(x,105)==1 for x in A) and A[-1]==P[-1]+420
assert all(h in B[j] for j,h in enumerate(G))
assert sum(x!=y for x,y in zip(g,G))==best==28
v=G[500:738]
while len(v)>1:v=[abs(y-x) for x,y in zip(v,v[1:])]
assert v==[2]
assert set(range(53))-{y%53 for y in A[500:739]}=={49}
assert min(t for t in range(501) if len({y%53 for y in A[500-t:739+t]})==53)==114
```

## Global obstruction, no spike assumption

Give each allowed step cost twice the proposed half-gap minus the true prime difference. Compute minimum cost A_j(x) to phase x at cut j starting from the true first prime, and minimum cost B_j(x) from there to the true final phase. Total cost is endpoint displacement. In the core every A_j(x)+B_j(x) is nonnegative, including at I and J. Hence a full zero-displacement path can use only a zero-sum phase there and both legs must attain their minima. At I and J only the true phase has zero sum and both minima are zero. So **the absolute core boundaries are forced**. The early exception test allows even a harmless superset of the legal exceptions. Each finite partial cost is bounded in magnitude by 310248340 since every candidate increment is at most twice the actual one. The sentinel is safe.

C++17, assertions on. Output (cut, number of zero phases, min/max prefix cost on those phases):
    
    14625914 1 0 0
    14625677 1 0 0
    14625676 1 0 0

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

int main(){
 init();const int I=14625676,J=I+238,K=105;
 using Row=array<int,K>;
 bool u[K];for(int x=0;x<K;x++)u[x]=gcd(x,K)==1;
 Row d,w;vector<Row> A(J-I+1);int inf=1000000000;
 auto scan=[&](int start,int end,int e){
  d.fill(inf); d[pr[start]%K]=0;
  for(int j=start;;j+=e){
   if(j>=I&&j<=J){
    if(e==1)A[j-I]=d;
    else {
     int z=0,l=inf,m=-inf;for(int x=0;x<K;x++){
      int a=A[j-I][x];assert(a+d[x]>=0);
      if(a+d[x]==0){z++;l=min(l,a);m=max(m,a);}
     }
     if(j==I||j==J||j==I+1)cout<<j<<" "<<z<<" "<<l<<" "<<m<<endl;
    }
   }
   if(j==end)break;
   int i=e==1?j:j-1;
   w.fill(inf);
   for(int x=0;x<K;x++)if(d[x]<inf)for(int h=lo[i];h<=hi[i];h+=2){
    int y=(x+315+e*2*h)%K;
    if(u[y]||(e==1&&i<3&&(y==5||y==7)))w[y]=min(w[y],d[x]+2*h-(pr[i+1]-pr[i]));
   }
   d=w;
  }
 };
 scan(0,J,1); scan(N,I,-1);
}
```

Now **any** surviving core could also be placed between the true 500-gap collars. Run the following variant of the [suffix trie](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2) with arguments 14625913 14625914. Unlike free-phase propagation it carries literal integer endpoints forward from the true left edge and trims to the true right endpoint. For each live endpoint the trie stores all suffix columns with common binary tails replaced by the unique parity suffix (index 0, while −1 means empty). On appending z the next difference is |z−old|; take the union on old choices and on predecessors reaching the same new endpoint. A binary input over a binary tail stays binary. The hash tables compare exact keys. The scratch prefix starts with zeros; after 238 gaps no such padding enters the requested cell. This gives the exact attainable nonbinary maximum depth 51 at the target; the row-237 parity is the actual zero. Replacing 500 by 1000 gives the same result.

    PASS 14625913 14625914 51 14625913 20929 976804 696627

```cpp
#include<bits/stdc++.h>
using namespace std;
using B=unsigned char;
const int N=1<<24,D=237;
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

const int G=105;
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
 if(d>=235&&z>1&&date59>238){static int last[239][130]={};if(last[d][z]!=date59){cerr<<"DEEP "<<d<<" "<<date59-239<<" "<<z<<endl;last[d][z]=date59;}}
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
 fill(seen,seen+G,0);int E=min(R+262144,end),L=max(0,R-D-500),J=min(E+500,N);
 vector<vector<int>> A(J-L+1);A[0]={pr[L]};
 for(int i=L;i<J;i++){
 auto &w=A[i+1-L];
 for(int x:A[i-L])for(int g=lo[i];g<=hi[i];g+=2){
 int y=x+2*g;if(unit[y%105])w.push_back(y);}
 sort(w.begin(),w.end()); w.erase(unique(w.begin(),w.end()),w.end()); assert(!w.empty());}
 A.back()={pr[J]};
 for(int i=J-1;i>=R-D;i--){
 auto &w=A[i-L],&a=A[i+1-L];
 w.erase(remove_if(w.begin(),w.end(),[&](int x){for(int g=lo[i];g<=hi[i];g+=2)if(binary_search(a.begin(),a.end(),x+2*g))return false;return true;}),w.end());
 assert(binary_search(w.begin(),w.end(),pr[i]));}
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
    int y=a[r]+2*g;auto it=lower_bound(b.begin(),b.end(),y);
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
