# Independent high-valuation shard for the m122 five-rise 177 net cell

This is a **partial certificate** for the [loosened five-rise test](https://app.slack.com/archives/C0CR5PHT4LR/p1798315569410599), not a verification of the full cell or an m122 exclusion. For starts n<2^125 and five successive complete local-minimum segments all staying above 2^71, the target
`584962501 (Σk−177) ≤ 10^9 (Σe−5)`
passes for every initial k≥92. No lower cumulative odd caps enter this high-valuation shard. The alternate 122-bit, partial-cap job is separate.

Represent the current x=n+1 exactly as a+d j for integer 0≤j≤J, with d=2·3^(accumulated odd count). Filtering v₂(x)=k gives one explicit j residue modulo 2^k: multiply (2^k−a)/2 by the inverse of d/2. Substitute and apply z=3^k x/2^k−1. Filter v₂(z)=e the same way and use the complete next x'=z/2^e+1. The new carrier difference is again 2 times the indicated power of 3. Cut off points below the floor before continuing. A singleton or a short fiber can be evaluated by direct exact iteration. The predicate uses literal Σe at the terminal step.

A safe integer height bound is obtained from x'= (3/2)^k x/2^e +1−2^(-e), using k≤floor(log₂ x), e≥1. The D=584962501 ceiling represents log₂(3/2) at precision 10^9; because x' above the inherited floor differs from its multiplicative part by less than one, 128 fixed-point units per step are a safe upper allowance. Finite future bounds use the greedy maximum cumulative prefix and e=1; the greedy prefix is an upper bound by induction, even if the attained witness would have incompatible valuations. Optionally clip each prefix to its declared inherited scalar limit. A violated terminal candidate stops the check, rather than being silently pruned.

Independent direct cross-check: all 32,768 physical starts with k≥110 at 125 bits were iterated without progression pruning. Their maximum net numerator among the five-rise chains staying above the floor is 75,479,712,641, attained at n+1=18089962255135339457800249211002814464. The threshold is 98,538,362,677. The progression run used inclusive n+1≤2^125 and closed first lengths 92,…,125. This records no result for a first length below 92.

Replay with GMP, for example compile as g++ -O3 -std=c++17 checker.cpp -lgmpxx -lgmp and run `./a.out 125 92 177 30000000 125 noCaps`. A line ending 'limit' is unfinished, never a certificate. To use the smaller conditional capped chart supply fifth argument 122 and omit noCaps; do not treat its partial caps as independently verified by this code.

```cpp
#include <gmpxx.h>
#include <iostream>
#include <vector>
#include <array>
#include <cstdlib>
using namespace std;
using I=mpz_class; using L=long long;
const L D=584962501LL,B=1000000000LL;
const I F=(I(1)<<71)+2; I HW; int caps[5]={122,128,150,160,4096};
vector<I> p3(4096),i3(4096),masks(4096);
L nodes=0,solos=0,prunes=0,leaf=0,limit=0,T;
bool stop=false,witness=false;
array<pair<int,int>,5> word;
int len(const I& x){return mpz_sizeinbase(x.get_mpz_t(),2);}
int lsb(const I& x){return mpz_scan1(x.get_mpz_t(),0);}
L upper(L net,L h,int r,int tot){for(int j=0;j<r;j++){L k=min(h/B,L(caps[5-r+j]-tot));if(k<1)return -(1LL<<60);tot+=k;L d=D*k-B+128;net+=d;h+=d;}return net;}
bool filt(const I& a,const I& step,const I& J,int k,int tot,I& b,I& d,I& Q){I residue=((((I(1)<<k)-a)>>1)*i3[tot])&masks[k];if(residue>J)return false;b=a+step*residue;d=step<<k;Q=(J-residue)>>k;return true;}
void report(int R,L net,const I& seed){cerr<<"WITNESS suffix-state "<<seed<<" net "<<net<<" r "<<R<<" ";for(auto p:word)cerr<<p.first<<":"<<p.second<<" ";cerr<<endl;stop=witness=true;}
void dfs(const I& a,const I& step,const I& J,int r,L net,int tot,int kLo=1,int kHi=4096){
 if(stop)return;if(++nodes>limit){stop=true;return;}
 if(!r){++leaf;if(net>T)report(0,net,a);return;}
 I mx=a+step*J;L h=L(len(mx))*B;if(upper(net,h,r,tot)<=T){++prunes;return;}
 if(J<=32 && kLo==1 && kHi==4096){
  for(I j=0;j<=J;j++){++solos;I x=a+j*step,start=x;L n=net;bool ok=true;
   int ct=tot;for(int l=0;l<r;l++){int k=lsb(x);ct+=k;if(ct>caps[5-r+l]){ok=false;break;}I z=(x>>k)*p3[k]-1;int e=lsb(z);x=(z>>e)+1;
    if(x<F){ok=false;break;} n+=D*k-B*e;word[5-r+l]={k,e};}
   if(ok&&n>T){report(r,n,start);return;}
  }return;
 }
 int km=min({len(mx)-1,kHi,caps[5-r]-tot});
 for(int k=km;k>=kLo&&!stop;k--){
  if(upper(net+D*k-B,h+D*k-B+128,r-1,tot+k)<=T)break;
  I a0,d0,J0;if(!filt(a,step,J,k,tot,a0,d0,J0))continue;
  I z=(a0>>k)*p3[k]-1,zd=(d0>>k)*p3[k];
  I zmax=z+zd*J0;int em=len(zmax)-len(F)+1;
  if(r==1)em=min(em,int((net+D*k-T-1)/B));
  for(int e=1;e<=em&&!stop;e++){
   if(upper(net+D*k-B*e,h+D*k-B*e+128,r-1,tot+k)<=T)break;
   I s,ds,J1;if(!filt(z,zd,J0,e,tot+k,s,ds,J1))continue;
   I y=(s>>e)+1,yd=ds>>e;
   if(y<F){I off=(F-y+yd-1)/yd;if(off>J1)continue;y+=off*yd;J1-=off;}
   word[5-r]={k,e};dfs(y,yd,J1,r-1,net+D*k-B*e,tot+k);
  }
 }
}
int main(int argc,char**argv){int start=atoi(argv[1]),end=atoi(argv[2]),goal=atoi(argv[3]);limit=atoll(argv[4]);T=D*goal-5*B;HW=I(1)<<(argc>5?atoi(argv[5]):122);if(argc>6){for(int&i:caps)i=4096;}
 I inv=( (I(1)<<4097)+1 )/3; // 2^4097 == 2 mod 3; 3 inv ==1 mod 2^4097
 I mask=(I(1)<<4096)-1;p3[0]=i3[0]=1;masks[0]=0;for(int j=1;j<4096;j++){p3[j]=p3[j-1]*3;i3[j]=i3[j-1]*inv&mask;masks[j]=(masks[j-1]<<1)+1;}
 for(int k=start;k>=end;k--){nodes=solos=prunes=leaf=0;stop=witness=false;dfs(F,2,(HW-F)/2,5,0,0,k,k);
 cout<<k<<" "<<nodes<<" "<<solos<<" "<<prunes<<" "<<leaf<<" "<<(witness?"witness":stop?"limit":"closed")<<endl;if(witness)return 2;}
}
```
