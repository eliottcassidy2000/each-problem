# Transfer 571 exact phase atlas and one-cutter replay
Run the standard-library Python program and the C++ program separately (g++ -O3). Outputs are marked below.
```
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
 A=[]
 for R in combinations(range(12),2):
  I=tuple(x for x in range(12) if x not in R)
  S=safe(I,l)
  A.append((2*sum(b-a for a,b in S),R,len(S)))
 print(l,min(A),max(A),flush=True)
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
 A=[]
 for R in combinations(range(12),2):
  I=tuple(x for x in range(12) if x not in R);z=F(0)
  for x,y,s,c in masspieces(I,l):
   if s>0:x=max(x,(2*l-c)/s)
   elif s<0:y=min(y,(2*l-c)/s)
   elif c<=2*l:continue
   if x<y:z+=y-x
  A.append((2*z,R))
 print('slice>2l',l,min(A),max(A),flush=True)
def slice_measure(I,l,target):
 z=F(0)
 for x,y,s,c in masspieces(I,l):
  if s>0:x=max(x,(target-c)/s)
  elif s<0:y=min(y,(target-c)/s)
  elif c<=target:continue
  if x<y:z+=y-x
 return 2*z
def area(I,l):
 return 2*sum((y-x)*(s*(x+y)/2+c) for x,y,s,c in masspieces(I,l))
II=[tuple(i for i in range(12) if i not in R) for R in combinations(range(12),2)]
assert min(slice_measure(I,F(1,12),F(1,4)) for I in II)==F(1855,9504)
assert min(slice_measure(I,F(1,12),F(1,15)) for I in II)==F(25187,63000)
assert min(area(I,F(1,13)) for I in II)==F(13589,85176)
print("certified mass minima",F(1855,9504),F(25187,63000),F(13589,85176))
assert (F(1855,9504)-F(1,6))/12>F(1,500)
assert (F(25187,63000)-F(1,3))/15>F(1,500)
assert F(13589,85176)-F(220,40000)>F(2,13)
N=2**25;K=66*(N-1)
assert F(24*156*51,4*N)<F(1,500) # log N <25
print("short relation cutoff",K,6*K**3)
# full circle, count nonempty positive gap strips (unmerged).
PF=sorted({F(k,d) for d in range(1,12) for k in range(d+1)})
def strips(I):
 C=0
 for a,b in zip(PF,PF[1:]):
  m=(a+b)/2
  for s,g in gaps(I,m):
   c=g-s*m-F(2,13);x,y=a,b
   if s>0:x=max(x,-c/s)
   elif s<0:y=min(y,-c/s)
   elif c<=0:continue
   C+=x<y
 return C
assert max(map(strips,II))==164
assert F(13589,85176)-F(451,282**2)>F(2,13)
print("positive strip cap 164, single cutter origin cutoff 282")
=== output ===
1/13 (Fraction(5773, 8190), (0, 1), 6) (Fraction(1, 1), (5, 10), 1)
1/12 (Fraction(2353, 3780), (0, 1), 6) (Fraction(26849, 27720), (5, 10), 4)
1/11 (Fraction(1213, 2310), (0, 1), 6) (Fraction(11702, 12705), (5, 10), 5)
1/10 (Fraction(643, 1575), (0, 1), 4) (Fraction(1578, 1925), (5, 10), 8)
2/19 (Fraction(767, 1995), (0, 1), 4) (Fraction(1499, 2090), (5, 10), 10)
1/9 (Fraction(29, 81), (0, 1), 4) (Fraction(4181, 6930), (5, 10), 9)
slice>2l 1/13 (Fraction(78427, 270270), (3, 6)) (Fraction(46703, 98280), (5, 6))
slice>2l 1/12 (Fraction(17209, 71280), (4, 6)) (Fraction(13253, 35640), (5, 6))
slice>2l 1/11 (Fraction(1855, 8712), (4, 6)) (Fraction(12401, 43560), (5, 6))
certified mass minima 1855/9504 25187/63000 13589/85176
short relation cutoff 2214592446 65167744942785613501605195216
positive strip cap 164, single cutter origin cutoff 282
=== single cutter ===
#include <bits/stdc++.h>
using namespace std;using ll=long long;using I=__int128_t;
struct Q{ll n,d;};
bool lt(Q a,Q b){return I(a.n)*b.d<I(b.n)*a.d;}
Q mx(Q a,Q b){return lt(a,b)?b:a;}Q mn(Q a,Q b){return lt(a,b)?a:b;}
using V=vector<pair<Q,Q>>;
V cut(const V&L,ll w){V R;for(auto [a,b]:L){ll lo=max(0LL,ll(I(a.n)*w/a.d)-1),hi=I(b.n)*w/b.d;for(ll j=lo;j<=hi;j++){Q x=mx(a,{13*j+1,13*w}),y=mn(b,{13*j+12,13*w});if(lt(x,y))R.push_back({x,y});}}return R;}
int main(){
 long long cores=0,checks=0,small=0,bmax=0,wild=0;int last=0;vector<ll>example;
 for(int d:{1,2})for(int a=1;a<282*d;a++)if(gcd(a,d)==1)for(int i=0;i<12;i++)for(int j=i+1;j<12;j++){
  V L={{{0,1},{1,2}}};vector<ll>S;
  for(int z=0;z<12;z++)if(z!=i&&z!=j){S.push_back(a+z*d);L=cut(L,a+z*d);}
  cores++;if(L.empty()){wild++;continue;}
  // conservative lower bound on half-measure: floor each rational width times 10^12.
  ll mass=0;I N=0,D=1;
  for(auto [x,y]:L){I n=I(y.n)*x.d-I(x.n)*y.d,den=I(x.d)*y.d;mass+=ll(n*1000000000000LL/den);if(n*D>N*den)N=n,D=den;}
  if(I(mass)*13>1000000000000LL)continue;
  small++;last=max(last,a);
  ll B=ll(2*D/(13*N));bmax=max(bmax,B);
  for(ll w=1;w<=B;w++)if(find(S.begin(),S.end(),w)==S.end()){
   checks++;if(cut(L,w).empty()){wild++;example=S;example.push_back(w);}
  }
 }
 cout<<"cores "<<cores<<" small "<<small<<" checks "<<checks<<" max small offset "<<last<<" max cap "<<bmax<<" wild "<<wild<<endl;
 for(auto x:example)cout<<x<<" ";cout<<endl;
}
cores 37158 small 253 checks 772 max small offset 27 max cap 20 wild 0


```
