#include <algorithm>
#include <array>
#include <cassert>
#include <iostream>
#include <numeric>
#include <set>
#include <tuple>
#include <vector>
using namespace std;
using I=__int128_t;
using L=long long;
L gcdL(L a,L b){return gcd(a,b);}
L lcmL(L a,L b){return a/gcd(a,b)*b;}
pair<L,L> sojourn(array<L,3>d){
 L Q=7;
 for(L x:d) Q=lcmL(Q,7*x);
 for(int i=0;i<3;i++)for(int j=i+1;j<3;j++)Q=lcmL(Q,7*(d[j]-d[i]));
 assert(Q>0);
 vector<L> cut{0,Q};
 for(L x:d)for(L k=1;k<x;k++)cut.push_back(k*(Q/x));
 sort(cut.begin(),cut.end());cut.erase(unique(cut.begin(),cut.end()),cut.end());
 L total=0;
 for(size_t k=1;k<cut.size();k++){
  L lo=cut[k-1],hi=cut[k];
  array<L,3>f;for(int i=0;i<3;i++)f[i]=(I)d[i]*(lo+hi)/(2*(I)Q);
  array<int,3>perm{0,1,2};
  do{
   L l=lo,h=hi;
   auto le=[&](L a,I b){
    assert(a!=0 && b%a==0);
    L t=b/a;
    if(a>0)h=min(h,t);else l=max(l,t);
   };
   int x=perm[0],y=perm[1],z=perm[2];
   le(d[x],(I)f[x]*Q+2*(Q/7));
   le(d[y]-d[x],(I)(f[y]-f[x])*Q+2*(Q/7));
   le(d[z]-d[y],(I)(f[z]-f[y])*Q+2*(Q/7));
   le(-d[z],-(I)f[z]*Q-5*(Q/7));
   if(h>l)total+=h-l;
  }while(next_permutation(perm.begin(),perm.end()));
 }
 assert(total<=Q);
 L g=gcd(total,Q);return {total/g,Q/g};
}
int main(){
 vector<pair<L,L>>ratio;
 for(L p=2;p<=25;p++)for(L q=1;q<p;q++)if(gcd(p,q)==1)ratio.push_back({p,q});
 set<array<L,3>> bank;
 for(auto [p,q]:ratio)for(auto [r,s]:ratio){
  if(p*s>=r*q)continue;
  L a=lcmL(q,s),b=a*p/q,c=a*r/s;
  assert(gcd(a,gcd(b,c))==1 && c<=625);
  if(c/gcd(b,c)>25)continue;
  bank.insert({a,b,c});
 }
 L checked=0,pos=0,eq=0,maxD=0;pair<L,L> best{0,1},second{0,1};array<L,3>secondD{};
 for(auto d:bank){
  auto [x,y]=sojourn(d);checked++;if(x)pos++;maxD=max(maxD,d[2]);
  assert((I)21*x<=2*(I)y);
  if((I)21*x==2*(I)y){eq++;assert((d==array<L,3>{1,2,3}));}
  else if((I)x*second.second>(I)y*second.first){second={x,y};secondD=d;}
  if((I)x*best.second>(I)y*best.first)best={x,y};
 }
 assert(eq==1 && best==make_pair(2LL,21LL));
 cout<<"candidates "<<checked<<" positive "<<pos<<" maxD "<<maxD<<" equality "<<eq<<" max "<<best.first<<"/"<<best.second<<" second "<<second.first<<"/"<<second.second<<" at "<<secondD[0]<<","<<secondD[1]<<","<<secondD[2]<<"\n";
}
