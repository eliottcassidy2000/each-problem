# Transfer 514 exact replay

Each named section is a file. C++ compile with g++ -O3 -std=c++17; see note for inputs.

## single514.py

```python
from fractions import Fraction as F
from random import Random
def G(x,f):
 q=x.__floor__();return f*q+min(x-q,f)
def O(x,f,r):return G(x+r,f)-G(x,f)
def moment(f,r,k):
 l=max(F(0),f+r-1);u=min(f,r);a=abs(f-r);b=abs(1-f-r)
 return b*l**k+a*u**k+F(2,k+1)*(u**(k+1)-l**(k+1))
rng=Random(514);checks=0
for _ in range(500):
 f=F(rng.randrange(1,30),30);r=F(rng.randrange(30),30);E=sorted({F(0),F(1),f,(-r)%1,(f-r)%1})
 X=[(a,b,O(a,f,r),O(b,f,r)) for a,b in zip(E,E[1:])]
 assert min(x[2] for x in X)==max(0,f+r-1) and max(x[2] for x in X)==min(f,r)
 for k in range(1,5):
  v=sum((b-a)*sum(p**j*q**(k-j) for j in range(k+1))/(k+1) for a,b,p,q in X)
  assert v==moment(f,r,k);checks+=1
 assert moment(f,r,1)==f*r
print('single comb exact phase moments',checks)
```

## tail514-verify.py

```python
from fractions import Fraction as F
from math import gcd,lcm,ceil
from itertools import combinations
from random import Random
from collections import Counter
from heapq import nlargest
Q=693000
def period(A):
 p=Q
 for a,b in A:p=gcd(p,gcd(a,b))
 return Q//p
def psi(z,f):
 t=z%Q;return Q*min(t,f)-f*t
def debt(A,u,f,sh):return sum(psi(u*b+sh,f)-psi(u*a+sh,f) for a,b in A)
def mass(A,u,m):
 f=Q*(4*m%25)//25;sh=Q*(2*m%25)//25;W=sum(b-a for a,b in A)
 return F(f*W,Q)+F(debt(A,u,f,sh),Q*u)
def upper(A,m,U):
 p=period(A);f=Q*(4*m%25)//25;sh=Q*(2*m%25)//25;W=sum(b-a for a,b in A);base=F(f*W,Q)
 opts=[base]*6
 if p<=50000:
  gd=gcd(p,m)
  for r in range(p):
   if gcd(r,gd)!=1:continue
   D=debt(A,r,f,sh)
   if D<=0:continue
   u=U+1+(r-U-1)%p
   for _ in range(6):
    while gcd(u,m)!=1:u+=p
    opts.append(base+F(D,Q*u));u+=p
  return sorted(nlargest(6,opts),reverse=True),True
 groups=[]
 for a,b in A:
  p1=period([(a,b)])
  for i,(p,G) in enumerate(groups):
   p2=lcm(p,p1)
   if p2<=50000:groups[i]=(p2,G+[(a,b)]);break
  else:groups.append((p1,[(a,b)]))
 D=0
 for p,G in groups:
  if p>50000:D+=len(G)*f*(Q-f);continue
  gd=gcd(p,m)
  D+=max(debt(G,r,f,sh) for r in range(p) if gcd(r,gd)==1)
 D=min(D,len(A)*f*(Q-f))
 return [base+F(max(D,0),Q*(U+1))]*6,False
def good(B):
 E={0,Q//2}
 for v in B:
  for k in range(v+1):
   for s in [-2,2]:
    x=(25*k+s)*(Q//(25*v))
    if 0<=x<=Q//2:E.add(x)
 E=sorted(E);A=[]
 for a,b in zip(E,E[1:]):
  if all(25*min(v*(a+b)%(2*Q),-v*(a+b)%(2*Q))>4*Q for v in B):
   if A and A[-1][1]==a:A[-1]=(A[-1][0],b)
   else:A.append((a,b))
 return A
rng=Random(514);N=0;stats=Counter();savings=F(0);best=None
# Low-denominator exact tail test independent of base arcs.
for _ in range(30):
 d=rng.choice([30,60,120,252,420,924]);d=gcd(d,Q);E=sorted(rng.sample(range(d+1),min(8,d+1)));A=[(a*(Q//d),b*(Q//d)) for a,b in zip(E[::2],E[1::2])];m=rng.randint(1,27);U=rng.randint(12,400)
 v,exact=upper(A,m,U);assert exact
 brute=nlargest(6,[mass(A,u,m) for u in range(U+1,U+6*lcm(period(A),m)+1) if gcd(u,m)==1])
 assert nlargest(6,brute+[F(Q*(4*m%25)//25,Q)*sum(b-a for a,b in A)]*6)==v
 for j in range(6):
  if v[j]>F(Q*(4*m%25)//25,Q)*sum(b-a for a,b in A):assert v[j] in brute or v[j]>brute[j]
 N+=1
# Selected base roots and their full or individual cards.
B=list(combinations(range(1,13),6))
for b in rng.sample(B,15):
 A=good(b)
 for C in [A,max(A,key=lambda ab:ab[1]-ab[0],default=(0,0))]:
  if C==[]:continue
  if isinstance(C,tuple):C=[C]
  for m in [1,2,3,4,6,8,9,12]:
   f=Q*(4*m%25)//25;W=sum(y-x for x,y in C);base=F(f*W,Q)
   coarse=base+F(len(C)*f*(Q-f),Q*129)
   v,ex=upper(C,m,128);assert all(t<=coarse for t in v)
   stats['cases']+=1;stats['exact']+=ex;stats['strict']+=v[0]<coarse
   if v[0]<coarse and coarse>base:
    gain=(coarse-v[0])/(coarse-base);savings+=gain
    if best is None or gain>best[0]:best=(gain,b,m,period(C),coarse,v[0])
   for _ in range(10):
    u=rng.randint(129,50000)
    if gcd(u,m)!=1:continue
    assert mass(C,u,m)<=v[0];N+=1
print('tail checks',N,stats,'mean fraction debt removed over all positive gains',float(savings/max(1,stats['strict'])),'best',best)
```

## joint514.cc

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

