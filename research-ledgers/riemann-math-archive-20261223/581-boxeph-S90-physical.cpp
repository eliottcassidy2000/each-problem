#include <bits/stdc++.h>
using namespace std; using ll=long long;
int mod(ll x,int q){int r=x%q;return r<0?r+q:r;}
int dist(ll x,int q){int r=mod(x,q);return min(r,q-r);}
int imask(int w){int m=0;for(int j=2;j<=14;j++)if(w%j==0)m|=1<<j;return m;}
const int ALL=(1<<15)-4;
bool strict(int v,int r,int q){return 13*dist(ll(v)*r,q)>q;}
int main(int argc,char**argv){int mmax=atoi(argv[1]);vector<pair<int,int>> time;for(int q=2;q<=80;q++)for(int r=1;r<=q/2;r++)if(gcd(r,q)==1)time.push_back({r,q});
 for(int m=1;m<=mmax;m++){int q=182*m+1;ll cores=0,trials=0,slow=0,hits=0,ap=0,tie=0;set<vector<int>>seen;
  for(int x=1;x<q;x++)if(gcd(x,q)==1)for(int j=0;j<=12;j++){
   if(m>1&&j!=0&&j!=1&&j!=11&&j!=12)continue;
   vector<int>C;int bits=0;for(int k=1;k<=12;k++){int y=mod(ll(x)*(k-(k>j?13:0)),q);assert(y);C.push_back(y);bits|=imask(y);}sort(C.begin(),C.end());assert(unique(C.begin(),C.end())==C.end());
   if(!seen.insert(C).second)continue;cores++;
   int step=1;for(int z=2;z<=14;z++)if(!(bits>>z&1))step=lcm(step,z);
   vector<pair<int,int>>good;for(auto [r,d]:time){bool ok=true;for(int c:C)if(!strict(c,r,d)){ok=false;break;}if(ok)good.push_back({r,d});}
   vector<int>ws;if(m>1&&(j==1||j==11)){for(int s:{-12,12}){int w=mod(ll(x)*s,q);if(w%step==0)ws.push_back(w);}}else for(int w=step;w<q;w+=step)ws.push_back(w);
   for(int w:ws){if(binary_search(C.begin(),C.end(),w))continue;int g=w;for(int c:C)g=gcd(g,c);if(g!=1)continue;trials++;
    vector<int>V=C; V.push_back(w); sort(V.begin(),V.end());
    bool apbody=false; for(int d:V){bool yes=true;for(int k=1;k<=12;k++)if(!binary_search(V.begin(),V.end(),d*k)){yes=false;break;}if(!yes)continue;apbody=true;ap++; int out=0; for(int y:V)if(y%d||y/d>12)out=y;assert(out);if(d==1&&out%13==0){hits++;cout<<"low q="<<q<<" w="<<out<<endl;}break;}
    if(apbody)continue;
    bool ok=false;for(auto [r,d]:good)if(strict(w,r,d)){ok=true;break;}if(ok)continue;slow++;
    int H=max(C.back(),w);for(int d=81;d<=2*H&&!ok;d++)for(int r=1;r<=d/2&&!ok;r++)if(gcd(r,d)==1&&strict(w,r,d)){bool z=true;for(int c:C)if(!strict(c,r,d)){z=false;break;}if(z)ok=true;}
    if(!ok){bool closed=false;for(int d=2;d<=2*H&&!closed;d++)for(int r=1;r<=d/2&&!closed;r++)if(gcd(r,d)==1){bool z=true;for(int c:V)if(13*dist(ll(c)*r,d)<d){z=false;break;}if(z)closed=true;} if(closed){tie++;continue;}hits++;cout<<"nonAP low q="<<q<<" j="<<j<<" x="<<x<<" C=";for(int c:C)cout<<c<<",";cout<<" w="<<w<<endl;}
   }
  }
  cout<<"q "<<q<<" cores "<<cores<<" trials "<<trials<<" slow "<<slow<<" ap "<<ap<<" ties "<<tie<<" hits "<<hits<<endl;
 }
}
