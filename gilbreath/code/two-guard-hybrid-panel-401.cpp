// Original hybrid diagonal method: https://github.com/eliottcassidy2000/math/blob/bc06a307c72553ff71e9b3cfe84970326dc1d3ee/research/code/shannon_gilbreath_hybrid_guard_panel.cpp
// Compile g++ -O3 -std=c++20. Run ./program 401 0 3, 401 3 6, 401 6 9.
// For 397 restrict the second menu to the five winners and use 397 0 3.
#include <bits/stdc++.h>
using namespace std;
const int M=16290089,N=1<<20,K=74999,D=120;
vector<uint16_t> f(M+1); vector<int> p;
struct Key{int j; bool ref; u16string s; bool operator==(const Key& o)const{return j==o.j&&ref==o.ref&&s==o.s;}};
struct Hash{size_t operator()(Key const& k)const{uint64_t h=k.j*0x9e3779b97f4a7c15ULL+k.ref;for(uint16_t x:k.s)h=(h^x)*1099511628211ULL;return h^(h>>32);}};
using U=uint64_t;
vector<int> panel(int cut,vector<array<int,2>> gs,uint64_t budget=200000000){
 vector<int> c;for(int x=3;x<=M;x+=2)if(!f[x]||f[x]>cut)c.push_back(x);
 vector<int> E(N+1),L(N+1); vector<array<int,2>> ids;for(auto a:gs){for(int &g:a){int i=lower_bound(c.begin(),c.end(),g)-c.begin();g=i<(int)c.size()&&c[i]==g?i:-1;}ids.push_back(a);}
 for(int i=1,j=0;i<=N;i++){do{j++;}while((c[j]^p[i])&2); E[i]=j;}
 for(int i=N-1,j=L[N]=c.size()-1;i>=0;i--){do{j--;}while((c[j]^p[i])&2);L[i]=j;}
 vector<vector<int>> lat(gs.size(),vector<int>(N+1));for(int a=0;a<(int)gs.size();a++)for(int i=N-1,j=lat[a][N]=c.size()-1;i>=0;i--){do{j--;}while((j==ids[a][0]||j==ids[a][1])||((c[j]^p[i])&2));lat[a][i]=j;}
 U live=(1ULL<<gs.size())-1; unordered_map<Key,U,Hash> states;states.emplace(Key{0,false,u""},live);uint64_t count=0,merge=0,peak=1,ops=0,tot=1;int maxpre=0,flex=0;array<int,D+1> oldp{},pn{},oldref{},rn{};int rhOld=-1; vector<tuple<int,int,int>> fails;
 for(int i=1;i<=K&&live;i++){
  int len=min(i,D+1);pn[0]=((p[i]-p[i-1])/2)&1;for(int r=1;r<len;r++)pn[r]=pn[r-1]^oldp[r-1];rn[0]=(p[i]-p[i-1])/2;int rh=-1;if(rn[0]>1)rh=0;for(int r=1;r<len;r++){rn[r]=abs(rn[r-1]-oldref[r-1]);if(rn[r]>1)rh=r;}if(rn[len-1]>1)throw runtime_error("actual seed");
  vector<U> allow(L[i]-E[i]+1);for(int j=E[i];j<=L[i];j++)if(!((c[j]^p[i])&2))for(int a=0;a<(int)gs.size();a++)if((j!=ids[a][0]&&j!=ids[a][1])&&j<=lat[a][i])allow[j-E[i]]|=1ULL<<a;
  unordered_map<Key,U,Hash> next;next.reserve(states.size()*2+8);char16_t buf[D+1];
  for(auto const& [st,mask0]:states){U sm=mask0&live;if(!sm)continue;int pl=st.s.size(),hl=0,dl=0;for(int r=0;r<pl;r++){if(st.s[r]>1)hl=r+1;if(st.s[r]!=oldref[r])dl=r+1;}if(rhOld>=pl){if(st.ref)hl=rhOld+1;else dl=rhOld+1;}for(int j=max(st.j+1,E[i]);j<=L[i];j++){U mask=sm&allow[j-E[i]]&live;if(!mask)continue;++count;if(count>budget)throw runtime_error("budget exhausted");
    int a=(c[j]-c[st.j])/2;if(a>65535||((a&1)!=pn[0]))throw runtime_error("gap");int last=-1,ld=-1,r=0;
    for(;r<len;r++){++ops;buf[r]=a;if((a&1)!=pn[r])throw runtime_error("parity");if(a>1)last=r;if(a!=rn[r])ld=r;if(r>=hl&&a<=1){if(rh>r)ld=rh;break;}if(r>=dl&&a==rn[r]){if(rh>r)last=rh;break;}if(r+1<len)a=abs(a-(r<pl?st.s[r]:(st.ref?oldref[r]:oldp[r])));}
    if(last==len-1){for(int b=0;b<(int)gs.size();b++)if(mask&(1ULL<<b))fails.emplace_back(b,i,buf[last]);live&=~mask;sm&=live;continue;}
    bool mode=ld<last;int keep=min(last,ld)+1;maxpre=max(maxpre,keep); Key k{j,mode,u16string(buf,keep)};auto [it,newkey]=next.emplace(move(k),mask);if(!newkey){it->second|=mask;++merge;}
  }}
  if(next.empty()&&live)throw runtime_error("empty");states.swap(next);oldp=pn;oldref=rn;rhOld=rh;peak=max(peak,(uint64_t)states.size());tot+=states.size();
 }
 done: vector<int> safe;for(int b=0;b<(int)gs.size();b++)if(live&(1ULL<<b))safe.push_back(b);
 cout<<"cut="<<cut<<" count="<<count<<" peak="<<peak<<" merge="<<merge<<" total="<<tot<<" final="<<states.size()<<" preOps="<<ops<<" maxpre="<<maxpre<<" safe=";for(int x:safe)cout<<gs[x][0]<<"+"<<gs[x][1]<<",";cout<<" fail=";for(auto [a,b,c]:fails)cout<<gs[a][0]<<"+"<<gs[a][1]<<":"<<b<<":"<<c<<",";cout<<endl;return safe;
}
int main(int argc,char**argv){for(int q=3;q*q<=M;q+=2)if(!f[q])for(int x=q*q;x<=M;x+=2*q)if(!f[x])f[x]=q;for(int x=3;x<=M;x+=2)if(!f[x])p.push_back(x);if(p[N]!=M)throw runtime_error("tape");
 vector<int> first={779381,779497,779689,778781,779227,779299,779321,779959,780139},second={483779,483887,484103,484217,484247,484511,485077,485179,485189,485213,485227,485449,485483}; vector<array<int,2>> gs;
 int cut=argc>1?atoi(argv[1]):401;int l=argc>2?atoi(argv[2]):0,r=argc>3?atoi(argv[3]):3;
 for(int i=l;i<r;i++)for(int g:second)gs.push_back({first[i],g});panel(cut,gs);}