map<pair<int,ULL>,ULL> cancache;
ULL canon(int c,ULL x){
 auto key=make_pair(c,x);auto it=cancache.find(key);if(it!=cancache.end())return it->second;
 ULL best=x,all=(1ULL<<c)-1;
 for(int k=0;k<c;k++)if(gcd(k,c)==1){ULL z=0;for(int j=0;j<c;j++)if(x>>j&1)z|=1ULL<<((j*k)%c);for(int a=0;a<c;a++){best=min(best,z);z=((z<<1)&all)|(z>>(c-1));}}
 return cancache.emplace(key,best).first->second;
}
struct JStats{long long calls=0,nodes=0,yes=0,no=0,unknown=0,patterns=0,cachehit=0;}js;
struct JGroup{int m,k,n;vector<ULL>V;};
int cover(int c,ULL U,const Vec&R,int flags){
 vector<JGroup>G;
 for(int j=0;j<(int)R.size();j++){int m=R[j],k=4*m/25+(flags>>j&1);auto it=find_if(G.begin(),G.end(),[&](auto&g){return g.m==m&&g.k==k;});if(it==G.end()){
  JGroup a{m,k,1,{}};for(auto v:masks(c,m,k))if(v&U)a.V.push_back(v&U);sort(a.V.begin(),a.V.end());a.V.erase(unique(a.V.begin(),a.V.end()),a.V.end());G.push_back(move(a));
 }else it->n++;}
 vector<int>N;for(auto&g:G)N.push_back(g.n);int nodes=0,cap=300;unordered_set<ULL>dead;
 function<int(ULL)>rec=[&](ULL x)->int{
  if(!x)return 1;if(++nodes>cap)return -1;
  int num=0,code=0;
  for(int j=0;j<(int)G.size();j++)if(N[j]){int mx=0;for(auto p:G[j].V)mx=max(mx,__builtin_popcountll(p&x));num+=N[j]*mx;code|=N[j]<<(3*j);}
  if(num<__builtin_popcountll(x))return 0;
  ULL key=(x<<18)|code;if(dead.count(key))return 0;
  int best=INT_MAX;vector<pair<int,ULL>>cand;
  for(int h=0;h<c;h++)if(x>>h&1){vector<pair<int,ULL>>v;for(int j=0;j<(int)G.size();j++)if(N[j])for(auto p:G[j].V)if(p>>h&1)v.push_back({j,p&x});
   sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());
   if((int)v.size()<best){cand=move(v);best=cand.size();if(!best)break;}}
  if(!best){dead.insert(key);return 0;}
  sort(cand.begin(),cand.end(),[](auto a,auto b){return __builtin_popcountll(a.second)>__builtin_popcountll(b.second);});
  bool unknown=false;for(auto[j,p]:cand){N[j]--;int z=rec(x&~p);N[j]++;if(z==1)return 1;if(z<0){unknown=true;if(nodes>cap)break;}}
  if(unknown)return -1;dead.insert(key);return 0;
 };
 int z=rec(U);js.calls++;js.nodes+=nodes;if(z>0)js.yes++;else if(z==0)js.no++;else js.unknown++;return z;
}
map<tuple<int,ULL,Vec>,vector<TT>>jbank;
const vector<TT>& facets(int c,ULL U,const Vec&R){
 auto key=make_tuple(c,U,R);auto it=jbank.find(key);if(it!=jbank.end()){js.cachehit++;return it->second;}
 int r=R.size();Vec P;
 vector<int>codes((1<<r));iota(codes.begin(),codes.end(),0);sort(codes.begin(),codes.end(),[](int a,int b){return __builtin_popcount(a)<__builtin_popcount(b);});
 for(int p:codes){bool dominated=false;for(int q:P)if((p&q)==q){dominated=true;break;}if(dominated)continue;js.patterns++;int z=cover(c,U,R,p);if(z!=0)P.push_back(p);}
 vector<TT>T;if(P.empty()){T.push_back({Vec(r),1});return jbank.emplace(key,move(T)).first->second;}
 if(P[0]==0)return jbank.emplace(key,move(T)).first->second;
 int N=1;for(int m:R)N*=3;
 for(int n=1;n<N;n++){int x=n;TT a{};a.w.resize(r);bool ok=true;for(int j=0;j<r;j++){a.w[j]=x%3;x/=3;if(j&&R[j]==R[j-1]&&a.w[j]>a.w[j-1])ok=false;}if(!ok)continue;
  int tau=100;for(int p:P){int v=0;for(int j=0;j<r;j++)if(p>>j&1)v+=a.w[j];tau=min(tau,v);}if(!tau)continue;a.tau=tau;T.push_back(a);}
 sort(T.begin(),T.end(),[](const TT&a,const TT&b){return accumulate(a.w.begin(),a.w.end(),0)*b.tau<accumulate(b.w.begin(),b.w.end(),0)*a.tau;});
 vector<TT>keep;for(auto a:T){bool dom=false;for(auto b:keep){bool yes=true;for(int j=0;j<r;j++)if(b.w[j]*a.tau>a.w[j]*b.tau)yes=false;if(yes){dom=true;break;}}if(!dom)keep.push_back(a);}
 return jbank.emplace(key,move(keep)).first->second;
}
bool joint(const Card&C,int c,const Vec&R,const Fixed&F,long long&checks,long long&jcards){
 set<int>E;
 for(auto[m,u]:F)for(int k=-m;k<=u/2+m;k++)for(int sign:{-2,2}){long long x=(25LL*k+sign*m)*Q,den=25LL*u;if(x<0||x>den*(Q/2))continue;E.insert(x/den);E.insert(divceil(x,den));}
 map<ULL,vector<I>>G;ULL all=(1ULL<<c)-1;
 for(auto[a,b]:C.v){vector<int>Z{a};for(auto p=E.upper_bound(a);p!=E.end()&&*p<b;p++)Z.push_back(*p);Z.push_back(b);
  for(int j=1;j<(int)Z.size();j++){int x=Z[j-1],y=Z[j];if(y-x<=1)continue;ULL free=canon(c,all^actual(c,F,x,y));auto &V=G[free];if(!V.empty()&&V.back().second==x)V.back().second=y;else V.emplace_back(x,y);}}
 Vec M,N;for(int v:R){if(M.empty()||M.back()!=v){M.push_back(v);N.push_back(1);}else N.back()++;}
 for(auto&[free,V]:G){const auto &T=facets(c,free,R);if(T.empty())continue;int len=0;for(auto[a,b]:V)len+=b-a;
  vector<Card>A{{V,len}};sort(V.begin(),V.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
  for(int j=0;j<min(2,(int)V.size());j++)A.push_back({{V[j]},V[j].second-V[j].first});
  for(auto&C:A){jcards++;if(C.len<=0)continue;
   if(T.size()==1&&accumulate(T[0].w.begin(),T[0].w.end(),0)==0)return true;
   vector<S7>Z;for(int v:M){auto[m,u]=F[0];int m2=-1,u2=-1;if(F.size()>1){m2=F[1].first;u2=F[1].second;}Z.push_back(suffix(C,v,m,u,m2,u2)[0]);}
   for(auto&t:T){int up=0,p=0;for(int i=0;i<(int)M.size();i++){for(int k=1;k<=N[i];k++)up+=t.w[p++]*Z[i][k];}checks++;if(up<t.tau*C.len)return true;}
  }
 }
 return false;
}

int main(int argc,char**argv){
 setup();map<array<int,7>,Vec>P;{ifstream in("high-all.out");string l;while(getline(in,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))P[K].push_back(stoi(z));}}
 struct R{array<int,7>K;int i,U;array<int,7>w;A6 cap;};vector<vector<R>>rows(924);
 ifstream in("group-low510.out");R r;while(in>>r.K[0]){for(int j=1;j<7;j++)in>>r.K[j];in>>r.i>>r.U;for(int&w:r.w)in>>w;for(int&v:r.cap)in>>v;rows[r.i].push_back(r);}
 int L=argc>1?atoi(argv[1]):0,H=argc>2?atoi(argv[2]):924;
 ofstream out("joint514-"+to_string(L)+".out");
 long long roots=0,closed=0,br=0,checks=0,fail=0,gates=0,br2=0,fail2=0,cfail=0,gates3=0,br3=0,fail3=0,cond2=0,phys1=0,phys2=0,phys3=0,pcards=0,joint2=0,joint3=0,jcards=0;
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
       if(g3.B>BMAX){if(physical(cards[i][0],r.K[0],R2,{{m,u},{m2,v}},checks,pcards)){fail2++;phys2++;continue;}if(joint(cards[i][0],r.K[0],R2,{{m,u},{m2,v}},checks,jcards)){fail2++;joint2++;continue;}ok=false;break;}
       gates3++;bool ok3=true;Vec ind2=ind;ind2.erase(ind2.begin()+s);
       for(int q=0;q<(int)R2.size()&&ok3;q++){
        if(q&&R2[q]==R2[q-1])continue;bool w3=false;
        for(int j=q;j<(int)R2.size()&&R2[j]==R2[q];j++)if(g3.t.w[j])w3=true;
        if(!w3)continue;int m3=R2[q];auto T3=tests2(M,P.at(r.K),f,ind[s],ind2[q]);Vec R3=R2;R3.erase(R3.begin()+q);
        if(T3.empty()){ok3=false;break;}
        for(int w=m3==1?13:1;w<=g3.cap[q];w++)if(gcd(w,m3)==1&&(m!=m3||u!=w)&&(m2!=m3||v!=w)){
         br3++;auto D3=cut(C2.C[0],m3,w);
         if(check2(D3,R3,T3,m,u,m2,v,checks)){fail3++;}else if(physical(cards[i][0],r.K[0],R3,{{m,u},{m2,v},{m3,w}},checks,pcards)){fail3++;phys3++;}else if(joint(cards[i][0],r.K[0],R3,{{m,u},{m2,v},{m3,w}},checks,jcards)){fail3++;joint3++;}else{ok3=false;break;}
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
 cerr<<"roots "<<roots<<" closed "<<closed<<" firstbranches "<<br<<" firstreject "<<fail<<" gates "<<gates<<" secondbranches "<<br2<<" secondreject "<<fail2<<" conditionalfirstreject "<<cfail<<" thirdgates "<<gates3<<" thirdbranches "<<br3<<" thirdreject "<<fail3<<" conditionalsecondreject "<<cond2<<" phys1 "<<phys1<<" phys2 "<<phys2<<" phys3 "<<phys3<<" pcards "<<pcards<<" joint2 "<<joint2<<" joint3 "<<joint3<<" jcards "<<jcards<<" searchcalls "<<js.calls<<" nodes "<<js.nodes<<" yes "<<js.yes<<" no "<<js.no<<" unknown "<<js.unknown<<" cachehit "<<js.cachehit<<" checks "<<checks<<'\n';
}
```

## verify514.cc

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

map<pair<int,ULL>,ULL> cancache;
ULL canon(int c,ULL x){
 auto key=make_pair(c,x);auto it=cancache.find(key);if(it!=cancache.end())return it->second;
 ULL best=x,all=(1ULL<<c)-1;
 for(int k=0;k<c;k++)if(gcd(k,c)==1){ULL z=0;for(int j=0;j<c;j++)if(x>>j&1)z|=1ULL<<((j*k)%c);for(int a=0;a<c;a++){best=min(best,z);z=((z<<1)&all)|(z>>(c-1));}}
 return cancache.emplace(key,best).first->second;
}
struct JStats{long long calls=0,nodes=0,yes=0,no=0,unknown=0,patterns=0,cachehit=0;}js;
struct JGroup{int m,k,n;vector<ULL>V;};
int cover(int c,ULL U,const Vec&R,int flags){
 vector<JGroup>G;
 for(int j=0;j<(int)R.size();j++){int m=R[j],k=4*m/25+(flags>>j&1);auto it=find_if(G.begin(),G.end(),[&](auto&g){return g.m==m&&g.k==k;});if(it==G.end()){
  JGroup a{m,k,1,{}};for(auto v:masks(c,m,k))if(v&U)a.V.push_back(v&U);sort(a.V.begin(),a.V.end());a.V.erase(unique(a.V.begin(),a.V.end()),a.V.end());G.push_back(move(a));
 }else it->n++;}
 vector<int>N;for(auto&g:G)N.push_back(g.n);int nodes=0,cap=300;unordered_set<ULL>dead;
 function<int(ULL)>rec=[&](ULL x)->int{
  if(!x)return 1;if(++nodes>cap)return -1;
  int num=0,code=0;
  for(int j=0;j<(int)G.size();j++)if(N[j]){int mx=0;for(auto p:G[j].V)mx=max(mx,__builtin_popcountll(p&x));num+=N[j]*mx;code|=N[j]<<(3*j);}
  if(num<__builtin_popcountll(x))return 0;
  ULL key=(x<<18)|code;if(dead.count(key))return 0;
  int best=INT_MAX;vector<pair<int,ULL>>cand;
  for(int h=0;h<c;h++)if(x>>h&1){vector<pair<int,ULL>>v;for(int j=0;j<(int)G.size();j++)if(N[j])for(auto p:G[j].V)if(p>>h&1)v.push_back({j,p&x});
   sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());
   if((int)v.size()<best){cand=move(v);best=cand.size();if(!best)break;}}
  if(!best){dead.insert(key);return 0;}
  sort(cand.begin(),cand.end(),[](auto a,auto b){return __builtin_popcountll(a.second)>__builtin_popcountll(b.second);});
  bool unknown=false;for(auto[j,p]:cand){N[j]--;int z=rec(x&~p);N[j]++;if(z==1)return 1;if(z<0){unknown=true;if(nodes>cap)break;}}
  if(unknown)return -1;dead.insert(key);return 0;
 };
 int z=rec(U);js.calls++;js.nodes+=nodes;if(z>0)js.yes++;else if(z==0)js.no++;else js.unknown++;return z;
}
map<tuple<int,ULL,Vec>,vector<TT>>jbank;
const vector<TT>& facets(int c,ULL U,const Vec&R){
 auto key=make_tuple(c,U,R);auto it=jbank.find(key);if(it!=jbank.end()){js.cachehit++;return it->second;}
 int r=R.size();Vec P;
 vector<int>codes((1<<r));iota(codes.begin(),codes.end(),0);sort(codes.begin(),codes.end(),[](int a,int b){return __builtin_popcount(a)<__builtin_popcount(b);});
 for(int p:codes){bool dominated=false;for(int q:P)if((p&q)==q){dominated=true;break;}if(dominated)continue;js.patterns++;int z=cover(c,U,R,p);if(z!=0)P.push_back(p);}
 vector<TT>T;if(P.empty()){T.push_back({Vec(r),1});return jbank.emplace(key,move(T)).first->second;}
 if(P[0]==0)return jbank.emplace(key,move(T)).first->second;
 int N=1;for(int m:R)N*=3;
 for(int n=1;n<N;n++){int x=n;TT a{};a.w.resize(r);bool ok=true;for(int j=0;j<r;j++){a.w[j]=x%3;x/=3;if(j&&R[j]==R[j-1]&&a.w[j]>a.w[j-1])ok=false;}if(!ok)continue;
  int tau=100;for(int p:P){int v=0;for(int j=0;j<r;j++)if(p>>j&1)v+=a.w[j];tau=min(tau,v);}if(!tau)continue;a.tau=tau;T.push_back(a);}
 sort(T.begin(),T.end(),[](const TT&a,const TT&b){return accumulate(a.w.begin(),a.w.end(),0)*b.tau<accumulate(b.w.begin(),b.w.end(),0)*a.tau;});
 vector<TT>keep;for(auto a:T){bool dom=false;for(auto b:keep){bool yes=true;for(int j=0;j<r;j++)if(b.w[j]*a.tau>a.w[j]*b.tau)yes=false;if(yes){dom=true;break;}}if(!dom)keep.push_back(a);}
 return jbank.emplace(key,move(keep)).first->second;
}
bool joint(const Card&C,int c,const Vec&R,const Fixed&F,long long&checks,long long&jcards){
 set<int>E;
 for(auto[m,u]:F)for(int k=-m;k<=u/2+m;k++)for(int sign:{-2,2}){long long x=(25LL*k+sign*m)*Q,den=25LL*u;if(x<0||x>den*(Q/2))continue;E.insert(x/den);E.insert(divceil(x,den));}
 map<ULL,vector<I>>G;ULL all=(1ULL<<c)-1;
 for(auto[a,b]:C.v){vector<int>Z{a};for(auto p=E.upper_bound(a);p!=E.end()&&*p<b;p++)Z.push_back(*p);Z.push_back(b);
  for(int j=1;j<(int)Z.size();j++){int x=Z[j-1],y=Z[j];if(y-x<=1)continue;ULL free=canon(c,all^actual(c,F,x,y));auto &V=G[free];if(!V.empty()&&V.back().second==x)V.back().second=y;else V.emplace_back(x,y);}}
 Vec M,N;for(int v:R){if(M.empty()||M.back()!=v){M.push_back(v);N.push_back(1);}else N.back()++;}
 for(auto&[free,V]:G){const auto &T=facets(c,free,R);if(T.empty())continue;int len=0;for(auto[a,b]:V)len+=b-a;
  vector<Card>A{{V,len}};sort(V.begin(),V.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
  for(int j=0;j<min(2,(int)V.size());j++)A.push_back({{V[j]},V[j].second-V[j].first});
  for(auto&C:A){jcards++;if(C.len<=0)continue;
   if(T.size()==1&&accumulate(T[0].w.begin(),T[0].w.end(),0)==0)return true;
   vector<S7>Z;for(int v:M){auto[m,u]=F[0];int m2=-1,u2=-1;if(F.size()>1){m2=F[1].first;u2=F[1].second;}Z.push_back(suffix(C,v,m,u,m2,u2)[0]);}
   for(auto&t:T){int up=0,p=0;for(int i=0;i<(int)M.size();i++){for(int k=1;k<=N[i];k++)up+=t.w[p++]*Z[i][k];}checks++;if(up<t.tau*C.len)return true;}
  }
 }
 return false;
}


int main(){
 mt19937 gen(514);int checks=0,unknown=0,fc=0;
 for(int t=0;t<2000;t++){
  int c=2+gen()%11;ULL U=gen()&((1ULL<<c)-1);Vec D,R;for(int m=1;m<=c;m++)if(c%m==0)D.push_back(m);int r=1+gen()%5;for(int j=0;j<r;j++)R.push_back(D[gen()%D.size()]);sort(R.begin(),R.end());int p=gen()%(1<<r);
  auto brute=[&](ULL free,int flags){unordered_set<ULL>S{0};for(int j=0;j<r;j++){int m=R[j],k=4*m/25+(flags>>j&1);unordered_set<ULL>T;for(auto x:S)for(auto y:masks(c,m,k))T.insert(x|(y&free));S.swap(T);}return S.count(free)>0;};
  bool y=brute(U,p);int z=cover(c,U,R,p);if(z<0)unknown++;else assert((z==1)==y);assert(brute(canon(c,U),p)==y);checks++;
  auto T=facets(c,canon(c,U),R);if(y){for(auto&a:T){int w=0;for(int j=0;j<r;j++)if(p>>j&1)w+=a.w[j];assert(w>=a.tau);fc++;}}
 }
 cerr<<"joint cover/canon checks "<<checks<<" unknown "<<unknown<<" feasible facet checks "<<fc<<"\n";
}
```

## tail-low514.cc

```cpp
#define main oldmain
#include "deep509.cc"
#undef main
const int T=1024;
using S7=array<int,7>;
struct Row{array<int,7>K;vector<S7>F;Mask X;};
long long psi(long long x,int f){int r=x%Q;return (long long)Q*min(r,f)-(long long)f*r;}
long long debt(const vector<I>&A,int u,int f,int sh){long long d=0;for(auto[a,b]:A)d+=psi((long long)u*b+sh,f)-psi((long long)u*a+sh,f);return d;}
int period(const vector<I>&A){int g=Q;for(auto[a,b]:A)g=gcd(g,gcd(a,b));return Q/g;}
S7 tailtop(const Card&C,int m,int T,int f,int sh){
 int p=period(C.v),base=divceil((long long)f*C.len,Q);S7 top{};for(int j=1;j<=6;j++)top[j]=base;
 auto ins=[&](int x){for(int j=1;j<=6;j++)if(x>top[j]){for(int k=6;k>j;k--)top[k]=top[k-1];top[j]=x;break;}};
 if(p<=5000){
  int d=gcd(p,m);
  for(int r=0;r<p;r++)if(gcd(d,r)==1){long long D=debt(C.v,r,f,sh);if(D<=0)continue;int u=T+1+((r-(T+1))%p+p)%p;
   for(int j=0;j<6;j++){while(gcd(u,m)!=1)u+=p;int v=divceil((long long)f*C.len*u+D,(long long)Q*u);if(v<=top[6])break;ins(v);u+=p;}}
 }else{
  vector<pair<int,vector<I>>>G;
  for(auto[a,b]:C.v){int q=Q/gcd(Q,gcd(a,b));bool ok=false;for(auto&[p,V]:G){int s=lcm(p,q);if(s<=5000){p=s;V.emplace_back(a,b);ok=true;break;}}if(!ok)G.push_back({q,{{a,b}}});}
  long long D=0;
  for(auto&[p,V]:G){if(p>5000){D+=(long long)V.size()*f*(Q-f);continue;}long long B=LLONG_MIN;int g=gcd(p,m);for(int r=0;r<p;r++)if(gcd(g,r)==1)B=max(B,debt(V,r,f,sh));D+=B;}
  D=max(0LL,min(D,(long long)C.v.size()*f*(Q-f)));
  int v=min<long long>(C.len,divceil((long long)f*C.len*(T+1)+D,(long long)Q*(T+1)));for(int j=1;j<=6;j++)top[j]=v;
 }
 return top;
}

int main(int argc,char**argv){
 setup();map<array<int,7>,vector<S7>>F;
 {ifstream q("facets508.out");string l;while(getline(q,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);while(getline(ss,p,';')){replace(p.begin(),p.end(),',',' ');istringstream r(p);S7 w;for(int&v:w)r>>v;F[K].push_back(w);}}}
 ifstream in("final509.out");vector<Row>R;string l;
 while(getline(in,l)){istringstream s(l);Row r;for(int&v:r.K)s>>v;string x;s>>x;r.X=hexin(x);r.F=F.at(r.K);R.push_back(r);}
 int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):924;
 ofstream out("tail-low514-"+to_string(lo)+".out");int roots=0,nog=0;
 for(int i=lo;i<hi;i++){
  map<int,vector<vector<S7>>>cache;
  for(auto&r:R)if(r.X.test(i)){
   for(int j=1;j<7;j++){int m=r.K[j];if(cache.count(m))continue;vector<vector<S7>>bank;
    for(auto&C:cards[i]){
      int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25);
      long long den=(long long)Q*(T+1);
      int tail=min<long long>(C.len,divceil((long long)f*C.len*(T+1)+(long long)C.v.size()*f*(Q-f),den));
      vector<S7>vals(T+1);S7 top=tailtop(C,m,T,f,sh);
      vals[T]=top;
      for(int u=T;u>0;u--){
       if(u>=(m==1?13:1)&&gcd(u,m)==1){long long D=0;for(auto[a,b]:C.v)D+=prim((long long)u*b+sh,f)-prim((long long)u*a+sh,f);int mass=divceil(D,u);
        for(int k=1;k<=6;k++)if(mass>top[k]){for(int j=6;j>k;j--)top[j]=top[j-1];top[k]=mass;break;}
       }
       vals[u-1]=top;
      }
      bank.push_back(move(vals));
    }cache.emplace(m,move(bank));
   }
   int best=T+1;S7 keep{};int jj=-1;
   for(auto&w:r.F)for(int j=0;j<(int)cards[i].size();j++){
    int W=cards[i][j].len;if(!W)continue;
    auto bound=[&](int u){int sum=0;for(int k=0;k<6;){int q=k+1;while(q<6&&r.K[q+1]==r.K[k+1])q++;auto&V=cache[r.K[k+1]][j][u];for(int h=k;h<q;h++)sum+=w[h]*V[h-k+1];k=q;}return sum<w[6]*W;};
    if(best==0||!bound(best==T+1?T:best-1))continue;
    int a=0,b=best==T+1?T:best-1;while(a<b){int m=(a+b)/2;if(bound(m))b=m;else a=m+1;}
    if(a<best){best=a;keep=w;jj=j;}
   }
   roots++;if(best>T){nog++;continue;}assert(jj>=0);
   vector<pair<int,int>>grp;for(int k=0;k<6;){int q=k+1;while(q<6&&r.K[q+1]==r.K[k+1])q++;grp.emplace_back(k,q);k=q;}
   auto val=[&](int g,int u){auto[k,q]=grp[g];auto&V=cache[r.K[k+1]][jj][u];int sum=0;for(int h=k;h<q;h++)sum+=keep[h]*V[h-k+1];return sum;};
   auto cost=[&](int g,int u){int m=r.K[grp[g].first+1],n=0;for(int v=m==1?13:1;v<=u;v++)if(gcd(v,m)==1)n++;return n;};
   int W=cards[i][jj].len, target=keep[6]*W, G=grp.size(),bc=INT_MAX;vector<int>bcaps;
   vector<int>ord(G);iota(ord.begin(),ord.end(),0);
   do{
    vector<int>C(G,best);int total=0;for(int g=0;g<G;g++)total+=val(g,C[g]);assert(total<target);
    for(int g:ord){int rest=total-val(g,C[g]),a=0,b=C[g];while(a<b){int z=(a+b)/2;if(rest+val(g,z)<target)b=z;else a=z+1;}C[g]=a;total=rest+val(g,a);}
    int n=0;for(int g=0;g<G;g++)n+=cost(g,C[g]);if(n<bc){bc=n;bcaps=C;}
   }while(next_permutation(ord.begin(),ord.end()));
   for(int v:r.K)out<<v<<' ';out<<i<<' '<<best;for(int w:keep)out<<' '<<w;for(int g=0;g<G;g++)for(int k=grp[g].first;k<grp[g].second;k++)out<<' '<<bcaps[g];out<<'\n';
  }
 }
 cerr<<"roots "<<roots<<" missing "<<nog<<"\n";
}
```

## closed514.txt

```text
6 1 2 2 3 3 6 39
6 1 2 2 3 3 6 217
6 1 2 2 3 3 6 475
6 1 2 2 3 6 6 475
6 1 2 2 6 6 6 78
6 1 2 2 6 6 6 91
6 1 2 2 6 6 6 161
6 1 2 2 6 6 6 247
6 1 2 2 6 6 6 248
6 1 2 2 6 6 6 321
6 1 2 2 6 6 6 332
6 1 2 2 6 6 6 350
6 1 2 2 6 6 6 354
6 1 2 2 6 6 6 384
6 1 2 2 6 6 6 419
6 1 2 2 6 6 6 431
6 1 2 2 6 6 6 434
6 1 2 2 6 6 6 612
6 1 2 2 6 6 6 683
6 1 2 2 6 6 6 731
6 1 2 3 3 6 6 608
6 1 3 3 3 6 6 3
6 1 3 3 3 6 6 86
6 1 3 3 3 6 6 112
6 1 3 3 3 6 6 129
6 1 3 3 3 6 6 151
6 1 3 3 3 6 6 155
6 1 3 3 3 6 6 196
6 1 3 3 3 6 6 248
6 1 3 3 3 6 6 325
6 1 3 3 3 6 6 366
6 1 3 3 3 6 6 373
6 1 3 3 3 6 6 382
6 1 3 3 3 6 6 414
6 1 3 3 3 6 6 419
6 1 3 3 3 6 6 424
6 1 3 3 3 6 6 432
6 1 3 3 3 6 6 444
6 1 3 3 3 6 6 470
6 1 3 3 3 6 6 500
6 1 3 3 3 6 6 518
6 1 3 3 3 6 6 521
6 1 3 3 3 6 6 525
6 1 3 3 3 6 6 528
6 1 3 3 3 6 6 555
6 1 3 3 3 6 6 655
6 1 3 3 3 6 6 694
6 1 3 3 3 6 6 734
6 1 3 3 3 6 6 738
6 1 3 3 3 6 6 740
6 1 3 3 3 6 6 741
6 1 3 3 3 6 6 744
6 1 3 3 3 6 6 751
6 1 3 3 3 6 6 791
6 1 3 3 3 6 6 805
6 1 3 3 3 6 6 820
6 1 3 3 3 6 6 824
6 1 3 3 3 6 6 842
6 1 3 3 3 6 6 861
6 1 3 3 3 6 6 862
6 2 2 3 3 3 6 408
6 2 2 3 3 3 6 434
6 2 2 3 3 3 6 542
6 2 2 3 3 3 6 805
8 1 2 2 4 8 8 23
8 1 2 2 4 8 8 34
8 1 2 2 4 8 8 41
8 1 2 2 4 8 8 212
8 1 2 2 4 8 8 226
8 1 2 2 4 8 8 250
8 1 2 2 4 8 8 339
8 1 2 2 4 8 8 343
8 1 2 2 4 8 8 356
8 1 2 2 4 8 8 362
8 1 2 2 4 8 8 373
8 1 2 2 4 8 8 376
8 1 2 2 4 8 8 612
8 1 2 2 4 8 8 686
8 1 4 4 4 8 8 1
8 1 4 4 4 8 8 15
8 1 4 4 4 8 8 19
8 1 4 4 4 8 8 25
8 1 4 4 4 8 8 34
8 1 4 4 4 8 8 35
8 1 4 4 4 8 8 36
8 1 4 4 4 8 8 38
8 1 4 4 4 8 8 39
8 1 4 4 4 8 8 41
8 1 4 4 4 8 8 42
8 1 4 4 4 8 8 44
8 1 4 4 4 8 8 45
8 1 4 4 4 8 8 65
8 1 4 4 4 8 8 66
8 1 4 4 4 8 8 68
8 1 4 4 4 8 8 69
8 1 4 4 4 8 8 71
8 1 4 4 4 8 8 72
8 1 4 4 4 8 8 74
8 1 4 4 4 8 8 77
8 1 4 4 4 8 8 80
8 1 4 4 4 8 8 83
8 1 4 4 4 8 8 91
8 1 4 4 4 8 8 93
8 1 4 4 4 8 8 107
8 1 4 4 4 8 8 124
8 1 4 4 4 8 8 125
8 1 4 4 4 8 8 130
8 1 4 4 4 8 8 136
8 1 4 4 4 8 8 137
8 1 4 4 4 8 8 140
8 1 4 4 4 8 8 141
8 1 4 4 4 8 8 145
8 1 4 4 4 8 8 147
8 1 4 4 4 8 8 158
8 1 4 4 4 8 8 159
8 1 4 4 4 8 8 160
8 1 4 4 4 8 8 161
8 1 4 4 4 8 8 164
8 1 4 4 4 8 8 165
8 1 4 4 4 8 8 166
8 1 4 4 4 8 8 167
8 1 4 4 4 8 8 168
8 1 4 4 4 8 8 176
8 1 4 4 4 8 8 177
8 1 4 4 4 8 8 179
8 1 4 4 4 8 8 185
8 1 4 4 4 8 8 186
8 1 4 4 4 8 8 188
8 1 4 4 4 8 8 191
8 1 4 4 4 8 8 195
8 1 4 4 4 8 8 196
8 1 4 4 4 8 8 198
8 1 4 4 4 8 8 199
8 1 4 4 4 8 8 201
8 1 4 4 4 8 8 205
8 1 4 4 4 8 8 206
8 1 4 4 4 8 8 207
8 1 4 4 4 8 8 208
8 1 4 4 4 8 8 210
8 1 4 4 4 8 8 212
8 1 4 4 4 8 8 216
8 1 4 4 4 8 8 217
8 1 4 4 4 8 8 218
8 1 4 4 4 8 8 219
8 1 4 4 4 8 8 220
8 1 4 4 4 8 8 221
8 1 4 4 4 8 8 222
8 1 4 4 4 8 8 223
8 1 4 4 4 8 8 225
8 1 4 4 4 8 8 226
8 1 4 4 4 8 8 227
8 1 4 4 4 8 8 233
8 1 4 4 4 8 8 240
8 1 4 4 4 8 8 241
8 1 4 4 4 8 8 243
8 1 4 4 4 8 8 247
8 1 4 4 4 8 8 248
8 1 4 4 4 8 8 250
8 1 4 4 4 8 8 251
8 1 4 4 4 8 8 254
8 1 4 4 4 8 8 256
8 1 4 4 4 8 8 258
8 1 4 4 4 8 8 259
8 1 4 4 4 8 8 260
8 1 4 4 4 8 8 262
8 1 4 4 4 8 8 263
8 1 4 4 4 8 8 264
8 1 4 4 4 8 8 265
8 1 4 4 4 8 8 266
8 1 4 4 4 8 8 267
8 1 4 4 4 8 8 271
8 1 4 4 4 8 8 273
8 1 4 4 4 8 8 276
8 1 4 4 4 8 8 277
8 1 4 4 4 8 8 281
8 1 4 4 4 8 8 282
8 1 4 4 4 8 8 285
8 1 4 4 4 8 8 286
8 1 4 4 4 8 8 287
8 1 4 4 4 8 8 290
8 1 4 4 4 8 8 292
8 1 4 4 4 8 8 293
8 1 4 4 4 8 8 296
8 1 4 4 4 8 8 297
8 1 4 4 4 8 8 298
8 1 4 4 4 8 8 299
8 1 4 4 4 8 8 300
8 1 4 4 4 8 8 301
8 1 4 4 4 8 8 302
8 1 4 4 4 8 8 303
8 1 4 4 4 8 8 305
8 1 4 4 4 8 8 311
8 1 4 4 4 8 8 312
8 1 4 4 4 8 8 314
8 1 4 4 4 8 8 317
8 1 4 4 4 8 8 318
8 1 4 4 4 8 8 319
8 1 4 4 4 8 8 321
8 1 4 4 4 8 8 322
8 1 4 4 4 8 8 323
8 1 4 4 4 8 8 324
8 1 4 4 4 8 8 325
8 1 4 4 4 8 8 326
8 1 4 4 4 8 8 327
8 1 4 4 4 8 8 328
8 1 4 4 4 8 8 329
8 1 4 4 4 8 8 330
8 1 4 4 4 8 8 331
8 1 4 4 4 8 8 332
8 1 4 4 4 8 8 333
8 1 4 4 4 8 8 334
8 1 4 4 4 8 8 335
8 1 4 4 4 8 8 337
8 1 4 4 4 8 8 338
8 1 4 4 4 8 8 340
8 1 4 4 4 8 8 341
8 1 4 4 4 8 8 343
8 1 4 4 4 8 8 345
8 1 4 4 4 8 8 346
8 1 4 4 4 8 8 348
8 1 4 4 4 8 8 353
8 1 4 4 4 8 8 355
8 1 4 4 4 8 8 357
8 1 4 4 4 8 8 358
8 1 4 4 4 8 8 359
8 1 4 4 4 8 8 360
8 1 4 4 4 8 8 361
8 1 4 4 4 8 8 362
8 1 4 4 4 8 8 363
8 1 4 4 4 8 8 367
8 1 4 4 4 8 8 369
8 1 4 4 4 8 8 372
8 1 4 4 4 8 8 379
8 1 4 4 4 8 8 381
8 1 4 4 4 8 8 384
8 1 4 4 4 8 8 387
8 1 4 4 4 8 8 388
8 1 4 4 4 8 8 389
8 1 4 4 4 8 8 390
8 1 4 4 4 8 8 391
8 1 4 4 4 8 8 392
8 1 4 4 4 8 8 394
8 1 4 4 4 8 8 398
8 1 4 4 4 8 8 401
8 1 4 4 4 8 8 402
8 1 4 4 4 8 8 403
8 1 4 4 4 8 8 404
8 1 4 4 4 8 8 405
8 1 4 4 4 8 8 406
8 1 4 4 4 8 8 411
8 1 4 4 4 8 8 415
8 1 4 4 4 8 8 416
8 1 4 4 4 8 8 417
8 1 4 4 4 8 8 419
8 1 4 4 4 8 8 421
8 1 4 4 4 8 8 422
8 1 4 4 4 8 8 424
8 1 4 4 4 8 8 425
8 1 4 4 4 8 8 426
8 1 4 4 4 8 8 427
8 1 4 4 4 8 8 428
8 1 4 4 4 8 8 429
8 1 4 4 4 8 8 431
8 1 4 4 4 8 8 432
8 1 4 4 4 8 8 433
8 1 4 4 4 8 8 435
8 1 4 4 4 8 8 436
8 1 4 4 4 8 8 438
8 1 4 4 4 8 8 439
8 1 4 4 4 8 8 440
8 1 4 4 4 8 8 444
8 1 4 4 4 8 8 447
8 1 4 4 4 8 8 448
8 1 4 4 4 8 8 449
8 1 4 4 4 8 8 452
8 1 4 4 4 8 8 453
8 1 4 4 4 8 8 454
8 1 4 4 4 8 8 457
8 1 4 4 4 8 8 459
8 1 4 4 4 8 8 464
8 1 4 4 4 8 8 468
8 1 4 4 4 8 8 469
8 1 4 4 4 8 8 470
8 1 4 4 4 8 8 471
8 1 4 4 4 8 8 472
8 1 4 4 4 8 8 473
8 1 4 4 4 8 8 475
8 1 4 4 4 8 8 478
8 1 4 4 4 8 8 479
8 1 4 4 4 8 8 485
8 1 4 4 4 8 8 492
8 1 4 4 4 8 8 499
8 1 4 4 4 8 8 500
8 1 4 4 4 8 8 502
8 1 4 4 4 8 8 503
8 1 4 4 4 8 8 505
8 1 4 4 4 8 8 506
8 1 4 4 4 8 8 508
8 1 4 4 4 8 8 510
8 1 4 4 4 8 8 511
8 1 4 4 4 8 8 512
8 1 4 4 4 8 8 514
8 1 4 4 4 8 8 515
8 1 4 4 4 8 8 517
8 1 4 4 4 8 8 518
8 1 4 4 4 8 8 519
8 1 4 4 4 8 8 523
8 1 4 4 4 8 8 525
8 1 4 4 4 8 8 528
8 1 4 4 4 8 8 529
8 1 4 4 4 8 8 534
8 1 4 4 4 8 8 536
8 1 4 4 4 8 8 537
8 1 4 4 4 8 8 538
8 1 4 4 4 8 8 541
8 1 4 4 4 8 8 542
8 1 4 4 4 8 8 543
8 1 4 4 4 8 8 544
8 1 4 4 4 8 8 545
8 1 4 4 4 8 8 546
8 1 4 4 4 8 8 547
8 1 4 4 4 8 8 548
8 1 4 4 4 8 8 549
8 1 4 4 4 8 8 550
8 1 4 4 4 8 8 551
8 1 4 4 4 8 8 552
8 1 4 4 4 8 8 554
8 1 4 4 4 8 8 555
8 1 4 4 4 8 8 557
8 1 4 4 4 8 8 558
8 1 4 4 4 8 8 563
8 1 4 4 4 8 8 564
8 1 4 4 4 8 8 566
8 1 4 4 4 8 8 567
8 1 4 4 4 8 8 569
8 1 4 4 4 8 8 570
8 1 4 4 4 8 8 572
8 1 4 4 4 8 8 573
8 1 4 4 4 8 8 574
8 1 4 4 4 8 8 575
8 1 4 4 4 8 8 576
8 1 4 4 4 8 8 577
8 1 4 4 4 8 8 578
8 1 4 4 4 8 8 579
8 1 4 4 4 8 8 581
8 1 4 4 4 8 8 582
8 1 4 4 4 8 8 583
8 1 4 4 4 8 8 584
8 1 4 4 4 8 8 585
8 1 4 4 4 8 8 586
8 1 4 4 4 8 8 587
8 1 4 4 4 8 8 589
8 1 4 4 4 8 8 590
8 1 4 4 4 8 8 591
8 1 4 4 4 8 8 592
8 1 4 4 4 8 8 593
8 1 4 4 4 8 8 595
8 1 4 4 4 8 8 597
8 1 4 4 4 8 8 598
8 1 4 4 4 8 8 603
8 1 4 4 4 8 8 608
8 1 4 4 4 8 8 609
8 1 4 4 4 8 8 610
8 1 4 4 4 8 8 611
8 1 4 4 4 8 8 612
8 1 4 4 4 8 8 613
8 1 4 4 4 8 8 614
8 1 4 4 4 8 8 615
8 1 4 4 4 8 8 619
8 1 4 4 4 8 8 621
8 1 4 4 4 8 8 625
8 1 4 4 4 8 8 627
8 1 4 4 4 8 8 628
8 1 4 4 4 8 8 630
8 1 4 4 4 8 8 631
8 1 4 4 4 8 8 633
8 1 4 4 4 8 8 634
8 1 4 4 4 8 8 636
8 1 4 4 4 8 8 639
8 1 4 4 4 8 8 640
8 1 4 4 4 8 8 641
8 1 4 4 4 8 8 643
8 1 4 4 4 8 8 646
8 1 4 4 4 8 8 649
8 1 4 4 4 8 8 650
8 1 4 4 4 8 8 653
8 1 4 4 4 8 8 654
8 1 4 4 4 8 8 655
8 1 4 4 4 8 8 657
8 1 4 4 4 8 8 659
8 1 4 4 4 8 8 661
8 1 4 4 4 8 8 662
8 1 4 4 4 8 8 664
8 1 4 4 4 8 8 667
8 1 4 4 4 8 8 668
8 1 4 4 4 8 8 669
8 1 4 4 4 8 8 670
8 1 4 4 4 8 8 671
8 1 4 4 4 8 8 673
8 1 4 4 4 8 8 674
8 1 4 4 4 8 8 675
8 1 4 4 4 8 8 676
8 1 4 4 4 8 8 678
8 1 4 4 4 8 8 679
8 1 4 4 4 8 8 680
8 1 4 4 4 8 8 681
8 1 4 4 4 8 8 682
8 1 4 4 4 8 8 683
8 1 4 4 4 8 8 684
8 1 4 4 4 8 8 685
8 1 4 4 4 8 8 686
8 1 4 4 4 8 8 687
8 1 4 4 4 8 8 688
8 1 4 4 4 8 8 689
8 1 4 4 4 8 8 690
8 1 4 4 4 8 8 691
8 1 4 4 4 8 8 692
8 1 4 4 4 8 8 693
8 1 4 4 4 8 8 694
8 1 4 4 4 8 8 697
8 1 4 4 4 8 8 699
8 1 4 4 4 8 8 700
8 1 4 4 4 8 8 702
8 1 4 4 4 8 8 703
8 1 4 4 4 8 8 704
8 1 4 4 4 8 8 705
8 1 4 4 4 8 8 706
8 1 4 4 4 8 8 707
8 1 4 4 4 8 8 708
8 1 4 4 4 8 8 709
8 1 4 4 4 8 8 710
8 1 4 4 4 8 8 711
8 1 4 4 4 8 8 721
8 1 4 4 4 8 8 731
8 1 4 4 4 8 8 734
8 1 4 4 4 8 8 740
8 1 4 4 4 8 8 741
8 1 4 4 4 8 8 744
8 1 4 4 4 8 8 747
8 1 4 4 4 8 8 759
8 1 4 4 4 8 8 762
8 1 4 4 4 8 8 765
8 1 4 4 4 8 8 772
8 1 4 4 4 8 8 777
8 1 4 4 4 8 8 779
8 1 4 4 4 8 8 780
8 1 4 4 4 8 8 782
8 1 4 4 4 8 8 783
8 1 4 4 4 8 8 786
8 1 4 4 4 8 8 795
8 1 4 4 4 8 8 797
8 1 4 4 4 8 8 799
8 1 4 4 4 8 8 802
8 1 4 4 4 8 8 805
8 1 4 4 4 8 8 807
8 1 4 4 4 8 8 809
8 1 4 4 4 8 8 816
8 1 4 4 4 8 8 817
8 1 4 4 4 8 8 818
8 1 4 4 4 8 8 822
8 1 4 4 4 8 8 829
8 1 4 4 4 8 8 830
8 1 4 4 4 8 8 832
8 1 4 4 4 8 8 833
8 1 4 4 4 8 8 834
8 1 4 4 4 8 8 836
8 1 4 4 4 8 8 837
8 1 4 4 4 8 8 839
8 1 4 4 4 8 8 846
8 1 4 4 4 8 8 885
8 1 4 4 4 8 8 901
8 1 4 4 4 8 8 904
8 1 4 4 4 8 8 906
8 1 4 4 4 8 8 913
8 1 4 4 4 8 8 917
8 1 4 4 4 8 8 922
8 1 4 4 4 8 8 923
8 1 4 8 8 8 8 250
8 2 2 2 4 8 8 48
8 2 2 2 4 8 8 230
8 2 2 2 4 8 8 273
8 2 2 2 4 8 8 346
8 2 2 2 4 8 8 369
8 2 2 2 4 8 8 419
8 2 2 2 4 8 8 444
8 2 2 2 4 8 8 542
8 2 2 2 4 8 8 683
8 2 2 2 4 8 8 717
8 2 2 2 4 8 8 738
8 2 2 2 4 8 8 842
8 2 2 2 4 8 8 845
8 2 4 8 8 8 8 838
8 2 4 8 8 8 8 845
8 2 4 8 8 8 8 868
8 2 4 8 8 8 8 881
8 2 4 8 8 8 8 894
8 2 8 8 8 8 8 360
8 2 8 8 8 8 8 408
8 2 8 8 8 8 8 431
8 2 8 8 8 8 8 460
8 4 4 4 8 8 8 923
8 4 4 8 8 8 8 812
8 4 4 8 8 8 8 904
8 4 4 8 8 8 8 913
8 4 4 8 8 8 8 917
8 4 4 8 8 8 8 923
9 1 3 3 9 9 9 3
9 1 3 3 9 9 9 5
9 1 3 3 9 9 9 15
9 1 3 3 9 9 9 16
9 1 3 3 9 9 9 20
9 1 3 3 9 9 9 23
9 1 3 3 9 9 9 25
9 1 3 3 9 9 9 37
9 1 3 3 9 9 9 38
9 1 3 3 9 9 9 41
9 1 3 3 9 9 9 52
9 1 3 3 9 9 9 65
9 1 3 3 9 9 9 66
9 1 3 3 9 9 9 68
9 1 3 3 9 9 9 69
9 1 3 3 9 9 9 71
9 1 3 3 9 9 9 72
9 1 3 3 9 9 9 73
9 1 3 3 9 9 9 77
9 1 3 3 9 9 9 81
9 1 3 3 9 9 9 83
9 1 3 3 9 9 9 86
9 1 3 3 9 9 9 88
9 1 3 3 9 9 9 93
9 1 3 3 9 9 9 97
9 1 3 3 9 9 9 100
9 1 3 3 9 9 9 104
9 1 3 3 9 9 9 107
9 1 3 3 9 9 9 108
9 1 3 3 9 9 9 112
9 1 3 3 9 9 9 115
9 1 3 3 9 9 9 117
9 1 3 3 9 9 9 122
9 1 3 3 9 9 9 124
9 1 3 3 9 9 9 125
9 1 3 3 9 9 9 129
9 1 3 3 9 9 9 131
9 1 3 3 9 9 9 135
9 1 3 3 9 9 9 136
9 1 3 3 9 9 9 138
9 1 3 3 9 9 9 139
9 1 3 3 9 9 9 146
9 1 3 3 9 9 9 147
9 1 3 3 9 9 9 150
9 1 3 3 9 9 9 157
9 1 3 3 9 9 9 159
9 1 3 3 9 9 9 160
9 1 3 3 9 9 9 163
9 1 3 3 9 9 9 164
9 1 3 3 9 9 9 165
9 1 3 3 9 9 9 166
9 1 3 3 9 9 9 169
9 1 3 3 9 9 9 172
9 1 3 3 9 9 9 176
9 1 3 3 9 9 9 177
9 1 3 3 9 9 9 179
9 1 3 3 9 9 9 183
9 1 3 3 9 9 9 185
9 1 3 3 9 9 9 186
9 1 3 3 9 9 9 188
9 1 3 3 9 9 9 191
9 1 3 3 9 9 9 192
9 1 3 3 9 9 9 193
9 1 3 3 9 9 9 194
9 1 3 3 9 9 9 195
9 1 3 3 9 9 9 199
9 1 3 3 9 9 9 200
9 1 3 3 9 9 9 201
9 1 3 3 9 9 9 202
9 1 3 3 9 9 9 203
9 1 3 3 9 9 9 204
9 1 3 3 9 9 9 206
9 1 3 3 9 9 9 207
9 1 3 3 9 9 9 208
9 1 3 3 9 9 9 209
9 1 3 3 9 9 9 210
9 1 3 3 9 9 9 214
9 1 3 3 9 9 9 216
9 1 3 3 9 9 9 217
9 1 3 3 9 9 9 219
9 1 3 3 9 9 9 220
9 1 3 3 9 9 9 221
9 1 3 3 9 9 9 223
9 1 3 3 9 9 9 224
9 1 3 3 9 9 9 226
9 1 3 3 9 9 9 227
9 1 3 3 9 9 9 228
9 1 3 3 9 9 9 230
9 1 3 3 9 9 9 233
9 1 3 3 9 9 9 234
9 1 3 3 9 9 9 238
9 1 3 3 9 9 9 241
9 1 3 3 9 9 9 243
9 1 3 3 9 9 9 245
9 1 3 3 9 9 9 247
9 1 3 3 9 9 9 248
9 1 3 3 9 9 9 250
9 1 3 3 9 9 9 251
9 1 3 3 9 9 9 253
9 1 3 3 9 9 9 254
9 1 3 3 9 9 9 255
9 1 3 3 9 9 9 257
9 1 3 3 9 9 9 258
9 1 3 3 9 9 9 259
9 1 3 3 9 9 9 261
9 1 3 3 9 9 9 262
9 1 3 3 9 9 9 264
9 1 3 3 9 9 9 265
9 1 3 3 9 9 9 269
9 1 3 3 9 9 9 273
9 1 3 3 9 9 9 276
9 1 3 3 9 9 9 281
9 1 3 3 9 9 9 283
9 1 3 3 9 9 9 286
9 1 3 3 9 9 9 287
9 1 3 3 9 9 9 288
9 1 3 3 9 9 9 290
9 1 3 3 9 9 9 291
9 1 3 3 9 9 9 292
9 1 3 3 9 9 9 294
9 1 3 3 9 9 9 299
9 1 3 3 9 9 9 302
9 1 3 3 9 9 9 303
9 1 3 3 9 9 9 306
9 1 3 3 9 9 9 308
9 1 3 3 9 9 9 309
9 1 3 3 9 9 9 310
9 1 3 3 9 9 9 311
9 1 3 3 9 9 9 312
9 1 3 3 9 9 9 314
9 1 3 3 9 9 9 318
9 1 3 3 9 9 9 319
9 1 3 3 9 9 9 320
9 1 3 3 9 9 9 321
9 1 3 3 9 9 9 322
9 1 3 3 9 9 9 326
9 1 3 3 9 9 9 327
9 1 3 3 9 9 9 328
9 1 3 3 9 9 9 329
9 1 3 3 9 9 9 332
9 1 3 3 9 9 9 334
9 1 3 3 9 9 9 335
9 1 3 3 9 9 9 336
9 1 3 3 9 9 9 337
9 1 3 3 9 9 9 338
9 1 3 3 9 9 9 339
9 1 3 3 9 9 9 340
9 1 3 3 9 9 9 343
9 1 3 3 9 9 9 346
9 1 3 3 9 9 9 348
9 1 3 3 9 9 9 350
9 1 3 3 9 9 9 353
9 1 3 3 9 9 9 355
9 1 3 3 9 9 9 359
9 1 3 3 9 9 9 360
9 1 3 3 9 9 9 361
9 1 3 3 9 9 9 362
9 1 3 3 9 9 9 363
9 1 3 3 9 9 9 366
9 1 3 3 9 9 9 367
9 1 3 3 9 9 9 369
9 1 3 3 9 9 9 370
9 1 3 3 9 9 9 372
9 1 3 3 9 9 9 373
9 1 3 3 9 9 9 375
9 1 3 3 9 9 9 376
9 1 3 3 9 9 9 378
9 1 3 3 9 9 9 379
9 1 3 3 9 9 9 380
9 1 3 3 9 9 9 381
9 1 3 3 9 9 9 382
9 1 3 3 9 9 9 384
9 1 3 3 9 9 9 386
9 1 3 3 9 9 9 387
9 1 3 3 9 9 9 389
9 1 3 3 9 9 9 390
9 1 3 3 9 9 9 391
9 1 3 3 9 9 9 392
9 1 3 3 9 9 9 395
9 1 3 3 9 9 9 396
9 1 3 3 9 9 9 397
9 1 3 3 9 9 9 398
9 1 3 3 9 9 9 399
9 1 3 3 9 9 9 400
9 1 3 3 9 9 9 401
9 1 3 3 9 9 9 402
9 1 3 3 9 9 9 403
9 1 3 3 9 9 9 404
9 1 3 3 9 9 9 405
9 1 3 3 9 9 9 406
9 1 3 3 9 9 9 410
9 1 3 3 9 9 9 415
9 1 3 3 9 9 9 416
9 1 3 3 9 9 9 417
9 1 3 3 9 9 9 419
9 1 3 3 9 9 9 422
9 1 3 3 9 9 9 423
9 1 3 3 9 9 9 424
9 1 3 3 9 9 9 425
9 1 3 3 9 9 9 426
9 1 3 3 9 9 9 427
9 1 3 3 9 9 9 431
9 1 3 3 9 9 9 432
9 1 3 3 9 9 9 433
9 1 3 3 9 9 9 434
9 1 3 3 9 9 9 435
9 1 3 3 9 9 9 436
9 1 3 3 9 9 9 437
9 1 3 3 9 9 9 438
9 1 3 3 9 9 9 439
9 1 3 3 9 9 9 440
9 1 3 3 9 9 9 441
9 1 3 3 9 9 9 442
9 1 3 3 9 9 9 444
9 1 3 3 9 9 9 445
9 1 3 3 9 9 9 446
9 1 3 3 9 9 9 447
9 1 3 3 9 9 9 449
9 1 3 3 9 9 9 450
9 1 3 3 9 9 9 452
9 1 3 3 9 9 9 453
9 1 3 3 9 9 9 454
9 1 3 3 9 9 9 455
9 1 3 3 9 9 9 457
9 1 3 3 9 9 9 458
9 1 3 3 9 9 9 459
9 1 3 3 9 9 9 460
9 1 3 3 9 9 9 466
9 1 3 3 9 9 9 470
9 1 3 3 9 9 9 471
9 1 3 3 9 9 9 472
9 1 3 3 9 9 9 475
9 1 3 3 9 9 9 476
9 1 3 3 9 9 9 478
9 1 3 3 9 9 9 479
9 1 3 3 9 9 9 480
9 1 3 3 9 9 9 482
9 1 3 3 9 9 9 485
9 1 3 3 9 9 9 486
9 1 3 3 9 9 9 489
9 1 3 3 9 9 9 490
9 1 3 3 9 9 9 493
9 1 3 3 9 9 9 495
9 1 3 3 9 9 9 500
9 1 3 3 9 9 9 503
9 1 3 3 9 9 9 505
9 1 3 3 9 9 9 506
9 1 3 3 9 9 9 507
9 1 3 3 9 9 9 509
9 1 3 3 9 9 9 510
9 1 3 3 9 9 9 511
9 1 3 3 9 9 9 512
9 1 3 3 9 9 9 513
9 1 3 3 9 9 9 514
9 1 3 3 9 9 9 515
9 1 3 3 9 9 9 516
9 1 3 3 9 9 9 517
9 1 3 3 9 9 9 521
9 1 3 3 9 9 9 525
9 1 3 3 9 9 9 528
9 1 3 3 9 9 9 535
9 1 3 3 9 9 9 536
9 1 3 3 9 9 9 538
9 1 3 3 9 9 9 539
9 1 3 3 9 9 9 540
9 1 3 3 9 9 9 542
9 1 3 3 9 9 9 545
9 1 3 3 9 9 9 546
9 1 3 3 9 9 9 547
9 1 3 3 9 9 9 551
9 1 3 3 9 9 9 552
9 1 3 3 9 9 9 554
9 1 3 3 9 9 9 555
9 1 3 3 9 9 9 561
9 1 3 3 9 9 9 563
9 1 3 3 9 9 9 566
9 1 3 3 9 9 9 567
9 1 3 3 9 9 9 574
9 1 3 3 9 9 9 575
9 1 3 3 9 9 9 576
9 1 3 3 9 9 9 577
9 1 3 3 9 9 9 578
9 1 3 3 9 9 9 580
9 1 3 3 9 9 9 582
9 1 3 3 9 9 9 584
9 1 3 3 9 9 9 586
9 1 3 3 9 9 9 587
9 1 3 3 9 9 9 591
9 1 3 3 9 9 9 592
9 1 3 3 9 9 9 595
9 1 3 3 9 9 9 596
9 1 3 3 9 9 9 598
9 1 3 3 9 9 9 600
9 1 3 3 9 9 9 602
9 1 3 3 9 9 9 605
9 1 3 3 9 9 9 608
9 1 3 3 9 9 9 609
9 1 3 3 9 9 9 612
9 1 3 3 9 9 9 614
9 1 3 3 9 9 9 615
9 1 3 3 9 9 9 617
9 1 3 3 9 9 9 618
9 1 3 3 9 9 9 619
9 1 3 3 9 9 9 621
9 1 3 3 9 9 9 622
9 1 3 3 9 9 9 625
9 1 3 3 9 9 9 628
9 1 3 3 9 9 9 630
9 1 3 3 9 9 9 631
9 1 3 3 9 9 9 632
9 1 3 3 9 9 9 633
9 1 3 3 9 9 9 634
9 1 3 3 9 9 9 636
9 1 3 3 9 9 9 637
9 1 3 3 9 9 9 638
9 1 3 3 9 9 9 639
9 1 3 3 9 9 9 640
9 1 3 3 9 9 9 641
9 1 3 3 9 9 9 642
9 1 3 3 9 9 9 644
9 1 3 3 9 9 9 647
9 1 3 3 9 9 9 648
9 1 3 3 9 9 9 649
9 1 3 3 9 9 9 650
9 1 3 3 9 9 9 651
9 1 3 3 9 9 9 652
9 1 3 3 9 9 9 653
9 1 3 3 9 9 9 654
9 1 3 3 9 9 9 655
9 1 3 3 9 9 9 656
9 1 3 3 9 9 9 657
9 1 3 3 9 9 9 659
9 1 3 3 9 9 9 660
9 1 3 3 9 9 9 663
9 1 3 3 9 9 9 664
9 1 3 3 9 9 9 667
9 1 3 3 9 9 9 669
9 1 3 3 9 9 9 671
9 1 3 3 9 9 9 674
9 1 3 3 9 9 9 676
9 1 3 3 9 9 9 677
9 1 3 3 9 9 9 678
9 1 3 3 9 9 9 679
9 1 3 3 9 9 9 682
9 1 3 3 9 9 9 683
9 1 3 3 9 9 9 685
9 1 3 3 9 9 9 686
9 1 3 3 9 9 9 689
9 1 3 3 9 9 9 691
9 1 3 3 9 9 9 692
9 1 3 3 9 9 9 694
9 1 3 3 9 9 9 696
9 1 3 3 9 9 9 697
9 1 3 3 9 9 9 698
9 1 3 3 9 9 9 699
9 1 3 3 9 9 9 700
9 1 3 3 9 9 9 702
9 1 3 3 9 9 9 704
9 1 3 3 9 9 9 705
9 1 3 3 9 9 9 706
9 1 3 3 9 9 9 707
9 1 3 3 9 9 9 708
9 1 3 3 9 9 9 709
9 1 3 3 9 9 9 710
9 1 3 3 9 9 9 711
9 1 3 3 9 9 9 712
9 1 3 3 9 9 9 713
9 1 3 3 9 9 9 717
9 1 3 3 9 9 9 721
9 1 3 3 9 9 9 724
9 1 3 3 9 9 9 726
9 1 3 3 9 9 9 728
9 1 3 3 9 9 9 731
9 1 3 3 9 9 9 734
9 1 3 3 9 9 9 736
9 1 3 3 9 9 9 738
9 1 3 3 9 9 9 740
9 1 3 3 9 9 9 742
9 1 3 3 9 9 9 745
9 1 3 3 9 9 9 747
9 1 3 3 9 9 9 748
9 1 3 3 9 9 9 751
9 1 3 3 9 9 9 754
9 1 3 3 9 9 9 756
9 1 3 3 9 9 9 758
9 1 3 3 9 9 9 760
9 1 3 3 9 9 9 762
9 1 3 3 9 9 9 765
9 1 3 3 9 9 9 768
9 1 3 3 9 9 9 770
9 1 3 3 9 9 9 772
9 1 3 3 9 9 9 774
9 1 3 3 9 9 9 775
9 1 3 3 9 9 9 777
9 1 3 3 9 9 9 778
9 1 3 3 9 9 9 779
9 1 3 3 9 9 9 781
9 1 3 3 9 9 9 782
9 1 3 3 9 9 9 783
9 1 3 3 9 9 9 786
9 1 3 3 9 9 9 805
9 1 3 3 9 9 9 807
9 1 3 3 9 9 9 809
9 1 3 3 9 9 9 820
9 1 3 3 9 9 9 822
9 1 3 3 9 9 9 824
9 1 3 3 9 9 9 834
9 1 3 3 9 9 9 836
9 1 3 3 9 9 9 837
9 1 3 3 9 9 9 842
9 1 3 3 9 9 9 845
9 1 3 3 9 9 9 847
9 1 3 3 9 9 9 849
9 1 3 3 9 9 9 851
9 1 3 3 9 9 9 853
9 1 3 3 9 9 9 855
9 1 3 3 9 9 9 856
9 1 3 3 9 9 9 858
9 1 3 3 9 9 9 859
9 1 3 3 9 9 9 861
9 1 3 3 9 9 9 865
9 1 3 3 9 9 9 866
9 1 3 3 9 9 9 868
9 1 3 3 9 9 9 869
9 1 3 3 9 9 9 870
9 1 3 3 9 9 9 872
9 1 3 3 9 9 9 873
9 1 3 3 9 9 9 874
9 1 3 3 9 9 9 876
9 1 3 3 9 9 9 878
9 1 3 3 9 9 9 880
9 1 3 3 9 9 9 881
9 1 3 3 9 9 9 883
9 1 3 3 9 9 9 884
9 1 3 3 9 9 9 885
9 1 3 3 9 9 9 887
9 1 3 3 9 9 9 888
9 1 3 3 9 9 9 889
9 1 3 3 9 9 9 890
9 1 3 3 9 9 9 892
9 1 3 3 9 9 9 893
9 1 3 3 9 9 9 894
9 1 3 3 9 9 9 895
9 1 3 3 9 9 9 897
9 1 3 3 9 9 9 899
9 1 3 3 9 9 9 901
9 1 3 3 9 9 9 911
9 1 3 3 9 9 9 913
9 1 3 3 9 9 9 917
9 1 3 3 9 9 9 919
9 1 3 3 9 9 9 920
9 1 3 3 9 9 9 923
9 3 3 3 9 9 9 56
9 9 9 9 9 9 9 834
10 5 5 5 5 10 10 73
10 5 5 5 5 10 10 129
10 5 5 5 5 10 10 164
10 5 5 5 5 10 10 184
10 5 5 5 5 10 10 234
10 5 5 5 5 10 10 255
10 5 5 5 5 10 10 310
10 5 5 5 5 10 10 373
10 5 5 5 5 10 10 380
10 5 5 5 5 10 10 396
10 5 5 5 5 10 10 399
10 5 5 5 5 10 10 449
10 5 5 5 5 10 10 507
10 5 5 5 5 10 10 542
10 5 5 5 5 10 10 562
10 5 5 5 5 10 10 578
10 5 5 5 5 10 10 612
10 5 5 5 5 10 10 625
10 5 5 5 5 10 10 632
10 5 5 5 5 10 10 648
10 5 5 5 5 10 10 651
10 5 5 5 5 10 10 694
10 5 5 5 5 10 10 698
10 5 5 5 5 10 10 701
10 5 5 5 5 10 10 717
10 5 5 5 5 10 10 738
10 5 5 5 5 10 10 754
10 5 5 5 5 10 10 756
10 5 5 5 5 10 10 758
10 5 5 5 5 10 10 774
10 5 5 5 5 10 10 777
10 5 5 5 5 10 10 778
10 5 5 5 5 10 10 786
10 5 5 5 5 10 10 793
10 5 5 5 5 10 10 809
10 5 5 5 5 10 10 822
10 5 5 5 5 10 10 824
10 5 5 5 5 10 10 827
10 5 5 5 5 10 10 828
10 5 5 5 5 10 10 836
10 5 5 5 5 10 10 842
10 5 5 5 5 10 10 847
10 5 5 5 5 10 10 849
10 5 5 5 5 10 10 865
10 5 5 5 5 10 10 876
10 5 5 5 5 10 10 878
10 5 5 5 5 10 10 880
10 5 5 5 5 10 10 881
10 5 5 5 5 10 10 883
10 5 5 5 5 10 10 884
10 5 5 5 5 10 10 892
10 5 5 5 5 10 10 893
10 5 5 5 5 10 10 894
10 5 5 5 5 10 10 897
10 5 5 5 5 10 10 899
10 5 5 5 5 10 10 901
10 5 5 5 5 10 10 904
10 5 5 5 5 10 10 905
10 5 5 5 5 10 10 913
10 5 5 5 5 10 10 914
10 5 5 5 5 10 10 917
10 5 5 5 5 10 10 919
10 5 5 5 5 10 10 920
10 5 5 5 5 10 10 921
10 5 5 5 5 10 10 923
10 5 5 5 10 10 10 809
10 5 5 5 10 10 10 865
10 5 5 5 10 10 10 893
10 5 5 5 10 10 10 897
10 5 5 5 10 10 10 913
10 5 5 5 10 10 10 914
10 5 5 5 10 10 10 917
10 5 5 5 10 10 10 923
10 5 5 10 10 10 10 460
10 5 5 10 10 10 10 738
10 5 5 10 10 10 10 897
10 5 5 10 10 10 10 913
15 5 5 5 15 15 15 427
15 5 5 5 15 15 15 456
15 5 5 5 15 15 15 708
15 5 5 5 15 15 15 834
15 5 5 5 15 15 15 890
15 5 5 5 15 15 15 897
15 5 5 5 15 15 15 911
15 5 5 5 15 15 15 913
16 2 4 8 8 16 16 339
16 2 4 8 8 16 16 408
16 2 4 8 8 16 16 444
16 2 4 8 8 16 16 660
16 4 4 8 8 16 16 897
16 4 4 8 8 16 16 913
16 4 4 8 8 16 16 917
16 4 4 8 8 16 16 923
16 4 8 8 8 16 16 913
16 4 8 8 8 16 16 917
16 8 8 8 8 16 16 712
27 9 9 9 27 27 27 679
```
