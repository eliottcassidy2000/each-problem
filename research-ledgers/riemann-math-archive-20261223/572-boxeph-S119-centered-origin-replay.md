# Transfer 572 exact certificate and finite-bank replay
The Python check imports the named phase atlas from the prior transfer; the relevant definitions are printed after it. The C++ scan was run with argument 200. The growing 201..500 bank is not included.
```
from fractions import Fraction as F
# use exact atlas
s=open('r571phase.py').read()
exec(s.split('for l in [')[0])
exec('def masspieces'+s.split('def masspieces')[1].split('for l in [')[0])
def measure(vals,t):
 z=F(0)
 for x,y,k,c in vals:
  if k>0:x=max(x,(t-c)/k)
  elif k<0:y=min(y,(t-c)/k)
  elif c<=t:continue
  if x<y:z+=2*(y-x)
 return z
II=[tuple(x for x in range(12) if x not in R) for R in combinations(range(12),2)]
l=F(1,13);A=F(4000);r0=F(89,500);r1=F(1013,195000)
l0=F(2,25);lc=F(1,12);lv=F(1003,10000);J=9
G=min(measure(masspieces(I,l0),0) for I in II);M=min(measure(masspieces(I,lc),F(6,25)) for I in II)
assert G==F(499,750)
assert G>4*l+2*r0
assert l0-F(11,4*A)>l and r0/2<F(1,2)-l
assert M==F(59617,297000) and M>2*lv
assert lv-r1*J/2==l and lc-F(11*J,4*A)>l
assert J*(F(6,25)-2*l)>2*l*(1-2*l)/r0
L=(1-l)/(1+F(11,2*A))-l/(1-F(11,2*A))
assert L*(1-4*l)>4*l*(1-2*l)/F(1,2)
assert (1-l)/(1+F(11,2*A))-l/F(3,10)>2*l/F(3,10)
assert F(1,4)-F(3,20)>l
assert 1-2*l-F(11,A)*(1/(4*r1)+F(1,2))>2*l+2*l*(1-2*l)/F(3,10)
assert F(11,2*A)*(1/(2*r1)+F(1,2))<F(1,2)-l
print('phase atlas minima',G,M,'all 66 index sets; conservative centered-origin bound',A)
--- phase atlas dependency ---
from fractions import Fraction as F
from itertools import combinations
from math import floor
P=sorted({F(k,d) for d in range(1,12) for k in range(d//2+1)}|{F(1,2)})
def gaps(I,r):
 p=sorted((i*r%1,i) for i in I)
 return [(p[(k+1)%len(p)][1]-p[k][1],p[(k+1)%len(p)][0]-p[k][0]+(k==len(p)-1)) for k in range(len(p))]
def safe(I,l):
 S=[]
 for a,b in zip(P,P[1:]):
  mid=(a+b)/2
  x,y=a,b
  for s,g in gaps(I,mid):
   c=g-s*mid
   if s>0:y=min(y,(2*l-c)/s)
   elif s<0:x=max(x,(2*l-c)/s)
   elif c>2*l:x,y=b,a;break
  if x>=y:S.append((a,b))
  else:
   if a<x:S.append((a,x))
   if y<b:S.append((y,b))
 # merge
 R=[]
 for a,b in S:
  if R and R[-1][1]==a:R[-1]=(R[-1][0],b)
  else:R.append((a,b))
 return R
for l in [F(1,13),F(1,12),F(1,11),F(1,10),F(2,19),F(1,9)]:
def masspieces(I,l):
 # F(t)=sum of positive affine gaps minus 2l, exact piecewise affine
 S=[]
 for a,b in zip(P,P[1:]):
  mid=(a+b)/2
  G=[(s,g-s*mid-2*l) for s,g in gaps(I,mid)]
  B=sorted({a,b}|{-c/s for s,c in G if s and a<-c/s<b})
  for x,y in zip(B,B[1:]):
   z=(x+y)/2;good=[(s,c) for s,c in G if s*z+c>0]
   S.append((x,y,sum(s for s,c in good),sum(c for s,c in good)))
 return S
for l in [F(1,13),F(1,12),F(1,11)]:
--- scan ---
#include <bits/stdc++.h>
using namespace std;using ll=long long;using I=__int128_t;
struct Q{ll n,d;};
bool lt(Q a,Q b){return I(a.n)*b.d<I(b.n)*a.d;}
Q mx(Q a,Q b){return lt(a,b)?b:a;}Q mn(Q a,Q b){return lt(a,b)?a:b;}
using V=vector<pair<Q,Q>>;
V cut(const V&L,ll w){V R;for(auto [a,b]:L){ll lo=max(0LL,ll(I(a.n)*w/a.d)-1),hi=I(b.n)*w/b.d;for(ll j=lo;j<=hi;j++){Q x=mx(a,{13*j+1,13*w}),y=mn(b,{13*j+12,13*w});if(lt(x,y))R.push_back({x,y});}}return R;}
pair<I,I> width(const V&L){I N=0,D=1;for(auto [a,b]:L){I n=I(b.n)*a.d-I(a.n)*b.d,den=I(a.d)*b.d;if(n*D>N*den)N=n,D=den;}return {N,D};}
bool cover(const V&L,ll w){
 for(auto [a,b]:L){
  // closed bad interval [j-1/13,j+1/13] contains scaled open interval
  I hi=(I(13)*w*a.n+a.d)/(13*a.d);
  I m=I(13)*w*b.n-b.d;
  I lo=m<=0?0:(m+13*b.d-1)/(13*b.d);
  if(lo>hi)return false;
 }return true;
}
int main(int argc,char**argv){
 int A=atoi(argv[1]);ll cores=0,nv=0,nw=0,wild=0;set<vector<ll>>wins;
 for(int d:{1,2})for(int a=1;a<=A*d;a++)if(gcd(a,d)==1){
  for(int i=0;i<12;i++)for(int j=i+1;j<12;j++){
   V L={{{0,1},{1,2}}};vector<ll>S;int bits=0;bool pzero=0;int div=0;
   for(int z=0;z<12;z++)if(z!=i&&z!=j){ll v=a+z*d;S.push_back(v);L=cut(L,v);pzero|=v%13==0;bits|=1<<(v%13);for(int m=2;m<=12;m++)if(v%m==0)div|=1<<m;}
   cores++;if(L.empty()){wild++;continue;}
   auto [N,D]=width(L);
   ll B=44*D/(13*9*N); // 2-cut cutoff 44/[117 L]
   for(ll v=1;v<=B;v++){
    if(find(S.begin(),S.end(),v)!=S.end())continue;
    // d2 requires at least one even outsider; if v odd, W divisible120
    int dv=div;for(int m=2;m<=12;m++)if(v%m==0)dv|=1<<m;
    ll step=1;for(int m=2;m<=12;m++)if(!(dv>>m&1))step=lcm(step,(ll)m);
    auto J=cut(L,v);nv++;if(J.empty()){wild++;continue;}
    auto [NN,DD]=width(J);ll C=2*DD/(13*NN);
    if(C<=v)continue;
    for(ll w=(v/step+1)*step;w<=C;w+=step){
     if(find(S.begin(),S.end(),w)!=S.end())continue;
     if(!pzero&&v%13&&w%13&&(bits|(1<<(v%13))|(1<<(w%13)))!=8190)continue;
     nw++;
     if(cover(J,w)){
      auto Z=S;Z.push_back(v);Z.push_back(w);sort(Z.begin(),Z.end());wins.insert(Z);
     }
    }
   }
  }
  if(a%20==1)cerr<<"d "<<d<<" a "<<a<<" cores "<<cores<<" v "<<nv<<" w "<<nw<<" wins "<<wins.size()<<endl;
 }
 cout<<"cores "<<cores<<" v "<<nv<<" w "<<nw<<" wild "<<wild<<" wins "<<wins.size()<<endl;
 for(auto X:wins){for(ll x:X)cout<<x<<" ";cout<<endl;}
}
cores 26400 v 1959409 w 2334192 wild 0 wins 1
1 2 3 4 5 6 7 8 9 10 11 12 

```
