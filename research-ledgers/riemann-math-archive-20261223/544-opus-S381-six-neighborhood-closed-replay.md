# Exact C++ and independent rational replays

Save the first block as pivot.cpp, compile with g++ -O3 -std=c++17 pivot.cpp -o pivot; run ./pivot 6 3 for the full six-neighborhood proof (also supports mode 1 full-circle single-pivot and mode 2). Run ./pivot 5 3 for five; other k=1..4 accepted. Python block is an independent sorted search through three.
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
int mode;
void record(){auto x=C;x.insert(x.end(),A.begin(),A.end());sort(x.begin(),x.end());hits.insert(x);}
void go(const E&e,int k){
 calls[k]++;
 if(e.empty()){record();if(k>0)wc++;return;}
 E piv=e;if(mode>=3 && piv.back().second.n*2==piv.back().second.d){auto a=piv.back().first;piv.back().second={a.d-a.n,a.d};}
 P p=*max_element(piv.begin(),piv.end(),[](P a,P b){return longer(b,a);});
 I hi=upper(p,k);caps[k]=max(caps[k],hi);assert(hi<1000000000);
 reserveB(hi);
 if(k==1){for(I r=1;r<=hi;r++)if(!blocked[r]){tests[k]++;if(covers(e,r)){A.push_back(r);record();A.pop_back();}}return;}
 vector<I> V;
 for(I r=1;r<=hi;r++)if(!blocked[r]){tests[k]++;if(heavy(p,r,k))V.push_back(r);}
 if(mode>=2 && V.size()>1){ // compare 2nd and 3rd longest gaps; only if close lengths
  vector<P> ee=piv;sort(ee.begin(),ee.end(),longer);
  for(int j=1;j<min(3,(int)ee.size());j++){
   I up=upper(ee[j],k);if(up>2*hi)break;reserveB(up);
   vector<I> vv;for(I r=1;r<=up;r++)if(!blocked[r]){tests[k]++;if(heavy(ee[j],r,k)){vv.push_back(r);if(vv.size()>=V.size())break;}}
   if(vv.size()<V.size())V.swap(vv);
  }
  if(mode>=3 && V.size()>1 && ee.size()>1){
   I up=upper2(ee[0],ee[1],k);reserveB(up);vector<I> vv;
   for(I r=1;r<=up;r++)if(!blocked[r]){tests[k]++;if(heavy2(ee[0],ee[1],r,k)){vv.push_back(r);if(vv.size()>=V.size())break;}}
   if(vv.size()<V.size())V.swap(vv);
  }
 }
 candidates[k]+=V.size();
 // smallest among speeds that hit this state's marked density quota: after
 // each child the selected speed stays excluded for all later sibling branches.
 for(I r:V){assert(!blocked[r]);blocked[r]=1;A.push_back(r);E z=sub(e,r);go(z,k-1);A.pop_back();}
 for(I r:V)blocked[r]=0;
}
void choose(const vector<I>&V,int j,int need,int k){
 if(!need){E e={{{0,1},{1,mode>=3?2:1}}};for(I r:C)e=sub(e,r);go(e,k);cores++;return;}
 for(int i=j;i+need<=(int)V.size();i++){I r=V[i];C.push_back(r);reserveB(r);blocked[r]=1;choose(V,i+1,need-1,k);blocked[r]=0;C.pop_back();}
}
void run(vector<I>V,int k){
 memset(calls,0,sizeof calls);memset(tests,0,sizeof tests);memset(candidates,0,sizeof candidates);memset(caps,0,sizeof caps);hits.clear();C.clear();A.clear();wc=cores=0;
 choose(V,0,(int)V.size()-k,k);
 cout<<"founder "<<V.back()<<" k "<<k<<" mode "<<mode<<" cores "<<cores<<" calls ";for(int i=k;i>=1;i--)cout<<calls[i]<<",";cout<<" tests ";for(int i=k;i>=1;i--)cout<<tests[i]<<",";cout<<" candidates ";for(int i=k;i>=1;i--)cout<<candidates[i]<<",";cout<<" caps ";for(int i=k;i>=1;i--)cout<<caps[i]<<",";cout<<" wildcard "<<wc<<" hits "<<hits.size()<<"\n";
 for(auto &x:hits){for(I r:x)cout<<r<<",";cout<<"\n";}cout<<flush;
}
int main(int argc,char**argv){int k=atoi(argv[1]);mode=argc>2?atoi(argv[2]):1;vector<I>A(13),B(11);iota(A.begin(),A.end(),1);iota(B.begin(),B.end(),1);B.push_back(13);B.push_back(24);run(A,k);run(B,k);}
 ```
 ```python
from fractions import Fraction as F
from math import floor,ceil
from itertools import combinations
import random
L=F(1,14)
def pref(t):
 q=floor(t);f=t-q
 return F(q,7)+min(f,L)+max(F(0),f-1+L)
def quota(a,b,r,k):
 return k*(pref(b*r)-pref(a*r))>=r*(b-a)
def exact_clip(a,b,r):
 intervals=[]
 for j in range(ceil(r*a-L),floor(r*b+L)+1):
  x=max(a,F(j,r)-L/r);y=min(b,F(j,r)+L/r)
  if x<y:intervals.append((x,y))
 return intervals
