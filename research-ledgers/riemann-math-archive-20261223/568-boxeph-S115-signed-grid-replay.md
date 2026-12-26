# Transfer 568 replays
Each C++ program is independent and builds with g++ -O3. The guarded exact-overlap program run with argument 5, the unrestricted program run with argument 4 (or 5), and the modular program with no argument. Separate the outputs from sources as indicated.

```
#include <bits/stdc++.h>
using namespace std;using ll=long long;using I=__int128_t;
struct Q{ll n,d;};
bool lt(Q a,Q b){return I(a.n)*b.d<I(b.n)*a.d;}
Q mx(Q a,Q b){return lt(a,b)?b:a;}Q mn(Q a,Q b){return lt(a,b)?a:b;}
using V=vector<pair<Q,Q>>;
V cut(const V&L,ll w){
 V R;for(auto [a,b]:L){
  ll lo=max(0LL,ll(I(a.n)*w/a.d)-1),hi=I(b.n)*w/b.d;
  for(ll j=lo;j<=hi;j++){
   Q x=mx(a,{13*j+1,13*w}),y=mn(b,{13*j+12,13*w});
   if(lt(x,y))R.push_back({x,y});
  }
 }return R;
}
int K;vector<ll>cnt;set<vector<ll>> wins;ll wild;
ll bound(const V&L,int h){
 I N=0,D=1;for(auto [a,b]:L){I n=I(b.n)*a.d-I(a.n)*b.d,d=I(a.d)*b.d;if(n*D>N*d)N=n,D=d;}
 if(h==1)return ll(2*D/(13*N));
 return ll(22*h*D/(13*(13-2*h)*N));
}
void rec(const V&L,vector<ll>&S,ll v,int h,int bits,bool multiple,bool duplicate){
 cnt[K-h]++;
 if(L.empty()){
  if(h==0){auto A=S;sort(A.begin(),A.end());wins.insert(A);}else wild++;
  return;
 }
 if(!h)return;
 ll B=bound(L,h);assert(B>=0&&B<=1000000);
 for(ll w=v;w<=B;w++){
  if(find(S.begin(),S.end(),w)!=S.end())continue;
  int r=w%13;bool nm=multiple||!r;bool nd=duplicate||(r&&(bits>>r&1));
  if(h==1&&!nm&&(nd||((bits|(1<<r))!=8190)))continue;
  // at terminal every small denominator must have a multiple
  if(h==1){
   bool all=true;for(int m=2;m<=12;m++){
    if(w%m==0)continue;
    bool have=0;for(ll a:S)have|=(a%m==0);
    if(!have){all=false;break;}
   }if(!all)continue;
  }
  S.push_back(w);auto J=cut(L,w);rec(J,S,w+1,h-1,bits|(1<<r),nm,nd);S.pop_back();
 }
}
int main(int argc,char**argv){
 for(K=1;K<=atoi(argv[1]);K++){
  wins.clear();wild=0;cnt.assign(K+1,0);
  for(int mask=0;mask<4096;mask++)if(__builtin_popcount((unsigned)mask)==K){
   V L={{{0,1},{1,2}}};vector<ll>S;int bits=0;
   for(int i=1;i<=12;i++)if(!(mask>>(i-1)&1)){S.push_back(i);bits|=1<<i;L=cut(L,i);}
   rec(L,S,13,K,bits,0,0);
  }
  cout<<"k "<<K<<" counts";for(auto x:cnt)cout<<" "<<x;cout<<" wins "<<wins.size()<<" wild "<<wild<<endl;
  for(auto a:wins){for(auto x:a)cout<<x<<" ";cout<<endl;}
 }
}
=== results ===
k 1 counts 12 5 wins 0 wild 0
k 2 counts 66 598 45 wins 0 wild 0
k 3 counts 220 3620 9802 379 wins 0 wild 0
k 4 counts 495 14507 99726 103740 1159 wins 0 wild 0
k 5 counts 792 46021 1450792 3040318 953651 3165 wins 0 wild 0
=== unrestricted replay ===
#include <bits/stdc++.h>
using namespace std;using ll=long long;using I=__int128_t;
struct Q{ll n,d;};
bool lt(Q a,Q b){return I(a.n)*b.d<I(b.n)*a.d;}
Q mx(Q a,Q b){return lt(a,b)?b:a;}Q mn(Q a,Q b){return lt(a,b)?a:b;}
using V=vector<pair<Q,Q>>;
V cut(const V&L,ll w){
 V R;for(auto [a,b]:L){
  ll lo=max(0LL,ll(I(a.n)*w/a.d)-1),hi=I(b.n)*w/b.d;
  for(ll j=lo;j<=hi;j++){
   Q x=mx(a,{13*j+1,13*w}),y=mn(b,{13*j+12,13*w});
   if(lt(x,y))R.push_back({x,y});
  }
 }return R;
}
int K;vector<ll>cnt;set<vector<ll>> wins;ll wild;
ll bound(const V&L,int h){
 I N=0,D=1;for(auto [a,b]:L){I n=I(b.n)*a.d-I(a.n)*b.d,d=I(a.d)*b.d;if(n*D>N*d)N=n,D=d;}
 if(h==1)return ll(2*D/(13*N));
 return ll(22*h*D/(13*(13-2*h)*N));
}
void rec(const V&L,vector<ll>&S,ll v,int h,int bits,bool multiple,bool duplicate){
 cnt[K-h]++;
 if(L.empty()){
  if(h==0){auto A=S;sort(A.begin(),A.end());wins.insert(A);}else wild++;
  return;
 }
 if(!h)return;
 ll B=bound(L,h);
 for(ll w=v;w<=B;w++){
  if(find(S.begin(),S.end(),w)!=S.end())continue;
  int r=w%13;bool nm=multiple||!r;bool nd=duplicate||(r&&(bits>>r&1));
  if(h==1&&!nm&&(nd||((bits|(1<<r))!=8190)))continue;
  // at terminal every small denominator must have a multiple
  if(h==1){
   bool all=true;for(int m=2;m<=12;m++){
    if(w%m==0)continue;
    bool have=0;for(ll a:S)have|=(a%m==0);
    if(!have){all=false;break;}
   }if(!all)continue;
  }
  S.push_back(w);auto J=cut(L,w);rec(J,S,w+1,h-1,bits|(1<<r),nm,nd);S.pop_back();
 }
}
int main(int argc,char**argv){
 for(K=1;K<=atoi(argv[1]);K++){
  wins.clear();wild=0;cnt.assign(K+1,0);
  for(int mask=0;mask<4096;mask++)if(__builtin_popcount((unsigned)mask)==K){
   V L={{{0,1},{1,2}}};vector<ll>S;int bits=0;
   for(int i=1;i<=12;i++)if(!(mask>>(i-1)&1)){S.push_back(i);bits|=1<<i;L=cut(L,i);}
   rec(L,S,1,K,bits,0,0);
  }
  cout<<"k "<<K<<" counts";for(auto x:cnt)cout<<" "<<x;cout<<" wins "<<wins.size()<<" wild "<<wild<<endl;
  for(auto a:wins){for(auto x:a)cout<<x<<" ";cout<<endl;}
 }
}
k 1 counts 12 17 wins 1 wild 0
1 2 3 4 5 6 7 8 9 10 11 12 
k 2 counts 66 727 166 wins 1 wild 0
1 2 3 4 5 6 7 8 9 10 11 12 
k 3 counts 220 4280 16415 1324 wins 1 wild 0
1 2 3 4 5 6 7 8 9 10 11 12 
k 4 counts 495 16487 135276 220739 7915 wins 1 wild 0
1 2 3 4 5 6 7 8 9 10 11 12 
k 5 counts 792 49981 1574768 3976366 2211903 33923 wins 1 wild 0
1 2 3 4 5 6 7 8 9 10 11 12 
=== modular replay ===
#include <bits/stdc++.h>
using namespace std;
bool ok(int p,int m,const vector<int>&r){
 int q=p*m;
 for(int b=1;b<q;b++){
   bool L=0,R=0;
   for(int x:r){int z=b*x%q;L|=z<m||z>=q-m;R|=z<=m||z>q-m;if(L&&R)break;}
   if(!L||!R)return false;
 }return true;
}
bool special(int p,int m,const vector<int>&r){
 vector<int>a(p);
 for(int i=1;i<p;i++)a[i]=r[i-1]%m;
 if(m==2){
  for(int i=1;i<p;i++)if(!a[i]&&!a[p-i]&&(a[2*i%p]||a[p-2*i%p]))return false;
  return true;
 }
 if(m==3&&p!=3){
  for(int i=1;i<p;i++)for(int u:{1,2}){
   int j=2*i%p,k=3*i%p;
   if(a[i]==u||a[p-i]==3-u||a[j]==3-u||a[p-j]==u)continue;
   if(a[k]||a[p-k])return false;
  }return true;
 }
 return ok(p,m,r);
}
int main(){
 for(int m:{2,3,4})for(int p:{3,5,7,11,13,17}){
 if(p==3&&m==3||m==3&&p>13||m==4&&p>13)continue;
 long long B=1;for(int i=1;i<p;i++)B*=m;
 vector<long long>H(p);long long n=0,checks=0;
 vector<int>r(p-1);
 for(long long z=0;z<B;z++){long long x=z;int g=m,zero=0;
  for(int i=1;i<p;i++){r[i-1]=i+p*(x%m);x/=m;g=gcd(g,r[i-1]);zero+=r[i-1]%m==0;}
  if(g>1)continue;
  bool b=ok(p,m,r);
  if(m==2||m==3){bool s=zero>0&&special(p,m,r);assert(s==b);checks++;}
  if(b){n++;H[zero]++;}
 }
 cout<<"p "<<p<<" m "<<m<<" boards "<<n<<" checks "<<checks<<" hist";
 for(int i=0;i<p;i++)if(H[i])cout<<" "<<i<<":"<<H[i];cout<<endl;
 }
}
p 3 m 2 boards 2 checks 3 hist 1:2
p 5 m 2 boards 8 checks 15 hist 1:4 2:4
p 7 m 2 boards 26 checks 63 hist 1:6 2:12 3:8
p 11 m 2 boards 242 checks 1023 hist 1:10 2:40 3:80 4:80 5:32
p 13 m 2 boards 728 checks 4095 hist 1:12 2:60 3:160 4:240 5:192 6:64
p 17 m 2 boards 6722 checks 65535 hist 1:16 2:112 3:448 4:1120 5:1792 6:1792 7:1024 8:258 9:16 10:48 11:64 12:32
p 5 m 3 boards 20 checks 80 hist 1:16 2:4
p 7 m 3 boards 208 checks 728 hist 1:108 2:84 3:16
p 11 m 3 boards 8720 checks 59048 hist 1:2160 2:3200 3:2240 4:780 5:240 6:100
p 13 m 3 boards 54812 checks 531440 hist 1:9264 2:17280 3:16576 4:8592 5:2496 6:496 7:96 8:12
p 3 m 4 boards 4 checks 0 hist 0:4
p 5 m 4 boards 32 checks 0 hist 1:32
p 7 m 4 boards 432 checks 0 hist 1:336 2:96
p 11 m 4 boards 51124 checks 0 hist 1:26500 2:18160 3:5600 4:800 5:64
p 13 m 4 boards 586592 checks 0 hist 1:236208 2:216432 3:102784 4:27072 5:3840 6:256

```
