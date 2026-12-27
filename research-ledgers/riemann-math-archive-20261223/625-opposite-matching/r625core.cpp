#include<bits/stdc++.h>
using namespace std;using L=long long;using I=__int128_t;using U=uint64_t;
struct Q{L n,d;Q(L a=0,L b=1):n(a),d(b){assert(d>0);}};
bool operator<(Q a,Q b){return(I)a.n*b.d<(I)b.n*a.d;}
using V=vector<pair<Q,Q>>;
V add(const V& G,int a){V out;for(auto[l,r]:G)for(L k=(I)l.n*a/l.d;k<=(I)r.n*a/r.d;k++){Q c=max(l,Q(14*k+1,14*a)),d=min(r,Q(14*k+13,14*a));if(c<d)out.push_back({c,d});}return out;}
L ceilfrac(L a,L b){return a<=0?a/b:(a+b-1)/b;}L floorfrac(L a,L b){return a>=0?a/b:(a-b+1)/b;}
int nd(int x,int m){x%=m;return min(x,m-x);}
int main(){vector<V>C;vector<int>maskv;for(int mask=1;mask<1<<12;mask++)if(__builtin_popcount(mask)==8){V G{{Q(0),Q(1,2)}};for(int i=1;i<=12;i++)if(mask>>(i-1)&1)G=add(G,i);C.push_back(G);maskv.push_back(mask);}
long long cases=0,skip=0,checks=0,bad=0;
for(int k=400;k<=3747;k++){
 int n=k/2,W=(n+63)/64,dmax=k/100;
 vector<vector<U>> H(dmax+1,vector<U>(W)),A(495,vector<U>(W));
 int mincnt=n;
 for(int d=1;d<=dmax;d++)for(int j=0;j<n;j++)if(2525*nd(d*(2*j+1),2*k)>=1046*2*k)H[d][j>>6]|=U(1)<<(j%64);
 for(int i=0;i<495;i++){for(auto[l,r]:C[i]){L a=max(0LL,ceilfrac(14*k*l.n-l.d,14*l.d)),b=min((L)n-1,floorfrac(14*k*r.n-13*r.d,14*r.d));for(int j=a;j<=b;j++)A[i][j>>6]|=U(1)<<(j%64);}int cnt=0;for(auto w:A[i])cnt+=__builtin_popcountll(w);mincnt=min(mincnt,cnt);}
 vector<U>Z(W);
 for(int c=3;c<=dmax;c++)for(int a=1;a<c;a++)for(int b=a+1;b<c;b++)if(a+b!=c){cases++;int cnt=0;for(int i=0;i<W;i++){Z[i]=(H[a][i]&H[c-b][i])|(H[b][i]&H[c-a][i])|(H[c][i]&H[b-a][i]);cnt+=__builtin_popcountll(Z[i]);}
 if(cnt<mincnt){skip++;continue;}
 for(int i=0;i<495;i++){checks++;bool ok=false;for(int w=0;w<W;w++)if(A[i][w]&~Z[w]){ok=true;break;}if(!ok){bad++;cout<<"BAD "<<k<<" "<<a<<" "<<b<<" "<<c<<" "<<maskv[i]<<"\n";}}
 }
 if(k%500==0)cerr<<k<<" cases "<<cases<<" remaining "<<cases-skip<<" bad "<<bad<<endl;
}
cout<<"cases "<<cases<<" count closed "<<skip<<" core checks "<<checks<<" bad "<<bad<<endl;assert(bad==0 && cases==6589608 && skip==cases);}
