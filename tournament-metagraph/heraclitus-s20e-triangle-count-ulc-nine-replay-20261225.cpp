#include <bits/stdc++.h>
using namespace std;using U=__uint128_t;
int pc(U a){return __builtin_popcountll((uint64_t)a)+__builtin_popcountll((uint64_t)(a>>64));}
int low(U a){uint64_t x=(uint64_t)a;return x?__builtin_ctzll(x):64+__builtin_ctzll((uint64_t)(a>>64));}
int main(){
 vector<int> masks;int ix[512];fill(ix,ix+512,-1);
 for(int a=0;a<9;a++)for(int b=a+1;b<9;b++)for(int c=b+1;c<9;c++){int m=(1<<a)|(1<<b)|(1<<c);ix[m]=masks.size();masks.push_back(m);}
 U dis[84]={},bit[84],whole=0;for(int i=0;i<84;i++){bit[i]=U(1)<<i;whole|=bit[i];for(int j=0;j<84;j++)if(!(masks[i]&masks[j]))dis[i]|=U(1)<<j;}
 U base=bit[ix[7]]|bit[ix[56]]|bit[ix[448]];
 U bank[3][512]={};int aa[3]={0,0,1},bb[3]={1,2,2};
 for(int q=0;q<3;q++)for(int m=0;m<512;m++) {
  auto edge=[&](int u,int v){if(u/3==v/3)return (v%3-u%3+3)%3==1;if(u/3==aa[q]&&v/3==bb[q])return bool(m>>(3*(u%3)+v%3)&1);return !bool(m>>(3*(v%3)+u%3)&1);};
  for(int i=0;i<84;i++){int x=masks[i];if(x&~((7<<(3*aa[q]))|(7<<(3*bb[q]))))continue;if(!(x&(7<<(3*aa[q])))||!(x&(7<<(3*bb[q]))))continue;int a=__builtin_ctz(x);x-=1<<a;int b=__builtin_ctz(x);x-=1<<b;int c=__builtin_ctz(x);if((edge(a,b)&&edge(b,c)&&edge(c,a))||(edge(a,c)&&edge(c,b)&&edge(b,a)))bank[q][m]|=bit[i];}
 }
 auto shift=[](int m,int a,int b){int z=0;for(int i=0;i<3;i++)for(int j=0;j<3;j++)if(m>>(3*i+j)&1)z|=1<<(3*((i+a)%3)+(j+b)%3);return z;};
 vector<int>A,B;for(int m=0;m<512;m++){bool ok=true;for(int a=0;a<3;a++)for(int b=0;b<3;b++)if(shift(m,a,b)<m)ok=false;if(ok)A.push_back(m);ok=true;for(int b=0;b<3;b++)if(shift(m,0,b)<m)ok=false;if(ok)B.push_back(m);}
 cout<<"reps "<<A.size()<<" "<<B.size()<<" total "<<A.size()*B.size()*512<<"\n";
 uint64_t scanned=0,candidates=0,fail=0;long long minslack=LLONG_MAX;int witness[6]={};int triid[3][3][3];for(int i=0;i<3;i++)for(int j=0;j<3;j++)for(int k=0;k<3;k++)triid[i][j][k]=ix[(1<<i)|(1<<(j+3))|(1<<(k+6))];
 for(int a:A)for(int b:B)for(int c=0;c<512;c++){
  U T=base|bank[0][a]|bank[1][b]|bank[2][c];for(int i=0;i<3;i++)for(int j=0;j<3;j++)for(int k=0;k<3;k++){int x=(a>>(3*i+j))&1,y=(b>>(3*i+k))&1,z=(c>>(3*j+k))&1;if(x==z&&x!=y)T|=bit[triid[i][j][k]];}
  int m=pc(T),e=0;U X=T;while(X){int v=low(X);X&=X-1;e+=pc(T&dis[v]);}assert(!(e&1));e/=2;scanned++;
  if(2*(m-2)*e>=m*(m-1))continue;
  candidates++;int trips=0;X=T;while(X){int i=low(X);X&=X-1;U Y=X&dis[i];while(Y){int j=low(Y);Y&=Y-1;int remain=511^masks[i]^masks[j];int k=ix[remain];if(k>j&&(T&bit[k]))trips++;}}
  long long slack=2LL*(m-2)*e*e-3LL*m*(m-1)*trips;
  if(slack<minslack){minslack=slack;int w[6]={a,b,c,m,e,trips};copy(w,w+6,witness);}
  if(slack<0){fail++;cout<<"WITNESS "<<a<<" "<<b<<" "<<c<<" "<<m<<" "<<e<<" "<<trips<<"\n";if(fail==1){for(int u=0;u<9;u++){int mask=0;for(int v=0;v<9;v++)if(u!=v){bool e0;if(u/3==v/3)e0=(v%3-u%3+3)%3==1;else {int uu=min(u,v),vv=max(u,v),z=uu/3==0?(vv/3==1?a:b):c;e0=bool(z>>(3*(uu%3)+vv%3)&1);if(u>v)e0=!e0;}if(e0)mask|=1<<v;}cout<<mask<<" ";}cout<<"\n";}}
 }
 cout<<"scanned "<<scanned<<" candidates "<<candidates<<" failures "<<fail<<" minslack "<<minslack<<" witness ";for(int v:witness)cout<<v<<" ";cout<<"\n";
}
