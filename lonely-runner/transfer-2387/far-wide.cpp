#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <set>
#include <vector>
#include <omp.h>
using namespace std;
using ll=long long;using I=__int128_t;
struct Event{int e;ll t;};
struct Cell{ll w;vector<int> sec;vector<Event> ev;};
struct Row{ll count=0,viol=0,mx=-1;int mask=0;};
string rat(ll n,ll d){auto g=gcd(n,d);return to_string(n/g)+"/"+to_string(d/g);}
int main(int argc,char**argv){
 int W=argc>1?atoi(argv[1]):18;assert(W>=14&&W<=20);
 ll D=7;for(int e=1;e<=W;e++)D=lcm(D,7LL*e);ll Z=2*D,Y=Z/7,T=D*Y;
 assert(I(T)*7<=INT64_MAX);
 set<ll> grid={0,D};for(int e=1;e<=W;e++)for(ll t=D/(7*e);t<D;t+=D/(7*e))grid.insert(t);
 vector<ll> bp(grid.begin(),grid.end());vector<Cell> cells;
 for(int i=0;i+1<(int)bp.size();i++){ll a=bp[i],b=bp[i+1],mid=a+b;Cell c;c.w=b-a;c.sec.resize(W+1);
 for(int e=0;e<=W;e++){ll p=e*mid%Z;int s=p/Y;c.sec[e]=s;if(e)c.ev.push_back({e,(s+1)*Y-p});}sort(c.ev.begin(),c.ev.end(),[](Event a,Event b){return a.t<b.t;});cells.push_back(move(c));}
 const int cn[14]={0,0,0,0,0,0,0,0,2243,1979,55,66,6,1},cd[14]={1,1,1,1,1,1,1,1,5880,4004,91,91,7,1};
 vector<array<array<Row,13>,14>> local(omp_get_max_threads());ll shapes=0;
 #pragma omp parallel for schedule(dynamic,128) reduction(+:shapes)
 for(int mask=0;mask<(1<<W);mask++){int r=__builtin_popcount((unsigned)mask)+1;if(r<7||r>12)continue;shapes++;
 ll q[8]={0};
 for(auto &c:cells){int cnt[7]={1,0,0,0,0,0,0},s=1;
 for(int m=mask;m;m&=m-1){int e=__builtin_ctz((unsigned)m)+1;if(cnt[c.sec[e]]++==0)s++;}
 ll prev=0;for(auto e:c.ev)if(mask&(1<<(e.e-1))){q[s]+=c.w*(e.t-prev);prev=e.t;int os=c.sec[e.e],ns=(os+1)%7;if(--cnt[os]==0)s--;if(cnt[ns]++==0)s++;}
 q[s]+=c.w*(Y-prev);}
 assert(accumulate(q,q+8,0LL)==T);
 auto &s=local[omp_get_thread_num()];
 for(int k=r+1;k<=13;k++){int m=7-k+r;ll v=7*q[7];for(int j=m;j<=6;j++)v+=(j-m+1)*q[j];auto&row=s[k][r];row.count++;if(v>row.mx){row.mx=v;row.mask=mask;}if(I(v)*cd[k]>=I(7)*T*cn[k])row.viol++;}
 }
 cout<<"W="<<W<<" D="<<D<<" cells="<<cells.size()<<" shapes="<<shapes<<" loops="<<shapes*cells.size()<<"\n";for(int k=8;k<=13;k++){for(int r=7;r<k;r++){Row s;for(auto&L:local){auto&a=L[k][r];s.count+=a.count;s.viol+=a.viol;if(a.mx>s.mx){s.mx=a.mx;s.mask=a.mask;}}cout<<"k="<<k<<" r="<<r<<" count="<<s.count<<" max="<<rat(s.mx,7*T)<<" mask="<<s.mask<<" viol="<<s.viol<<"\n";}}
}