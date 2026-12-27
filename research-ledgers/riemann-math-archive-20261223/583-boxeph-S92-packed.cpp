#include <bits/stdc++.h>
using namespace std;using ll=long long;
int mod(ll x,int q){int z=x%q;return z<0?z+q:z;}
int dist(ll x,int q){int z=mod(x,q);return min(z,q-z);}
bool good(int v,int r,int q){return 13*dist(ll(v)*r,q)>q;}
const int ALL=(1<<15)-4;
int main(){vector<pair<int,int>> T;for(int q=2;q<=80;q++)for(int r=1;r<=q/2;r++)if(gcd(q,r)==1)T.push_back({r,q});ll ct=0,pr=0,ap=0,slow=0,low=0,ties=0;vector<int>msk(3121);for(int v=1;v<=3120;v++)for(int q=2;q<=14;q++)if(v%q==0)msk[v]|=1<<q;
 for(int v=1;v<=239;v++){int q=13*v+1;set<vector<int>> seen; vector<vector<int>> bad(12);
  if(q<=378)for(int L=6;L<=11;L++){vector<int>J;for(int r=1;r<=q/2;r++){bool z=true;for(int k=1;k<=L;k++)if(!good(k,r,q)){z=false;break;}if(z)J.push_back(r);}for(int u=1;u<=q/2;u++){bool z=false;for(int r:J)if(good(u,r,q)){z=true;break;}if(!z)bad[L].push_back(u);}}
  for(int x=1;x<q;x++)if(gcd(x,q)==1){
   if(q>378){for(int e:{-1,1}){vector<int>A={x,q-x};for(int k=2;k<=11;k++)A.push_back(mod(ll(k)*x,q));A.push_back(mod(ll(e)*12*x,q));sort(A.begin(),A.end());assert(unique(A.begin(),A.end())==A.end());seen.insert(A);}}
   else for(int j=0;j<=12;j++){vector<int>C;for(int k=1;k<=12;k++)C.push_back(mod(ll(x)*(k-(k>j?13:0)),q));vector<int>W;if(j==12)W={q-x};else if(j==0)W={x};else for(int u:bad[max(j,12-j)])for(int s:{-1,1})W.push_back(mod(ll(s)*u*x,q));for(int w:W){auto A=C;A.push_back(w);sort(A.begin(),A.end());if(unique(A.begin(),A.end())==A.end())seen.insert(A);}}
  }
  ll hits=0;ct+=seen.size();for(auto &A:seen){int bits=0,g=0;for(int i:A){bits|=msk[i];g=gcd(g,i);}if(bits!=ALL||g!=1)continue;pr++;
   bool body=false; for(int d:A){bool z=true;for(int k=1;k<=12;k++)if(!binary_search(A.begin(),A.end(),d*k)){z=false;break;}if(!z)continue;body=true;ap++;int w=0;for(int y:A)if(y%d||y/d>12)w=y;assert(w);if(d==1&&w%13==0){low++;hits++;assert(w%182==0);cout<<"low q="<<q<<" w="<<w<<endl;}break;}
   if(body)continue;
   bool ok=false;for(auto [r,d]:T){bool z=true;for(int a:A)if(!good(a,r,d)){z=false;break;}if(z){ok=true;break;}}if(ok)continue;slow++;
   int H=A.back();for(int d=81;d<=2*H&&!ok;d++)for(int r=1;r<=d/2&&!ok;r++)if(gcd(r,d)==1){bool z=true;for(int a:A)if(!good(a,r,d)){z=false;break;}if(z)ok=true;}
   if(!ok){bool closed=false;for(int d=2;d<=2*H&&!closed;d++)for(int r=1;r<=d/2&&!closed;r++)if(gcd(r,d)==1){bool z=true;for(int a:A)if(13*dist(ll(a)*r,d)<d){z=false;break;}if(z)closed=true;}
    if(closed){ties++;continue;}cout<<"NONAP LOW q="<<q<<" ";for(int a:A)cout<<a<<",";cout<<endl;low++;hits++;
   }
  }
  if(v%20==0)cout<<"v "<<v<<" distinct "<<ct<<" primitive_cover "<<pr<<" bodies "<<ap<<" slow "<<slow<<" ties "<<ties<<" low "<<low<<endl;
 }
 cout<<"FINAL distinct "<<ct<<" primitive_cover "<<pr<<" bodies "<<ap<<" slow "<<slow<<" ties "<<ties<<" low "<<low<<endl;
}
