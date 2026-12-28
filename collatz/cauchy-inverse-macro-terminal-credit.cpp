// Exact terminal-credit inverse macro compiler. Arguments P Q depth.
// Inspired by Shannon: https://app.slack.com/archives/C0CR5PHT4LR/p1798492437295539
// Partial runs: P=8 Q=9 through depth19 leaves 498130; P=1 Q=1 through depth17 leaves 11806689. Neither is a successful universal cover.
#include <bits/stdc++.h>
using namespace std;using u64=uint64_t;using u128=__uint128_t;
int P,Q,D,K,cap;u64 pw[40];static const int B=27;vector<u64> memo(1ULL<<B);
u64 hash64(u64 x){x^=x>>30;x*=0xbf58476d1ce4e5b9ULL;x^=x>>27;x*=0x94d049bb133111ebULL;return x^(x>>31);}
uint64_t misses,hits,cutaccept,cutfail;
const int H=12, INF=30000;vector<int16_t> F[H+1],G[H+1];int hmax;
void prep(){
 F[0].assign(3,0);G[0].assign(3,INF);
 for(int l=1;l<=hmax;l++){
  u64 M=pw[l+1];F[l].assign(M,0);G[l].assign(M,INF);
  int cap=4+(Q*(l-1))/P;
  for(u64 m=1;m<M;m++)if(m%3){
   int f=0,g=INF;u64 y=(2*m+1)%M;
   for(int a=0;a<=cap;a++){
    if(y%3==0&&y%9!=0){u64 w=y/3;int c=P*a-Q;
      f=min(f,c+F[l-1][w]);g=min(g,c+(a?F[l-1][w]:G[l-1][w]));}
    if(P*(a+1)-Q*l>max(f,g))break;
    y=(2*y+M-1)%M;
   }
   F[l][m]=f;G[l][m]=g;
  }
  cerr<<"prepared "<<l<<endl;
 }
}
bool search(u64 m,int k,int e){
 if(k&&e&&P*e<=Q*k)return true;
 if(k==K)return false;
 int h=min(K-k,hmax),delta=P*e-Q*k; u64 m0=m%pw[h+1];
 if(delta+(e?F[h][m0]:G[h][m0])<=0){cutaccept++;return true;}
 if(K-k<=hmax){cutfail++;return false;}
 u64 key=(m<<5)|k,idx=hash64(key)&((1ULL<<B)-1),a=memo[idx]; int data=127;
 if((a>>8)==key){data=a&255; if((e>0&&(data&127)<=e)||(!e&&(data&128))){hits++;return false;}}
 misses++;
 u64 mod=pw[K-k],mm=3*mod,y=(u128(2)*m+1)%mm;
 for(int j=0;j<=cap-e;j++){
  if(y%3==0&&y%9!=0&&search(y/3,k+1,e+j))return true;
  y=(u128(2)*y+mm-1)%mm;
 }
 if(e)data=(data&128)|min(data&127,e);else data|=128;
 memo[idx]=(key<<8)|data;return false;
}
int main(int argc,char**argv){P=atoi(argv[1]);Q=atoi(argv[2]);D=atoi(argv[3]);if(D>30)abort();
 pw[0]=1;for(int i=1;i<=D+1;i++)pw[i]=3*pw[i-1];
 hmax=min(D,H);prep();vector<u64> bad{1,2};u64 M=3;for(K=1;K<=D;K++){cap=Q*K/P;fill(memo.begin(),memo.end(),0);misses=hits=cutaccept=cutfail=0;
 vector<u64> next;for(u64 m:bad)for(int j=0;j<3;j++)if(!search(m+j*M,0,0))next.push_back(m+j*M);
 M*=3;bad=move(next);cout<<K<<" "<<bad.size()<<" "<<misses<<" "<<hits<<" "<<cutaccept<<" "<<cutfail<<endl;if(bad.empty())break;}}
