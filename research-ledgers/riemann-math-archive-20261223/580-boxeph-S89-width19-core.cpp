#include <bits/stdc++.h>
using namespace std;using ll=long long;using I=__int128_t;
struct Q{ll n,d;};bool lt(Q a,Q b){return I(a.n)*b.d<I(b.n)*a.d;}Q mx(Q a,Q b){return lt(a,b)?b:a;}Q mn(Q a,Q b){return lt(a,b)?a:b;}using V=vector<pair<Q,Q>>;
V cut(const V&L,ll w){V R;for(auto [a,b]:L){ll lo=max(0LL,ll(I(a.n)*w/a.d)-1),hi=I(b.n)*w/b.d;for(ll j=lo;j<=hi;j++){Q x=mx(a,{13*j+1,13*w}),y=mn(b,{13*j+12,13*w});if(lt(x,y))R.push_back({x,y});}}return R;}
ll bound(const V&L){I N=0,D=1;for(auto [a,b]:L){I n=I(b.n)*a.d-I(a.n)*b.d,d=I(a.d)*b.d;if(n*D>N*d)N=n,D=d;}assert(N>0);return ll(2*D/(13*N));}
bool blocked(const V&L,ll w){for(auto [a,b]:L){I hi=(I(13)*w*a.n+a.d)/(13*a.d),m=I(13)*w*b.n-b.d,lo=m<=0?0:(m+13*b.d-1)/(13*b.d);if(lo>hi)return false;}return true;}
int main(){
 ll cores=0,maxcap=0,above=0,tests=0,wild=0,hits=0;
 for(unsigned mask=1;mask<(1U<<20);mask+=2)if(__builtin_popcount(mask)==12){
  V L={{{0,1},{1,2}}};vector<int>S;
  for(int j=1;j<=20;j++)if(mask>>(j-1)&1){S.push_back(j);L=cut(L,j);}
  cores++;
  if(L.empty()){wild++;cout<<"wild ";for(int v:S)cout<<v<<" ";cout<<endl;continue;}
  ll B=bound(L);maxcap=max(maxcap,B);if(B<=80)continue;above++;
  ll step=1;for(int q=2;q<=14;q++){bool have=false;for(int v:S)have|=(v%q==0);if(!have)step=lcm(step,(ll)q);}
  for(ll w=(80/step+1)*step;w<=B;w+=step){tests++;if(blocked(L,w)){hits++;for(int v:S)cout<<v<<" ";cout<<w<<endl;}}
 }
 cout<<"cores "<<cores<<" cap "<<maxcap<<" above80 "<<above<<" tests "<<tests<<" hits "<<hits<<" wild "<<wild<<endl;
}
