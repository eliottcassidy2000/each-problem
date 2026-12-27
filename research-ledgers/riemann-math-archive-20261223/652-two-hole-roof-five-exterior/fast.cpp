#include <bits/stdc++.h>
using namespace std;
using I=long long;
struct F{I a,b;};
bool operator<(F x,F y){return (__int128)x.a*y.b<(__int128)y.a*x.b;}
bool operator<=(F x,F y){return !(y<x);}
F sub(F x,F y){return {x.a*y.b-y.a*x.b,x.b*y.b};}
using V=vector<pair<F,F>>;
V cut(const V& G,int k){
 V R;R.reserve(G.size()+10);
 for(auto [l,r]:G){
  int i=max<I>(0,k*l.a/(13*l.b)-1),j=min<I>(k-1,k*r.a/(13*r.b)+1);
  for(;i<=j;i++){F a=max(l,F{13LL*i+1,k}),b=min(r,F{13LL*i+12,k});if(a<b){
   if(!R.empty()&&a<=R.back().second)R.back().second=max(b,R.back().second);
   else R.emplace_back(a,b);
  }}
 }
 return R;
}
F longest(const V& G){F z{0,1};for(auto [l,r]:G)z=max(z,sub(r,l));return z;}
const I T[]={0,2,4,6,16,30,132};
I cnt[7]={},M[7]={};int fail=0,nr;F minL[7];vector<int> hls;
void rec(const V&G,int r,int p,vector<int>& tail){
 if(G.empty()){fail++;cout<<"FAIL ";for(int x:hls)cout<<x<<",";cout<<" / ";for(int x:tail)cout<<x<<",";cout<<endl;return;}
 if(r==0)return;int d=nr-r;F L=longest(G);if(L<minL[d])minL[d]=L;
 I stop=T[r]*L.b/L.a;M[d]=max(M[d],stop);
 for(int k=p+1;k<=stop;k++){cnt[d]++;tail.push_back(k);rec(cut(G,k),r-1,k,tail);tail.pop_back();}
}
int main(int argc,char**argv){
 nr=stoi(argv[1]);for(auto&x:minL)x={13,1};int nc=0;
 for(int mask=0;mask<4096;mask++)if(__builtin_popcount((unsigned)mask)==nr){
  V G={{{0,1},{13,1}}};hls.clear();for(int j=1;j<=12;j++)if(!(mask>>(j-1)&1))G=cut(G,j);else hls.push_back(j);
  vector<int> tail;rec(G,nr,12,tail);nc++;if(nc%25==0){cout<<nc<<" ";for(int i=0;i<nr;i++)cout<<cnt[i]<<",";cout<<" / ";for(int i=0;i<nr;i++)cout<<M[i]<<",";cout<<" / "<<fail<<endl;}
 }
 cout<<"TOTAL "<<nc<<" ";for(int i=0;i<nr;i++)cout<<cnt[i]<<",";cout<<" / ";for(int i=0;i<nr;i++)cout<<M[i]<<",";cout<<" / ";for(int i=0;i<nr;i++)cout<<minL[i].a<<"/"<<13*minL[i].b<<",";cout<<" / "<<fail<<endl;
}
