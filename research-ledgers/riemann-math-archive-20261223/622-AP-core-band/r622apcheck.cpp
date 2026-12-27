#include<bits/stdc++.h>
using namespace std;using L=long long;using I=__int128_t;
struct Q{L n,d;Q(L a=0,L b=1):n(a),d(b){assert(d>0);}};
bool operator<(Q a,Q b){return(I)a.n*b.d<(I)b.n*a.d;}
Q operator-(Q a,Q b){return Q(a.n*b.d-b.n*a.d,a.d*b.d);}
using V=vector<pair<Q,Q>>;
V add(const V& G,int a){V out;for(auto[l,r]:G)for(L k=(I)l.n*a/l.d;k<=(I)r.n*a/r.d;k++){Q c=max(l,Q(14*k+1,14*a)),d=min(r,Q(14*k+13,14*a));if(c<d)out.push_back({c,d});}return out;}
bool longgap(V G,int k,int d){for(int i=0;i<4;i++)G=add(G,k+i*d);for(auto[l,r]:G)if(Q(1,7*(k+3*d))<r-l)return true;return false;}
int main(){V G{{Q(0),Q(1,2)}};for(int v=1;v<=12;v++)G=add(G,v);
vector<V> C;vector<int>M;for(int mask=1;mask<1<<12;mask++)if(__builtin_popcount(mask)==8){V H{{Q(0),Q(1,2)}};int h=0;for(int i=1;i<=12;i++)if(mask>>(i-1)&1){H=add(H,i);h=i;}C.push_back(H);M.push_back(mask);}
int k,d,N=0,univ=0,bad=0,checks=0,maxbad=0,legal=0;while(cin>>k>>d){N++;if(longgap(G,k,d)){univ++;continue;}for(int i=0;i<(int)C.size();i++){checks++;if(!longgap(C[i],k,d)){bad++;maxbad=max(maxbad,k);int h=32-__builtin_clz(M[i]);if(k>13*h)legal++;cout<<"BAD "<<M[i]<<" "<<k<<" "<<d<<"\n";}}}
cout<<"cases "<<N<<" universal "<<univ<<" remaining "<<N-univ<<" card checks "<<checks<<" bad "<<bad<<" maxbad "<<maxbad<<" legal "<<legal<<"\n";assert(N==9713 && univ==9509 && bad==183 && maxbad==26 && legal==0);}
