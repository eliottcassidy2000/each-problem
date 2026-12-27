#include <bits/stdc++.h>
using namespace std;using ll=long long;using I=__int128_t;
struct Q{ll n,d;};
bool lt(Q a,Q b){return I(a.n)*b.d<I(b.n)*a.d;}
Q mx(Q a,Q b){return lt(a,b)?b:a;}Q mn(Q a,Q b){return lt(a,b)?a:b;}
using V=vector<pair<Q,Q>>;
V cut(const V&L,ll w){V R;for(auto [a,b]:L){ll lo=max(0LL,ll(I(a.n)*w/a.d)-1),hi=I(b.n)*w/b.d;for(ll j=lo;j<=hi;j++){Q x=mx(a,{13*j+1,13*w}),y=mn(b,{13*j+12,13*w});if(lt(x,y))R.push_back({x,y});}}return R;}
pair<I,I> width(const V&L){I N=0,D=1;for(auto [a,b]:L){I n=I(b.n)*a.d-I(a.n)*b.d,den=I(a.d)*b.d;if(n*D>N*den)N=n,D=den;}return {N,D};}
bool cover(const V&L,ll w){
 for(auto [a,b]:L){
  // closed bad interval [j-1/13,j+1/13] contains scaled open interval
  I hi=(I(13)*w*a.n+a.d)/(13*a.d);
  I m=I(13)*w*b.n-b.d;
  I lo=m<=0?0:(m+13*b.d-1)/(13*b.d);
  if(lo>hi)return false;
 }return true;
}
int main(int argc,char**argv){
 int A=atoi(argv[1]),start=atoi(argv[2]);ll cores=0,nv=0,nw=0,wild=0,filtered=0,full=0;set<vector<ll>>wins;
 for(int d:{1,2})for(int a=start*d+1;a<=A*d;a++)if(gcd(a,d)==1){
  for(int i=0;i<12;i++)for(int j=i+1;j<12;j++){
   V L={{{0,1},{1,2}}};vector<ll>S;int bits=0;bool pzero=0;int div=0;
   for(int z=0;z<12;z++)if(z!=i&&z!=j){ll v=a+z*d;S.push_back(v);L=cut(L,v);pzero|=v%13==0;bits|=1<<(v%13);for(int m=2;m<=12;m++)if(v%m==0)div|=1<<m;}
   cores++;if(L.empty()){wild++;continue;}
   auto [N,D]=width(L);
   ll B=44*D/(13*9*N); // 2-cut cutoff 44/[117 L]
   // Reduced rational contacts with denominator <= 64. For each V residue,
   // store the possible W residues satisfying all strict-core contacts.
   vector<pair<int,vector<uint64_t>>> masks;
   for(int q=2;q<=64;q++){
     uint64_t all=q==64?~0ULL:((1ULL<<q)-1);
     vector<uint64_t> m(q,all); bool active=false;
     for(int r=1;r*2<=q;r++)if(gcd(r,q)==1){
       auto phase=[&](ll x){return int(x*r%q);};
       auto dist=[&](ll x){int y=phase(x);return min(y,q-y);};
       bool strict=true;for(ll x:S)if(13*dist(x)<=q){strict=false;break;}
       if(!strict)continue;
       active=true;uint64_t low=0,plus=0,minus=0;
       for(int w=0;w<q;w++){int y=phase(w),h=13*min(y,q-y);if(h<q)low|=1ULL<<w;else if(h==q){if(y*2<q)plus|=1ULL<<w;else minus|=1ULL<<w;}}
       for(int v=0;v<q;v++){int y=phase(v),h=13*min(y,q-y);if(h>q)m[v]&=low;else if(h==q)m[v]&=low|(y*2<q?minus:plus);}
     }
     if(active)masks.push_back({q,move(m)});
   }
   vector<pair<int,vector<int>>> forced;
   for(auto &[q,m]:masks){vector<int> g(q,q);for(int v=0;v<q;v++){uint64_t x=m[v];while(x){int k=__builtin_ctzll(x);g[v]=gcd(g[v],k);x&=x-1;}}forced.push_back({q,move(g)});}
   ll sumcore=accumulate(S.begin(),S.end(),0LL);
   V top=L;
   auto wider=[](auto a,auto b){I n=I(a.second.n)*a.first.d-I(a.first.n)*a.second.d, d=I(a.first.d)*a.second.d;
     I m=I(b.second.n)*b.first.d-I(b.first.n)*b.second.d,e=I(b.first.d)*b.second.d;return n*e>m*d;};
   size_t K=min(size_t(12),top.size());partial_sort(top.begin(),top.begin()+K,top.end(),wider);top.resize(K);
   for(ll v=1;v<=B;v++){
    if(find(S.begin(),S.end(),v)!=S.end())continue;
    // d2 requires at least one even outsider; if v odd, W divisible120
    int dv=div;for(int m=2;m<=12;m++)if(v%m==0)dv|=1<<m;
    ll step=1;for(int m=2;m<=12;m++)if(!(dv>>m&1))step=lcm(step,(ll)m);
    bool possible=true;
    // At origin >=500d, the previous exact slice-mass law gives full
    // circle strict-good mass >2/13+1/300, hence J half-circle mass >1/600.
    // At most sum(v_i+1) intervals, so W<93*that sum.
    ll global=a>=500*d?93*(sumcore+v+11):LLONG_MAX;
    for(auto& [q,g]:forced){ll h=g[v%q];ll factor=h/gcd(h,step);if(step>global/factor){possible=false;break;}step*=factor;}
    if(!possible){filtered++;continue;}
    for(auto& [q,m]:masks){
      // W must be a multiple of step, so restrict the residue mask.
      uint64_t allowed=m[v%q];int g=gcd((ll)q,step);
      if(g>1){uint64_t multiples=0;for(int k=0;k<q;k+=g)multiples|=1ULL<<k;allowed&=multiples;}
      if(!allowed){possible=false;break;}
    }
    if(!possible){filtered++;continue;}
    auto J=cut(top,v);nv++;bool exact=false;
    if(J.empty()){J=cut(L,v);exact=true;full++;if(J.empty()){wild++;continue;}}
    auto [NN,DD]=width(J);ll C=2*DD/(13*NN);
    if(C<=v)continue;
    for(ll w=(v/step+1)*step;w<=C;w+=step){
     if(find(S.begin(),S.end(),w)!=S.end())continue;
     if(!pzero&&v%13&&w%13&&(bits|(1<<(v%13))|(1<<(w%13)))!=8190)continue;
     bool ok=true;for(auto& [q,m]:masks)if(!(m[v%q]>>(w%q)&1)){ok=false;break;}
     if(!ok)continue;
     nw++;
     if(!cover(J,w))continue;
     if(!exact){J=cut(L,v);full++;exact=true;}
     if(cover(J,w)){
      auto Z=S;Z.push_back(v);Z.push_back(w);sort(Z.begin(),Z.end());wins.insert(Z);
     }
    }
   }
  }
  if(a%20==1)cerr<<"d "<<d<<" a "<<a<<" cores "<<cores<<" v "<<nv<<" w "<<nw<<" wins "<<wins.size()<<endl;
 }
 cout<<"cores "<<cores<<" v "<<nv<<" w "<<nw<<" full "<<full<<" filtered "<<filtered<<" wild "<<wild<<" wins "<<wins.size()<<endl;
 for(auto X:wins){for(ll x:X)cout<<x<<" ";cout<<endl;}
}
