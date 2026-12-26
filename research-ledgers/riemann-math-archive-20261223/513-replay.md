# Transfer 513 replay

Each section is a file. See the transfer note for inputs and partition commands.

## gcd513.py

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
from collections import Counter
from random import Random
def compatible(A,B):
 d,r,_=A;e,s,_=B
 return (r+s)*lcm(d,e)<=1
def collapse(A,reverse=False):
 A=list(A);steps=0
 while True:
  pairs=[(i,j) for i,j in combinations(range(len(A)),2) if compatible(A[i],A[j])]
  if not pairs:break
  i,j=pairs[-1 if reverse else 0];d,r,x=A[i];e,s,y=A[j]
  A[i]=(gcd(d,e),min(r,s),x|y);A.pop(j);steps+=1
 return tuple(sorted(A)),steps
def direct(A):
 Q=lcm(*(lcm(d,r.denominator) for d,r,_ in A));events={0:0,Q:0}
 for i,(d,r,_) in enumerate(A):
  er=r*Q;assert er.denominator==1;er=int(er)
  for k in range(d+1):
   p=k*(Q//d);a=max(0,p-er);b=min(Q,p+er)
   if a<b:events[a]=events.get(a,0)^(1<<i);events[b]=events.get(b,0)^(1<<i)
 state=0;p=0;tot=0;all=(1<<len(A))-1
 for q,m in sorted(events.items()):
  if state==all:tot+=q-p
  state^=m;p=q
 return F(tot,Q)
def check(V,H):
 A=[(v,h/v,1<<i) for i,(v,h) in enumerate(zip(V,H))]
 B,s=collapse(A);C,t=collapse(A,True);assert B==C and s==t
 X=direct(A);Y=direct(B);assert X==Y,(V,H,A,B,X,Y)
 if len(B)==1:
  d,r,_=B[0];assert Y==2*d*r
 return len(B)
stats=Counter()
for V in combinations(range(1,17),7):
 r=check(V,[F(1,14)]*7);stats[r]+=1
print('seven-subsets [1,16]',stats)
rng=Random(513);R=Counter()
for _ in range(2000):
 V=sorted(rng.sample(range(1,81),rng.randint(2,9)));H=[F(rng.randint(1,5),rng.randint(10,50)) for v in V];r=check(V,H);R['cases']+=1;R['merged']+=r<len(V);R['single']+=r==1
print('arbitrary distinct margins',R)
# exact equivalence of pair containment floor and no-wrap criterion
N=0
for a in range(1,40):
 for b in range(a,40):
  for h in [F(1,14),F(2,25),F(1,8),F(1,4),F(1,2)]:
   A=[(a,h/a,1),(b,h/b,2)]
   assert (direct(A)==2*h*gcd(a,b)/b)==compatible(*A)
   N+=1
print('pair iff',N)
```

## threshold513.py

```python
from itertools import combinations
from math import gcd,lcm
from fractions import Fraction as F
def merge(V):
 A=[(v,v) for v in V]
 while True:
  for i,j in combinations(range(len(A)),2):
   d,v=A[i];e,w=A[j]
   if lcm(d,e)*(v+w)<=14*v*w:A[i]=(gcd(d,e),max(v,w));A.pop(j);break
  else:return A
def measure(V):
 Q=14*lcm(*V);E={0:0,Q:0}
 for j,v in enumerate(V):
  for k in range(v+1):
   x=max(0,(14*k-1)*(Q//(14*v)));y=min(Q,(14*k+1)*(Q//(14*v)))
   if x<y:E[x]=E.get(x,0)^(1<<j);E[y]=E.get(y,0)^(1<<j)
 s=0;a=0;z=0
 for b,w in sorted(E.items()):
  if s==(1<<len(V))-1:z+=b-a
  s^=w;a=b
 return F(z,Q)
for N in range(7,27):
 n=0;bad=0;extra=0;first=None
 for B in combinations(range(1,N),6):
  V=(*B,N);R=merge(V);n+=1
  if len(R)>1:
   bad+=1;z=measure(V);g=F(gcd(*V),7*N)
   if z>g:extra+=1;first=first or (V,R,z,g)
 print(N,n,bad,extra,first,flush=True)
 if extra:break
```

## sharp513.py

```python
from fractions import Fraction as F
from itertools import combinations
from math import lcm,gcd
def badsets(N):
 Q=14*lcm(*range(1,N+1));E={0:0,Q:0}
 for v in range(1,N+1):
  u=Q//(14*v)
  for k in range(v+1):
   a=max(0,(14*k-1)*u);b=min(Q,(14*k+1)*u)
   if a<b:E[a]=E.get(a,0)^(1<<v);E[b]=E.get(b,0)^(1<<v)
 S=0;x=0;hits=set();example=None
 for y,w in sorted(E.items()):
  if y>x and S.bit_count()>=7:
   t=F(x+y,2*Q);V=[v for v in range(1,N+1) if S>>v&1]
   C={v:F((v*t+F(1,2)).__floor__(),v) for v in V}
   if len(set(C.values()))>1:
    for B in combinations(V,7):
     if len({C[v] for v in B})>1:
      hits.add(B)
      if example is None:example=(B,t,tuple(C[v] for v in B))
  S^=w;x=y
 return hits,example
for N in range(7,61):
 A,ex=badsets(N)
 if A:print('first actual extra',N,'sets',len(A), sorted(A),'example',ex);break
 else:print('no extra',N)
```

## width513.py

```python
from fractions import Fraction as F
from math import gcd,lcm
from collections import Counter,defaultdict
from random import Random
def width(a,b,h):
 g=gcd(a,b);A=a//g;B=b//g;R=h*(A+B);S=h*abs(A-B);n=R.__ceil__()-1
 return tuple(sorted([((R-abs(k))-max(F(0),S-abs(k)))/(g*A*B) for k in range(-n,n+1)]*g))
def direct(a,b,h):
 Q=h.denominator*lcm(a,b);E={0:0,Q:0}
 for i,v in enumerate((a,b)):
  for k in range(v+1):
   p=k*Q//v;r=h*Q/v
   assert r.denominator==1;r=int(r);x=max(0,p-r);y=min(Q,p+r)
   if x<y:E[x]=E.get(x,0)^(1<<i);E[y]=E.get(y,0)^(1<<i)
 P=[];s=0;p=0
 for q,w in sorted(E.items()):
  if s==3 and q>p:
   if P and P[-1][1]==p:P[-1]=(P[-1][0],q)
   else:P.append((p,q))
  s^=w;p=q
 if len(P)>1 and P[0][0]==0 and P[-1][1]==Q:
  P=[(P[-1][0],P[0][1]+Q)]+P[1:-1]
 return tuple(sorted(F(y-x,Q) for x,y in P))
rng=Random(513);N=0
for _ in range(2000):
 a,b=[rng.randrange(1,100) for i in range(2)];q=rng.randrange(3,80);h=F(rng.randrange(1,(q+1)//2),q)
 assert width(a,b,h)==direct(a,b,h);N+=1
print('width profiles',N)
for h in [F(1,14),F(2,25),F(1,4)]:
 C=defaultdict(list)
 for b in range(1,61):
  for a in range(1,b+1):C[width(a,b,h)].append((a,b))
 ambig=[A for A in C.values() if len(A)>1]
 extra=[A for A in ambig if any(h*(a+b)>gcd(a,b) for a,b in A)]
 print(h,'fiber count',len(C),'ambiguous',len(ambig),'nontrivial overlap ambiguous',len(extra),'first example',extra[0] if extra else None)
```

## decode513.py

```python
from fractions import Fraction as F
from math import gcd
from collections import Counter
from functools import reduce
def width(a,b,h):
 g=gcd(a,b);A=a//g;B=b//g;R=h*(A+B);S=h*abs(A-B);n=R.__ceil__()-1
 return Counter({}) if n<0 else Counter([((R-abs(k))-max(F(0),S-abs(k)))/(g*A*B) for k in range(-n,n+1)]*g)
def dec(W,h):
 maxw=max(W);b=int(2*h/maxw);assert F(b)==2*h/maxw
 partial=sorted(set(W)-{maxw})
 if not partial:
  N=W[maxw];out=[]
  for g in range(1,b+1):
   if b%g or N%g or (N//g)%2==0:continue
   B=b//g;J=(N//g-1)//2
   cap=min(B,(B-F(J,h)).__floor__(),(F(J+1,h)-B).__floor__())
   out.extend(g*A for A in range(1,cap+1) if gcd(A,B)==1)
  return sorted(out)
 g=reduce(gcd,W.values());B=b//g
 if len(partial)>=2:
  delta=partial[-1]-partial[-2]
  A=1/(g*B*delta);assert A.denominator==1
  return [g*int(A)]
 w=partial[0];k=(W[maxw]//g+1)//2
 if h*B==k:
  assert b*w==h
  return [g*A for A in range(1,B+1) if gcd(A,B)==1 and h*A<=1]
 A=(h*B-k)/(b*w-h);assert A.denominator==1
 return [g*int(A)]
checks=0;multi=0;partial=0
for h in [F(1,14),F(2,25),F(1,7),F(1,4),F(3,11),F(7,17)]:
 for b in range(1,81):
  W={}
  for a in range(1,b+1):
   v=width(a,b,h);tu=tuple(sorted(v.items()));W.setdefault(tu,[]).append(a)
  for v,A in W.items():
   D=dec(dict(v),h);assert D==A,(h,b,v,D,A);checks+=1;multi+=len(D)>1;partial+=len(v)>1
print('decoder fibers',checks,'ambig',multi,'partial',partial)
```

## masks513.py

```python
from fractions import Fraction as F
from math import gcd
from random import Random
from itertools import product
Q=693000;h=F(2,25);rng=Random(513)
def actual(c,m,u,x):
 return sum(1<<j for j in range(c) if min((u*(x+j)/m)%1,(-u*(x+j)/m)%1)<=h)
def masks(c,m,k):
 return {sum(1<<j for j in range(c) if (a+d*j)%m<k) for a in range(m) for d in range(m) if gcd(d,m)==1}
N=0
for _ in range(300):
 c=rng.randint(2,42);D=[m for m in range(1,c+1) if c%m==0];Ffix=[]
 for i in range(rng.randint(1,3)):
  m=rng.choice(D);u=rng.randint(1,150)
  while gcd(u,m)>1:u+=1
  Ffix.append((m,u))
 x0=rng.randrange(Q//2-1000);x1=x0+rng.randrange(1,1001);E={x0,x1}
 for m,u in Ffix:
  for k in range(-m,u//2+m+1):
   for sign in [-2,2]:
    z=F((25*k+sign*m)*Q,25*u)
    if x0<z<x1:E.add(z.__floor__());E.add(z.__ceil__())
 E=sorted(E)
 for a,b in zip(E,E[1:]):
  if b-a<=1:continue
  vals=[F(a+(b-a)*s, Q) for s in [F(1,10),F(1,2),F(9,10)]]
  for m,u in Ffix:
   assert len({actual(c,m,u,x) for x in vals})==1
  for x in vals:
   K=0
   for m,u in Ffix:K|=actual(c,m,u,x)
   free=((1<<c)-1)^K
   for m in D:
    k=4*m//25
    aa=max((p&free).bit_count() for p in masks(c,m,k));bb=max((p&free).bit_count() for p in masks(c,m,k+1))
    v=rng.randint(1,200)
    while gcd(v,m)>1:v+=1
    M=actual(c,m,v,x);hi=int((v*x+2*F(m,25))%1<=F(4*m%25,25))
    # avoid exact stripe endpoints (null)
    if (v*x+2*F(m,25))%1 in (0,F(4*m%25,25)):continue
    assert (M&free).bit_count()<=aa+(bb-aa)*hi
    N+=1
print('physical breakpoint/capacity checks',N)
```

## physical513.cc

```cpp
#define main oldmain
#include "deep509.cc"
#undef main
const int T=128;
using A6=array<int,6>;
struct Test{A6 w;int tau;};
vector<Test> tests(A6 M,vector<int> P,int fixed){
 vector<int> R;for(int j=0;j<6;j++)if(j!=fixed)R.push_back(M[j]);
 vector<int> F;for(int p:P)if(!(p>>fixed&1)){int y=0,k=0;for(int j=0;j<6;j++)if(j!=fixed){y|=((p>>j)&1)<<k;k++;}F.push_back(y);}
 if(F.empty())return {{{0,0,0,0,0,0},1}};
 vector<Test>out;
 for(int n=1;n<243;n++){int x=n;Test a{};bool ok=true;for(int j=0;j<5;j++){a.w[j]=x%3;x/=3;if(j&&R[j]==R[j-1]&&a.w[j]>a.w[j-1])ok=false;}if(!ok)continue;
  int tau=100;for(int p:F){int s=0;for(int j=0;j<5;j++)if(p>>j&1)s+=a.w[j];tau=min(tau,s);}if(!tau)continue;a.tau=tau;out.push_back(a);
 }
 sort(out.begin(),out.end(),[](const auto& a,const auto& b){return accumulate(a.w.begin(),a.w.end(),0)*b.tau<accumulate(b.w.begin(),b.w.end(),0)*a.tau;});
 vector<Test>keep;
 for(auto a:out){bool dom=false;for(auto b:keep){bool yes=true;for(int j=0;j<5;j++)if(b.w[j]*a.tau>a.w[j]*b.tau)yes=false;if(yes){dom=true;break;}}if(!dom)keep.push_back(a);}
 return keep;
}
vector<Card> cut(const Card&base,int m,int u){
 // Complement of high stripe, using enlarged excluded intervals and inward rounding.
 int f=4*m%25,sh=2*m%25;vector<I>A;
 for(auto [a,b]:base.v){
  int left=a;int k0=max(0LL,(25LL*u*a+sh*Q)/(25LL*Q)-1),k1=(25LL*u*b+sh*Q)/(25LL*Q)+1;
  for(int k=k0;k<=k1;k++){long long l=(25LL*k-sh)*Q,r=l+f*Q,den=25LL*u;if(r<=0)continue;
   int lo=max(0LL,l<0?0:l/den),hi=divceil(r,den);
   if(lo>=b)break;if(hi<=a)continue;
   lo=max(lo,a);hi=min(hi,b);
   if(left<lo)A.emplace_back(left,lo);left=max(left,hi);if(left>=b)break;
  }
  if(left<b)A.emplace_back(left,b);
 }
 vector<Card>C;if(A.empty())return C;int len=0;for(auto[a,b]:A)len+=b-a;
 C.push_back({A,len});
 sort(A.begin(),A.end(),[](const auto& a,const auto& b){return a.second-a.first>b.second-b.first;});
 for(int j=0;j<min(3,(int)A.size());j++)C.push_back({{A[j]},A[j].second-A[j].first});
 return C;
}
using Sum=array<int,7>;
Sum eval(const Card& C,int m,int fixedm,int fixedu){
 int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25),len=C.len;vector<int>V;
 for(int u=(m==1?13:1);u<=T;u++)if(gcd(u,m)==1 &&(m!=fixedm||u!=fixedu)){
  long long D=0;for(auto [a,b]:C.v)D+=prim((long long)u*b+sh,f)-prim((long long)u*a+sh,f);
  V.push_back(divceil(D,u));
 }
 long long den=(long long)Q*(T+1);
 int tail=min<long long>(len,divceil((long long)f*len*(T+1)+(long long)C.v.size()*f*(Q-f),den));
 for(int j=0;j<6;j++)V.push_back(tail);
 if(V.size()>6){nth_element(V.begin(),V.begin()+6,V.end(),greater<int>());V.resize(6);}sort(V.rbegin(),V.rend());
 Sum S{};for(int i=1;i<=6;i++)S[i]=S[i-1]+V[i-1];return S;
}
struct Cache{vector<Card>C;map<int,vector<Sum>>S;};
using Vec=vector<int>;
struct TT{Vec w;int tau;};
vector<TT> tests2(A6 M,const Vec&P,int a,int b=-1,int c=-1){
 Vec R;for(int j=0;j<6;j++)if(j!=a&&j!=b&&j!=c)R.push_back(M[j]);
 Vec F;for(int p:P)if(!(p>>a&1)&&(b<0||!(p>>b&1))&&(c<0||!(p>>c&1))){int y=0,k=0;for(int j=0;j<6;j++)if(j!=a&&j!=b&&j!=c){y|=((p>>j)&1)<<k;k++;}F.push_back(y);}
 if(F.empty())return {{Vec(R.size()),1}};
 int N=1;for(int x:R)N*=3;
 vector<TT>out;
 for(int n=1;n<N;n++){int x=n;TT a{};a.w.resize(R.size());bool ok=true;for(int j=0;j<(int)R.size();j++){a.w[j]=x%3;x/=3;if(j&&R[j]==R[j-1]&&a.w[j]>a.w[j-1])ok=false;}if(!ok)continue;int t=100;for(int p:F){int s=0;for(int j=0;j<(int)R.size();j++)if(p>>j&1)s+=a.w[j];t=min(t,s);}if(!t)continue;a.tau=t;out.push_back(a);}
 sort(out.begin(),out.end(),[](const auto& a,const auto& b){return accumulate(a.w.begin(),a.w.end(),0)*b.tau<accumulate(b.w.begin(),b.w.end(),0)*a.tau;});
 vector<TT>keep;
 for(auto a:out){bool dom=false;for(auto b:keep){bool yes=true;for(int j=0;j<(int)R.size();j++)if(b.w[j]*a.tau>a.w[j]*b.tau)yes=false;if(yes){dom=true;break;}}if(!dom)keep.push_back(a);}return keep;
}
using S7=array<int,7>;
const int S=128,BMAX=128;
vector<S7> suffix(const Card&C,int m,int f1,int u1,int f2=-1,int u2=-1){
 int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25);
 long long den=(long long)Q*(S+1);
 int tail=min<long long>(C.len,divceil((long long)f*C.len*(S+1)+(long long)C.v.size()*f*(Q-f),den));
 vector<S7> vals(S+1);S7 top{};for(int i=1;i<=6;i++)top[i]=tail;vals[S]=top;
 for(int u=S;u>0;u--){
  if(u>=(m==1?13:1)&&gcd(u,m)==1&&(m!=f1||u!=u1)&&(m!=f2||u!=u2)){
   long long D=0;for(auto [a,b]:C.v)D+=prim((long long)u*b+sh,f)-prim((long long)u*a+sh,f);int mass=divceil(D,u);
   for(int k=1;k<=6;k++)if(mass>top[k]){for(int j=6;j>k;j--)top[j]=top[j-1];top[k]=mass;break;}
  }
  vals[u-1]=top;
 }return vals;
}
struct BC{vector<Card>C;map<int,vector<vector<S7>>>Z;};
int upper(const Vec&R,const TT&t,map<int,vector<vector<S7>>>&Z,int j,int k){
 int up=0;for(int p=0;p<(int)R.size();){int q=p+1;while(q<(int)R.size()&&R[q]==R[p])q++;auto&z=Z[R[p]][j][k];for(int h=p;h<q;h++)up+=t.w[h]*z[h-p+1];p=q;}return up;
}
struct Gate{int B=10000,j=-1;TT t;Vec cap;};
Gate gate(BC&C,const Vec&R,const vector<TT>&Ts,int m,int u,long long&checks,int m2=-1,int u2=-1){
 Gate g;
 if(C.C.empty()||Ts.empty())return g;
 for(int v:R)if(!C.Z.count(v)){vector<vector<S7>>Z;for(auto&a:C.C)Z.push_back(suffix(a,v,m,u,m2,u2));C.Z[v]=move(Z);}
 for(int j=0;j<(int)C.C.size();j++)for(auto&t:Ts){
  if(g.B==0)return g;
  int a=0,b=min(BMAX,g.B-1);
  if(b<0)continue;
  auto bad=[&](int k){checks++;return upper(R,t,C.Z,j,k)<t.tau*C.C[j].len;};
  if(!bad(b))continue;
  while(a<b){int h=(a+b)/2;if(bad(h))b=h;else a=h+1;}
  if(a<g.B){g.B=a;g.t=t;g.j=j;}
 }
 if(g.B<10000&&g.B>0){
  vector<pair<int,int>>grp;for(int p=0;p<(int)R.size();){int q=p+1;while(q<(int)R.size()&&R[q]==R[p])q++;grp.emplace_back(p,q);p=q;}
  auto val=[&](int h,int c){auto[p,q]=grp[h];auto&z=C.Z[R[p]][g.j][c];int sum=0;for(int k=p;k<q;k++)sum+=g.t.w[k]*z[k-p+1];return sum;};
  auto cost=[&](int h,int c){int v=R[grp[h].first],n=0;for(int x=v==1?13:1;x<=c;x++)if(gcd(x,v)==1&&(v!=m||u!=x)&&(v!=m2||u2!=x))n++;return n;};
  int N=grp.size(),target=g.t.tau*C.C[g.j].len,bc=INT_MAX;Vec G(N),caps;iota(G.begin(),G.end(),0);
  do {Vec cv(N,g.B);int total=0;for(int h=0;h<N;h++)total+=val(h,cv[h]);assert(total<target);
   for(int h:G){int rest=total-val(h,cv[h]),a=0,b=cv[h];while(a<b){int z=(a+b)/2; if(rest+val(h,z)<target)b=z;else a=z+1;}cv[h]=a;total=rest+val(h,a);}
   int n=0;for(int h=0;h<N;h++)n+=cost(h,cv[h]);if(n<bc){bc=n;caps=cv;}
  }while(next_permutation(G.begin(),G.end()));
  g.cap.resize(R.size());for(int h=0;h<N;h++)for(int p=grp[h].first;p<grp[h].second;p++)g.cap[p]=caps[h];
 }
 return g;
}
bool check2(const vector<Card>&C,Vec R,vector<TT>&T,int m1,int u1,int m2,int u2,long long&checks){
 if(C.empty()||T.empty())return false;
 for(auto&a:C){
  map<int,Sum>Z;
  for(int m:R)if(!Z.count(m)){auto s=suffix(a,m,m1,u1,m2,u2)[0];Z[m]=s;}
  for(auto&t:T){int up=0;for(int p=0;p<(int)R.size();){int q=p+1;while(q<(int)R.size()&&R[q]==R[p])q++;auto&z=Z[R[p]];for(int h=p;h<q;h++)up+=t.w[h]*z[h-p+1];p=q;}checks++;if(up<t.tau*a.len)return true;}
 }
 return false;
}
using ULL=unsigned long long;
using Fixed=vector<pair<int,int>>;
map<tuple<int,int,int>,vector<ULL>>mbank;
const vector<ULL>& masks(int c,int m,int k){
 auto key=make_tuple(c,m,k);auto it=mbank.find(key);if(it!=mbank.end())return it->second;
 vector<ULL>V;for(int d=0;d<m;d++)if(gcd(d,m)==1){for(int a=0;a<m;a++){ULL z=0;for(int j=0;j<c;j++)if((a+d*j)%m<k)z|=1ULL<<j;V.push_back(z);}}
 sort(V.begin(),V.end());V.erase(unique(V.begin(),V.end()),V.end());return mbank.emplace(key,move(V)).first->second;
}
ULL actual(int c, const Fixed&F,int a,int b){
 ULL M=0;
 for(auto[m,u]:F){long long den=2LL*Q*m;
  for(int j=0;j<c;j++){long long r=(long long)u*(a+b+2LL*Q*j)%den;if(25*min(r,den-r)<=2*den)M|=1ULL<<j;}}
 return M;
}
vector<Card>groupcards(const Card&C,int c,const Vec&R,const Fixed&F, vector<vector<int>>&sig,bool&impossible){
 set<int>E;
 for(auto[m,u]:F)for(int k=-m;k<=u/2+m;k++)for(int sign:{-2,2}){
  long long x=(25LL*k+sign*m)*Q,den=25LL*u;
  if(x<0||x>den*(Q/2))continue;int a=x/den,b=divceil(x,den);E.insert(a);E.insert(b);
 }
 map<vector<int>,vector<I>>G;
 vector<int>M,S;for(int v:R){if(M.empty()||v!=M.back()){M.push_back(v);S.push_back(1);}else S.back()++;}
 map<ULL,vector<int>>cache;
 for(auto[a,b]:C.v){vector<int>Z{a};for(auto p=E.upper_bound(a);p!=E.end()&&*p<b;p++)Z.push_back(*p);Z.push_back(b);
  for(int j=1;j<(int)Z.size();j++){int x=Z[j-1],y=Z[j];if(y-x<=1)continue;ULL mask=actual(c,F,x,y),free=((1ULL<<c)-1)^mask;
   vector<int>key;auto it=cache.find(mask);
   if(it!=cache.end())key=it->second;else{
    int rhs=__builtin_popcountll(free);key.push_back(0);int cap=0;
    for(int i=0;i<(int)M.size();i++){int m=M[i],k=4*m/25,a0=0,a1=0;for(auto p:masks(c,m,k))a0=max(a0,__builtin_popcountll(p&free));for(auto p:masks(c,m,k+1))a1=max(a1,__builtin_popcountll(p&free));
     rhs-=S[i]*a0;key.push_back(a1-a0);cap+=S[i]*(a1-a0);}
    key[0]=rhs;cache[mask]=key;if(rhs>cap){impossible=true;return {};}
   }
   if(key[0]<=0)continue;auto&A=G[key];if(!A.empty()&&A.back().second==x)A.back().second=y;else A.emplace_back(x,y);
  }
 }
 vector<Card>out;
 for(auto&[k,V]:G){int len=0;for(auto[a,b]:V)len+=b-a;if(!len)continue;out.push_back({V,len});sig.push_back(k);
  sort(V.begin(),V.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
  for(int j=0;j<min(2,(int)V.size());j++){out.push_back({{V[j]},V[j].second-V[j].first});sig.push_back(k);}
 }
 return out;
}
bool physical(const Card&C,int c,Vec R,Fixed F,long long&checks,long long&pcards){
 vector<vector<int>>sig;bool bad=false;auto A=groupcards(C,c,R,F,sig,bad);if(bad)return true;if(A.empty())return false;
 Vec M,S;for(int v:R){if(M.empty()||v!=M.back()){M.push_back(v);S.push_back(1);}else S.back()++;}
 vector<int>ord(A.size());iota(ord.begin(),ord.end(),0);sort(ord.begin(),ord.end(),[&](int x,int y){return A[x].len>A[y].len;});
 for(int j:ord){auto&r=sig[j];int sum=0;pcards++;for(int i=0;i<(int)M.size();i++)if(r[i+1]){
   auto[m,u]=F[0];int m2=-1,u2=-1;if(F.size()>1){m2=F[1].first;u2=F[1].second;}
   auto z=suffix(A[j],M[i],m,u,m2,u2)[0];for(int k=1;k<=S[i];k++)sum+=r[i+1]*z[k];
  }checks++;if(sum<r[0]*A[j].len)return true;}
 return false;
}

int main(int argc,char**argv){
 setup();map<array<int,7>,Vec>P;{ifstream in("high-all.out");string l;while(getline(in,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))P[K].push_back(stoi(z));}}
 struct R{array<int,7>K;int i,U;array<int,7>w;A6 cap;};vector<vector<R>>rows(924);
 ifstream in("group-low510.out");R r;while(in>>r.K[0]){for(int j=1;j<7;j++)in>>r.K[j];in>>r.i>>r.U;for(int&w:r.w)in>>w;for(int&v:r.cap)in>>v;rows[r.i].push_back(r);}
 int L=argc>1?atoi(argv[1]):0,H=argc>2?atoi(argv[2]):924;
 ofstream out("physical513-"+to_string(L)+".out");
 long long roots=0,closed=0,br=0,checks=0,fail=0,gates=0,br2=0,fail2=0,cfail=0,gates3=0,br3=0,fail3=0,cond2=0,phys1=0,phys2=0,phys3=0,pcards=0;
 for(int i=L;i<H;i++){
  map<pair<int,int>,BC>bank;
  for(auto&r:rows[i]){
   roots++;A6 M;copy(r.K.begin()+1,r.K.end(),M.begin());bool all=true;
   for(int f=0;f<6&&all;f++){if(f&&M[f]==M[f-1])continue;bool pos=false;for(int j=f;j<6&&M[j]==M[f];j++)if(r.w[j])pos=true;if(!pos||r.cap[f]==0)continue;
    int m=M[f];auto Ts=tests2(M,P.at(r.K),f);if(Ts.empty()){all=false;break;}
    Vec R,ind;for(int j=0;j<6;j++)if(j!=f){R.push_back(M[j]);ind.push_back(j);}
    map<int,vector<TT>>T2;for(int j=0;j<(int)R.size();j++)if(!j||R[j]!=R[j-1])T2[j]=tests2(M,P.at(r.K),f,ind[j]);
    for(int u=m==1?13:1;u<=r.cap[f];u++)if(gcd(u,m)==1){
     br++;auto key=make_pair(m,u);auto it=bank.find(key);
     if(it==bank.end()){BC v;v.C=cut(cards[i][0],m,u);it=bank.emplace(key,move(v)).first;}
     auto &C=it->second;
     auto g=gate(C,R,Ts,m,u,checks);
     if(g.B==0){fail++;continue;}
     if(g.B>BMAX){if(physical(cards[i][0],r.K[0],R,{{m,u}},checks,pcards)){fail++;phys1++;continue;}all=false;break;}
     gates++;bool ok=true;
     for(int s=0;s<(int)R.size()&&ok;s++){
      if(s&&R[s]==R[s-1])continue;
      bool w=false;for(int j=s;j<(int)R.size()&&R[j]==R[s];j++)if(g.t.w[j])w=true;if(!w)continue;
      int m2=R[s];auto TT=T2[s];Vec R2=R;R2.erase(R2.begin()+s);
      if(TT.empty()){ok=false;break;}
      for(int v=m2==1?13:1;v<=g.cap[s];v++)if(gcd(v,m2)==1&&(m!=m2||u!=v)){
       br2++;
       auto D=cut(C.C[0],m2,v);
       if(check2(D,R2,TT,m,u,m2,v,checks)){fail2++;continue;}
       BC C2;C2.C=move(D);auto g3=gate(C2,R2,TT,m,u,checks,m2,v);
       if(g3.B==0){fail2++;continue;}
       if(g3.B>BMAX){if(physical(cards[i][0],r.K[0],R2,{{m,u},{m2,v}},checks,pcards)){fail2++;phys2++;continue;}ok=false;break;}
       gates3++;bool ok3=true;Vec ind2=ind;ind2.erase(ind2.begin()+s);
       for(int q=0;q<(int)R2.size()&&ok3;q++){
        if(q&&R2[q]==R2[q-1])continue;bool w3=false;
        for(int j=q;j<(int)R2.size()&&R2[j]==R2[q];j++)if(g3.t.w[j])w3=true;
        if(!w3)continue;int m3=R2[q];auto T3=tests2(M,P.at(r.K),f,ind[s],ind2[q]);Vec R3=R2;R3.erase(R3.begin()+q);
        if(T3.empty()){ok3=false;break;}
        for(int w=m3==1?13:1;w<=g3.cap[q];w++)if(gcd(w,m3)==1&&(m!=m3||u!=w)&&(m2!=m3||v!=w)){
         br3++;auto D3=cut(C2.C[0],m3,w);
         if(check2(D3,R3,T3,m,u,m2,v,checks)){fail3++;}else if(physical(cards[i][0],r.K[0],R3,{{m,u},{m2,v},{m3,w}},checks,pcards)){fail3++;phys3++;}else{ok3=false;break;}
        }
       }
       if(ok3){fail2++;cond2++;}else{ok=false;break;}
      }
     }
     if(ok){fail++;cfail++;}else{all=false;break;}
    }
   }
   if(all){closed++;for(int v:r.K)out<<v<<' ';out<<i<<'\n';}
  }
 }
 cerr<<"roots "<<roots<<" closed "<<closed<<" firstbranches "<<br<<" firstreject "<<fail<<" gates "<<gates<<" secondbranches "<<br2<<" secondreject "<<fail2<<" conditionalfirstreject "<<cfail<<" thirdgates "<<gates3<<" thirdbranches "<<br3<<" thirdreject "<<fail3<<" conditionalsecondreject "<<cond2<<" phys1 "<<phys1<<" phys2 "<<phys2<<" phys3 "<<phys3<<" pcards "<<pcards<<" checks "<<checks<<'\n';
}
```

## closed513.txt

```text
5 1 5 5 5 5 5 28
5 1 5 5 5 5 5 84
5 1 5 5 5 5 5 128
5 1 5 5 5 5 5 140
5 1 5 5 5 5 5 141
5 1 5 5 5 5 5 142
5 1 5 5 5 5 5 144
5 1 5 5 5 5 5 164
5 1 5 5 5 5 5 182
5 1 5 5 5 5 5 254
5 1 5 5 5 5 5 269
5 1 5 5 5 5 5 273
5 1 5 5 5 5 5 288
5 1 5 5 5 5 5 324
5 1 5 5 5 5 5 327
5 1 5 5 5 5 5 336
5 1 5 5 5 5 5 355
5 1 5 5 5 5 5 358
5 1 5 5 5 5 5 359
5 1 5 5 5 5 5 360
5 1 5 5 5 5 5 370
5 1 5 5 5 5 5 379
5 1 5 5 5 5 5 395
5 1 5 5 5 5 5 397
5 1 5 5 5 5 5 398
5 1 5 5 5 5 5 411
5 1 5 5 5 5 5 413
5 1 5 5 5 5 5 415
5 1 5 5 5 5 5 417
5 1 5 5 5 5 5 421
5 1 5 5 5 5 5 429
5 1 5 5 5 5 5 519
5 1 5 5 5 5 5 520
5 1 5 5 5 5 5 522
5 1 5 5 5 5 5 542
5 1 5 5 5 5 5 560
5 1 5 5 5 5 5 576
5 1 5 5 5 5 5 582
5 1 5 5 5 5 5 588
5 1 5 5 5 5 5 589
5 1 5 5 5 5 5 590
5 1 5 5 5 5 5 592
5 1 5 5 5 5 5 607
5 1 5 5 5 5 5 612
5 1 5 5 5 5 5 630
5 1 5 5 5 5 5 649
5 1 5 5 5 5 5 652
5 1 5 5 5 5 5 658
5 1 5 5 5 5 5 659
5 1 5 5 5 5 5 661
5 1 5 5 5 5 5 662
5 1 5 5 5 5 5 664
5 1 5 5 5 5 5 666
5 1 5 5 5 5 5 683
5 1 5 5 5 5 5 687
5 1 5 5 5 5 5 696
5 1 5 5 5 5 5 699
5 1 5 5 5 5 5 702
5 1 5 5 5 5 5 712
5 1 5 5 5 5 5 733
5 1 5 5 5 5 5 734
5 1 5 5 5 5 5 772
5 1 5 5 5 5 5 775
5 1 5 5 5 5 5 804
5 1 5 5 5 5 5 805
5 1 5 5 5 5 5 807
5 1 5 5 5 5 5 822
5 1 5 5 5 5 5 834
5 1 5 5 5 5 5 844
5 1 5 5 5 5 5 845
5 1 5 5 5 5 5 860
5 1 5 5 5 5 5 861
5 1 5 5 5 5 5 867
5 1 5 5 5 5 5 868
5 1 5 5 5 5 5 869
5 1 5 5 5 5 5 881
5 1 5 5 5 5 5 890
5 1 5 5 5 5 5 894
5 5 5 5 5 5 5 904
5 5 5 5 5 5 5 905
5 5 5 5 5 5 5 915
6 1 2 2 3 3 6 535
6 1 2 2 3 6 6 39
6 1 2 2 3 6 6 217
6 1 2 2 3 6 6 535
6 1 2 2 6 6 6 41
6 1 2 2 6 6 6 86
6 1 2 2 6 6 6 151
6 1 2 2 6 6 6 282
6 1 2 2 6 6 6 429
6 1 2 2 6 6 6 441
6 1 2 2 6 6 6 448
6 1 2 2 6 6 6 456
6 1 2 2 6 6 6 471
6 1 2 2 6 6 6 701
6 1 2 3 3 3 6 41
6 1 2 3 3 3 6 217
6 1 2 3 3 3 6 226
6 1 2 3 3 3 6 535
6 1 2 3 3 6 6 39
6 1 2 3 3 6 6 41
6 1 2 3 3 6 6 48
6 1 2 3 3 6 6 170
6 1 2 3 3 6 6 212
6 1 2 3 3 6 6 221
6 1 2 3 3 6 6 225
6 1 2 3 3 6 6 226
6 1 2 3 3 6 6 227
6 1 2 3 3 6 6 373
6 1 2 3 3 6 6 442
6 1 2 3 3 6 6 511
6 1 2 3 3 6 6 525
6 1 2 3 3 6 6 535
6 1 2 3 3 6 6 544
6 1 2 3 3 6 6 546
6 1 2 3 3 6 6 548
6 1 2 3 3 6 6 612
6 1 2 3 3 6 6 724
6 1 2 3 3 6 6 750
6 1 2 3 3 6 6 772
6 1 2 3 3 6 6 787
6 1 2 3 3 6 6 840
6 1 3 3 3 6 6 2
6 1 3 3 3 6 6 11
6 1 3 3 3 6 6 13
6 1 3 3 3 6 6 18
6 1 3 3 3 6 6 21
6 1 3 3 3 6 6 23
6 1 3 3 3 6 6 26
6 1 3 3 3 6 6 29
6 1 3 3 3 6 6 39
6 1 3 3 3 6 6 42
6 1 3 3 3 6 6 48
6 1 3 3 3 6 6 49
6 1 3 3 3 6 6 52
6 1 3 3 3 6 6 69
6 1 3 3 3 6 6 81
6 1 3 3 3 6 6 82
6 1 3 3 3 6 6 88
6 1 3 3 3 6 6 99
6 1 3 3 3 6 6 100
6 1 3 3 3 6 6 101
6 1 3 3 3 6 6 105
6 1 3 3 3 6 6 117
6 1 3 3 3 6 6 119
6 1 3 3 3 6 6 138
6 1 3 3 3 6 6 145
6 1 3 3 3 6 6 150
6 1 3 3 3 6 6 154
6 1 3 3 3 6 6 175
6 1 3 3 3 6 6 184
6 1 3 3 3 6 6 193
6 1 3 3 3 6 6 206
6 1 3 3 3 6 6 212
6 1 3 3 3 6 6 225
6 1 3 3 3 6 6 227
6 1 3 3 3 6 6 243
6 1 3 3 3 6 6 246
6 1 3 3 3 6 6 279
6 1 3 3 3 6 6 284
6 1 3 3 3 6 6 299
6 1 3 3 3 6 6 301
6 1 3 3 3 6 6 304
6 1 3 3 3 6 6 306
6 1 3 3 3 6 6 343
6 1 3 3 3 6 6 347
6 1 3 3 3 6 6 374
6 1 3 3 3 6 6 410
6 1 3 3 3 6 6 415
6 1 3 3 3 6 6 434
6 1 3 3 3 6 6 443
6 1 3 3 3 6 6 447
6 1 3 3 3 6 6 449
6 1 3 3 3 6 6 463
6 1 3 3 3 6 6 473
6 1 3 3 3 6 6 474
6 1 3 3 3 6 6 476
6 1 3 3 3 6 6 481
6 1 3 3 3 6 6 483
6 1 3 3 3 6 6 490
6 1 3 3 3 6 6 495
6 1 3 3 3 6 6 499
6 1 3 3 3 6 6 503
6 1 3 3 3 6 6 511
6 1 3 3 3 6 6 516
6 1 3 3 3 6 6 519
6 1 3 3 3 6 6 526
6 1 3 3 3 6 6 533
6 1 3 3 3 6 6 541
6 1 3 3 3 6 6 543
6 1 3 3 3 6 6 545
6 1 3 3 3 6 6 547
6 1 3 3 3 6 6 583
6 1 3 3 3 6 6 595
6 1 3 3 3 6 6 614
6 1 3 3 3 6 6 641
6 1 3 3 3 6 6 657
6 1 3 3 3 6 6 714
6 1 3 3 3 6 6 719
6 1 3 3 3 6 6 724
6 1 3 3 3 6 6 726
6 1 3 3 3 6 6 729
6 1 3 3 3 6 6 730
6 1 3 3 3 6 6 732
6 1 3 3 3 6 6 735
6 1 3 3 3 6 6 737
6 1 3 3 3 6 6 745
6 1 3 3 3 6 6 747
6 1 3 3 3 6 6 749
6 1 3 3 3 6 6 750
6 1 3 3 3 6 6 752
6 1 3 3 3 6 6 762
6 1 3 3 3 6 6 765
6 1 3 3 3 6 6 768
6 1 3 3 3 6 6 769
6 1 3 3 3 6 6 775
6 1 3 3 3 6 6 784
6 1 3 3 3 6 6 787
6 1 3 3 3 6 6 788
6 1 3 3 3 6 6 792
6 1 3 3 3 6 6 794
6 1 3 3 3 6 6 795
6 1 3 3 3 6 6 797
6 1 3 3 3 6 6 806
6 1 3 3 3 6 6 808
6 1 3 3 3 6 6 814
6 1 3 3 3 6 6 816
6 1 3 3 3 6 6 834
6 1 3 3 3 6 6 876
6 2 2 2 3 6 6 845
6 2 2 2 3 6 6 868
6 2 2 3 3 3 6 290
6 2 2 3 3 3 6 330
6 2 2 3 3 3 6 339
6 2 2 3 3 3 6 415
6 2 2 3 3 3 6 738
6 2 2 3 3 6 6 408
6 2 2 3 3 6 6 434
6 2 2 3 3 6 6 812
7 7 7 7 7 7 7 290
7 7 7 7 7 7 7 360
7 7 7 7 7 7 7 408
7 7 7 7 7 7 7 415
7 7 7 7 7 7 7 431
7 7 7 7 7 7 7 434
7 7 7 7 7 7 7 435
7 7 7 7 7 7 7 460
8 1 2 2 4 8 8 5
8 1 2 2 4 8 8 164
8 1 2 2 4 8 8 177
8 1 2 2 4 8 8 216
8 1 2 2 4 8 8 222
8 1 2 2 4 8 8 230
8 1 2 2 4 8 8 246
8 1 2 2 4 8 8 273
8 1 2 2 4 8 8 337
8 1 2 2 4 8 8 348
8 1 2 2 4 8 8 355
8 1 2 2 4 8 8 397
8 1 2 2 4 8 8 400
8 1 2 2 4 8 8 406
8 1 2 2 4 8 8 417
8 1 2 4 4 8 8 41
8 1 2 4 4 8 8 217
8 1 2 4 4 8 8 355
8 1 2 4 4 8 8 362
8 1 4 4 4 8 8 0
8 1 4 4 4 8 8 2
8 1 4 4 4 8 8 3
8 1 4 4 4 8 8 4
8 1 4 4 4 8 8 5
8 1 4 4 4 8 8 6
8 1 4 4 4 8 8 9
8 1 4 4 4 8 8 10
8 1 4 4 4 8 8 13
8 1 4 4 4 8 8 14
8 1 4 4 4 8 8 18
8 1 4 4 4 8 8 20
8 1 4 4 4 8 8 22
8 1 4 4 4 8 8 23
8 1 4 4 4 8 8 24
8 1 4 4 4 8 8 26
8 1 4 4 4 8 8 28
8 1 4 4 4 8 8 29
8 1 4 4 4 8 8 30
8 1 4 4 4 8 8 32
8 1 4 4 4 8 8 33
8 1 4 4 4 8 8 37
8 1 4 4 4 8 8 40
8 1 4 4 4 8 8 43
8 1 4 4 4 8 8 46
8 1 4 4 4 8 8 48
8 1 4 4 4 8 8 50
8 1 4 4 4 8 8 51
8 1 4 4 4 8 8 54
8 1 4 4 4 8 8 55
8 1 4 4 4 8 8 56
8 1 4 4 4 8 8 58
8 1 4 4 4 8 8 59
8 1 4 4 4 8 8 61
8 1 4 4 4 8 8 64
8 1 4 4 4 8 8 67
8 1 4 4 4 8 8 70
8 1 4 4 4 8 8 75
8 1 4 4 4 8 8 76
8 1 4 4 4 8 8 79
8 1 4 4 4 8 8 81
8 1 4 4 4 8 8 82
8 1 4 4 4 8 8 84
8 1 4 4 4 8 8 85
8 1 4 4 4 8 8 86
8 1 4 4 4 8 8 87
8 1 4 4 4 8 8 88
8 1 4 4 4 8 8 90
8 1 4 4 4 8 8 94
8 1 4 4 4 8 8 95
8 1 4 4 4 8 8 97
8 1 4 4 4 8 8 99
8 1 4 4 4 8 8 100
8 1 4 4 4 8 8 102
8 1 4 4 4 8 8 104
8 1 4 4 4 8 8 105
8 1 4 4 4 8 8 111
8 1 4 4 4 8 8 117
8 1 4 4 4 8 8 121
8 1 4 4 4 8 8 131
8 1 4 4 4 8 8 133
8 1 4 4 4 8 8 142
8 1 4 4 4 8 8 143
8 1 4 4 4 8 8 144
8 1 4 4 4 8 8 146
8 1 4 4 4 8 8 148
8 1 4 4 4 8 8 150
8 1 4 4 4 8 8 151
8 1 4 4 4 8 8 152
8 1 4 4 4 8 8 154
8 1 4 4 4 8 8 156
8 1 4 4 4 8 8 157
8 1 4 4 4 8 8 170
8 1 4 4 4 8 8 171
8 1 4 4 4 8 8 173
8 1 4 4 4 8 8 174
8 1 4 4 4 8 8 175
8 1 4 4 4 8 8 178
8 1 4 4 4 8 8 180
8 1 4 4 4 8 8 182
8 1 4 4 4 8 8 183
8 1 4 4 4 8 8 200
8 1 4 4 4 8 8 204
8 1 4 4 4 8 8 211
8 1 4 4 4 8 8 213
8 1 4 4 4 8 8 214
8 1 4 4 4 8 8 215
8 1 4 4 4 8 8 224
8 1 4 4 4 8 8 228
8 1 4 4 4 8 8 229
8 1 4 4 4 8 8 230
8 1 4 4 4 8 8 231
8 1 4 4 4 8 8 232
8 1 4 4 4 8 8 236
8 1 4 4 4 8 8 237
8 1 4 4 4 8 8 238
8 1 4 4 4 8 8 239
8 1 4 4 4 8 8 242
8 1 4 4 4 8 8 244
8 1 4 4 4 8 8 246
8 1 4 4 4 8 8 249
8 1 4 4 4 8 8 252
8 1 4 4 4 8 8 257
8 1 4 4 4 8 8 261
8 1 4 4 4 8 8 268
8 1 4 4 4 8 8 269
8 1 4 4 4 8 8 270
8 1 4 4 4 8 8 272
8 1 4 4 4 8 8 274
8 1 4 4 4 8 8 275
8 1 4 4 4 8 8 278
8 1 4 4 4 8 8 280
8 1 4 4 4 8 8 284
8 1 4 4 4 8 8 288
8 1 4 4 4 8 8 289
8 1 4 4 4 8 8 291
8 1 4 4 4 8 8 294
8 1 4 4 4 8 8 295
8 1 4 4 4 8 8 304
8 1 4 4 4 8 8 306
8 1 4 4 4 8 8 307
8 1 4 4 4 8 8 308
8 1 4 4 4 8 8 309
8 1 4 4 4 8 8 313
8 1 4 4 4 8 8 315
8 1 4 4 4 8 8 316
8 1 4 4 4 8 8 320
8 1 4 4 4 8 8 342
8 1 4 4 4 8 8 344
8 1 4 4 4 8 8 347
8 1 4 4 4 8 8 350
8 1 4 4 4 8 8 352
8 1 4 4 4 8 8 354
8 1 4 4 4 8 8 364
8 1 4 4 4 8 8 366
8 1 4 4 4 8 8 370
8 1 4 4 4 8 8 371
8 1 4 4 4 8 8 374
8 1 4 4 4 8 8 377
8 1 4 4 4 8 8 382
8 1 4 4 4 8 8 383
8 1 4 4 4 8 8 385
8 1 4 4 4 8 8 386
8 1 4 4 4 8 8 393
8 1 4 4 4 8 8 395
8 1 4 4 4 8 8 396
8 1 4 4 4 8 8 400
8 1 4 4 4 8 8 407
8 1 4 4 4 8 8 409
8 1 4 4 4 8 8 410
8 1 4 4 4 8 8 412
8 1 4 4 4 8 8 413
8 1 4 4 4 8 8 414
8 1 4 4 4 8 8 418
8 1 4 4 4 8 8 420
8 1 4 4 4 8 8 430
8 1 4 4 4 8 8 437
8 1 4 4 4 8 8 443
8 1 4 4 4 8 8 445
8 1 4 4 4 8 8 446
8 1 4 4 4 8 8 450
8 1 4 4 4 8 8 462
8 1 4 4 4 8 8 463
8 1 4 4 4 8 8 466
8 1 4 4 4 8 8 474
8 1 4 4 4 8 8 476
8 1 4 4 4 8 8 477
8 1 4 4 4 8 8 480
8 1 4 4 4 8 8 482
8 1 4 4 4 8 8 483
8 1 4 4 4 8 8 484
8 1 4 4 4 8 8 488
8 1 4 4 4 8 8 493
8 1 4 4 4 8 8 494
8 1 4 4 4 8 8 498
8 1 4 4 4 8 8 501
8 1 4 4 4 8 8 504
8 1 4 4 4 8 8 507
8 1 4 4 4 8 8 509
8 1 4 4 4 8 8 513
8 1 4 4 4 8 8 516
8 1 4 4 4 8 8 520
8 1 4 4 4 8 8 521
8 1 4 4 4 8 8 522
8 1 4 4 4 8 8 526
8 1 4 4 4 8 8 527
8 1 4 4 4 8 8 530
8 1 4 4 4 8 8 532
8 1 4 4 4 8 8 540
8 1 4 4 4 8 8 553
8 1 4 4 4 8 8 556
8 1 4 4 4 8 8 559
8 1 4 4 4 8 8 560
8 1 4 4 4 8 8 561
8 1 4 4 4 8 8 565
8 1 4 4 4 8 8 568
8 1 4 4 4 8 8 571
8 1 4 4 4 8 8 588
8 1 4 4 4 8 8 596
8 1 4 4 4 8 8 599
8 1 4 4 4 8 8 600
8 1 4 4 4 8 8 602
8 1 4 4 4 8 8 604
8 1 4 4 4 8 8 605
8 1 4 4 4 8 8 606
8 1 4 4 4 8 8 607
8 1 4 4 4 8 8 623
8 1 4 4 4 8 8 624
8 1 4 4 4 8 8 629
8 1 4 4 4 8 8 644
8 1 4 4 4 8 8 647
8 1 4 4 4 8 8 648
8 1 4 4 4 8 8 651
8 1 4 4 4 8 8 652
8 1 4 4 4 8 8 665
8 1 4 4 4 8 8 666
8 1 4 4 4 8 8 677
8 1 4 4 4 8 8 695
8 1 4 4 4 8 8 698
8 1 4 4 4 8 8 701
8 1 4 4 4 8 8 715
8 1 4 4 4 8 8 716
8 1 4 4 4 8 8 717
8 1 4 4 4 8 8 718
8 1 4 4 4 8 8 719
8 1 4 4 4 8 8 723
8 1 4 4 4 8 8 724
8 1 4 4 4 8 8 726
8 1 4 4 4 8 8 728
8 1 4 4 4 8 8 729
8 1 4 4 4 8 8 730
8 1 4 4 4 8 8 732
8 1 4 4 4 8 8 733
8 1 4 4 4 8 8 735
8 1 4 4 4 8 8 736
8 1 4 4 4 8 8 737
8 1 4 4 4 8 8 738
8 1 4 4 4 8 8 739
8 1 4 4 4 8 8 745
8 1 4 4 4 8 8 746
8 1 4 4 4 8 8 748
8 1 4 4 4 8 8 750
8 1 4 4 4 8 8 751
8 1 4 4 4 8 8 753
8 1 4 4 4 8 8 754
8 1 4 4 4 8 8 756
8 1 4 4 4 8 8 766
8 1 4 4 4 8 8 769
8 1 4 4 4 8 8 770
8 1 4 4 4 8 8 771
8 1 4 4 4 8 8 773
8 1 4 4 4 8 8 774
8 1 4 4 4 8 8 775
8 1 4 4 4 8 8 776
8 1 4 4 4 8 8 778
8 1 4 4 4 8 8 781
8 1 4 4 4 8 8 784
8 1 4 4 4 8 8 785
8 1 4 4 4 8 8 787
8 1 4 4 4 8 8 789
8 1 4 4 4 8 8 790
8 1 4 4 4 8 8 791
8 1 4 4 4 8 8 793
8 1 4 4 4 8 8 794
8 1 4 4 4 8 8 796
8 1 4 4 4 8 8 800
8 1 4 4 4 8 8 804
8 1 4 4 4 8 8 806
8 1 4 4 4 8 8 808
8 1 4 4 4 8 8 810
8 1 4 4 4 8 8 811
8 1 4 4 4 8 8 812
8 1 4 4 4 8 8 813
8 1 4 4 4 8 8 814
8 1 4 4 4 8 8 815
8 1 4 4 4 8 8 819
8 1 4 4 4 8 8 820
8 1 4 4 4 8 8 825
8 1 4 4 4 8 8 835
8 1 4 4 4 8 8 838
8 1 4 4 4 8 8 840
8 1 4 4 4 8 8 841
8 1 4 4 4 8 8 842
8 1 4 4 4 8 8 844
8 1 4 4 4 8 8 845
8 1 4 4 4 8 8 847
8 1 4 4 4 8 8 849
8 1 4 4 4 8 8 851
8 1 4 4 4 8 8 852
8 1 4 4 4 8 8 861
8 1 4 4 4 8 8 862
8 1 4 4 4 8 8 865
8 1 4 4 4 8 8 868
8 1 4 4 4 8 8 872
8 1 4 4 4 8 8 875
8 1 4 4 4 8 8 876
8 1 4 4 4 8 8 878
8 1 4 4 4 8 8 881
8 1 4 4 4 8 8 890
8 1 4 4 4 8 8 896
8 1 4 4 4 8 8 897
8 1 4 4 4 8 8 898
8 1 4 4 4 8 8 899
8 1 4 4 4 8 8 900
8 1 4 4 4 8 8 902
8 1 4 4 4 8 8 908
8 1 4 4 4 8 8 918
8 1 4 4 4 8 8 919
8 1 4 4 4 8 8 921
8 1 4 8 8 8 8 217
8 1 4 8 8 8 8 281
8 2 2 2 4 8 8 214
8 2 2 2 4 8 8 417
8 2 2 2 4 8 8 421
8 2 2 2 4 8 8 868
8 2 2 4 4 8 8 48
8 2 2 4 4 8 8 104
8 2 2 4 4 8 8 147
8 2 2 4 4 8 8 154
8 2 2 4 4 8 8 170
8 2 2 4 4 8 8 214
8 2 2 4 4 8 8 230
8 2 2 4 4 8 8 350
8 2 2 4 4 8 8 845
8 2 2 4 4 8 8 897
8 2 2 4 4 8 8 904
8 2 2 4 4 8 8 917
8 2 2 8 8 8 8 227
8 2 2 8 8 8 8 302
8 2 2 8 8 8 8 845
9 1 3 3 9 9 9 1
9 1 3 3 9 9 9 2
9 1 3 3 9 9 9 7
9 1 3 3 9 9 9 8
9 1 3 3 9 9 9 13
9 1 3 3 9 9 9 14
9 1 3 3 9 9 9 17
9 1 3 3 9 9 9 18
9 1 3 3 9 9 9 19
9 1 3 3 9 9 9 21
9 1 3 3 9 9 9 28
9 1 3 3 9 9 9 29
9 1 3 3 9 9 9 34
9 1 3 3 9 9 9 35
9 1 3 3 9 9 9 36
9 1 3 3 9 9 9 39
9 1 3 3 9 9 9 40
9 1 3 3 9 9 9 42
9 1 3 3 9 9 9 44
9 1 3 3 9 9 9 48
9 1 3 3 9 9 9 49
9 1 3 3 9 9 9 54
9 1 3 3 9 9 9 55
9 1 3 3 9 9 9 56
9 1 3 3 9 9 9 57
9 1 3 3 9 9 9 64
9 1 3 3 9 9 9 67
9 1 3 3 9 9 9 70
9 1 3 3 9 9 9 74
9 1 3 3 9 9 9 75
9 1 3 3 9 9 9 76
9 1 3 3 9 9 9 78
9 1 3 3 9 9 9 79
9 1 3 3 9 9 9 82
9 1 3 3 9 9 9 84
9 1 3 3 9 9 9 85
9 1 3 3 9 9 9 90
9 1 3 3 9 9 9 91
9 1 3 3 9 9 9 92
9 1 3 3 9 9 9 94
9 1 3 3 9 9 9 95
9 1 3 3 9 9 9 96
9 1 3 3 9 9 9 98
9 1 3 3 9 9 9 99
9 1 3 3 9 9 9 101
9 1 3 3 9 9 9 102
9 1 3 3 9 9 9 105
9 1 3 3 9 9 9 106
9 1 3 3 9 9 9 110
9 1 3 3 9 9 9 111
9 1 3 3 9 9 9 113
9 1 3 3 9 9 9 120
9 1 3 3 9 9 9 121
9 1 3 3 9 9 9 123
9 1 3 3 9 9 9 126
9 1 3 3 9 9 9 127
9 1 3 3 9 9 9 128
9 1 3 3 9 9 9 130
9 1 3 3 9 9 9 132
9 1 3 3 9 9 9 133
9 1 3 3 9 9 9 134
9 1 3 3 9 9 9 140
9 1 3 3 9 9 9 141
9 1 3 3 9 9 9 143
9 1 3 3 9 9 9 145
9 1 3 3 9 9 9 148
9 1 3 3 9 9 9 151
9 1 3 3 9 9 9 154
9 1 3 3 9 9 9 156
9 1 3 3 9 9 9 158
9 1 3 3 9 9 9 167
9 1 3 3 9 9 9 168
9 1 3 3 9 9 9 170
9 1 3 3 9 9 9 173
9 1 3 3 9 9 9 174
9 1 3 3 9 9 9 175
9 1 3 3 9 9 9 178
9 1 3 3 9 9 9 180
9 1 3 3 9 9 9 184
9 1 3 3 9 9 9 187
9 1 3 3 9 9 9 189
9 1 3 3 9 9 9 190
9 1 3 3 9 9 9 197
9 1 3 3 9 9 9 198
9 1 3 3 9 9 9 211
9 1 3 3 9 9 9 218
9 1 3 3 9 9 9 222
9 1 3 3 9 9 9 225
9 1 3 3 9 9 9 231
9 1 3 3 9 9 9 232
9 1 3 3 9 9 9 235
9 1 3 3 9 9 9 236
9 1 3 3 9 9 9 237
9 1 3 3 9 9 9 239
9 1 3 3 9 9 9 246
9 1 3 3 9 9 9 249
9 1 3 3 9 9 9 252
9 1 3 3 9 9 9 256
9 1 3 3 9 9 9 260
9 1 3 3 9 9 9 266
9 1 3 3 9 9 9 267
9 1 3 3 9 9 9 268
9 1 3 3 9 9 9 270
9 1 3 3 9 9 9 271
9 1 3 3 9 9 9 272
9 1 3 3 9 9 9 274
9 1 3 3 9 9 9 279
9 1 3 3 9 9 9 280
9 1 3 3 9 9 9 282
9 1 3 3 9 9 9 284
9 1 3 3 9 9 9 285
9 1 3 3 9 9 9 289
9 1 3 3 9 9 9 293
9 1 3 3 9 9 9 295
9 1 3 3 9 9 9 296
9 1 3 3 9 9 9 301
9 1 3 3 9 9 9 304
9 1 3 3 9 9 9 307
9 1 3 3 9 9 9 313
9 1 3 3 9 9 9 315
9 1 3 3 9 9 9 316
9 1 3 3 9 9 9 323
9 1 3 3 9 9 9 325
9 1 3 3 9 9 9 333
9 1 3 3 9 9 9 341
9 1 3 3 9 9 9 342
9 1 3 3 9 9 9 344
9 1 3 3 9 9 9 345
9 1 3 3 9 9 9 351
9 1 3 3 9 9 9 352
9 1 3 3 9 9 9 354
9 1 3 3 9 9 9 357
9 1 3 3 9 9 9 358
9 1 3 3 9 9 9 364
9 1 3 3 9 9 9 365
9 1 3 3 9 9 9 371
9 1 3 3 9 9 9 374
9 1 3 3 9 9 9 377
9 1 3 3 9 9 9 383
9 1 3 3 9 9 9 385
9 1 3 3 9 9 9 393
9 1 3 3 9 9 9 394
9 1 3 3 9 9 9 407
9 1 3 3 9 9 9 409
9 1 3 3 9 9 9 412
9 1 3 3 9 9 9 418
9 1 3 3 9 9 9 420
9 1 3 3 9 9 9 421
9 1 3 3 9 9 9 428
9 1 3 3 9 9 9 429
9 1 3 3 9 9 9 430
9 1 3 3 9 9 9 443
9 1 3 3 9 9 9 462
9 1 3 3 9 9 9 463
9 1 3 3 9 9 9 464
9 1 3 3 9 9 9 468
9 1 3 3 9 9 9 469
9 1 3 3 9 9 9 473
9 1 3 3 9 9 9 474
9 1 3 3 9 9 9 481
9 1 3 3 9 9 9 483
9 1 3 3 9 9 9 484
9 1 3 3 9 9 9 487
9 1 3 3 9 9 9 488
9 1 3 3 9 9 9 491
9 1 3 3 9 9 9 498
9 1 3 3 9 9 9 499
9 1 3 3 9 9 9 501
9 1 3 3 9 9 9 502
9 1 3 3 9 9 9 504
9 1 3 3 9 9 9 508
9 1 3 3 9 9 9 518
9 1 3 3 9 9 9 519
9 1 3 3 9 9 9 523
9 1 3 3 9 9 9 524
9 1 3 3 9 9 9 526
9 1 3 3 9 9 9 529
9 1 3 3 9 9 9 530
9 1 3 3 9 9 9 532
9 1 3 3 9 9 9 533
9 1 3 3 9 9 9 541
9 1 3 3 9 9 9 543
9 1 3 3 9 9 9 548
9 1 3 3 9 9 9 549
9 1 3 3 9 9 9 553
9 1 3 3 9 9 9 556
9 1 3 3 9 9 9 557
9 1 3 3 9 9 9 558
9 1 3 3 9 9 9 564
9 1 3 3 9 9 9 565
9 1 3 3 9 9 9 568
9 1 3 3 9 9 9 571
9 1 3 3 9 9 9 572
9 1 3 3 9 9 9 573
9 1 3 3 9 9 9 581
9 1 3 3 9 9 9 583
9 1 3 3 9 9 9 585
9 1 3 3 9 9 9 588
9 1 3 3 9 9 9 589
9 1 3 3 9 9 9 590
9 1 3 3 9 9 9 593
9 1 3 3 9 9 9 594
9 1 3 3 9 9 9 597
9 1 3 3 9 9 9 603
9 1 3 3 9 9 9 604
9 1 3 3 9 9 9 606
9 1 3 3 9 9 9 607
9 1 3 3 9 9 9 610
9 1 3 3 9 9 9 611
9 1 3 3 9 9 9 613
9 1 3 3 9 9 9 616
9 1 3 3 9 9 9 623
9 1 3 3 9 9 9 624
9 1 3 3 9 9 9 626
9 1 3 3 9 9 9 627
9 1 3 3 9 9 9 629
9 1 3 3 9 9 9 635
9 1 3 3 9 9 9 643
9 1 3 3 9 9 9 645
9 1 3 3 9 9 9 646
9 1 3 3 9 9 9 658
9 1 3 3 9 9 9 661
9 1 3 3 9 9 9 662
9 1 3 3 9 9 9 665
9 1 3 3 9 9 9 668
9 1 3 3 9 9 9 670
9 1 3 3 9 9 9 672
9 1 3 3 9 9 9 673
9 1 3 3 9 9 9 675
9 1 3 3 9 9 9 680
9 1 3 3 9 9 9 681
9 1 3 3 9 9 9 688
9 1 3 3 9 9 9 690
9 1 3 3 9 9 9 693
9 1 3 3 9 9 9 695
9 1 3 3 9 9 9 701
9 1 3 3 9 9 9 703
9 1 3 3 9 9 9 714
9 1 3 3 9 9 9 715
9 1 3 3 9 9 9 716
9 1 3 3 9 9 9 718
9 1 3 3 9 9 9 719
9 1 3 3 9 9 9 720
9 1 3 3 9 9 9 722
9 1 3 3 9 9 9 729
9 1 3 3 9 9 9 730
9 1 3 3 9 9 9 732
9 1 3 3 9 9 9 733
9 1 3 3 9 9 9 735
9 1 3 3 9 9 9 737
9 1 3 3 9 9 9 739
9 1 3 3 9 9 9 741
9 1 3 3 9 9 9 743
9 1 3 3 9 9 9 744
9 1 3 3 9 9 9 749
9 1 3 3 9 9 9 750
9 1 3 3 9 9 9 752
9 1 3 3 9 9 9 753
9 1 3 3 9 9 9 755
9 1 3 3 9 9 9 757
9 1 3 3 9 9 9 759
9 1 3 3 9 9 9 761
9 1 3 3 9 9 9 763
9 1 3 3 9 9 9 764
9 1 3 3 9 9 9 769
9 1 3 3 9 9 9 771
9 1 3 3 9 9 9 773
9 1 3 3 9 9 9 776
9 1 3 3 9 9 9 780
9 1 3 3 9 9 9 784
9 1 3 3 9 9 9 785
9 1 3 3 9 9 9 787
9 1 3 3 9 9 9 788
9 1 3 3 9 9 9 791
9 1 3 3 9 9 9 792
9 1 3 3 9 9 9 794
9 1 3 3 9 9 9 795
9 1 3 3 9 9 9 796
9 1 3 3 9 9 9 797
9 1 3 3 9 9 9 798
9 1 3 3 9 9 9 799
9 1 3 3 9 9 9 804
9 1 3 3 9 9 9 806
9 1 3 3 9 9 9 808
9 1 3 3 9 9 9 814
9 1 3 3 9 9 9 815
9 1 3 3 9 9 9 816
9 1 3 3 9 9 9 817
9 1 3 3 9 9 9 819
9 1 3 3 9 9 9 821
9 1 3 3 9 9 9 823
9 1 3 3 9 9 9 829
9 1 3 3 9 9 9 830
9 1 3 3 9 9 9 831
9 1 3 3 9 9 9 832
9 1 3 3 9 9 9 835
9 1 3 3 9 9 9 839
9 1 3 3 9 9 9 840
9 1 3 3 9 9 9 841
9 1 3 3 9 9 9 843
9 1 3 3 9 9 9 844
9 1 3 3 9 9 9 846
9 1 3 3 9 9 9 848
9 1 3 3 9 9 9 850
9 1 3 3 9 9 9 852
9 1 3 3 9 9 9 854
9 1 3 3 9 9 9 860
9 1 3 3 9 9 9 862
9 1 3 3 9 9 9 863
9 1 3 3 9 9 9 864
9 1 3 3 9 9 9 867
9 1 3 3 9 9 9 871
9 1 3 3 9 9 9 875
9 1 3 3 9 9 9 877
9 1 3 3 9 9 9 879
9 1 3 3 9 9 9 882
9 1 3 3 9 9 9 886
9 1 3 3 9 9 9 891
9 1 3 3 9 9 9 896
9 1 3 3 9 9 9 898
9 1 3 3 9 9 9 900
9 1 3 3 9 9 9 906
9 1 3 3 9 9 9 907
9 1 3 3 9 9 9 908
9 1 3 3 9 9 9 909
9 1 3 3 9 9 9 916
9 1 3 3 9 9 9 918
9 1 3 3 9 9 9 922
9 9 9 9 9 9 9 911
9 9 9 9 9 9 9 917
9 9 9 9 9 9 9 923
10 5 5 5 5 10 10 813
10 5 5 5 5 10 10 837
10 5 5 5 5 10 10 915
10 5 5 5 10 10 10 837
10 5 5 5 10 10 10 901
10 5 5 5 10 10 10 920
10 5 5 10 10 10 10 793
10 5 5 10 10 10 10 809
10 5 5 10 10 10 10 812
10 5 5 10 10 10 10 813
10 5 5 10 10 10 10 865
10 5 5 10 10 10 10 901
10 5 5 10 10 10 10 914
10 5 5 10 10 10 10 917
10 5 5 10 10 10 10 923
14 7 7 7 7 14 14 434
14 7 7 7 7 14 14 460
14 7 7 7 7 14 14 812
14 7 7 7 7 14 14 845
14 7 7 14 14 14 14 897
14 7 7 14 14 14 14 913
14 7 7 14 14 14 14 917
14 7 14 14 14 14 14 897
14 7 14 14 14 14 14 913
14 7 14 14 14 14 14 917
15 5 5 5 15 15 15 917
15 5 5 5 15 15 15 923
15 5 5 15 15 15 15 897
15 5 5 15 15 15 15 913
15 5 15 15 15 15 15 897
15 15 15 15 15 15 15 456
16 4 4 16 16 16 16 897
16 4 8 8 8 16 16 897
16 4 8 8 8 16 16 923
16 8 8 8 8 16 16 434
16 8 8 8 8 16 16 460
16 8 8 8 8 16 16 686
16 8 8 8 8 16 16 812
16 8 8 8 8 16 16 881
16 8 8 8 8 16 16 894
16 8 8 8 8 16 16 917
16 8 8 8 16 16 16 805
17 17 17 17 17 17 17 339
17 17 17 17 17 17 17 360
20 5 10 10 10 20 20 456
20 5 10 10 10 20 20 911
20 10 10 10 10 20 20 917
20 10 10 10 10 20 20 923
21 7 7 21 21 21 21 356
21 7 7 21 21 21 21 427
21 7 7 21 21 21 21 456
21 7 7 21 21 21 21 608
21 7 7 21 21 21 21 649
21 7 7 21 21 21 21 679
21 7 7 21 21 21 21 686
21 7 7 21 21 21 21 708
21 7 7 21 21 21 21 712
21 7 7 21 21 21 21 734
21 7 7 21 21 21 21 805
21 7 7 21 21 21 21 845
21 7 7 21 21 21 21 861
21 7 21 21 21 21 21 708
22 11 11 11 22 22 22 917
22 11 11 22 22 22 22 812
22 11 11 22 22 22 22 838
22 11 11 22 22 22 22 913
22 11 11 22 22 22 22 923
23 23 23 23 23 23 23 427
27 9 9 9 27 27 27 427
27 9 9 9 27 27 27 456
27 9 9 9 27 27 27 708
27 9 9 9 27 27 27 805
27 9 9 9 27 27 27 861
27 9 9 9 27 27 27 890
27 9 9 9 27 27 27 897
27 9 9 9 27 27 27 911
27 9 9 9 27 27 27 913
27 9 9 9 27 27 27 917
28 7 14 14 14 28 28 897
30 5 10 10 15 15 15 917
30 5 10 10 15 15 15 923
42 7 14 14 21 21 21 897
```