def sub(E,r):
 z=[]
 for a,b in E:
  t=a
  for x,y in exact_clip(a,b,r):
   if x>t:z.append((t,x))
   t=y
  if t<b:z.append((t,b))
 return z
def test():
 g=random.Random(544)
 for _ in range(5000):
  a,b=sorted([F(g.randrange(0,500),500),F(g.randrange(0,500),500)])
  if a==b:continue
  r=g.randrange(1,300);k=g.randrange(1,7)
  mass=sum((y-x for x,y in exact_clip(a,b,r)),F(0))
  assert mass==(pref(r*b)-pref(r*a))/r
  assert quota(a,b,r,k)==(mass*k>=b-a)
  assert mass<= (b-a)/7+F(6,49*r)
 print('5000 independent interval cards')
def search(V,k):
 count=0;wild=0;hits=set()
 for core in combinations(V,len(V)-k):
  E=[(F(0),F(1))]
  for r in core:E=sub(E,r)
  def go(E,k,lo,A):
   nonlocal count,wild
   if not E:
    wild+=1;return
   a,b=max(E,key=lambda p:p[1]-p[0])
   hi=floor(F(6*k,7*(7-k))/(b-a))
   if k==1:
    for r in range(lo,hi+1):
     if r not in core:
      count+=1
      if not sub(E,r):hits.add(tuple(sorted(core+tuple(A+[r]))))
    return
   for r in range(lo,hi+1):
    if r not in core:
     go(sub(E,r),k-1,r+1,A+[r])
  go(E,k,1,[])
 print('independent sorted search',V[-1],k,count,wild,sorted(hits),flush=True)
 return hits
if __name__=='__main__':
 test()
 for V in [tuple(range(1,14)),tuple(range(1,12))+(13,24)]:
  for k in (1,2,3):search(V,k)
 ```
 ```text
founder 13 k 6 mode 3 cores 1716 calls 1716,26854,175757,667578,1490937,1190896, tests 589195,6745750,27653519,74534494,77023858,7817069, candidates 26854,175757,667578,1490937,1190896,0, caps 321,672,594,341,218,114, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 24 k 6 mode 3 cores 1716 calls 1716,30980,229865,954271,2177572,1730676, tests 725344,9050694,40424661,112451946,114145167,11721692, candidates 30980,229865,954271,2177572,1730676,0, caps 321,672,594,341,218,114, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 13 k 5 mode 3 cores 1287 calls 1287,8969,34505,81210,81059, tests 180494,990830,3266572,4936077,760910, candidates 8969,34505,81210,81059,0, caps 150,156,124,100,84, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 24 k 5 mode 3 cores 1287 calls 1287,10289,41519,99683,99419, tests 232621,1265329,4148498,6429573,925915, candidates 10289,41519,99683,99419,0, caps 150,156,124,106,84, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 13 k 5 mode 1 cores 1287 calls 1287,10978,55613,198696,321311, tests 72144,462870,1629478,3217405,1778463, candidates 10978,55613,198696,321311,0, caps 150,138,123,126,84, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 24 k 5 mode 1 cores 1287 calls 1287,13388,68394,245012,406489, tests 84467,608817,2077926,4148539,2386560, candidates 13388,68394,245012,406489,0, caps 150,138,131,106,84, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 13 k 6 mode 1 cores 1716 calls 1716,33732,406964,2305887,8729650,15490429, tests 207561,3217581,26879776,82895101,147686547,103685711, candidates 33732,406964,2305887,8729650,15490429,0, caps 321,657,578,338,223,113, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 24 k 6 mode 1 cores 1716 calls 1716,39599,530170,3358419,13499924,25722936, tests 245863,4296840,39370242,131938426,246722776,194051079, candidates 39599,530170,3358419,13499924,25722936,0, caps 321,657,578,338,223,113, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 13 k 1 mode 1 cores 13 calls 13, tests 110, candidates 0, caps 52, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 24 k 1 mode 1 cores 13 calls 13, tests 100, candidates 0, caps 35, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 13 k 2 mode 1 cores 78 calls 78,177, tests 990,2048, candidates 177,0, caps 54,62, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 24 k 2 mode 1 cores 78 calls 78,195, tests 1159,1960, candidates 195,0, caps 60,52, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 13 k 3 mode 1 cores 286 calls 286,1041,2526, tests 5953,19318,25116, candidates 1041,2526,0, caps 88,75,76, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 24 k 3 mode 1 cores 286 calls 286,1170,2976, tests 6835,23123,26998, candidates 1170,2976,0, caps 102,75,62, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 13 k 4 mode 1 cores 715 calls 715,3679,14461,29250, tests 23742,103998,266290,224715, candidates 3679,14461,29250,0, caps 104,102,89,76, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder 24 k 4 mode 1 cores 715 calls 715,4612,18493,38234, tests 27392,134608,346161,280670, candidates 4612,18493,38234,0, caps 104,102,89,76, wildcard 0 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
5000 independent interval cards
independent sorted search 13 1 110 0 [(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13), (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24)]
independent sorted search 13 2 1953 0 [(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13), (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24)]
independent sorted search 13 3 17497 0 [(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13), (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24)]
independent sorted search 24 1 100 0 [(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13), (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24)]
independent sorted search 24 2 1882 0 [(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13), (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24)]
independent sorted search 24 3 17634 0 [(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13), (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24)]
 ```
