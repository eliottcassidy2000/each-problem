#include <bits/stdc++.h>
using namespace std;using ll=long long;using I=__int128_t;
struct Q{ll n,d;};bool lt(Q a,Q b){return I(a.n)*b.d<I(b.n)*a.d;}Q mx(Q a,Q b){return lt(a,b)?b:a;}Q mn(Q a,Q b){return lt(a,b)?a:b;}using V=vector<pair<Q,Q>>;
V cut(const V&L,ll w){V R;for(auto [a,b]:L){ll lo=max(0LL,ll(I(a.n)*w/a.d)-1),hi=I(b.n)*w/b.d;for(ll j=lo;j<=hi;j++){Q x=mx(a,{13*j+1,13*w}),y=mn(b,{13*j+12,13*w});if(lt(x,y))R.push_back({x,y});}}return R;}
ll bound(const V&L,int h){I N=0,D=1;for(auto [a,b]:L){I n=I(b.n)*a.d-I(a.n)*b.d,d=I(a.d)*b.d;if(n*D>N*d)N=n,D=d;}assert(N>0);return h==1?ll(2*D/(13*N)):ll(22*h*D/(13*(13-2*h)*N));}
bool cover(const V&L,ll w){for(auto [a,b]:L){I h=(I(13)*w*a.n+a.d)/(13*a.d),m=I(13)*w*b.n-b.d,lo=m<=0?0:(m+13*b.d-1)/(13*b.d);if(lo>h)return false;}return true;}
int K;vector<ll>cnt;set<vector<ll>>wins;ll wild;
int mask(ll v){int x=0;for(int q=2;q<=14;q++)if(v%q==0)x|=1<<q;return x;}
const int ALL=(1<<15)-4;
void rec(const V&L,vector<ll>&S,ll start,int h,int used){
 cnt[K-h]++;
 if(L.empty()){wild++;return;}
 ll B=bound(L,h);if(h==1){
    ll step=1;for(int q=2;q<=14;q++)if(!(used>>q&1))step=lcm(step,(ll)q);
    for(ll w=((start+step-1)/step)*step;w<=B;w+=step){cnt[K]++;if(cover(L,w)){S.push_back(w);wins.insert(S);S.pop_back();}}
    return;
 }
 for(ll w=start;w<=B;w++){
    S.push_back(w);auto J=cut(L,w);rec(J,S,w+1,h-1,used|mask(w));S.pop_back();
 }
}
int main(int argc,char**argv){
 int k0=atoi(argv[1]),k1=argc>2?atoi(argv[2]):k0;
 for(K=k0;K<=k1;K++){
  cnt.assign(K+1,0);wins.clear();wild=0;ll roots=0;
  for(int miss=0;miss<4096;miss++)if(__builtin_popcount((unsigned)miss)==K-1){
    V L={{{0,1},{1,2}}};vector<ll>S;int used=0;
    for(int j=1;j<=12;j++)if(!(miss>>(j-1)&1)){S.push_back(j);used|=mask(j);L=cut(L,j);}
    rec(L,S,13,K,used);roots++;
    if(roots%50==0)cerr<<"K "<<K<<" roots "<<roots<<" branches ";if(roots%50==0){for(auto x:cnt)cerr<<x<<" ";cerr<<" hits "<<wins.size()<<" wild "<<wild<<endl;}
  }
  cout<<"K "<<K<<" roots "<<roots<<" counts";for(auto x:cnt)cout<<" "<<x;cout<<" hits "<<wins.size()<<" wild "<<wild<<endl;
  for(auto A:wins){for(ll x:A)cout<<x<<" ";cout<<endl;}
 }
}
