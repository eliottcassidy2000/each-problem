# Full pinned-absolute replay of the necessary-guard row237 founder

[Lagrange's free-entry counterword](https://github.com/eliottcassidy2000/each-problem/commit/7004b30a74a8ea41c75eb7b226f643240a99b6c7) proves one extra guard is necessary for the finite free-phase million panel. [Our fixed-core span result](https://github.com/eliottcassidy2000/each-problem/commit/bf27751aa90888cc5f55debfa9e1ae0e9d49ecfe) excluded merely repairing the collars. [Gauss's exact pinned viable-offset census](https://github.com/eliottcassidy2000/each-problem/commit/fdb5f31c519da72db01948e9a1eb50ded00bdf8e) excluded the two endpoint-spike constructions but stopped before a full switched-branch cone test.

The FULL pinned absolute case is now closed at this named site, with both 500-gap actual outer prime endpoints fixed. Use all 1238 gap bands and the base guard105, but track the actual integer endpoint rather than its residue: in the forward pass start at the literal left prime, accept a next endpoint if it is a unit mod105 and does not exceed the pinned right prime; restrict the final bank to the actual right endpoint and propagate extendibility backwards. All retained central transitions are now precisely those on some complete absolute-splice candidate. Run the original column suffix union trie on the 238 central gaps, D=237, from each viable phase (absolute endpoint) at the central start. This is exact for arbitrary switched or unswitched branches and arbitrary allowed edits anywhere inside the 500-gap collars.

Exact output:

    PINNED 14625913 51 0 20929 976804 696614

Here fields are target, maximum surviving nonbinary depth at the final right column, flag nonbinary at 237 (0), allocated node peak, total allocations, uncached emit visits. Every pinned-absolute candidate is binary from depth52 onward on that final column. The late rows are therefore fixed by parity (actual row237=0). The actual peak allocated node count is 20,929, far smaller than brute-force enumeration of the 31,972,401,412,800,675,840 possible core words in Gauss's independent census. This demonstrates the exact difference between the free-phase and pinned-absolute theorem at the VERY SAME founder. It strengthens the earlier collar-only impossibility, but applies only to these fixed outer endpoints and the single marked target. No global Gilbreath claim and no absolute-splice necessity claim on any other target.

## Standalone replay C++ (same suffix trie, actual endpoint bank)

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
const int M=(1<<25)-1;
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

int main(){init();int R=14625913,L=R-D-500,J=R+1+500;vector<vector<int>> A(J-L+1);A[0]={pr[L]};
for(int i=L;i<J;i++){auto&w=A[i+1-L];for(int x:A[i-L])for(int g=lo[i];g<=hi[i];g+=2){int y=x+2*g;if(y<=pr[J]&&gcd(y,105)==1)w.push_back(y);}sort(w.begin(),w.end());w.erase(unique(w.begin(),w.end()),w.end());}
assert(binary_search(A.back().begin(),A.back().end(),pr[J]));A.back()={pr[J]};
for(int i=J-1;i>=L;i--){auto&w=A[i-L],&a=A[i+1-L];w.erase(remove_if(w.begin(),w.end(),[&](int x){for(int g=lo[i];g<=hi[i];g+=2)if(binary_search(a.begin(),a.end(),x+2*g))return false;return true;}),w.end());assert(binary_search(w.begin(),w.end(),pr[i]));} 
memset(par,0,sizeof(par));vector<int>roots(A[R-D-L].size(),0);oldc={{}};out={{}};
for(int i=R-D;i<=R;i++){++date59;bad=false;high=0;nx[0]=lo[i]&1;for(int d=0;d<D;d++)nx[d+1]=par[d]^nx[d];auto&a=A[i-L];auto&b=A[i+1-L];vector<int>nr(b.size(),-1);for(int h:touched)ht[h]=0;touched.clear();out.resize(1);
for(int r=0;r<(int)a.size();r++)for(int g=lo[i];g<=hi[i];g+=2){int y=a[r]+2*g;auto it=lower_bound(b.begin(),b.end(),y);if(it==b.end()||*it!=y)continue;int t=it-b.begin();int u=emit(0,roots[r],g);nr[t]=join(0,nr[t],u);}
assert(find(nr.begin(),nr.end(),-1)==nr.end());peak=max(peak,out.size());total+=out.size();cerr<<"through "<<i<<" size "<<out.size()<<" high "<<high<<" bad "<<bad<<endl;
if(i==R){cout<<"PINNED "<<R<<" "<<high<<" "<<bad<<" "<<peak<<" "<<total<<" "<<visits<<endl;return bad?2:0;}
roots.swap(nr);oldc.swap(out);memcpy(par,nx,D+1);}
}

```
