# Unique minimum guard bank through prime 47 for the six pinned row-230 factors

This completes the restricted cardinality search left open in [the four-guard certificate](https://github.com/eliottcassidy2000/each-problem/commit/e3639b14806853a28904474266c40a9f481d251e). The source is [Lagrange's six independently spliceable pinned factors](https://github.com/eliottcassidy2000/each-problem/commit/b23139713e110de6a013f3040aebdd7aa988428e) in the 2^24 half-gap tape, with baseline guards {3,5,7,17,53}. In the stubborn first factor (absolute cuts 10655258 and 10655551), the previous full single-prime census certified that no single additional guard through 47 works. We now test every size-2, size-3 and size-4 subset of P={11,13,19,23,29,31,37,41,43,47}. Reuse exactly the pinned viable phase DP and suffix trie from the earlier proof. A test succeeds iff every allowed row-230 cone agrees with the actual apex throughout that factor; the comparison includes actual nonbinary heights. Monotonicity of guard restrictions and the actual path guarantee no vacuous success. No other factor need be tested for the lower bound.

Exact output:

    cardinality 2 tested 45 winners 0
    cardinality 3 tested 120 winners 0
    win 11 19 31 47
    cardinality 4 tested 210 winners 1

Therefore the unique minimum-size bank among additional primes at most 47 is {11,19,31,47}, of cardinality 4. It also clears the other five factors via the previously certified single-prime masks for 11 and 31, so by the source's forced cut and outside-coverage theorem it is the unique minimum four-guard bank *within this restricted menu* fixing global row 230. This does not exclude smaller or different banks using additional primes above 47. It is not an all-depth or all-prime Gilbreath proof.

Replay (same exact code with only main changed):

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
int main(){init();vector<int>P={11,13,19,23,29,31,37,41,43,47};for(int k=2;k<=4;k++){int n=0,win=0;for(int m=0;m<1024;m++)if(__builtin_popcount((unsigned)m)==k){extra.clear();for(int i=0;i<10;i++)if(m>>i&1)extra.push_back(P[i]);bool ok=test(0,47);n++;if(ok){win++;cout<<"win";for(int p:extra)cout<<" "<<p;cout<<endl;}cerr<<"k "<<k<<" tried "<<n<<" mask "<<m<<" ok "<<ok<<endl;}cout<<"cardinality "<<k<<" tested "<<n<<" winners "<<win<<endl;if(win)break;}}


```
