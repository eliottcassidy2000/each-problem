#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <numeric>
#include <set>
#include <vector>
#include <omp.h>
using namespace std;
using I=__int128_t;
using ll=long long;
const int D=2522520,Z=2*D,Y=Z/7,NB=449,NM=1<<14,NJ=7*NB;
const ll FD=2LL*D*D;
struct Event{int e,t;};
struct Cell{int width;array<int,15> sec;array<Event,15> ev;};
struct Term{uint16_t index;int16_t c;};
struct Shape{int mask,r,cut,L1;ll phi;vector<Term> terms;};
vector<int> bp; vector<Cell> cells; array<array<int,128>,128> succ;
ll ceildiv(ll a,ll b){return a>=0?(a+b-1)/b:a/b;}
uint64_t totalCells=0;
Shape make(int mask,const vector<int>&base){
 int r=__builtin_popcount((unsigned)mask)+1;ll phi=0;
 vector<int16_t> C(15*NJ,0);
 for(int z=0;z<(int)cells.size();z++){
  auto &cell=cells[z];int cnt[7]={0},H=0;
  for(int e=0;e<15;e++)if(e==0||(mask&(1<<(e-1))))cnt[cell.sec[e]]++,H|=1<<cell.sec[e];
  int bm=base[z];int before=succ[bm][H],prev=0;
  for(auto e:cell.ev){
   if(e.e&&!(mask&(1<<(e.e-1))))continue;
   phi+=1LL*cell.width*(e.t-prev)*__builtin_popcount((unsigned)before);prev=e.t;
   int os=cell.sec[e.e],ns=(os+1)%7;if(--cnt[os]==0)H&=~(1<<os);if(cnt[ns]++==0)H|=1<<ns;
   int after=succ[bm][H],changed=before^after;
   for(int x=changed;x;x&=x-1){int s=__builtin_ctz((unsigned)x),j=(ns+s)%7,sign=(after&(1<<s))?1:-1;int id=(e.e*7+j)*NB+z;C[id]+=sign;C[id+1]-=sign;}
   before=after;
  }
  assert(prev==Y);
 }
 assert(phi>=0&&phi<=FD);
 vector<Term> terms;int L1=0;
 for(int i=0;i<(int)C.size();i++)if(C[i]){assert(i<65536);terms.push_back({uint16_t(i),C[i]});L1+=abs(C[i]);}
 for(int a=0;a<15;a++){int s=0;for(int i=a*NJ;i<(a+1)*NJ;i++)s+=C[i];assert(s==0);}
 const array<int,14> cn={0,0,0,0,0,0,0,0,2243,1979,55,66,6,1};
 const array<int,14> cd={1,1,1,1,1,1,1,1,5880,4004,91,91,7,1};
 ll margin=ll(cn[r+3])*FD-ll(cd[r+3])*phi;assert(margin>0);
 I cut=I(L1)*FD*cd[r+3]/(16*I(margin))+1;assert(cut<100000);
 return {mask,r,int(cut),L1,phi,move(terms)};
}
string rat(ll n,ll d){auto g=gcd(n,d);return to_string(n/g)+"/"+to_string(d/g);}
int main(int argc,char**argv){
 set<int> g={0,D};for(int e=1;e<=14;e++)for(int x=D/(7*e);x<D;x+=D/(7*e))g.insert(x);
 bp.assign(g.begin(),g.end());assert(bp.size()==NB);
 for(int z=0;z+1<NB;z++){int u=bp[z],v=bp[z+1],m=u+v;Cell c;c.width=v-u;for(int e=0;e<15;e++){int p=int(ll(e)*m%Z),s=p/Y;c.sec[e]=s;c.ev[e]={e,(s+1)*Y-p};}sort(c.ev.begin(),c.ev.end(),[](Event a,Event b){return a.t<b.t;});cells.push_back(c);}
 for(int bm=0;bm<128;bm++)for(int H=0;H<128;H++){int x=0;for(int s=0;s<7;s++){int R=((H<<s)|(H>>(7-s)))&127;if((R|bm)==127)x|=1<<s;}succ[bm][H]=x;}
 vector<int> masks;for(int m=0;m<NM;m++){int r=__builtin_popcount((unsigned)m)+1;if(r>=7&&r<=10)masks.push_back(m);}
 // Shared B2 lookup for every possible cutoff in this finite bank.
 const int LIM=4096; vector<vector<ll>> look(LIM+15,vector<ll>(NJ));
 for(int m=15;m<(int)look.size();m++)for(int j=0;j<7;j++)for(int t=0;t<NB;t++){ll r=(ll(m)*bp[t]-j*(D/7))%D;if(r<0)r+=D;look[m][j*NB+t]=r*(r-D);}
 const array<int,14> cn={0,0,0,0,0,0,0,0,2243,1979,55,66,6,1};
 const array<int,14> cd={1,1,1,1,1,1,1,1,5880,4004,91,91,7,1};
 struct Stat{uint64_t shapes=0,checks=0,reads=0;int maxCut=0,mask=0,M=0;ll maxUpper=0;};
 array<Stat,13> totalAll{};uint64_t termsAll=0;
 int done=0;
 for(int B=0;B<1<<14;B++)if(__builtin_popcount((unsigned)B)==2){
 vector<int> base;for(auto&cell:cells){int bm=1;for(int e=1;e<=14;e++)if(B&(1<<(e-1)))bm|=1<<cell.sec[e];base.push_back(bm);}
 vector<Shape> shapes(masks.size());
 #pragma omp parallel for schedule(dynamic,32)
 for(int i=0;i<(int)masks.size();i++){auto s=make(masks[i],base);assert(s.cut<=LIM);if(B==3&&s.mask==63)assert(I(s.phi)*1176==I(FD)*379);shapes[i]=move(s);}
 int maxCut=15;uint64_t endpoints=0;for(auto&s:shapes){maxCut=max(maxCut,s.cut);endpoints+=s.terms.size();}termsAll+=endpoints;
 vector<Stat> per(shapes.size());
 #pragma omp parallel for schedule(dynamic,16)
 for(int i=0;i<(int)shapes.size();i++){
  auto &sh=shapes[i];Stat s;s.shapes=1;s.maxCut=sh.cut;s.maxUpper=sh.phi;s.mask=sh.mask;s.M=0;
  for(int M=15;M<sh.cut;M++){
   ll coef[15]={0};
   for(auto t:sh.terms){int a=t.index/NJ,idx=t.index%NJ;coef[a]+=t.c*look[M+a][idx];}
   ll upper=sh.phi;for(int a=0;a<15;a++)upper+=ceildiv(coef[a],M+a);
   if(I(upper)*cd[sh.r+3]>=I(FD)*cn[sh.r+3]){cerr<<"FAIL "<<sh.mask<<" "<<M<<" "<<upper<<"\n";abort();}
   if(upper>s.maxUpper){s.maxUpper=upper;s.M=M;}
   s.checks++;s.reads+=sh.terms.size();
  }
  per[i]=s;
 }
 array<Stat,13> totals{};
 for(int i=0;i<(int)shapes.size();i++){auto&s=per[i];auto&t=totals[shapes[i].r];t.shapes++;t.checks+=s.checks;t.reads+=s.reads;t.maxCut=max(t.maxCut,s.maxCut);if(s.maxUpper>t.maxUpper){t.maxUpper=s.maxUpper;t.mask=s.mask;t.M=s.M;}}
 for(int r=7;r<=10;r++){auto &t=totals[r],&u=totalAll[r];u.shapes+=t.shapes;u.checks+=t.checks;u.reads+=t.reads;u.maxCut=max(u.maxCut,t.maxCut);if(t.maxUpper>u.maxUpper){u.maxUpper=t.maxUpper;u.mask=t.mask;u.M=t.M;}}
 done++;if(done%10==0||done==91)cerr<<"bases="<<done<<" shapes="<<shapes.size()<<" cut="<<maxCut<<" terms="<<endpoints<<"\n";
 }
 cerr<<"totalEndpointTerms="<<termsAll<<"\n";
 for(int r=7;r<=10;r++){auto&t=totalAll[r];cout<<"r="<<r<<" shapes="<<t.shapes<<" finite="<<t.checks<<" termReads="<<t.reads<<" maxCut="<<t.maxCut<<" maxFiniteOrFrozenUpper="<<rat(t.maxUpper,FD)<<" mask="<<t.mask<<" M="<<t.M<<"\n";}
}