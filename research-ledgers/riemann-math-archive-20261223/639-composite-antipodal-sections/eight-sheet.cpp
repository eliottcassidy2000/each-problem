#include <bits/stdc++.h>
using namespace std;using ll=long long;using word=uint16_t;const int N=13;using Box=array<word,N>;
int mod(ll x,int q){int z=x%q;return z<0?z+q:z;}ll dist(ll x,ll q){ll z=x%q;if(z<0)z+=q;return min(z,q-z);}bool good(int v,ll r,ll q){return 13*dist(v*r,q)>q;}
int K,ALL;ll nodes=0,shapes=0,leaves=0,slow=0,low=0,ties=0,ap=0;vector<pair<int,int>> T;
void add(vector<Box>&B,const vector<int>&A,int q,ll r,ll d){Box b;for(int i=0;i<N;i++){word z=0;for(int h=0;h<K;h++)if(good(A[i]+h*q,r,d))z|=1<<h;if(!z)return;b[i]=z;}B.push_back(b);}
bool eval(vector<int>V,int q){int g=0;for(int v:V)g=gcd(g,v);if(g!=1)return true;sort(V.begin(),V.end());leaves++;
 for(int d:V){bool z=true;for(int k=1;k<=12;k++)if(!binary_search(V.begin(),V.end(),d*k)){z=false;break;}if(!z)continue;ap++;int w=0;for(int y:V)if(y%d||y/d>12)w=y;assert(w);if(d==1&&w%13==0){low++;cout<<"low q="<<q<<" w="<<w<<endl;}return true;}
 slow++;int H=V.back();for(int d=81;d<=2*H;d++)for(int r=1;r<=d/2;r++)if(gcd(r,d)==1){bool z=true;for(int a:V)if(!good(a,r,d)){z=false;break;}if(z)return true;}
 for(int d=2;d<=2*H;d++)for(int r=1;r<=d/2;r++)if(gcd(r,d)==1){bool z=true;for(int a:V)if(13*dist(ll(a)*r,d)<d){z=false;break;}if(z){ties++;return true;}}
 low++;cout<<"NONAP LOW q="<<q<<" ";for(int a:V)cout<<a<<",";cout<<endl;return true;}
void rec(Box D,const vector<Box>&B,const vector<int>&active,const vector<int>&A,int q){nodes++;vector<int>keep;int best=-1,split=-1,m=100;bool change;
 do{change=false;keep.clear();best=-1;split=-1;m=100;
  for(int a:active){int cnt=0,last=-1;bool dis=false;for(int i=0;i<N;i++){auto f=B[a][i];if(!(D[i]&f)){dis=true;break;}if(D[i]&~f){cnt++;last=i;}}
   if(dis)continue;if(!cnt)return;if(cnt==1){D[last]&=~B[a][last];if(!D[last])return;change=true;continue;}keep.push_back(a);if(cnt<m){m=cnt;best=a;split=last;}}
 }while(change);
 if(best<0){int i=0;while(i<N&&__builtin_popcount(D[i])==1)i++;if(i==N){vector<int>V;for(i=0;i<N;i++)V.push_back(A[i]+q*__builtin_ctz(D[i]));eval(V,q);return;}int z=D[i];while(z){int h=__builtin_ctz(z);z&=z-1;auto E=D;E[i]=1<<h;rec(E,B,keep,A,q);}return;}
 // Branch on the chosen variable inside or outside one forbidden product box; two domains are disjoint.
 auto E=D;E[split]&=B[best][split];rec(E,B,keep,A,q);D[split]&=~B[best][split];rec(D,B,keep,A,q);
}
void shape(vector<int>A,int q,int x,bool main){shapes++;vector<Box>B;if(K==8){Box known;known.fill((1<<7)-1);B.push_back(known);}for(int d=2;d<=14;d++){Box bad;for(int i=0;i<N;i++){word s=0;for(int h=0;h<K;h++)if((A[i]+h*q)%d!=0)s|=1<<h;bad[i]=s;}bool z=true;for(auto s:bad)if(!s){z=false;break;}if(z)B.push_back(bad);}
 // exact pair probes; prefer the large determinant ones, they tend to eliminate broad boxes.
 if(main){auto eg=[&](auto&&self,int a,int b)->pair<int,int>{if(!b)return {1,0};auto [u,v]=self(self,b,a%b);return {v,u-a/b*v};};int inv=mod(eg(eg,x,q).first,q);
 for(int k=2;k<=6;k++){int l=13-k,s=1;while(k*s%13!=1)s++;for(int h1=0;h1<K;h1++)for(int h2=0;h2<K;h2++){int c=A[k]+h1*q,d=A[l]+h2*q;ll D=ll(l)*c-ll(k)*d;if(!D)continue;ll R=D>0?s:-(13-s);int J=D>0?s*(q-1)/13:(s*(q-1)/13+1);int j0=mod(ll(J)*inv,q);add(B,A,q,ll(j0)*(c+d)+R,ll(q)*(c+d));}}}
 // A universal forbidden box ends immediately. Otherwise add a small fixed bank, then the remainder.
 Box D;D.fill(ALL);for(auto b:B)if(b==D)return;
 for(auto [r,d]:T){add(B,A,q,r,d);if(!B.empty()&&B.back()==D)return;}
 sort(B.begin(),B.end());B.erase(unique(B.begin(),B.end()),B.end());
 vector<int>active(B.size());iota(active.begin(),active.end(),0);rec(D,B,active,A,q);
}
int main(int argc,char**argv){K=atoi(argv[1]);ALL=(1<<K)-1;int a=atoi(argv[2]),b=atoi(argv[3]);for(int d=2;d<=80;d++)for(int r=1;r<=d/2;r++)if(gcd(r,d)==1)T.push_back({r,d});for(int v=a;v<=b;v++){int q=13*v+1;set<vector<int>>seen;vector<vector<int>>bad(12);
 if(q<=378)for(int L=6;L<=11;L++){vector<int>J;for(int r=1;r<=q/2;r++){bool z=true;for(int k=1;k<=L;k++)if(!good(k,r,q)){z=false;break;}if(z)J.push_back(r);}for(int u=1;u<=q/2;u++){bool z=false;for(int r:J)if(good(u,r,q)){z=true;break;}if(!z)bad[L].push_back(u);}}
 for(int x=1;x<q;x++)if(gcd(x,q)==1){if(q>378){for(int e:{-1,1}){vector<int>A={x,q-x};for(int k=2;k<=11;k++)A.push_back(mod(ll(k)*x,q));A.push_back(mod(ll(e)*12*x,q));auto C=A;sort(C.begin(),C.end());if(seen.insert(C).second)shape(A,q,x,true);}}else for(int j=0;j<=12;j++){vector<int>C;for(int k=1;k<=12;k++)C.push_back(mod(ll(x)*(k-(k>j?13:0)),q));vector<int>W;if(j==12)W={q-x};else if(j==0)W={x};else for(int u:bad[max(j,12-j)])for(int s:{-1,1})W.push_back(mod(ll(s)*u*x,q));for(int w:W){auto A=C;A.push_back(w);sort(A.begin(),A.end());if(unique(A.begin(),A.end())==A.end()&&seen.insert(A).second)shape(A,q,x,false);}}}
 if(true)cout<<"K "<<K<<" v "<<v<<" shapes "<<shapes<<" nodes "<<nodes<<" leaves "<<leaves<<" ap "<<ap<<" slow "<<slow<<" ties "<<ties<<" low "<<low<<endl;}}
