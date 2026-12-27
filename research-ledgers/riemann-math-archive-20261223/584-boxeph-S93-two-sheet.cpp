#include <bits/stdc++.h>
using namespace std;using ll=long long;const int N=13,K=8192;using B=bitset<K>;B one[N],all;int M[10000];
int mod(ll x,int q){int z=x%q;return z<0?z+q:z;}ll dist(ll x,ll q){ll z=x%q;if(z<0)z+=q;return min(z,q-z);}bool good(int v,ll r,ll q){return 13*dist(v*r,q)>q;}
struct Stats{ll shapes=0,cover=0,ap=0,slow=0,low=0,ties=0;};
void cut(B &alive,const vector<int>&A,int q,ll r,ll d){if(!alive.any())return;B mask=all;for(int i=0;i<N;i++){bool l=good(A[i],r,d),h=good(A[i]+q,r,d);if(!l&&!h)return;if(l!=h)mask&=l?~one[i]:one[i];}alive&=~mask;}
void shape(vector<int>A,int q,int x,int e,Stats &S,bool ismain){S.shapes++;B alive=all;
 // Covering constraints are bitwise clauses. Each modulus must divide a selected physical lift.
 for(int z=2;z<=14;z++){B ok;for(int i=0;i<N;i++){bool l=A[i]%z==0,h=(A[i]+q)%z==0;if(l&&h){ok=all;break;}if(l)ok|=~one[i];if(h)ok|=one[i];}alive&=ok;if(!alive.any())return;}
 S.cover+=alive.count();
 // Before any expensive general search, use exact active-pair displacement probes.
 if(ismain)for(int k=2;k<=6&&alive.any();k++){int l=13-k,s=1;while(k*s%13!=1)s++;int i=k,j=l;for(int h1=0;h1<2;h1++)for(int h2=0;h2<2;h2++){int c=A[i]+h1*q,d=A[j]+h2*q;ll D=ll(l)*c-ll(k)*d;if(!D)continue;ll R=D>0?s:-(13-s);int J=D>0?s*(q-1)/13:(s*(q-1)/13+1);int inv=1; // x is a unit; use extended Euclid for grid residue.
 // precomputed inverse via Euclid below; simple search only for small q? use extended gcd.
 auto eg=[&](auto&& self,int a,int b)->pair<int,int>{if(!b)return {1,0};auto [u,v]=self(self,b,a%b);return {v,u-a/b*v};};inv=mod(eg(eg,x,q).first,q);int j0=mod(ll(J)*inv,q);
 cut(alive,A,q,ll(j0)*(c+d)+R,ll(q)*(c+d));}}
 // Safe fixed denominator bank (small first), applied to all remaining binary lift words jointly.
 for(int d=2;d<=80&&alive.any();d++)for(int r=1;r<=d/2&&alive.any();r++)if(gcd(r,d)==1)cut(alive,A,q,r,d);
 if(!alive.any())return;
 for(int b=0;b<K;b++)if(alive[b]){vector<int>V;int g=0;for(int i=0;i<N;i++){int v=A[i]+((b>>i&1)?q:0);V.push_back(v);g=gcd(g,v);}if(g!=1)continue;sort(V.begin(),V.end());bool body=false;for(int d:V){bool ok=true;for(int k=1;k<=12;k++)if(!binary_search(V.begin(),V.end(),d*k)){ok=false;break;}if(ok){body=true;S.ap++;int w=0;for(int v:V)if(v%d||v/d>12)w=v;assert(w);if(d==1&&w%13==0){S.low++;cout<<"low q="<<q<<" w="<<w<<endl;}break;}}
 if(body)continue;S.slow++;bool ok=false;int H=V.back();for(int d=81;d<=2*H&&!ok;d++)for(int r=1;r<=d/2&&!ok;r++)if(gcd(r,d)==1){bool z=true;for(int a:V)if(!good(a,r,d)){z=false;break;}if(z)ok=true;}
 if(!ok){bool closed=false;for(int d=2;d<=2*H&&!closed;d++)for(int r=1;r<=d/2&&!closed;r++)if(gcd(r,d)==1){bool z=true;for(int a:V)if(13*dist(ll(a)*r,d)<d){z=false;break;}if(z)closed=true;}if(closed){S.ties++;continue;}S.low++;cout<<"NONAP LOW q="<<q<<" ";for(int a:V)cout<<a<<",";cout<<endl;}}
}
int main(int argc,char**argv){for(int b=0;b<K;b++){all[b]=1;for(int i=0;i<N;i++)if(b>>i&1)one[i][b]=1;}int start=atoi(argv[1]),maxv=atoi(argv[2]);Stats S;for(int v=start;v<=maxv;v++){int q=13*v+1;set<vector<int>> seen;vector<vector<int>> bad(12);
 if(q<=378)for(int L=6;L<=11;L++){vector<int>J;for(int r=1;r<=q/2;r++){bool z=true;for(int k=1;k<=L;k++)if(!good(k,r,q)){z=false;break;}if(z)J.push_back(r);}for(int u=1;u<=q/2;u++){bool z=false;for(int r:J)if(good(u,r,q)){z=true;break;}if(!z)bad[L].push_back(u);}}
 for(int x=1;x<q;x++)if(gcd(x,q)==1){if(q>378){for(int e:{-1,1}){vector<int>A={x,q-x};for(int k=2;k<=11;k++)A.push_back(mod(ll(k)*x,q));A.push_back(mod(ll(e)*12*x,q));auto C=A;sort(C.begin(),C.end());if(seen.insert(C).second)shape(A,q,x,e,S,true);}}
 else for(int j=0;j<=12;j++){vector<int>C;for(int k=1;k<=12;k++)C.push_back(mod(ll(x)*(k-(k>j?13:0)),q));vector<int>W;if(j==12)W={q-x};else if(j==0)W={x};else for(int u:bad[max(j,12-j)])for(int s:{-1,1})W.push_back(mod(ll(s)*u*x,q));for(int w:W){auto A=C;A.push_back(w);sort(A.begin(),A.end());if(unique(A.begin(),A.end())==A.end()&&seen.insert(A).second)shape(A,q,x,0,S,false);}}}
 if(v%10==0||v==maxv)cout<<"v "<<v<<" shapes "<<S.shapes<<" covering "<<S.cover<<" bodies "<<S.ap<<" slow "<<S.slow<<" ties "<<S.ties<<" low "<<S.low<<endl;}}
