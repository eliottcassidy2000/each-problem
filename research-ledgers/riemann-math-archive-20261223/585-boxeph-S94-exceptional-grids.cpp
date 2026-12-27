#include <bits/stdc++.h>
using namespace std;using ll=long long;using word=uint16_t;const int N=13;using Box=array<word,N>;using Options=array<vector<int>,N>;
int mod(ll x,int q){int z=x%q;return z<0?z+q:z;}ll dist(ll x,ll q){ll z=x%q;if(z<0)z+=q;return min(z,q-z);}bool good(int v,ll r,ll q){return 13*dist(v*r,q)>q;}
int K;ll nodes=0,shapes=0,leaves=0,slow=0,low=0,ties=0,ap=0;vector<pair<int,int>>T;
void add(vector<Box>&B,const Options&A,ll r,ll d){Box b;for(int i=0;i<N;i++){word z=0;for(int h=0;h<(int)A[i].size();h++)if(good(A[i][h],r,d))z|=1<<h;if(!z)return;b[i]=z;}B.push_back(b);}
void eval(vector<int>V,int q){for(auto &v:V)v=abs(v);int g=0;for(int v:V)g=gcd(g,v);if(g!=1)return;sort(V.begin(),V.end());leaves++;
 for(int d:V){bool z=true;for(int k=1;k<=12;k++)if(!binary_search(V.begin(),V.end(),d*k)){z=false;break;}if(!z)continue;ap++;int w=0;for(int y:V)if(y%d||y/d>12)w=y;assert(w);if(d==1&&w%13==0){low++;cout<<"low q="<<q<<" w="<<w<<endl;}return;}
 slow++;int H=V.back();for(int d=81;d<=2*H;d++)for(int r=1;r<=d/2;r++)if(gcd(r,d)==1){bool z=true;for(int a:V)if(!good(a,r,d)){z=false;break;}if(z)return;}
 for(int d=2;d<=2*H;d++)for(int r=1;r<=d/2;r++)if(gcd(r,d)==1){bool z=true;for(int a:V)if(13*dist(ll(a)*r,d)<d){z=false;break;}if(z){ties++;return;}}
 low++;cout<<"NONAP LOW q="<<q<<" ";for(int a:V)cout<<a<<",";cout<<endl;}
void rec(Box D,const vector<Box>&B,const vector<int>&active,const Options&A,int q){nodes++;vector<int>keep;int best=-1,split=-1,m=100;bool change;do{change=false;keep.clear();best=-1;split=-1;m=100;for(int a:active){int cnt=0,last=-1;bool dis=false;for(int i=0;i<N;i++){auto f=B[a][i];if(!(D[i]&f)){dis=true;break;}if(D[i]&~f){cnt++;last=i;}}if(dis)continue;if(!cnt)return;if(cnt==1){D[last]&=~B[a][last];if(!D[last])return;change=true;continue;}keep.push_back(a);if(cnt<m){m=cnt;best=a;split=last;}}}while(change);
 if(best<0){int i=0;while(i<N&&__builtin_popcount(D[i])==1)i++;if(i==N){vector<int>V;for(i=0;i<N;i++)V.push_back(A[i][__builtin_ctz(D[i])]);eval(V,q);return;}int z=D[i];while(z){int h=__builtin_ctz(z);z&=z-1;auto E=D;E[i]=1<<h;rec(E,B,keep,A,q);}return;}auto E=D;E[split]&=B[best][split];rec(E,B,keep,A,q);D[split]&=~B[best][split];rec(D,B,keep,A,q);}
void shape(int q,int x,int U,int W){shapes++;Options A;for(int h=0;h<K;h++){A[0].push_back(x+h*q);A[1].push_back(-(q-x+h*q));}for(int k=2;k<=12;k++){int label=k<=10?k:k==11?U:W;int v=mod(ll(label)*x,q);for(int h=0;h<K;h++){A[k].push_back(v+h*q);if(2*v!=q)A[k].push_back(-(q-v+h*q));}}
 Box full;for(int i=0;i<N;i++)full[i]=(1<<A[i].size())-1;vector<Box>B;
 for(int i=0;i<N;i++)for(int j=i+1;j<N;j++)for(int a=0;a<(int)A[i].size();a++)for(int b=0;b<(int)A[j].size();b++)if(abs(A[i][a])==abs(A[j][b])){Box z=full;z[i]=1<<a;z[j]=1<<b;B.push_back(z);}
 for(int d=2;d<=14;d++){Box bad;bool z=true;for(int i=0;i<N;i++){word s=0;for(int h=0;h<(int)A[i].size();h++)if(A[i][h]%d!=0)s|=1<<h;bad[i]=s;if(!s)z=false;}if(z){if(bad==full)return;B.push_back(bad);}}
 auto eg=[&](auto&&self,int a,int b)->pair<int,int>{if(!b)return {1,0};auto [u,v]=self(self,b,a%b);return {v,u-a/b*v};};int inv=mod(eg(eg,x,q).first,q);
 for(int k=3;k<=6;k++){int l=13-k,s=1;while(k*s%13!=1)s++;for(int c:A[k])for(int d:A[l]){ll num,den;int J;
  if((c>0)==(d>0)){ll D=ll(l)*c-ll(k)*d,P=c+d;if(!D)continue;int R=(D>0)==(P>0)?s:s-13;J=s*(q-1)/13+(R<0);num=R;den=P;}
  else if(ll(l)*abs(c)>=ll(k)*abs(d)){J=s*(q-1)/13;num=k*s+1;den=13LL*c;}
  else{J=s*(q-1)/13+1;num=-(l*(13-s)+1);den=13LL*d;}
  if(den<0){num=-num;den=-den;}int j0=mod(ll(J)*inv,q);add(B,A,ll(j0)*den+num,ll(q)*den);if(!B.empty()&&B.back()==full)return;
 }}
 for(auto [r,d]:T){add(B,A,r,d);if(!B.empty()&&B.back()==full)return;}
 sort(B.begin(),B.end());B.erase(unique(B.begin(),B.end()),B.end());vector<int>active(B.size());iota(active.begin(),active.end(),0);rec(full,B,active,A,q);
}
int main(int argc,char**argv){K=atoi(argv[1]);int a=atoi(argv[2]),b=atoi(argv[3]);for(int d=2;d<=80;d++)for(int r=1;r<=d/2;r++)if(gcd(d,r)==1)T.push_back({r,d});for(int v=a;v<=b;v++){int q=13*v+1;if(q>=21){vector<int>J;for(int j=1;j<=q/2;j++){bool z=true;for(int k=1;k<=10;k++)if(!good(k,j,q)){z=false;break;}if(z)J.push_back(j);}for(int U=1;U<=q/2;U++)for(int W=U;W<=q/2;W++){bool z=false;for(int j:J)if(good(U,j,q)&&good(W,j,q)){z=true;break;}if(z)continue;for(int x=1;x<=q/2;x++)if(gcd(x,q)==1)shape(q,x,U,W);}}if(v%5==0||v==b)cout<<"K "<<K<<" v "<<v<<" shapes "<<shapes<<" nodes "<<nodes<<" leaves "<<leaves<<" bodies "<<ap<<" slow "<<slow<<" ties "<<ties<<" low "<<low<<endl;}}
