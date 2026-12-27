#include<bits/stdc++.h>
using namespace std;using L=long long;using I=__int128_t;
struct Q{L n,d;Q(L a=0,L b=1):n(a),d(b){assert(d>0);}};
bool operator<(Q a,Q b){return(I)a.n*b.d<(I)b.n*a.d;}
Q operator-(Q a,Q b){return Q(a.n*b.d-b.n*a.d,a.d*b.d);}
using V=vector<pair<Q,Q>>;
V add(const V& G,int a){V out;for(auto[l,r]:G)for(L k=(I)l.n*a/l.d;k<=(I)r.n*a/r.d;k++){Q c=max(l,Q(14*k+1,14*a)),d=min(r,Q(14*k+13,14*a));if(c<d)out.push_back({c,d});}return out;}
L ceilfrac(L a,L b){return a<=0?a/b:(a+b-1)/b;}L floorfrac(L a,L b){return a>=0?a/b:(a-b+1)/b;}
int nd(int x,int m){x%=m;return min(x,m-x);}
int main(){vector<V>C;vector<int>maskv;for(int mask=1;mask<1<<12;mask++)if(__builtin_popcount(mask)==8){V G{{Q(0),Q(1,2)}};for(int i=1;i<=12;i++)if(mask>>(i-1)&1)G=add(G,i);C.push_back(G);maskv.push_back(mask);}

long long cases=0,checks=0,bad=0,skip=0;for(int k=150;k<=1975;k++){
 vector<vector<pair<int,int>>> ranges;int mincount=k;
 for(auto&G:C){vector<pair<int,int>> R;int cnt=0;for(auto[l,r]:G){L a=max(0LL,ceilfrac(14*k*l.n-l.d,14*l.d)),b=min((L)k-1,floorfrac(14*k*r.n-13*r.d,14*r.d));if(a<=b){R.push_back({(int)a,(int)b});cnt+=b-a+1;}}
  mincount=min(mincount,cnt);ranges.push_back(R);}
 for(int p=1;p<=k/50;p++)for(int q=p+1;p+q<=k/50;q++){cases++;vector<int>S(k+1);for(int j=0;j<k;j++){int a=nd(p*(2*j+1),2*k),b=nd(q*(2*j+1),2*k);bool weak=(8925*min(a,b)<=2678*2*k && 8925*(a+b)>=6247*2*k);S[j+1]=S[j]+!weak;}
 if(k-S[k]<mincount){skip++;continue;}
 for(int i=0;i<(int)C.size();i++){checks++;bool ok=false;for(auto[a,b]:ranges[i])if(S[b+1]>S[a]){ok=true;break;}if(!ok){bad++;cout<<"BAD "<<k<<" "<<p<<" "<<q<<" "<<maskv[i]<<"\n";}}
 }}
cout<<"cases "<<cases<<" count closed "<<skip<<" core checks "<<checks<<" bad "<<bad<<"\n";assert(bad==0);}
