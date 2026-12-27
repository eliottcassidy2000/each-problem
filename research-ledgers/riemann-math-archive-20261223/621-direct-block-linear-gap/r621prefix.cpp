#include <bits/stdc++.h>
using namespace std;using L=long long;using I=__int128_t;
struct Q{L n,d;Q(L a=0,L b=1):n(a),d(b){assert(d>0);} };
bool operator<(Q a,Q b){return(I)a.n*b.d<(I)b.n*a.d;}
Q operator-(Q a,Q b){return Q(a.n*b.d-b.n*a.d,a.d*b.d);}
using V=vector<pair<Q,Q>>;
V add(const V& G,L a){V out;out.reserve(G.size()*2);for(auto [l,r]:G){for(L k=(I)l.n*a/l.d;k<=(I)r.n*a/r.d;k++){Q c=max(l,Q(14*k+1,14*a)),d=min(r,Q(14*k+13,14*a));if(c<d)out.push_back({c,d});}}return out;}
int r;vector<L>N,M;vector<int>P,E;L bad=0,dead=0; Q Z[3]={Q(100),Q(100),Q(100)};
L cutoff(const V&G,int k){Q x;for(auto[l,h]:G)x=max(x,h-l);assert(x.n>0);return (I)6*k*x.d/((I)7*(7-k)*x.n);}
void rec(const V&G,int last,int k){
 if(k<=2)return;
 int d=r-k;L H=cutoff(G,k);M[d]=max(M[d],H);
 for(int v=last+1;v<=H;v++){
  N[d]++;auto F=add(G,v);E.push_back(v);
  if(F.empty()){if(k==1)bad++;else dead++;cerr<<(k==1?"BAD":"DEAD")<<" ";for(int x:P)cerr<<x<<",";for(int x:E)cerr<<x<<",";cerr<<endl;}
  else {Q L0;for(auto [l,h]:F)L0=max(L0,h-l);Q z(L0.n*v,L0.d);if(z<Z[d])Z[d]=z;rec(F,v,k-1);}
  E.pop_back();
 }
}
int main(int argc,char**argv){r=atoi(argv[1]);int a=atoi(argv[2]),b=atoi(argv[3]);N.resize(r);M.resize(r);int idx=0;for(int mask=1;mask<(1<<12);mask++)if(__builtin_popcount(mask)==13-r){
 if(idx>=a&&idx<b){P.clear();V G{{Q(0),Q(1,2)}};for(int i=0;i<12;i++)if(mask>>i&1){P.push_back(i+1);G=add(G,i+1);}rec(G,12,r);}
 idx++;if(idx%10==0&&idx>a&&idx<=b){cout<<r<<" "<<idx<<" counts ";for(auto x:N)cout<<x<<" ";cout<<"max ";for(auto x:M)cout<<x<<" ";cout<<bad<<" "<<dead<<endl;}
 }for(int j=0;j<3;j++)cout<<"min "<<j+1<<" "<<Z[j].n<<"/"<<Z[j].d<<"\n";cout<<"END "<<r<<" "<<a<<" "<<b<<" counts ";for(auto x:N)cout<<x<<" ";cout<<"max ";for(auto x:M)cout<<x<<" ";cout<<"bad "<<bad<<" dead "<<dead<<endl;}
