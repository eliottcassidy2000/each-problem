#include <bits/stdc++.h>
using namespace std; using U=__uint128_t; using B=uint64_t;
struct Map {
 int es[24][24], ed=0; vector<pair<int,int>> edges; vector<array<int,3>> faces;
 vector<pair<int,int>> adj[24]; int deg[24]{}; U bas[84]{}, hom[84]{}; int piv[6],npi=0;
 unsigned sig[84]{}; unsigned all=0; B seen=0; uint64_t checked=0,zeroAt=0; U witness=0;
 U red(U z,U *b){for(int i=83;i>=0;--i) if((z>>i&1)&&b[i]) z^=b[i];return z;}
 void add(U z,U*b){z=red(z,b);if(z)for(int i=83;i>=0;--i)if(z>>i&1){b[i]=z;return;}}
 void setup(){
  memset(es,-1,sizeof(es)); int ec[84]{};
  for(auto f:faces){U bits=0;for(int j=0;j<3;++j){int a=f[j],b=f[(j+1)%3]; if(a>b)swap(a,b);if(a==b||a<0||b>=24)abort();
   int i=es[a][b];if(i<0){i=ed++;es[a][b]=es[b][a]=i;edges.push_back({a,b});adj[a].push_back({b,i});adj[b].push_back({a,i});deg[a]++;deg[b]++;}
   ec[i]++;bits^=U(1)<<i;}add(bits,bas);
  }
  if(ed!=84||count_if(bas,bas+84,[](U x){return x!=0;})!=55)abort();
  for(int i=0;i<24;i++)if(deg[i]!=7)abort();
  for(int i=0;i<84;i++)if(ec[i]!=2)abort();
  // Tree path from vertex 0; fundamental cycles generate all cycle residuals.
  U path[24]{};int vis=1;vector<int> queue{0};
  for(size_t k=0;k<queue.size();k++){int a=queue[k];for(auto [b,i]:adj[a])if(!(vis>>b&1)){vis|=1<<b;queue.push_back(b);path[b]=path[a]^(U(1)<<i);}}
  if(vis!=(1<<24)-1)abort();
  for(int i=0;i<84;i++){auto [a,b]=edges[i];add(red(path[a]^path[b]^(U(1)<<i),bas),hom);}
  for(int i=0;i<84;i++)if(hom[i]){if(npi>=6)abort();piv[npi++]=i;}
  if(npi!=6)abort();
  for(int i=0;i<84;i++){U z=red(U(1)<<i,bas);for(int j=0;j<6;j++)if(z>>piv[j]&1)sig[i]|=1u<<j;all^=sig[i];}
 }
 bool dfs(unsigned rem,unsigned z,U path){
  if(!rem){checked++;seen |= B(1)<<z;if(z==0&&!zeroAt){zeroAt=checked;witness=path;}return seen==~B(0);}
  int v=-1,best=8;unsigned s=rem;while(s){int a=__builtin_ctz(s);s&=s-1;int c=0;for(auto [b,i]:adj[a]) c+=(rem>>b)&1;if(c<best){v=a;best=c;if(c<=1)break;}}
  if(!best)return false;
  for(auto [b,i]:adj[v])if(rem>>b&1){if(dfs(rem^(1u<<v)^(1u<<b),z^sig[i],path|(U(1)<<i)))return true;}
  return false;
 }
};
int main(){ios::sync_with_stdio(false);cin.tie(nullptr);int id,n=0,missing=0;uint64_t total=0,maxc=0;int maxid=0;while(cin>>id){Map M;M.faces.resize(56);for(auto &f:M.faces)for(int &a:f)cin>>a;M.setup();M.dfs((1u<<24)-1,M.all,0);n++;total+=M.checked;if(M.checked>maxc){maxc=M.checked;maxid=id;}
 int classes=__builtin_popcountll(M.seen);if(classes!=64){missing++;cerr<<"MISSING "<<id<<" classes="<<classes<<" checked="<<M.checked<<" zeroAt="<<M.zeroAt<<"\n";}
 cout<<id<<" "<<classes<<" "<<M.checked<<" "<<M.zeroAt<<" ";for(int i=0;i<84;i++)if(M.witness>>i&1)cout<<M.edges[i].first+1<<","<<M.edges[i].second+1<<";";cout<<"\n";
 if(n%1000==0)cerr<<"progress "<<n<<" total "<<total<<" missing "<<missing<<" max "<<maxc<<" at "<<maxid<<"\n";
 }cerr<<"DONE n="<<n<<" total="<<total<<" missing="<<missing<<" max="<<maxc<<" at "<<maxid<<"\n";
}
