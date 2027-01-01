# Gilbreath: the isometry cache at scale, and four new complete blocks for the 17,43 pair

Fixed observations throughout: dyadic ceiling and parity for every one of the first 2^24 positive half-gaps starting at prime 3. A guard p rejects cumulative endpoints divisible by p except p itself. Use zero-based right half-gap indices and exclusive range ends. All tests below are far beyond the small primes and use full menus and external collars, not fixed actual cone boundaries.

## Four new blocks for 3,5,7,17,43

Use the exact [previous suffix-language solver and proof](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2) unchanged. Compiled C++17 with assertions. Each PASS row gives arguments, deepest nonbinary row, attaining right site, peak trie size, cumulative size and visit count.

~~~
PASS 10524288 10786432 237 10655497 2337006 374233017 284928402
PASS 11272192 11534336 223 11386734 5571942 475997440 342284638
PASS 13369344 13631488 203 13572060 1373571 396581661 304535862
~~~

For 12582912 12845056 the same code reached this inclusive checkpoint before the memory guard at relative layer 257157:

~~~
through 12839829 size 4295299 max 201 at 12714005 peak 4674644 total 378794778 visits 268598040
limit 257157 depth 52
~~~

Only the completed prefix through 12839829 is used. Recompute the overlapping last interval from scratch with the same code changing table exponent 23 to 25 (the expression 1<<23) and guard 5900000 to 21800000. Every site of the interrupted part is tested in this separate run:

~~~
PASS 12838000 12845056 151 12843733 15818554 204588493 105679515
~~~

Separate free collars are valid since every global path is present in each relaxation. Union with the previously certified six blocks gives **2,621,440** sites passing row 238, in [10000000,10786432), [11010048,11534336), [12058624,12845056), [13107200,13631488). This is neither the full tape nor an infinite result.

## Separate benchmark: omit 13 but keep 11,17,23

On [the original 4.79-million-node block](https://github.com/eliottcassidy2000/each-problem/commit/27ca47e282238311b015e5f88ee2af91428fd62c), the [isometry quotient](https://github.com/eliottcassidy2000/each-problem/commit/fb46d2d7ea710f3a236b12b0af17ca7629681919) gives this comparison. Do not transfer the shallower maximum here to the weaker, different 17,43 test.

~~~
old  11272192 11534336 188 11289198 4787085 51702283 520214 101533930
PASS 11272192 11534336 188 11289198 3867416 36725889 520214  87060969
~~~

Both have the same maximum, first location, and phase-edge count. Total new nodes drop 28.97%, misses 14.25%. Peak table counts include 256 terminals before and 1 after. This compares counts, not elapsed time or bytes. Swapping G to 76755 in the program below on 12582912 12845056 hit the 5.6-million node cap at 12666081, so the quotient does not universally dominate the suffix solver.

To audit the implementation: a handle packs a shape id, a sign, and an integer anchor. Its function is anchor plus sign times the normalized shape; id zero is always a positive-sign constant. Canonicalize by comparing the ordered children normalized from the minimum against those reflected from the maximum. A nonconstant shape has positive width. In an absolute difference order the two handles and write the arguments as a+sH_i, b+tH_j. The absolute difference is |t(b-a)+H_j-stH_i|. Thus the checked cache key needs just two 23-bit shape indices, a relative sign and a shifted nine-bit difference (the sign of a zero shape is irrelevant). Child descent uses the actual signed affine composition; the cache is for the absolute result, not a normalized range. The common parity argument and the warmup are unchanged from the original proof. No hash is trusted without exact key comparison.

Replay with g++ -O3 -march=native -std=c++17, 32-bit unsigned, assertions on, arguments 11272192 11534336:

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

using H=unsigned;
struct Node{int t=0,l=0,w=0,width=0;};
vector<Node> nd;
vector<H> ch;
const int K=23,M=(1<<K)-1;
int htab[M+1];
struct Entry {uint64_t key;H v;};
Entry cache[M+1];
long long misses=0,totnode=0;
inline int sgn(H x){return x&256?-1:1;}
inline int point(H x){return x&255;}
inline H handle(H id,int s,int a){
 assert(a>=0&&a<=128&&id<(1u<<23));
 return (id<<9)|(id&&s<0?256u:0u)|a;
}
H node(int t,int n,const H*raw){
 while(n>1&&raw[n-1]==raw[n-2])n--;
 if(n==1)return raw[0];
 int L=129,U=-1;
 for(int i=0;i<n;i++){
   H x=raw[i];int y=point(x),z=y+sgn(x)*nd[x>>9].width;
   L=min(L,min(y,z));U=max(U,max(y,z));
 }
 assert(0<=L && L<U && U<=128);
 H u[65];int dir=0;
 for(int i=0;i<n;i++){
   H x=raw[i],a=handle(x>>9,sgn(x),point(x)-L),b=handle(x>>9,-sgn(x),U-point(x));
   if(!dir&&a!=b)dir=a<b?1:-1;
   u[i]=dir<0?b:a;
 }
 assert(dir);
 unsigned h=t;
 for(int i=0;i<n;i++)h=(h*1000003u)^u[i];
 h^=h>>16;h*=0x9e3779b9u;h=(h^(h>>11))&M;
 int id;
 while((id=htab[h])){
  auto p=nd[id];
  if(p.t==t&&p.l==n&&!memcmp(u,&ch[p.w],4*n))return handle(id,dir,dir<0?U:L);
  h=(h+1)&M;
 }
 if(nd.size()>5600000){cerr<<"node limit "<<t<<endl;exit(3);}
 id=nd.size();htab[h]=id;nd.push_back({t,n,int(ch.size()),U-L});ch.insert(ch.end(),u,u+n);totnode++;
 return handle(id,dir,dir<0?U:L);
}
inline H compose(H f,H g){
 return handle(g>>9,sgn(f)*sgn(g),point(f)+sgn(f)*point(g));
}
H op(H x,H y){
 if(x>y)swap(x,y);
 if(x==0)return y;
 if(x==y)return 0;
 if(y<256)return y-x;
 H i=x>>9,j=y>>9;
 int d=sgn(y)*(point(y)-point(x));
 int b=i&&sgn(x)!=sgn(y);
 if(i==j&&!b)return abs(d);
 uint64_t key=((((uint64_t(j)<<23)|i)<<10)|(b<<9)|(d+128));
 uint64_t h=key*0x9e3779b97f4a7c15ULL;
 auto &e=cache[(h^(h>>32))&M];
 if(e.key==key)return e.v;
 misses++;Node a=nd[i],c=nd[j];int t=max(a.t,c.t);
 int l=a.t==t?a.l:0,r=c.t==t?c.l:0,n=max(l,r);H u[65];assert(n<=65);
 for(int w=0;w<n;w++){
  H f=l?compose(x,ch[a.w+min(w,l-1)]):x,g=r?compose(y,ch[c.w+min(w,r-1)]):y;
  u[w]=op(f,g);
 }
 H z=node(t,n,u);e={key,z};return z;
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

 using Col=array<H,D+1>; using Rec=pair<Col,int>;
 for(int W=R;W<E;W+=2048){
  int start=W-D;nd.clear();nd.resize(1);ch.clear();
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
     auto &[col,high]=P[it-a.begin()];H z=g;vv[k][0]=z;h[k]=g>1?0:-1;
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
     H u[65];for(int m=0;m<k;m++)u[m]=j<=h[m]?vv[m][j]:nx[j];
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
