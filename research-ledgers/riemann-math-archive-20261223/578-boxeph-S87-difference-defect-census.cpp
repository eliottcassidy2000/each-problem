#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 int H=atoi(argv[1]); ULLONG_MAX;
 uint64_t all=(1ULL<<H)-1;
 vector<uint64_t> ms,strict;
 for(int q=2;q<=2*H;q++)for(int r=1;2*r<=q;r++)if(gcd(r,q)==1){
   uint64_t bad=0,st=0;
   for(int v=1;v<=H;v++){
     int a=v*r%q,d=min(a,q-a);
     if(13*d<q) bad|=1ULL<<(v-1);
     if(13*d<=q)st|=1ULL<<(v-1);
   }
   if(__builtin_popcountll(all^bad)>=13)ms.push_back(bad);
   if(__builtin_popcountll(all^st)>=13)strict.push_back(st);
 }
 auto compact=[](vector<uint64_t> a){sort(a.begin(),a.end(),[](auto x,auto y){return pair(__builtin_popcountll(x),x)<pair(__builtin_popcountll(y),y);});vector<uint64_t> b;for(auto m:a){bool ok=true;for(auto n:b)if((m&n)==n){ok=false;break;}if(ok)b.push_back(m);}return b;};
 ms=compact(ms);strict=compact(strict);
 uint64_t forced=(1ULL<<12)|(1ULL<<13);
 vector<uint64_t>C;for(int q=2;q<=14;q++){uint64_t m=0;for(int i=q;i<=H;i+=q)m|=1ULL<<(i-1);C.push_back(m);}
 auto pass=[](uint64_t m,const vector<uint64_t>&a){for(auto x:a)if(!(m&x))return true;return false;};
 long long n=0,covered=0,bad=0,ties=0,nd[65]={};uint64_t u=0;
 vector<int> free;for(int i=0;i<H;i++)if(!(forced>>i&1))free.push_back(i);
 function<void(int,int,uint64_t)>go=[&](int j,int k,uint64_t S){
  if(!k){n++;for(auto m:C)if(!(S&m))return;covered++;
   int d=0;uint64_t diff=S;for(int i=0;i<H;i++)if(S>>i&1)diff|=S>>(i+1);diff&=all;d=__builtin_popcountll(diff);
   nd[d]++;
   if(!pass(S,ms)){bad++;cout<<"bad ";for(int i=0;i<H;i++)if(S>>i&1)cout<<i+1<<" ";cout<<endl;}
   else if(!pass(S,strict)){ties++;cout<<"tie ";for(int i=0;i<H;i++)if(S>>i&1)cout<<i+1<<" ";cout<<endl;}
   return;}
  if((int)free.size()-j<k)return;
  go(j+1,k-1,S|(1ULL<<free[j]));go(j+1,k,S);
 };
 go(0,11,forced);
 cout<<"H "<<H<<" masks "<<ms.size()<<" strict "<<strict.size()<<" candidates "<<n<<" covered "<<covered<<" bad "<<bad<<" ties "<<ties<<"\n";
 for(int d=0;d<=H;d++)if(nd[d])cout<<d<<":"<<nd[d]<<" ";cout<<endl;
}
