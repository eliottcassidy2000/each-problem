# Runnable exact C++ and independent Fraction replay

Save the first block as spread.cpp; compile g++ -O3 -std=c++17 spread.cpp -o spread; run ./spread 24 96 400 399. Save the second as debt7.cpp; compile similarly; run ./debt7 7 4 18 for both low-first banks, ./debt7 7 3 30 for the wider first-speed bank. Python block independently checks rational lifting. Outputs below are completed results only.
```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=long long;
struct T{int p,q;array<int,25>m;vector<U> mask;};
vector<vector<int>> cores,offs;int K,W;
void choose(const vector<int>&v,int j,int k,vector<int>&x,vector<vector<int>>&out){if(!k){out.push_back(x);return;}for(int i=j;i+k<=(int)v.size();i++){x.push_back(v[i]);choose(v,i+1,k-1,x,out);x.pop_back();}}
int main(int argc,char**argv){int D=atoi(argv[1]),Q=atoi(argv[2]),N0=atoi(argv[3]),Ncap=argc>4?atoi(argv[4]):N0;vector<int>A(13),B(11),v(D);iota(A.begin(),A.end(),1);iota(B.begin(),B.end(),1);B.push_back(13);B.push_back(24);iota(v.begin(),v.end(),1);vector<int>x;choose(A,0,6,x,cores);choose(B,0,6,x,cores);x={0};choose(v,0,6,x,offs);K=cores.size();W=(K+63)/64;vector<U>full(W,~0ULL);full.back()=(1ULL<<(K%64))-1;
 vector<T> ts;
 for(int q=2;q<=Q;q++)for(int p=1;p*2<=q;p++)if(gcd(p,q)==1){T t;t.p=p;t.q=q;for(int a=0;a<=24;a++){int r=p*a%q;t.m[a]=min(r,q-r);}t.mask.assign(W,0);for(int i=0;i<K;i++){bool ok=1;for(int a:cores[i])if(41*t.m[a]<=3*q){ok=0;break;}if(ok)t.mask[i/64]|=1ULL<<(i%64);}ts.push_back(t);}
 sort(ts.begin(),ts.end(),[](const T&a,const T&b){int x=0,y=0;for(U z:a.mask)x+=__builtin_popcountll(z);for(U z:b.mask)y+=__builtin_popcountll(z);return x>y;});
 // high threshold: safe core margin at least maxcore/(2 N0), and max phase gap radius minus D/(2N0) >3/41
 vector<vector<U>> high;
 for(auto t:ts){vector<U>m(W,0);for(int i=0;i<K;i++){bool ok=1;for(int a:cores[i])if((I)2*N0*(41*t.m[a]-3*t.q)<=41LL*a*t.q){ok=0;break;}if(ok)m[i/64]|=1ULL<<(i%64);}high.push_back(m);}
 I missed=0,highfail=0;vector<pair<int,int>> highmiss;int maxq=0,lowmiss=0;I total=0;
 for(int j=0;j<(int)offs.size();j++){auto&o=offs[j];vector<U>m(W,0);for(int i=0;i<(int)ts.size();i++){auto&t=ts[i];array<int,7> s;for(int a=0;a<7;a++)s[a]=o[a]*t.p%t.q;sort(s.begin(),s.end());int g=s[0]+t.q-s[6];for(int a=0;a<6;a++)g=max(g,s[a+1]-s[a]);if((I)N0*(41*g-6*t.q)<=41LL*o.back()*t.q)continue;for(int w=0;w<W;w++)m[w]|=high[i][w];if(m==full)break;}
  if(m!=full){highfail++;for(int w=0;w<W;w++)missed+=__builtin_popcountll(full[w]&~m[w]);highmiss.push_back({j,1});}
  if(Ncap<14)continue;
  for(int n=14;n<=Ncap;n++){vector<U>m(W,0);
   for(auto&t:ts){bool ok=1;for(int a:o){int r=(n+a)*t.p%t.q;if(41*min(r,t.q-r)<=3*t.q){ok=0;break;}}if(!ok)continue;for(int w=0;w<W;w++)m[w]|=t.mask[w];if(m==full){maxq=max(maxq,t.q);break;}}
   if(m!=full){lowmiss++;I miss=0;for(int w=0;w<W;w++)miss+=__builtin_popcountll(full[w]&~m[w]);total+=miss;if(lowmiss<=10){cerr<<"miss n "<<n<<" off ";for(int a:o)cerr<<a<<",";cerr<<" cores "<<miss<<"\n";for(int ci=0;ci<K;ci++)if(!(m[ci/64]>>(ci%64)&1)){cerr<<"core ";for(int a:cores[ci])cerr<<a<<",";cerr<<"\n";}}}
  }
 }
 cout<<"D "<<D<<" Q "<<Q<<" N0 "<<N0<<" ncap "<<Ncap<<" offsets "<<offs.size()<<" cores "<<K<<" t "<<ts.size()<<" highfail "<<highfail<<" highmiss "<<missed<<" lowfail "<<lowmiss<<" lowmiss "<<total<<" max final q "<<maxq<<"\n";
 if(highfail){cout<<"first high fail ";for(int z:offs[highmiss[0].first])cout<<z<<",";cout<<"\n";}
}
```
```cpp
#include <bits/stdc++.h>
using namespace std; using I=long long; using Z=__int128_t;
struct R{I n,d;};using P=pair<R,R>;using E=vector<P>;
bool lessR(R a,R b){return (Z)a.n*b.d<(Z)b.n*a.d;}
I fl(Z n,Z d){return n>=0?n/d:-((-n+d-1)/d);}
I ce(Z n,Z d){return -fl(-n,d);}
I first(R a,I r){return ce((Z)14*r*a.n-a.d,(Z)14*a.d);}
I last(R b,I r){return fl((Z)14*r*b.n+b.d,(Z)14*b.d);}
E sub(const E&e,I r){E z; for(auto [a,b]:e){R t=a;for(I j=first(a,r),J=last(b,r);j<=J;j++){R x{14*j-1,14*r},y{14*j+1,14*r};if(lessR(t,x)){R c=lessR(x,b)?x:b;if(lessR(t,c))z.push_back({t,c});}if(lessR(t,y))t=y;if(!lessR(t,b))break;}if(lessR(t,b))z.push_back({t,b});}return z;}
bool covers(const E&e,I r){for(auto [a,b]:e)if(first(b,r)>last(a,r))return false;return true;}
Z lenN(P p){return (Z)p.second.n*p.first.d-(Z)p.first.n*p.second.d;}
Z lenD(P p){return (Z)p.second.d*p.first.d;}
bool longer(P a,P b){return lenN(a)*lenD(b)>lenN(b)*lenD(a);}
I upper(P e,int k){return (6*k*lenD(e))/(7*(7-k)*lenN(e));}
// Integral of centered unit comb from zero to r*x, numerator on 14*x.d
Z pref(R x,I r){Z v=(Z)x.n*r;I q=fl(v,x.d);Z f=v-(Z)q*x.d;return (Z)2*q*x.d+min((Z)x.d,14*f)+max((Z)0,14*f-13*(Z)x.d);}
bool heavy(P p,I r,int k){auto [a,b]=p;return (Z)k*(pref(b,r)*a.d-pref(a,r)*b.d)>=14*(Z)r*lenN(p);}
bool heavy2(P p,P q,I r,int k){auto [a,b]=p;auto [c,d]=q;return (Z)k*((pref(b,r)*a.d-pref(a,r)*b.d)*lenD(q)+(pref(d,r)*c.d-pref(c,r)*d.d)*lenD(p))>=14*(Z)r*(lenN(p)*lenD(q)+lenN(q)*lenD(p));}
I upper2(P p,P q,int k){return (12*k*lenD(p)*lenD(q))/(7*(7-k)*(lenN(p)*lenD(q)+lenN(q)*lenD(p)));}
vector<unsigned char>blocked(1024);
void reserveB(I r){if(r>= (I)blocked.size())blocked.resize(r+1,0);}
set<vector<I>>hits;vector<I>C,A;
I calls[7],tests[7],candidates[7],caps[7],wc,cores;
E bases; const I SCALE=(1LL<<40); I debtPrune=0,debtPivot=0; int mode; I minR=1, capR=30; bool restricted=false; I rootBranches=0; vector<I>founder;
void record(){auto x=C;x.insert(x.end(),A.begin(),A.end());sort(x.begin(),x.end());hits.insert(x);}
void go(const E&e,int k){
 calls[k]++;
 if(e.empty()){record();if(k>0)wc++;return;}
 E piv=e;if(mode>=3 && piv.back().second.n*2==piv.back().second.d){auto a=piv.back().first;piv.back().second={a.d-a.n,a.d};}
 P p=*max_element(piv.begin(),piv.end(),[](P a,P b){return longer(b,a);});
 I hi=upper(p,k);caps[k]=max(caps[k],hi);assert(hi<1000000000);
 reserveB(hi);
 if(k==1){for(I r=minR;r<=hi;r++)if(!blocked[r]){tests[k]++;if(covers(e,r)){A.push_back(r);record();A.pop_back();}}return;}
 vector<I> V;
 for(I r=minR;r<=hi;r++)if(!blocked[r]){tests[k]++;if(heavy(p,r,k))V.push_back(r);}
 if(mode>=2 && V.size()>1){ // compare 2nd and 3rd longest gaps; only if close lengths
  vector<P> ee=piv;sort(ee.begin(),ee.end(),longer);
  for(int j=1;j<min(3,(int)ee.size());j++){
   I up=upper(ee[j],k);if(up>2*hi)break;reserveB(up);
   vector<I> vv;for(I r=minR;r<=up;r++)if(!blocked[r]){tests[k]++;if(heavy(ee[j],r,k)){vv.push_back(r);if(vv.size()>=V.size())break;}}
   if(vv.size()<V.size())V.swap(vv);
  }
  if(mode>=3 && V.size()>1 && ee.size()>1){
   I up=upper2(ee[0],ee[1],k);reserveB(up);vector<I> vv;
   for(I r=minR;r<=up;r++)if(!blocked[r]){tests[k]++;if(heavy2(ee[0],ee[1],r,k)){vv.push_back(r);if(vv.size()>=V.size())break;}}
   if(vv.size()<V.size())V.swap(vv);
  }
 }
 if(restricted&&mode>=4&&V.size()>0){
  // ANCILLARY ORIGINAL-WINDOW DEBT.  Sum rounded-down component lengths
  // within a named ORIGINAL core-safe window, not the residual count budget.
  for(P q:bases){
   Z S=0;for(P f:e){R a=lessR(f.first,q.first)?q.first:f.first,b=lessR(q.second,f.second)?q.second:f.second;
    if(lessR(a,b)){P g={a,b};S+=(lenN(g)*SCALE)/lenD(g);}
   }
   Z debt=7*S*lenD(q)-(Z)k*lenN(q)*SCALE;
   if(debt<=0)continue;
   I up=(6*(Z)k*lenD(q)*SCALE)/(7*debt);
   if(up<minR){debtPrune++;return;}
   if(up>2*hi)continue;
   reserveB(up);vector<I> vv;auto [a,b]=q;
   for(I r=minR;r<=up;r++)if(!blocked[r]){
    tests[k]++;
    if((Z)k*(pref(b,r)*a.d-pref(a,r)*b.d)*SCALE>=14*(Z)r*lenD(q)*S){vv.push_back(r);if(vv.size()>=V.size())break;}
   }
   if(vv.size()<V.size()){V.swap(vv);debtPivot++;}
   if(V.empty())break;
  }
 }
 candidates[k]+=V.size();
 // smallest among speeds that hit this state's marked density quota: after
 // each child the selected speed stays excluded for all later sibling branches.
 for(I r:V){assert(!blocked[r]);blocked[r]=1;A.push_back(r);E z=sub(e,r);go(z,k-1);A.pop_back();}
 for(I r:V)blocked[r]=0;
}
void choose(const vector<I>&V,int j,int need,int k){
 if(!need){E e={{{0,1},{1,mode>=3?2:1}}};for(I r:C)e=sub(e,r);if(restricted){
   bases=e;sort(bases.begin(),bases.end(),longer);if(bases.size()>3)bases.resize(3);
   // all additions are outside founder; common cores forbid the opposite special leg too.
   vector<I> ban;for(I r:V)if(!blocked[r]){blocked[r]=1;ban.push_back(r);}
   bool shared=none_of(C.begin(),C.end(),[&](I r){return r==12 || r==24;});I opp=V.back()==13?24:12;reserveB(opp);if(shared&&!blocked[opp]){blocked[opp]=1;ban.push_back(opp);}
   reserveB(capR);
   for(I r=1;r<=capR;r++)if(!blocked[r]){blocked[r]=1;A.push_back(r);minR=r+1;E z=sub(e,r);rootBranches++;go(z,6);A.pop_back();blocked[r]=0;}
   minR=1;for(I r:ban)blocked[r]=0;
  }else go(e,k);cores++;if(restricted&&cores%100==0)cerr<<"progress "<<V.back()<<" "<<cores<<" calls "<<calls[6]<<" "<<calls[5]<<" "<<calls[4]<<" "<<calls[3]<<" "<<calls[2]<<" "<<calls[1]<<" debt "<<debtPrune<<","<<debtPivot<<"\n";return;}
 for(int i=j;i+need<=(int)V.size();i++){I r=V[i];C.push_back(r);reserveB(r);blocked[r]=1;choose(V,i+1,need-1,k);blocked[r]=0;C.pop_back();}
}
void run(vector<I>V,int k){
 memset(calls,0,sizeof calls);memset(tests,0,sizeof tests);memset(candidates,0,sizeof candidates);memset(caps,0,sizeof caps);hits.clear();C.clear();A.clear();wc=cores=rootBranches=debtPrune=debtPivot=0;
 choose(V,0,(int)V.size()-k,k);
 cout<<"founder "<<V.back()<<" k "<<k<<" mode "<<mode<<" cores "<<cores<<" calls ";for(int i=min(k,6);i>=1;i--)cout<<calls[i]<<",";cout<<" tests ";for(int i=min(k,6);i>=1;i--)cout<<tests[i]<<",";cout<<" candidates ";for(int i=min(k,6);i>=1;i--)cout<<candidates[i]<<",";cout<<" caps ";for(int i=min(k,6);i>=1;i--)cout<<caps[i]<<",";cout<<" debtPrune "<<debtPrune<<" debtPivot "<<debtPivot<<" rootBranches "<<rootBranches<<" wildcard "<<wc<<" hits "<<hits.size()<<"\n";
 for(auto &x:hits){for(I r:x)cout<<r<<",";cout<<"\n";}cout<<flush;
}
int main(int argc,char**argv){int k=atoi(argv[1]);mode=argc>2?atoi(argv[2]):3;if(k==7){restricted=true;capR=argc>3?atoi(argv[3]):30;}vector<I>A(13),B(11);iota(A.begin(),A.end(),1);iota(B.begin(),B.end(),1);B.push_back(13);B.push_back(24);run(A,k);run(B,k);}
```
```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
from random import Random
A=tuple(range(1,14));B=tuple(range(1,12))+(13,24);g=Random(545)
ts=[F(p,q) for q in range(2,97) for p in range(1,q//2+1) if gcd(p,q)==1]
def norm(x):return abs(x-round(x))
found=0
for i in range(1000):
 C=sorted(g.sample(A if i%2==0 else B,6));O=[0]+sorted(g.sample(range(1,25),6));N=g.randrange(400,10**10)
 for t in ts:
  if not all(norm(c*t)-F(c,800)>F(3,41) for c in C):continue
  phases=sorted({(-a*t)%1 for a in O});u,v=max(zip(phases,phases[1:]+[phases[0]+1]),key=lambda p:p[1]-p[0])
  if (v-u)/2-F(O[-1],800)<=F(3,41):continue
  x=((u+v)/2)%1;tp=(round(N*t-x)+x)/N
  assert abs(tp-t)<=F(1,2*N)
  assert all(norm(a*tp)>F(3,41) for a in C+[N+e for e in O])
  found+=1;break
 else:raise AssertionError((C,O,N))
print('independent actual high-height rational witnesses',found)
for i in range(1000):
 C=sorted(g.sample(A if i%2==0 else B,6));O=[0]+sorted(g.sample(range(1,25),6));N=g.randrange(14,400)
 assert any(all(norm(a*t)>F(3,41) for a in C+[N+e for e in O]) for t in ts)
print('independent finite witness cards',1000)
```
```text
D 12 Q 96 N0 400 ncap 399 offsets 924 cores 3432 t 1403 highfail 0 highmiss 0 lowfail 1 lowmiss 1 max final q 95
D 16 Q 96 N0 400 ncap 399 offsets 8008 cores 3432 t 1403 highfail 0 highmiss 0 lowfail 1 lowmiss 1 max final q 95
D 20 Q 96 N0 400 ncap 399 offsets 38760 cores 3432 t 1403 highfail 0 highmiss 0 lowfail 1 lowmiss 1 max final q 95
D 24 Q 96 N0 400 ncap 399 offsets 134596 cores 3432 t 1403 highfail 0 highmiss 0 lowfail 1 lowmiss 1 max final q 95
miss n 14 off 0,2,4,6,8,10,12, cores 1
core 2,4,6,8,10,12,
independent actual high-height rational witnesses 1000
independent finite witness cards 1000
founder 13 k 7 mode 4 cores 1716 calls 8580,110783,686004,2142244,2889830,829162, tests 3468690,35788660,131989256,261488928,130442966,2755748, candidates 110783,686004,2142244,2889830,829162,0, caps 321,672,518,301,183,96, debtPrune 975 debtPivot 1632942 rootBranches 8580 wildcard 0 hits 2
2,4,6,8,10,12,14,16,18,20,22,24,26,
2,4,6,8,10,12,14,16,18,20,22,26,48,
founder 24 k 7 mode 4 cores 1716 calls 9372,139015,979523,3395115,5165083,1803419, tests 4528293,50992938,213104002,455667604,256932556,6733722, candidates 139015,979523,3395115,5165083,1803419,0, caps 340,672,590,332,206,124, debtPrune 698 debtPivot 2576314 rootBranches 9372 wildcard 0 hits 1
2,4,6,8,10,12,14,16,18,20,22,24,26,
founder 13 k 7 mode 3 cores 1716 calls 28248,326856,2132888,7742056,13664212,8623302, tests 11255956,110301128,409057602,873482567,491573859,19815579, candidates 326856,2132888,7742056,13664212,8623302,0, caps 356,672,588,350,231,109, rootBranches 28248 wildcard 0 hits 2
2,4,6,8,10,12,14,16,18,20,22,24,26,
2,4,6,8,10,12,14,16,18,20,22,26,48,
```
