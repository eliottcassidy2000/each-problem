# Transfer 511 exact replay

Each named section is a file. C++: g++ -O3 -std=c++17. See note for input and partition ordering.

## bridge511.py

```python
from fractions import Fraction as F
from math import gcd,lcm
from random import Random
def fold(s):
 r=s%1;return r*(1-r)
def formula(a,b,h):
 g=gcd(a,b);a//=g;b//=g
 return 4*h*h+(fold(h*(a+b))-fold(h*abs(a-b)))/(a*b)
def overlap(a,b,h):
 D=h.denominator*lcm(a,b)
 ev={0:0,D:0}
 for i,v in enumerate((a,b)):
  m=D//(h.denominator*v)
  for k in range(v+1):
   x=max(0,(k*h.denominator-h.numerator)*m);y=min(D,(k*h.denominator+h.numerator)*m)
   if x<y:ev[x]=ev.get(x,0)^(1<<i);ev[y]=ev.get(y,0)^(1<<i)
 S=0;s=0;p=0
 for t,x in sorted(ev.items()):
  if s==3:S+=t-p
  s^=x;p=t
 return F(S,D)
N=0
for a in range(1,36):
 for b in range(a,36):
  for h in (F(1,14),F(2,25),F(1,9),F(1,4),F(3,7),F(1,2)):
   assert formula(a,b,h)==overlap(a,b,h);N+=1
rng=Random(511)
for _ in range(2000):
 a,b=[rng.randint(1,200) for j in range(2)];d=rng.randint(2,60);h=F(rng.randint(1,d//2),d)
 assert formula(a,b,h)==overlap(a,b,h);N+=1
print('exact overlap comparisons',N)
```

## hunter511.py

```python
from math import lcm
from fractions import Fraction as F
from itertools import combinations,permutations
from collections import Counter
from random import Random
from functools import lru_cache

def atoms(V,h=F(1,14)):
 n=len(V);D=h.denominator*lcm(*V);ev={0:0,D:0}
 for i,v in enumerate(V):
  for k in range(v+1):
   a=max(0,(k*h.denominator-h.numerator)*(D//(h.denominator*v)))
   b=min(D,(k*h.denominator+h.numerator)*(D//(h.denominator*v)))
   if a<b:ev[a]=ev.get(a,0)^(1<<i);ev[b]=ev.get(b,0)^(1<<i)
 X=[0]*(1<<n);s=0;prev=0
 for t,w in sorted(ev.items()):
  X[s]+=t-prev;s^=w;prev=t
 assert sum(X)==D and s==0
 return D,X
def optimize(X,n):
 z=X.copy()
 for j in range(n):
  for m in range(1<<n):
   if not m>>j&1:z[m]+=z[m|1<<j]
 pair=[[z[(1<<i)|(1<<j)] if i!=j else 0 for j in range(n)] for i in range(n)]
 skip=[[[pair[i][k]-z[(1<<i)|(1<<j)|(1<<k)] if len({i,j,k})==3 else 0 for k in range(n)] for j in range(n)] for i in range(n)]
 # MST, exact integer weights
 chosen={0};mst=0
 while len(chosen)<n:
  v,i,j=max((pair[i][j],i,j) for i in chosen for j in range(n) if j not in chosen);mst+=v;chosen.add(j)
 # best lag-one path
 @lru_cache(None)
 def dp1(mask,i):
  if mask==1<<i:return 0
  return max(dp1(mask^(1<<i),j)+pair[j][i] for j in range(n) if j!=i and mask>>j&1)
 # best lag-two path
 @lru_cache(None)
 def dp2(mask,i,j):
  if mask==(1<<i)|(1<<j):return pair[i][j]
  return max(dp2(mask^(1<<j),k,i)+pair[i][j]+skip[k][i][j] for k in range(n) if k not in (i,j) and mask>>k&1)
 A=max(dp1((1<<n)-1,i) for i in range(n));B=max(dp2((1<<n)-1,i,j) for i in range(n) for j in range(n) if i!=j)
 return A,B,mst,pair,skip

rng=Random(511);sets=list(combinations(range(1,14),7))
sets += [tuple(sorted(rng.sample(range(1,81),7))) for _ in range(1000)]
stats=Counter();best=None;improve=None;equal=None;lt=None
for V in sets:
 D,X=atoms(V);assert sum(s.bit_count()*a for s,a in enumerate(X))==D
 A,B,T,pair,skip=optimize(X,7)
 assert A<=T<=X[0] and A<=B<=X[0]
 stats['cases']+=1;stats['lag2>tree']+=B>T;stats['lag2=tree']+=B==T;stats['lag2<tree']+=B<T;stats['lag2=exact']+=B==X[0];stats['tree=exact']+=T==X[0];stats['lag2>path']+=B>A
 if B<T and lt is None:lt=(V,F(T,D),F(B,D),F(X[0],D))
 if B==X[0] and T<X[0] and equal is None:equal=(V,F(T,D),F(B,D),F(X[0],D))
 gain=F(B-T,D)
 if best is None or gain>best[0]:best=(gain,V,F(T,D),F(B,D),F(X[0],D))
 gap=F(X[0]-B,D)
 if improve is None or gap>improve[0]:improve=(gap,V,F(T,D),F(B,D),F(X[0],D))
 if stats['cases']<=35:
  # Exact atomwise expansion and independent full permutation DP replay.
  vals=[]
  for pi in permutations(range(7)):
   p=sum(pair[i][j] for i,j in zip(pi,pi[1:]));q=p+sum(skip[i][j][k] for i,j,k in zip(pi,pi[1:],pi[2:]))
   vals.append((p,q))
   exact=sum(a*sum(1 for s,t in zip([j for j,v in enumerate(pi) if m>>v&1],[j for j,v in enumerate(pi) if m>>v&1][1:])) for m,a in enumerate(X))
   assert exact==X[0]
  assert max(x for x,y in vals)==A and max(y for x,y in vals)==B
print(stats,'\nmax gain',best,'\nlag2 exact only',equal,'\nlag2 below tree',lt,'\nmax remainder',improve)
```

## bandwidth511.py

```python
from itertools import product,permutations
from heapq import heapify,heappop,heappush
from collections import Counter
import random
# Exhaustive labeled Prüfer proof, find witnessed bandwidth <=3
P=list(permutations(range(7)))
positions=[{v:i for i,v in enumerate(p)} for p in P]
stats=Counter()
for code in product(range(7),repeat=5):
 deg=[1]*7
 for i in code:deg[i]+=1
 leaves=[i for i in range(7) if deg[i]==1];heapify(leaves);E=[]
 for x in code:
  y=heappop(leaves);E.append((x,y));deg[y]-=1;deg[x]-=1
  if deg[x]==1:heappush(leaves,x)
 E.append(tuple(leaves))
 for q,pos in enumerate(positions):
  if all(abs(pos[a]-pos[b])<=3 for a,b in E):
   stats['trees']+=1;stats['layouts tried']+=q+1;break
 else:raise AssertionError(E)
print(stats)
# Star on 7 labels; pair-only atoms each weight 1/9, empty 1/3;
# multiplicity sum=12/9 >1, safe corrected baseline, tree union correction=6/9.
# Scale each pair atom to 1/12, empty 1/2 => total set mass 1.
# lag2 max sees at most four center-leaf pairs, so 1/3 vs 1/2.
```

## lag3-511.py

```python
from math import lcm
from fractions import Fraction as F
from itertools import combinations,permutations
from collections import Counter
from random import Random
from functools import lru_cache

def atoms(V,h=F(1,14)):
 n=len(V);D=h.denominator*lcm(*V);ev={0:0,D:0}
 for i,v in enumerate(V):
  for k in range(v+1):
   a=max(0,(k*h.denominator-h.numerator)*(D//(h.denominator*v)))
   b=min(D,(k*h.denominator+h.numerator)*(D//(h.denominator*v)))
   if a<b:ev[a]=ev.get(a,0)^(1<<i);ev[b]=ev.get(b,0)^(1<<i)
 X=[0]*(1<<n);s=0;prev=0
 for t,w in sorted(ev.items()):
  X[s]+=t-prev;s^=w;prev=t
 assert sum(X)==D and s==0
 return D,X
def optimize(X,n):
 z=X.copy()
 for j in range(n):
  for m in range(1<<n):
   if not m>>j&1:z[m]+=z[m|1<<j]
 pair=[[z[(1<<i)|(1<<j)] if i!=j else 0 for j in range(n)] for i in range(n)]
 skip=[[[pair[i][k]-z[(1<<i)|(1<<j)|(1<<k)] if len({i,j,k})==3 else 0 for k in range(n)] for j in range(n)] for i in range(n)]
 # MST, exact integer weights
 chosen={0};mst=0
 while len(chosen)<n:
  v,i,j=max((pair[i][j],i,j) for i in chosen for j in range(n) if j not in chosen);mst+=v;chosen.add(j)
 # best lag-one path
 @lru_cache(None)
 def dp1(mask,i):
  if mask==1<<i:return 0
  return max(dp1(mask^(1<<i),j)+pair[j][i] for j in range(n) if j!=i and mask>>j&1)
 # best lag-two path
 @lru_cache(None)
 def dp2(mask,i,j):
  if mask==(1<<i)|(1<<j):return pair[i][j]
  return max(dp2(mask^(1<<j),k,i)+pair[i][j]+skip[k][i][j] for k in range(n) if k not in (i,j) and mask>>k&1)
 A=max(dp1((1<<n)-1,i) for i in range(n));B=max(dp2((1<<n)-1,i,j) for i in range(n) for j in range(n) if i!=j)
 return A,B,mst,pair,skip


def lag3(X,n,pair,skip):
 z=X.copy()
 for j in range(n):
  for m in range(1<<n):
   if not m>>j&1:z[m]+=z[m|1<<j]
 def term(i,j,k,l):
  return pair[i][l]-z[(1<<i)|(1<<j)|(1<<l)]-z[(1<<i)|(1<<k)|(1<<l)]+z[(1<<i)|(1<<j)|(1<<k)|(1<<l)]
 @lru_cache(None)
 def dp(mask,i,j,k):
  if mask==(1<<i)|(1<<j)|(1<<k):return pair[i][j]+pair[j][k]+skip[i][j][k]
  return max(dp(mask^(1<<k),h,i,j)+pair[j][k]+skip[i][j][k]+term(h,i,j,k) for h in range(n) if h not in (i,j,k) and mask>>h&1)
 return max(dp((1<<n)-1,i,j,k) for i,j,k in permutations(range(n),3))
rng=Random(511);sets=list(combinations(range(1,14),7))+[tuple(sorted(rng.sample(range(1,81),7))) for _ in range(1000)]
stats=Counter();minval=None;sharp=None
for V in sets:
 D,X=atoms(V);A,B,T,pair,skip=optimize(X,7)
 C=lag3(X,7,pair,skip);assert max(B,T)<=C<=X[0]
 stats['cases']+=1;stats['lag3>lag2']+=C>B;stats['lag3=exact']+=C==X[0]
 val=F(C,D)
 if minval is None or val<minval[0]:minval=(val,V,F(T,D),F(B,D),F(X[0],D))
 if C==X[0] and B<X[0] and sharp is None:sharp=(V,F(T,D),F(B,D),F(C,D))
print(stats,'min certificate',minval,'lag3 new sharp',sharp)
```

## second511.cc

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
 sort(out.begin(),out.end(),[](auto a,auto b){return accumulate(a.w.begin(),a.w.end(),0)*b.tau<accumulate(b.w.begin(),b.w.end(),0)*a.tau;});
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
 sort(A.begin(),A.end(),[](auto a,auto b){return a.second-a.first>b.second-b.first;});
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
vector<TT> tests2(A6 M,const Vec&P,int a,int b=-1){
 Vec R;for(int j=0;j<6;j++)if(j!=a&&j!=b)R.push_back(M[j]);
 Vec F;for(int p:P)if(!(p>>a&1)&&(b<0||!(p>>b&1))){int y=0,k=0;for(int j=0;j<6;j++)if(j!=a&&j!=b){y|=((p>>j)&1)<<k;k++;}F.push_back(y);}
 if(F.empty())return {{Vec(R.size()),1}};
 int N=1;for(int x:R)N*=3;
 vector<TT>out;
 for(int n=1;n<N;n++){int x=n;TT a{};a.w.resize(R.size());bool ok=true;for(int j=0;j<(int)R.size();j++){a.w[j]=x%3;x/=3;if(j&&R[j]==R[j-1]&&a.w[j]>a.w[j-1])ok=false;}if(!ok)continue;int t=100;for(int p:F){int s=0;for(int j=0;j<(int)R.size();j++)if(p>>j&1)s+=a.w[j];t=min(t,s);}if(!t)continue;a.tau=t;out.push_back(a);}
 sort(out.begin(),out.end(),[](auto a,auto b){return accumulate(a.w.begin(),a.w.end(),0)*b.tau<accumulate(b.w.begin(),b.w.end(),0)*a.tau;});
 vector<TT>keep;
 for(auto a:out){bool dom=false;for(auto b:keep){bool yes=true;for(int j=0;j<(int)R.size();j++)if(b.w[j]*a.tau>a.w[j]*b.tau)yes=false;if(yes){dom=true;break;}}if(!dom)keep.push_back(a);}return keep;
}
using S7=array<int,7>;
const int S=128,BMAX=96;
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
struct Gate{int B=10000;TT t;};
Gate gate(BC&C,const Vec&R,const vector<TT>&Ts,int m,int u,long long&checks){
 Gate g;
 if(C.C.empty()||Ts.empty())return g;
 for(int v:R)if(!C.Z.count(v)){vector<vector<S7>>Z;for(auto&a:C.C)Z.push_back(suffix(a,v,m,u));C.Z[v]=move(Z);}
 for(int j=0;j<(int)C.C.size();j++)for(auto&t:Ts){
  if(g.B==0)return g;
  int a=0,b=min(BMAX,g.B-1);
  if(b<0)continue;
  auto bad=[&](int k){checks++;return upper(R,t,C.Z,j,k)<t.tau*C.C[j].len;};
  if(!bad(b))continue;
  while(a<b){int h=(a+b)/2;if(bad(h))b=h;else a=h+1;}
  if(a<g.B){g.B=a;g.t=t;}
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
int main(int argc,char**argv){
 setup();map<array<int,7>,Vec>P;{ifstream in("high-all.out");string l;while(getline(in,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))P[K].push_back(stoi(z));}}
 struct R{array<int,7>K;int i,U;array<int,7>w;A6 cap;};vector<vector<R>>rows(924);
 ifstream in("group-low510.out");R r;while(in>>r.K[0]){for(int j=1;j<7;j++)in>>r.K[j];in>>r.i>>r.U;for(int&w:r.w)in>>w;for(int&v:r.cap)in>>v;rows[r.i].push_back(r);}
 int L=argc>1?atoi(argv[1]):0,H=argc>2?atoi(argv[2]):924;
 ofstream out("second511-"+to_string(L)+".out");
 long long roots=0,closed=0,br=0,checks=0,fail=0,gates=0,br2=0,fail2=0,cfail=0;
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
     if(g.B>BMAX){all=false;break;}
     gates++;bool ok=true;
     for(int s=0;s<(int)R.size()&&ok;s++){
      if(s&&R[s]==R[s-1])continue;
      bool w=false;for(int j=s;j<(int)R.size()&&R[j]==R[s];j++)if(g.t.w[j])w=true;if(!w)continue;
      int m2=R[s];auto TT=T2[s];Vec R2=R;R2.erase(R2.begin()+s);
      if(TT.empty()){ok=false;break;}
      for(int v=m2==1?13:1;v<=g.B;v++)if(gcd(v,m2)==1&&(m!=m2||u!=v)){
       br2++;
       auto D=cut(C.C[0],m2,v);
       if(check2(D,R2,TT,m,u,m2,v,checks)){fail2++;}else{ok=false;break;}
      }
     }
     if(ok){fail++;cfail++;}else{all=false;break;}
    }
   }
   if(all){closed++;for(int v:r.K)out<<v<<' ';out<<i<<'\n';}
  }
 }
 cerr<<"roots "<<roots<<" closed "<<closed<<" firstbranches "<<br<<" firstreject "<<fail<<" gates "<<gates<<" secondbranches "<<br2<<" secondreject "<<fail2<<" conditionalfirstreject "<<cfail<<" checks "<<checks<<'\n';
}
```

## second128.cc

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
vector<TT> tests2(A6 M,const Vec&P,int a,int b=-1){
 Vec R;for(int j=0;j<6;j++)if(j!=a&&j!=b)R.push_back(M[j]);
 Vec F;for(int p:P)if(!(p>>a&1)&&(b<0||!(p>>b&1))){int y=0,k=0;for(int j=0;j<6;j++)if(j!=a&&j!=b){y|=((p>>j)&1)<<k;k++;}F.push_back(y);}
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
struct Gate{int B=10000;TT t;};
Gate gate(BC&C,const Vec&R,const vector<TT>&Ts,int m,int u,long long&checks){
 Gate g;
 if(C.C.empty()||Ts.empty())return g;
 for(int v:R)if(!C.Z.count(v)){vector<vector<S7>>Z;for(auto&a:C.C)Z.push_back(suffix(a,v,m,u));C.Z[v]=move(Z);}
 for(int j=0;j<(int)C.C.size();j++)for(auto&t:Ts){
  if(g.B==0)return g;
  int a=0,b=min(BMAX,g.B-1);
  if(b<0)continue;
  auto bad=[&](int k){checks++;return upper(R,t,C.Z,j,k)<t.tau*C.C[j].len;};
  if(!bad(b))continue;
  while(a<b){int h=(a+b)/2;if(bad(h))b=h;else a=h+1;}
  if(a<g.B){g.B=a;g.t=t;}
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
int main(int argc,char**argv){
 setup();map<array<int,7>,Vec>P;{ifstream in("high-all.out");string l;while(getline(in,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))P[K].push_back(stoi(z));}}
 struct R{array<int,7>K;int i,U;array<int,7>w;A6 cap;};vector<vector<R>>rows(924);
 ifstream in("group-low510.out");R r;while(in>>r.K[0]){for(int j=1;j<7;j++)in>>r.K[j];in>>r.i>>r.U;for(int&w:r.w)in>>w;for(int&v:r.cap)in>>v;rows[r.i].push_back(r);}
 int L=argc>1?atoi(argv[1]):0,H=argc>2?atoi(argv[2]):924;
 ofstream out("second128-"+to_string(L)+".out");
 long long roots=0,closed=0,br=0,checks=0,fail=0,gates=0,br2=0,fail2=0,cfail=0;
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
     if(g.B>BMAX){all=false;break;}
     gates++;bool ok=true;
     for(int s=0;s<(int)R.size()&&ok;s++){
      if(s&&R[s]==R[s-1])continue;
      bool w=false;for(int j=s;j<(int)R.size()&&R[j]==R[s];j++)if(g.t.w[j])w=true;if(!w)continue;
      int m2=R[s];auto TT=T2[s];Vec R2=R;R2.erase(R2.begin()+s);
      if(TT.empty()){ok=false;break;}
      for(int v=m2==1?13:1;v<=g.B;v++)if(gcd(v,m2)==1&&(m!=m2||u!=v)){
       br2++;
       auto D=cut(C.C[0],m2,v);
       if(check2(D,R2,TT,m,u,m2,v,checks)){fail2++;}else{ok=false;break;}
      }
     }
     if(ok){fail++;cfail++;}else{all=false;break;}
    }
   }
   if(all){closed++;for(int v:r.K)out<<v<<' ';out<<i<<'\n';}
  }
 }
 cerr<<"roots "<<roots<<" closed "<<closed<<" firstbranches "<<br<<" firstreject "<<fail<<" gates "<<gates<<" secondbranches "<<br2<<" secondreject "<<fail2<<" conditionalfirstreject "<<cfail<<" checks "<<checks<<'\n';
}
```

## second-group.cc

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
vector<TT> tests2(A6 M,const Vec&P,int a,int b=-1){
 Vec R;for(int j=0;j<6;j++)if(j!=a&&j!=b)R.push_back(M[j]);
 Vec F;for(int p:P)if(!(p>>a&1)&&(b<0||!(p>>b&1))){int y=0,k=0;for(int j=0;j<6;j++)if(j!=a&&j!=b){y|=((p>>j)&1)<<k;k++;}F.push_back(y);}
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
Gate gate(BC&C,const Vec&R,const vector<TT>&Ts,int m,int u,long long&checks){
 Gate g;
 if(C.C.empty()||Ts.empty())return g;
 for(int v:R)if(!C.Z.count(v)){vector<vector<S7>>Z;for(auto&a:C.C)Z.push_back(suffix(a,v,m,u));C.Z[v]=move(Z);}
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
  auto cost=[&](int h,int c){int v=R[grp[h].first],n=0;for(int x=v==1?13:1;x<=c;x++)if(gcd(x,v)==1&&(v!=m||u!=x))n++;return n;};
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
int main(int argc,char**argv){
 setup();map<array<int,7>,Vec>P;{ifstream in("high-all.out");string l;while(getline(in,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))P[K].push_back(stoi(z));}}
 struct R{array<int,7>K;int i,U;array<int,7>w;A6 cap;};vector<vector<R>>rows(924);
 ifstream in("group-low510.out");R r;while(in>>r.K[0]){for(int j=1;j<7;j++)in>>r.K[j];in>>r.i>>r.U;for(int&w:r.w)in>>w;for(int&v:r.cap)in>>v;rows[r.i].push_back(r);}
 int L=argc>1?atoi(argv[1]):0,H=argc>2?atoi(argv[2]):924;
 ofstream out("second-group-"+to_string(L)+".out");
 long long roots=0,closed=0,br=0,checks=0,fail=0,gates=0,br2=0,fail2=0,cfail=0;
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
     if(g.B>BMAX){all=false;break;}
     gates++;bool ok=true;
     for(int s=0;s<(int)R.size()&&ok;s++){
      if(s&&R[s]==R[s-1])continue;
      bool w=false;for(int j=s;j<(int)R.size()&&R[j]==R[s];j++)if(g.t.w[j])w=true;if(!w)continue;
      int m2=R[s];auto TT=T2[s];Vec R2=R;R2.erase(R2.begin()+s);
      if(TT.empty()){ok=false;break;}
      for(int v=m2==1?13:1;v<=g.cap[s];v++)if(gcd(v,m2)==1&&(m!=m2||u!=v)){
       br2++;
       auto D=cut(C.C[0],m2,v);
       if(check2(D,R2,TT,m,u,m2,v,checks)){fail2++;}else{ok=false;break;}
      }
     }
     if(ok){fail++;cfail++;}else{all=false;break;}
    }
   }
   if(all){closed++;for(int v:r.K)out<<v<<' ';out<<i<<'\n';}
  }
 }
 cerr<<"roots "<<roots<<" closed "<<closed<<" firstbranches "<<br<<" firstreject "<<fail<<" gates "<<gates<<" secondbranches "<<br2<<" secondreject "<<fail2<<" conditionalfirstreject "<<cfail<<" checks "<<checks<<'\n';
}
```

## closed511.txt

```text
4 1 1 1 2 4 4 15
4 1 1 1 2 4 4 19
4 1 1 1 2 4 4 26
4 1 1 1 2 4 4 35
4 1 1 1 2 4 4 37
4 1 1 1 2 4 4 40
4 1 1 1 2 4 4 42
4 1 1 1 2 4 4 45
4 1 1 1 2 4 4 48
4 1 1 1 2 4 4 55
4 1 1 1 2 4 4 66
4 1 1 1 2 4 4 68
4 1 1 1 2 4 4 69
4 1 1 1 2 4 4 70
4 1 1 1 2 4 4 71
4 1 1 1 2 4 4 72
4 1 1 1 2 4 4 76
4 1 1 1 2 4 4 79
4 1 1 1 2 4 4 81
4 1 1 1 2 4 4 84
4 1 1 1 2 4 4 87
4 1 1 1 2 4 4 88
4 1 1 1 2 4 4 93
4 1 1 1 2 4 4 95
4 1 1 1 2 4 4 100
4 1 1 1 2 4 4 101
4 1 1 1 2 4 4 107
4 1 1 1 2 4 4 125
4 1 1 1 2 4 4 131
4 1 1 1 2 4 4 137
4 1 1 1 2 4 4 143
4 1 1 1 2 4 4 152
4 1 1 1 2 4 4 159
4 1 1 1 2 4 4 165
4 1 1 1 2 4 4 167
4 1 1 1 2 4 4 169
4 1 1 1 2 4 4 173
4 1 1 1 2 4 4 174
4 1 1 1 2 4 4 177
4 1 1 1 2 4 4 179
4 1 1 1 2 4 4 180
4 1 1 1 2 4 4 182
4 1 1 1 2 4 4 189
4 1 1 1 2 4 4 193
4 1 1 1 2 4 4 194
4 1 1 1 2 4 4 200
4 1 1 1 2 4 4 202
4 1 1 1 2 4 4 203
4 1 1 1 2 4 4 207
4 1 1 1 2 4 4 211
4 1 1 1 2 4 4 214
4 1 1 1 2 4 4 218
4 1 1 1 2 4 4 220
4 1 1 1 2 4 4 221
4 1 1 1 2 4 4 222
4 1 1 1 2 4 4 224
4 1 1 1 2 4 4 228
4 1 1 1 2 4 4 229
4 1 1 1 2 4 4 230
4 1 1 1 2 4 4 233
4 1 1 1 2 4 4 237
4 1 1 1 2 4 4 252
4 1 1 1 2 4 4 254
4 1 1 1 2 4 4 256
4 1 1 1 2 4 4 257
4 1 1 1 2 4 4 261
4 1 1 1 2 4 4 267
4 1 1 1 2 4 4 280
4 1 1 1 2 4 4 284
4 1 1 1 2 4 4 285
4 1 1 1 2 4 4 288
4 1 1 1 2 4 4 289
4 1 1 1 2 4 4 298
4 1 1 1 2 4 4 300
4 1 1 1 2 4 4 305
4 1 1 1 2 4 4 306
4 1 1 1 2 4 4 308
4 1 1 1 2 4 4 309
4 1 1 1 2 4 4 311
4 1 1 1 2 4 4 312
4 1 1 1 2 4 4 315
4 1 1 1 2 4 4 316
4 1 1 1 2 4 4 320
4 1 1 1 2 4 4 326
4 1 1 1 2 4 4 327
4 1 1 1 2 4 4 330
4 1 1 1 2 4 4 338
4 1 1 1 2 4 4 340
4 1 1 1 2 4 4 342
4 1 1 1 2 4 4 347
4 1 1 1 2 4 4 350
4 1 1 1 2 4 4 361
4 1 1 1 2 4 4 365
4 1 1 1 2 4 4 366
4 1 1 1 2 4 4 368
4 1 1 1 2 4 4 370
4 1 1 1 2 4 4 373
4 1 1 1 2 4 4 376
4 1 1 1 2 4 4 379
4 1 1 1 2 4 4 382
4 1 1 1 2 4 4 385
4 1 1 1 2 4 4 386
4 1 1 1 2 4 4 388
4 1 1 1 2 4 4 389
4 1 1 1 2 4 4 390
4 1 1 1 2 4 4 392
4 1 1 1 2 4 4 396
4 1 1 1 2 4 4 398
4 1 1 1 2 4 4 399
4 1 1 1 2 4 4 403
4 1 1 1 2 4 4 409
4 1 1 1 2 4 4 410
4 1 1 1 2 4 4 412
4 1 1 1 2 4 4 414
4 1 1 1 2 4 4 416
4 1 1 1 2 4 4 420
4 1 1 1 2 4 4 421
4 1 1 1 2 4 4 425
4 1 1 1 2 4 4 426
4 1 1 1 2 4 4 428
4 1 1 1 2 4 4 430
4 1 1 1 2 4 4 432
4 1 1 1 2 4 4 433
4 1 1 1 2 4 4 437
4 1 1 1 2 4 4 443
4 1 1 1 2 4 4 445
4 1 1 1 2 4 4 446
4 1 1 1 2 4 4 448
4 1 1 1 2 4 4 449
4 1 1 1 2 4 4 450
4 1 1 1 2 4 4 453
4 1 1 1 2 4 4 464
4 1 1 1 2 4 4 470
4 1 1 1 2 4 4 473
4 1 1 1 2 4 4 476
4 1 1 1 2 4 4 479
4 1 1 1 2 4 4 481
4 1 1 1 2 4 4 485
4 1 1 1 2 4 4 492
4 1 1 1 2 4 4 495
4 1 1 1 2 4 4 496
4 1 1 1 2 4 4 500
4 1 1 1 2 4 4 502
4 1 1 1 2 4 4 503
4 1 1 1 2 4 4 504
4 1 1 1 2 4 4 505
4 1 1 1 2 4 4 510
4 1 1 1 2 4 4 513
4 1 1 1 2 4 4 515
4 1 1 1 2 4 4 516
4 1 1 1 2 4 4 521
4 1 1 1 2 4 4 525
4 1 1 1 2 4 4 526
4 1 1 1 2 4 4 529
4 1 1 1 2 4 4 533
4 1 1 1 2 4 4 539
4 1 1 1 2 4 4 540
4 1 1 1 2 4 4 541
4 1 1 1 2 4 4 543
4 1 1 1 2 4 4 547
4 1 1 1 2 4 4 550
4 1 1 1 2 4 4 552
4 1 1 1 2 4 4 553
4 1 1 1 2 4 4 555
4 1 1 1 2 4 4 558
4 1 1 1 2 4 4 559
4 1 1 1 2 4 4 560
4 1 1 1 2 4 4 561
4 1 1 1 2 4 4 563
4 1 1 1 2 4 4 564
4 1 1 1 2 4 4 568
4 1 1 1 2 4 4 569
4 1 1 1 2 4 4 572
4 1 1 1 2 4 4 573
4 1 1 1 2 4 4 574
4 1 1 1 2 4 4 575
4 1 1 1 2 4 4 578
4 1 1 1 2 4 4 579
4 1 1 1 2 4 4 582
4 1 1 1 2 4 4 592
4 1 1 1 2 4 4 593
4 1 1 1 2 4 4 595
4 1 1 1 2 4 4 597
4 1 1 1 2 4 4 599
4 1 1 1 2 4 4 600
4 1 1 1 2 4 4 601
4 1 1 1 2 4 4 603
4 1 1 1 2 4 4 605
4 1 1 1 2 4 4 606
4 1 1 1 2 4 4 607
4 1 1 1 2 4 4 608
4 1 1 1 2 4 4 609
4 1 1 1 2 4 4 611
4 1 1 1 2 4 4 612
4 1 1 1 2 4 4 613
4 1 1 1 2 4 4 614
4 1 1 1 2 4 4 615
4 1 1 1 2 4 4 617
4 1 1 1 2 4 4 618
4 1 1 1 2 4 4 619
4 1 1 1 2 4 4 620
4 1 1 1 2 4 4 622
4 1 1 1 2 4 4 625
4 1 1 1 2 4 4 627
4 1 1 1 2 4 4 628
4 1 1 1 2 4 4 630
4 1 1 1 2 4 4 631
4 1 1 1 2 4 4 636
4 1 1 1 2 4 4 638
4 1 1 1 2 4 4 641
4 1 1 1 2 4 4 643
4 1 1 1 2 4 4 644
4 1 1 1 2 4 4 647
4 1 1 1 2 4 4 648
4 1 1 1 2 4 4 650
4 1 1 1 2 4 4 651
4 1 1 1 2 4 4 652
4 1 1 1 2 4 4 653
4 1 1 1 2 4 4 655
4 1 1 1 2 4 4 656
4 1 1 1 2 4 4 659
4 1 1 1 2 4 4 661
4 1 1 1 2 4 4 664
4 1 1 1 2 4 4 665
4 1 1 1 2 4 4 666
4 1 1 1 2 4 4 667
4 1 1 1 2 4 4 668
4 1 1 1 2 4 4 670
4 1 1 1 2 4 4 671
4 1 1 1 2 4 4 673
4 1 1 1 2 4 4 675
4 1 1 1 2 4 4 677
4 1 1 1 2 4 4 678
4 1 1 1 2 4 4 682
4 1 1 1 2 4 4 683
4 1 1 1 2 4 4 684
4 1 1 1 2 4 4 685
4 1 1 1 2 4 4 687
4 1 1 1 2 4 4 691
4 1 1 1 2 4 4 694
4 1 1 1 2 4 4 695
4 1 1 1 2 4 4 696
4 1 1 1 2 4 4 698
4 1 1 1 2 4 4 700
4 1 1 1 2 4 4 701
4 1 1 1 2 4 4 702
4 1 1 1 2 4 4 705
4 1 1 1 2 4 4 709
4 1 1 1 2 4 4 710
4 1 1 1 2 4 4 711
4 1 1 1 2 4 4 734
4 1 1 1 2 4 4 740
4 1 1 1 2 4 4 744
4 1 1 1 2 4 4 768
4 1 1 1 2 4 4 776
4 1 1 1 2 4 4 777
4 1 1 1 2 4 4 780
4 1 1 1 2 4 4 781
4 1 1 1 2 4 4 787
4 1 1 1 2 4 4 790
4 1 1 1 2 4 4 806
4 1 1 1 2 4 4 812
4 1 1 1 2 4 4 817
4 1 1 1 2 4 4 821
4 1 1 1 2 4 4 835
4 1 1 1 2 4 4 836
4 1 1 1 2 4 4 837
4 1 1 1 2 4 4 838
4 1 1 1 2 4 4 868
4 1 1 1 2 4 4 894
4 1 1 4 4 4 4 18
4 1 2 2 4 4 4 3
4 1 2 2 4 4 4 5
4 1 2 2 4 4 4 16
4 1 2 2 4 4 4 19
4 1 2 2 4 4 4 22
4 1 2 2 4 4 4 23
4 1 2 2 4 4 4 24
4 1 2 2 4 4 4 25
4 1 2 2 4 4 4 34
4 1 2 2 4 4 4 39
4 1 2 2 4 4 4 40
4 1 2 2 4 4 4 42
4 1 2 2 4 4 4 45
4 1 2 2 4 4 4 55
4 1 2 2 4 4 4 64
4 1 2 2 4 4 4 65
4 1 2 2 4 4 4 66
4 1 2 2 4 4 4 73
4 1 2 2 4 4 4 74
4 1 2 2 4 4 4 76
4 1 2 2 4 4 4 77
4 1 2 2 4 4 4 78
4 1 2 2 4 4 4 82
4 1 2 2 4 4 4 86
4 1 2 2 4 4 4 88
4 1 2 2 4 4 4 93
4 1 2 2 4 4 4 95
4 1 2 2 4 4 4 100
4 1 2 2 4 4 4 104
4 1 2 2 4 4 4 117
4 1 2 2 4 4 4 124
4 1 2 2 4 4 4 140
4 1 2 2 4 4 4 145
4 1 2 2 4 4 4 147
4 1 2 2 4 4 4 151
4 1 2 2 4 4 4 155
4 1 2 2 4 4 4 157
4 1 2 2 4 4 4 158
4 1 2 2 4 4 4 161
4 1 2 2 4 4 4 163
4 1 2 2 4 4 4 164
4 1 2 2 4 4 4 166
4 1 2 2 4 4 4 167
4 1 2 2 4 4 4 170
4 1 2 2 4 4 4 173
4 1 2 2 4 4 4 176
4 1 2 2 4 4 4 177
4 1 2 2 4 4 4 188
4 1 2 2 4 4 4 195
4 1 2 2 4 4 4 199
4 1 2 2 4 4 4 200
4 1 2 2 4 4 4 202
4 1 2 2 4 4 4 203
4 1 2 2 4 4 4 204
4 1 2 2 4 4 4 208
4 1 2 2 4 4 4 212
4 1 2 2 4 4 4 214
4 1 2 2 4 4 4 216
4 1 2 2 4 4 4 217
4 1 2 2 4 4 4 218
4 1 2 2 4 4 4 219
4 1 2 2 4 4 4 221
4 1 2 2 4 4 4 223
4 1 2 2 4 4 4 225
4 1 2 2 4 4 4 226
4 1 2 2 4 4 4 227
4 1 2 2 4 4 4 228
4 1 2 2 4 4 4 230
4 1 2 2 4 4 4 240
4 1 2 2 4 4 4 241
4 1 2 2 4 4 4 243
4 1 2 2 4 4 4 246
4 1 2 2 4 4 4 247
4 1 2 2 4 4 4 248
4 1 2 2 4 4 4 250
4 1 2 2 4 4 4 251
4 1 2 2 4 4 4 253
4 1 2 2 4 4 4 256
4 1 2 2 4 4 4 257
4 1 2 2 4 4 4 258
4 1 2 2 4 4 4 259
4 1 2 2 4 4 4 262
4 1 2 2 4 4 4 263
4 1 2 2 4 4 4 264
4 1 2 2 4 4 4 265
4 1 2 2 4 4 4 266
4 1 2 2 4 4 4 273
4 1 2 2 4 4 4 277
4 1 2 2 4 4 4 281
4 1 2 2 4 4 4 282
4 1 2 2 4 4 4 283
4 1 2 2 4 4 4 284
4 1 2 2 4 4 4 287
4 1 2 2 4 4 4 290
4 1 2 2 4 4 4 292
4 1 2 2 4 4 4 294
4 1 2 2 4 4 4 301
4 1 2 2 4 4 4 302
4 1 2 2 4 4 4 311
4 1 2 2 4 4 4 314
4 1 2 2 4 4 4 318
4 1 2 2 4 4 4 319
4 1 2 2 4 4 4 321
4 1 2 2 4 4 4 322
4 1 2 2 4 4 4 323
4 1 2 2 4 4 4 324
4 1 2 2 4 4 4 325
4 1 2 2 4 4 4 328
4 1 2 2 4 4 4 329
4 1 2 2 4 4 4 330
4 1 2 2 4 4 4 331
4 1 2 2 4 4 4 332
4 1 2 2 4 4 4 334
4 1 2 2 4 4 4 336
4 1 2 2 4 4 4 337
4 1 2 2 4 4 4 338
4 1 2 2 4 4 4 339
4 1 2 2 4 4 4 341
4 1 2 2 4 4 4 343
4 1 2 2 4 4 4 346
4 1 2 2 4 4 4 347
4 1 2 2 4 4 4 348
4 1 2 2 4 4 4 350
4 1 2 2 4 4 4 351
4 1 2 2 4 4 4 353
4 1 2 2 4 4 4 354
4 1 2 2 4 4 4 355
4 1 2 2 4 4 4 356
4 1 2 2 4 4 4 357
4 1 2 2 4 4 4 358
4 1 2 2 4 4 4 359
4 1 2 2 4 4 4 360
4 1 2 2 4 4 4 366
4 1 2 2 4 4 4 369
4 1 2 2 4 4 4 372
4 1 2 2 4 4 4 375
4 1 2 2 4 4 4 376
4 1 2 2 4 4 4 378
4 1 2 2 4 4 4 384
4 1 2 2 4 4 4 387
4 1 2 2 4 4 4 389
4 1 2 2 4 4 4 390
4 1 2 2 4 4 4 391
4 1 2 2 4 4 4 395
4 1 2 2 4 4 4 397
4 1 2 2 4 4 4 398
4 1 2 2 4 4 4 399
4 1 2 2 4 4 4 400
4 1 2 2 4 4 4 401
4 1 2 2 4 4 4 406
4 1 2 2 4 4 4 407
4 1 2 2 4 4 4 408
4 1 2 2 4 4 4 409
4 1 2 2 4 4 4 415
4 1 2 2 4 4 4 417
4 1 2 2 4 4 4 419
4 1 2 2 4 4 4 421
4 1 2 2 4 4 4 424
4 1 2 2 4 4 4 426
4 1 2 2 4 4 4 427
4 1 2 2 4 4 4 428
4 1 2 2 4 4 4 429
4 1 2 2 4 4 4 430
4 1 2 2 4 4 4 431
4 1 2 2 4 4 4 434
4 1 2 2 4 4 4 436
4 1 2 2 4 4 4 438
4 1 2 2 4 4 4 441
4 1 2 2 4 4 4 442
4 1 2 2 4 4 4 445
4 1 2 2 4 4 4 446
4 1 2 2 4 4 4 448
4 1 2 2 4 4 4 449
4 1 2 2 4 4 4 450
4 1 2 2 4 4 4 451
4 1 2 2 4 4 4 454
4 1 2 2 4 4 4 455
4 1 2 2 4 4 4 456
4 1 2 2 4 4 4 457
4 1 2 2 4 4 4 459
4 1 2 2 4 4 4 460
4 1 2 2 4 4 4 461
4 1 2 2 4 4 4 470
4 1 2 2 4 4 4 471
4 1 2 2 4 4 4 473
4 1 2 2 4 4 4 475
4 1 2 2 4 4 4 478
4 1 2 2 4 4 4 486
4 1 2 2 4 4 4 495
4 1 2 2 4 4 4 502
4 1 2 2 4 4 4 505
4 1 2 2 4 4 4 507
4 1 2 2 4 4 4 511
4 1 2 2 4 4 4 514
4 1 2 2 4 4 4 517
4 1 2 2 4 4 4 534
4 1 2 2 4 4 4 535
4 1 2 2 4 4 4 542
4 1 2 2 4 4 4 544
4 1 2 2 4 4 4 575
4 1 2 2 4 4 4 576
4 1 2 2 4 4 4 581
4 1 2 2 4 4 4 583
4 1 2 2 4 4 4 589
4 1 2 2 4 4 4 591
4 1 2 2 4 4 4 599
4 1 2 2 4 4 4 608
4 1 2 2 4 4 4 612
4 1 2 2 4 4 4 621
4 1 2 2 4 4 4 660
4 1 2 2 4 4 4 667
4 1 2 2 4 4 4 669
4 1 2 2 4 4 4 676
4 1 2 2 4 4 4 679
4 1 2 2 4 4 4 683
4 1 2 2 4 4 4 686
4 1 2 2 4 4 4 694
4 1 2 2 4 4 4 696
4 1 2 2 4 4 4 701
4 1 2 2 4 4 4 708
4 1 2 2 4 4 4 712
4 1 2 2 4 4 4 724
4 1 2 2 4 4 4 731
4 1 2 2 4 4 4 734
4 1 2 2 4 4 4 740
4 1 2 2 4 4 4 745
4 1 2 2 4 4 4 747
4 1 2 2 4 4 4 777
4 1 2 2 4 4 4 783
4 1 2 2 4 4 4 845
4 1 2 2 4 4 4 865
4 1 2 2 4 4 4 868
4 1 2 2 4 4 4 883
4 1 2 2 4 4 4 894
5 1 5 5 5 5 5 91
5 1 5 5 5 5 5 179
5 1 5 5 5 5 5 188
5 1 5 5 5 5 5 217
5 1 5 5 5 5 5 260
5 1 5 5 5 5 5 267
5 1 5 5 5 5 5 281
5 1 5 5 5 5 5 283
5 1 5 5 5 5 5 286
5 1 5 5 5 5 5 287
5 1 5 5 5 5 5 292
5 1 5 5 5 5 5 293
5 1 5 5 5 5 5 299
5 1 5 5 5 5 5 332
5 1 5 5 5 5 5 337
5 1 5 5 5 5 5 346
5 1 5 5 5 5 5 351
5 1 5 5 5 5 5 357
5 1 5 5 5 5 5 366
5 1 5 5 5 5 5 368
5 1 5 5 5 5 5 369
5 1 5 5 5 5 5 384
5 1 5 5 5 5 5 431
5 1 5 5 5 5 5 454
5 1 5 5 5 5 5 580
5 1 5 5 5 5 5 586
5 1 5 5 5 5 5 697
5 1 5 5 5 5 5 735
6 1 1 3 3 6 6 65
6 1 1 3 3 6 6 77
6 1 1 3 3 6 6 114
6 1 1 3 3 6 6 134
6 1 1 3 3 6 6 166
6 1 1 3 3 6 6 176
6 1 1 3 3 6 6 188
6 1 1 3 3 6 6 195
6 1 1 3 3 6 6 199
6 1 1 3 3 6 6 206
6 1 1 3 3 6 6 207
6 1 1 3 3 6 6 208
6 1 1 3 3 6 6 217
6 1 1 3 3 6 6 219
6 1 1 3 3 6 6 223
6 1 1 3 3 6 6 226
6 1 1 3 3 6 6 250
6 1 1 3 3 6 6 253
6 1 1 3 3 6 6 283
6 1 1 3 3 6 6 314
6 1 1 3 3 6 6 324
6 1 1 3 3 6 6 330
6 1 1 3 3 6 6 334
6 1 1 3 3 6 6 335
6 1 1 3 3 6 6 339
6 1 1 3 3 6 6 343
6 1 1 3 3 6 6 346
6 1 1 3 3 6 6 351
6 1 1 3 3 6 6 355
6 1 1 3 3 6 6 356
6 1 1 3 3 6 6 362
6 1 1 3 3 6 6 375
6 1 1 3 3 6 6 376
6 1 1 3 3 6 6 378
6 1 1 3 3 6 6 384
6 1 1 3 3 6 6 387
6 1 1 3 3 6 6 397
6 1 1 3 3 6 6 398
6 1 1 3 3 6 6 399
6 1 1 3 3 6 6 402
6 1 1 3 3 6 6 405
6 1 1 3 3 6 6 406
6 1 1 3 3 6 6 408
6 1 1 3 3 6 6 426
6 1 1 3 3 6 6 427
6 1 1 3 3 6 6 436
6 1 1 3 3 6 6 441
6 1 1 3 3 6 6 442
6 1 1 3 3 6 6 444
6 1 1 3 3 6 6 447
6 1 1 3 3 6 6 450
6 1 1 3 3 6 6 451
6 1 1 3 3 6 6 453
6 1 1 3 3 6 6 454
6 1 1 3 3 6 6 455
6 1 1 3 3 6 6 456
6 1 1 3 3 6 6 458
6 1 1 3 3 6 6 460
6 1 1 3 3 6 6 461
6 1 1 3 3 6 6 512
6 1 1 3 3 6 6 535
6 1 1 3 3 6 6 546
6 1 1 3 3 6 6 576
6 1 1 3 3 6 6 585
6 1 1 3 3 6 6 586
6 1 1 3 3 6 6 587
6 1 1 3 3 6 6 598
6 1 1 3 3 6 6 608
6 1 1 3 3 6 6 620
6 1 1 3 3 6 6 627
6 1 1 3 3 6 6 636
6 1 1 3 3 6 6 637
6 1 1 3 3 6 6 639
6 1 1 3 3 6 6 654
6 1 1 3 3 6 6 660
6 1 1 3 3 6 6 663
6 1 1 3 3 6 6 668
6 1 1 3 3 6 6 669
6 1 1 3 3 6 6 671
6 1 1 3 3 6 6 672
6 1 1 3 3 6 6 674
6 1 1 3 3 6 6 680
6 1 1 3 3 6 6 686
6 1 1 3 3 6 6 690
6 1 1 3 3 6 6 696
6 1 1 3 3 6 6 699
6 1 1 3 3 6 6 703
6 1 1 3 3 6 6 706
6 1 1 3 3 6 6 708
6 1 1 3 3 6 6 710
6 1 1 3 3 6 6 712
6 1 1 3 3 6 6 713
6 1 2 2 3 3 6 34
6 1 2 2 3 3 6 77
6 1 2 2 3 3 6 164
6 1 2 2 3 3 6 216
6 1 2 2 3 3 6 226
6 1 2 2 3 3 6 262
6 1 2 2 3 3 6 266
6 1 2 2 3 3 6 281
6 1 2 2 3 3 6 336
6 1 2 2 3 3 6 337
6 1 2 2 3 3 6 346
6 1 2 2 3 3 6 369
6 1 2 2 3 3 6 376
6 1 2 2 3 3 6 406
6 1 2 2 3 3 6 407
6 1 2 2 3 3 6 417
6 1 2 2 3 3 6 427
6 1 2 2 3 3 6 471
6 1 2 2 3 3 6 478
6 1 2 2 3 3 6 542
6 1 2 2 3 3 6 734
6 1 2 2 3 3 6 845
6 1 2 2 3 3 6 868
6 1 2 2 3 6 6 34
6 1 2 2 3 6 6 77
6 1 2 2 3 6 6 164
6 1 2 2 3 6 6 216
6 1 2 2 3 6 6 226
6 1 2 2 3 6 6 262
6 1 2 2 3 6 6 266
6 1 2 2 3 6 6 281
6 1 2 2 3 6 6 336
6 1 2 2 3 6 6 337
6 1 2 2 3 6 6 346
6 1 2 2 3 6 6 369
6 1 2 2 3 6 6 376
6 1 2 2 3 6 6 406
6 1 2 2 3 6 6 407
6 1 2 2 3 6 6 417
6 1 2 2 3 6 6 427
6 1 2 2 3 6 6 471
6 1 2 2 3 6 6 478
6 1 2 2 3 6 6 542
6 1 2 2 3 6 6 734
6 1 2 2 3 6 6 845
6 1 2 2 3 6 6 868
6 1 2 2 6 6 6 3
6 1 2 2 6 6 6 5
6 1 2 2 6 6 6 16
6 1 2 2 6 6 6 19
6 1 2 2 6 6 6 22
6 1 2 2 6 6 6 23
6 1 2 2 6 6 6 24
6 1 2 2 6 6 6 25
6 1 2 2 6 6 6 34
6 1 2 2 6 6 6 39
6 1 2 2 6 6 6 40
6 1 2 2 6 6 6 42
6 1 2 2 6 6 6 64
6 1 2 2 6 6 6 66
6 1 2 2 6 6 6 74
6 1 2 2 6 6 6 76
6 1 2 2 6 6 6 82
6 1 2 2 6 6 6 88
6 1 2 2 6 6 6 93
6 1 2 2 6 6 6 95
6 1 2 2 6 6 6 100
6 1 2 2 6 6 6 104
6 1 2 2 6 6 6 117
6 1 2 2 6 6 6 124
6 1 2 2 6 6 6 140
6 1 2 2 6 6 6 147
6 1 2 2 6 6 6 155
6 1 2 2 6 6 6 157
6 1 2 2 6 6 6 163
6 1 2 2 6 6 6 164
6 1 2 2 6 6 6 166
6 1 2 2 6 6 6 167
6 1 2 2 6 6 6 170
6 1 2 2 6 6 6 177
6 1 2 2 6 6 6 188
6 1 2 2 6 6 6 199
6 1 2 2 6 6 6 200
6 1 2 2 6 6 6 203
6 1 2 2 6 6 6 204
6 1 2 2 6 6 6 208
6 1 2 2 6 6 6 214
6 1 2 2 6 6 6 219
6 1 2 2 6 6 6 221
6 1 2 2 6 6 6 223
6 1 2 2 6 6 6 228
6 1 2 2 6 6 6 230
6 1 2 2 6 6 6 240
6 1 2 2 6 6 6 241
6 1 2 2 6 6 6 243
6 1 2 2 6 6 6 246
6 1 2 2 6 6 6 250
6 1 2 2 6 6 6 251
6 1 2 2 6 6 6 256
6 1 2 2 6 6 6 257
6 1 2 2 6 6 6 262
6 1 2 2 6 6 6 266
6 1 2 2 6 6 6 277
6 1 2 2 6 6 6 281
6 1 2 2 6 6 6 283
6 1 2 2 6 6 6 284
6 1 2 2 6 6 6 292
6 1 2 2 6 6 6 294
6 1 2 2 6 6 6 302
6 1 2 2 6 6 6 322
6 1 2 2 6 6 6 323
6 1 2 2 6 6 6 324
6 1 2 2 6 6 6 325
6 1 2 2 6 6 6 329
6 1 2 2 6 6 6 330
6 1 2 2 6 6 6 336
6 1 2 2 6 6 6 337
6 1 2 2 6 6 6 341
6 1 2 2 6 6 6 346
6 1 2 2 6 6 6 347
6 1 2 2 6 6 6 351
6 1 2 2 6 6 6 353
6 1 2 2 6 6 6 356
6 1 2 2 6 6 6 357
6 1 2 2 6 6 6 358
6 1 2 2 6 6 6 369
6 1 2 2 6 6 6 376
6 1 2 2 6 6 6 378
6 1 2 2 6 6 6 389
6 1 2 2 6 6 6 390
6 1 2 2 6 6 6 391
6 1 2 2 6 6 6 395
6 1 2 2 6 6 6 398
6 1 2 2 6 6 6 399
6 1 2 2 6 6 6 400
6 1 2 2 6 6 6 405
6 1 2 2 6 6 6 406
6 1 2 2 6 6 6 407
6 1 2 2 6 6 6 409
6 1 2 2 6 6 6 415
6 1 2 2 6 6 6 417
6 1 2 2 6 6 6 426
6 1 2 2 6 6 6 427
6 1 2 2 6 6 6 430
6 1 2 2 6 6 6 436
6 1 2 2 6 6 6 438
6 1 2 2 6 6 6 442
6 1 2 2 6 6 6 444
6 1 2 2 6 6 6 445
6 1 2 2 6 6 6 446
6 1 2 2 6 6 6 449
6 1 2 2 6 6 6 451
6 1 2 2 6 6 6 454
6 1 2 2 6 6 6 461
6 1 2 2 6 6 6 470
6 1 2 2 6 6 6 473
6 1 2 2 6 6 6 475
6 1 2 2 6 6 6 478
6 1 2 2 6 6 6 486
6 1 2 2 6 6 6 495
6 1 2 2 6 6 6 502
6 1 2 2 6 6 6 505
6 1 2 2 6 6 6 507
6 1 2 2 6 6 6 511
6 1 2 2 6 6 6 514
6 1 2 2 6 6 6 517
6 1 2 2 6 6 6 534
6 1 2 2 6 6 6 542
6 1 2 2 6 6 6 575
6 1 2 2 6 6 6 576
6 1 2 2 6 6 6 581
6 1 2 2 6 6 6 583
6 1 2 2 6 6 6 587
6 1 2 2 6 6 6 589
6 1 2 2 6 6 6 591
6 1 2 2 6 6 6 599
6 1 2 2 6 6 6 608
6 1 2 2 6 6 6 621
6 1 2 2 6 6 6 660
6 1 2 2 6 6 6 667
6 1 2 2 6 6 6 669
6 1 2 2 6 6 6 676
6 1 2 2 6 6 6 679
6 1 2 2 6 6 6 686
6 1 2 2 6 6 6 694
6 1 2 2 6 6 6 696
6 1 2 2 6 6 6 708
6 1 2 2 6 6 6 724
6 1 2 2 6 6 6 734
6 1 2 2 6 6 6 745
6 1 2 2 6 6 6 747
6 1 2 2 6 6 6 777
6 1 2 2 6 6 6 783
6 1 2 2 6 6 6 845
6 1 2 2 6 6 6 865
6 1 2 2 6 6 6 868
6 1 2 2 6 6 6 883
6 1 2 2 6 6 6 894
6 1 2 3 3 3 6 34
6 1 2 3 3 3 6 77
6 1 2 3 3 3 6 140
6 1 2 3 3 3 6 166
6 1 2 3 3 3 6 177
6 1 2 3 3 3 6 223
6 1 2 3 3 3 6 281
6 1 2 3 3 3 6 336
6 1 2 3 3 3 6 337
6 1 2 3 3 3 6 351
6 1 2 3 3 3 6 406
6 1 2 3 3 3 6 542
6 1 2 3 3 3 6 731
6 1 2 3 3 6 6 0
6 1 2 3 3 6 6 1
6 1 2 3 3 6 6 2
6 1 2 3 3 6 6 4
6 1 2 3 3 6 6 5
6 1 2 3 3 6 6 6
6 1 2 3 3 6 6 7
6 1 2 3 3 6 6 10
6 1 2 3 3 6 6 11
6 1 2 3 3 6 6 14
6 1 2 3 3 6 6 15
6 1 2 3 3 6 6 16
6 1 2 3 3 6 6 17
6 1 2 3 3 6 6 19
6 1 2 3 3 6 6 20
6 1 2 3 3 6 6 21
6 1 2 3 3 6 6 22
6 1 2 3 3 6 6 23
6 1 2 3 3 6 6 25
6 1 2 3 3 6 6 27
6 1 2 3 3 6 6 28
6 1 2 3 3 6 6 29
6 1 2 3 3 6 6 30
6 1 2 3 3 6 6 32
6 1 2 3 3 6 6 33
6 1 2 3 3 6 6 35
6 1 2 3 3 6 6 37
6 1 2 3 3 6 6 38
6 1 2 3 3 6 6 40
6 1 2 3 3 6 6 42
6 1 2 3 3 6 6 44
6 1 2 3 3 6 6 45
6 1 2 3 3 6 6 46
6 1 2 3 3 6 6 49
6 1 2 3 3 6 6 51
6 1 2 3 3 6 6 52
6 1 2 3 3 6 6 54
6 1 2 3 3 6 6 55
6 1 2 3 3 6 6 56
6 1 2 3 3 6 6 64
6 1 2 3 3 6 6 66
6 1 2 3 3 6 6 67
6 1 2 3 3 6 6 69
6 1 2 3 3 6 6 70
6 1 2 3 3 6 6 71
6 1 2 3 3 6 6 72
6 1 2 3 3 6 6 73
6 1 2 3 3 6 6 74
6 1 2 3 3 6 6 75
6 1 2 3 3 6 6 76
6 1 2 3 3 6 6 78
6 1 2 3 3 6 6 79
6 1 2 3 3 6 6 80
6 1 2 3 3 6 6 81
6 1 2 3 3 6 6 82
6 1 2 3 3 6 6 83
6 1 2 3 3 6 6 84
6 1 2 3 3 6 6 85
6 1 2 3 3 6 6 86
6 1 2 3 3 6 6 87
6 1 2 3 3 6 6 88
6 1 2 3 3 6 6 89
6 1 2 3 3 6 6 91
6 1 2 3 3 6 6 94
6 1 2 3 3 6 6 95
6 1 2 3 3 6 6 100
6 1 2 3 3 6 6 101
6 1 2 3 3 6 6 104
6 1 2 3 3 6 6 105
6 1 2 3 3 6 6 106
6 1 2 3 3 6 6 107
6 1 2 3 3 6 6 108
6 1 2 3 3 6 6 109
6 1 2 3 3 6 6 110
6 1 2 3 3 6 6 111
6 1 2 3 3 6 6 112
6 1 2 3 3 6 6 114
6 1 2 3 3 6 6 115
6 1 2 3 3 6 6 124
6 1 2 3 3 6 6 125
6 1 2 3 3 6 6 129
6 1 2 3 3 6 6 130
6 1 2 3 3 6 6 134
6 1 2 3 3 6 6 136
6 1 2 3 3 6 6 138
6 1 2 3 3 6 6 140
6 1 2 3 3 6 6 142
6 1 2 3 3 6 6 144
6 1 2 3 3 6 6 145
6 1 2 3 3 6 6 146
6 1 2 3 3 6 6 148
6 1 2 3 3 6 6 149
6 1 2 3 3 6 6 150
6 1 2 3 3 6 6 151
6 1 2 3 3 6 6 152
6 1 2 3 3 6 6 154
6 1 2 3 3 6 6 158
6 1 2 3 3 6 6 160
6 1 2 3 3 6 6 163
6 1 2 3 3 6 6 164
6 1 2 3 3 6 6 165
6 1 2 3 3 6 6 166
6 1 2 3 3 6 6 167
6 1 2 3 3 6 6 169
6 1 2 3 3 6 6 172
6 1 2 3 3 6 6 173
6 1 2 3 3 6 6 175
6 1 2 3 3 6 6 177
6 1 2 3 3 6 6 178
6 1 2 3 3 6 6 179
6 1 2 3 3 6 6 180
6 1 2 3 3 6 6 182
6 1 2 3 3 6 6 183
6 1 2 3 3 6 6 184
6 1 2 3 3 6 6 185
6 1 2 3 3 6 6 186
6 1 2 3 3 6 6 189
6 1 2 3 3 6 6 190
6 1 2 3 3 6 6 191
6 1 2 3 3 6 6 192
6 1 2 3 3 6 6 195
6 1 2 3 3 6 6 196
6 1 2 3 3 6 6 197
6 1 2 3 3 6 6 199
6 1 2 3 3 6 6 200
6 1 2 3 3 6 6 202
6 1 2 3 3 6 6 203
6 1 2 3 3 6 6 205
6 1 2 3 3 6 6 206
6 1 2 3 3 6 6 207
6 1 2 3 3 6 6 208
6 1 2 3 3 6 6 210
6 1 2 3 3 6 6 211
6 1 2 3 3 6 6 213
6 1 2 3 3 6 6 214
6 1 2 3 3 6 6 215
6 1 2 3 3 6 6 216
6 1 2 3 3 6 6 218
6 1 2 3 3 6 6 219
6 1 2 3 3 6 6 220
6 1 2 3 3 6 6 222
6 1 2 3 3 6 6 223
6 1 2 3 3 6 6 224
6 1 2 3 3 6 6 228
6 1 2 3 3 6 6 229
6 1 2 3 3 6 6 230
6 1 2 3 3 6 6 231
6 1 2 3 3 6 6 232
6 1 2 3 3 6 6 234
6 1 2 3 3 6 6 236
6 1 2 3 3 6 6 238
6 1 2 3 3 6 6 241
6 1 2 3 3 6 6 243
6 1 2 3 3 6 6 246
6 1 2 3 3 6 6 247
6 1 2 3 3 6 6 249
6 1 2 3 3 6 6 250
6 1 2 3 3 6 6 251
6 1 2 3 3 6 6 252
6 1 2 3 3 6 6 254
6 1 2 3 3 6 6 255
6 1 2 3 3 6 6 256
6 1 2 3 3 6 6 257
6 1 2 3 3 6 6 259
6 1 2 3 3 6 6 260
6 1 2 3 3 6 6 262
6 1 2 3 3 6 6 264
6 1 2 3 3 6 6 265
6 1 2 3 3 6 6 266
6 1 2 3 3 6 6 267
6 1 2 3 3 6 6 268
6 1 2 3 3 6 6 269
6 1 2 3 3 6 6 270
6 1 2 3 3 6 6 271
6 1 2 3 3 6 6 273
6 1 2 3 3 6 6 275
6 1 2 3 3 6 6 276
6 1 2 3 3 6 6 277
6 1 2 3 3 6 6 278
6 1 2 3 3 6 6 280
6 1 2 3 3 6 6 282
6 1 2 3 3 6 6 283
6 1 2 3 3 6 6 284
6 1 2 3 3 6 6 287
6 1 2 3 3 6 6 288
6 1 2 3 3 6 6 289
6 1 2 3 3 6 6 290
6 1 2 3 3 6 6 291
6 1 2 3 3 6 6 292
6 1 2 3 3 6 6 293
6 1 2 3 3 6 6 296
6 1 2 3 3 6 6 298
6 1 2 3 3 6 6 299
6 1 2 3 3 6 6 300
6 1 2 3 3 6 6 301
6 1 2 3 3 6 6 302
6 1 2 3 3 6 6 303
6 1 2 3 3 6 6 304
6 1 2 3 3 6 6 305
6 1 2 3 3 6 6 306
6 1 2 3 3 6 6 307
6 1 2 3 3 6 6 308
6 1 2 3 3 6 6 309
6 1 2 3 3 6 6 311
6 1 2 3 3 6 6 312
6 1 2 3 3 6 6 314
6 1 2 3 3 6 6 317
6 1 2 3 3 6 6 318
6 1 2 3 3 6 6 320
6 1 2 3 3 6 6 321
6 1 2 3 3 6 6 322
6 1 2 3 3 6 6 323
6 1 2 3 3 6 6 324
6 1 2 3 3 6 6 325
6 1 2 3 3 6 6 326
6 1 2 3 3 6 6 328
6 1 2 3 3 6 6 329
6 1 2 3 3 6 6 330
6 1 2 3 3 6 6 331
6 1 2 3 3 6 6 333
6 1 2 3 3 6 6 334
6 1 2 3 3 6 6 336
6 1 2 3 3 6 6 337
6 1 2 3 3 6 6 338
6 1 2 3 3 6 6 339
6 1 2 3 3 6 6 340
6 1 2 3 3 6 6 341
6 1 2 3 3 6 6 342
6 1 2 3 3 6 6 344
6 1 2 3 3 6 6 345
6 1 2 3 3 6 6 348
6 1 2 3 3 6 6 350
6 1 2 3 3 6 6 351
6 1 2 3 3 6 6 354
6 1 2 3 3 6 6 355
6 1 2 3 3 6 6 357
6 1 2 3 3 6 6 359
6 1 2 3 3 6 6 360
6 1 2 3 3 6 6 361
6 1 2 3 3 6 6 362
6 1 2 3 3 6 6 363
6 1 2 3 3 6 6 365
6 1 2 3 3 6 6 366
6 1 2 3 3 6 6 367
6 1 2 3 3 6 6 369
6 1 2 3 3 6 6 371
6 1 2 3 3 6 6 372
6 1 2 3 3 6 6 374
6 1 2 3 3 6 6 375
6 1 2 3 3 6 6 376
6 1 2 3 3 6 6 378
6 1 2 3 3 6 6 380
6 1 2 3 3 6 6 381
6 1 2 3 3 6 6 382
6 1 2 3 3 6 6 385
6 1 2 3 3 6 6 387
6 1 2 3 3 6 6 391
6 1 2 3 3 6 6 393
6 1 2 3 3 6 6 395
6 1 2 3 3 6 6 396
6 1 2 3 3 6 6 398
6 1 2 3 3 6 6 399
6 1 2 3 3 6 6 401
6 1 2 3 3 6 6 402
6 1 2 3 3 6 6 404
6 1 2 3 3 6 6 406
6 1 2 3 3 6 6 407
6 1 2 3 3 6 6 408
6 1 2 3 3 6 6 409
6 1 2 3 3 6 6 410
6 1 2 3 3 6 6 412
6 1 2 3 3 6 6 413
6 1 2 3 3 6 6 414
6 1 2 3 3 6 6 415
6 1 2 3 3 6 6 416
6 1 2 3 3 6 6 417
6 1 2 3 3 6 6 419
6 1 2 3 3 6 6 422
6 1 2 3 3 6 6 423
6 1 2 3 3 6 6 424
6 1 2 3 3 6 6 425
6 1 2 3 3 6 6 428
6 1 2 3 3 6 6 430
6 1 2 3 3 6 6 431
6 1 2 3 3 6 6 433
6 1 2 3 3 6 6 435
6 1 2 3 3 6 6 436
6 1 2 3 3 6 6 438
6 1 2 3 3 6 6 439
6 1 2 3 3 6 6 443
6 1 2 3 3 6 6 444
6 1 2 3 3 6 6 445
6 1 2 3 3 6 6 446
6 1 2 3 3 6 6 447
6 1 2 3 3 6 6 448
6 1 2 3 3 6 6 449
6 1 2 3 3 6 6 450
6 1 2 3 3 6 6 451
6 1 2 3 3 6 6 452
6 1 2 3 3 6 6 454
6 1 2 3 3 6 6 457
6 1 2 3 3 6 6 458
6 1 2 3 3 6 6 462
6 1 2 3 3 6 6 466
6 1 2 3 3 6 6 468
6 1 2 3 3 6 6 469
6 1 2 3 3 6 6 470
6 1 2 3 3 6 6 471
6 1 2 3 3 6 6 472
6 1 2 3 3 6 6 473
6 1 2 3 3 6 6 474
6 1 2 3 3 6 6 476
6 1 2 3 3 6 6 478
6 1 2 3 3 6 6 480
6 1 2 3 3 6 6 481
6 1 2 3 3 6 6 482
6 1 2 3 3 6 6 483
6 1 2 3 3 6 6 486
6 1 2 3 3 6 6 492
6 1 2 3 3 6 6 495
6 1 2 3 3 6 6 499
6 1 2 3 3 6 6 502
6 1 2 3 3 6 6 503
6 1 2 3 3 6 6 506
6 1 2 3 3 6 6 507
6 1 2 3 3 6 6 508
6 1 2 3 3 6 6 512
6 1 2 3 3 6 6 513
6 1 2 3 3 6 6 514
6 1 2 3 3 6 6 515
6 1 2 3 3 6 6 517
6 1 2 3 3 6 6 518
6 1 2 3 3 6 6 521
6 1 2 3 3 6 6 523
6 1 2 3 3 6 6 533
6 1 2 3 3 6 6 536
6 1 2 3 3 6 6 538
6 1 2 3 3 6 6 539
6 1 2 3 3 6 6 540
6 1 2 3 3 6 6 541
6 1 2 3 3 6 6 542
6 1 2 3 3 6 6 543
6 1 2 3 3 6 6 545
6 1 2 3 3 6 6 547
6 1 2 3 3 6 6 550
6 1 2 3 3 6 6 551
6 1 2 3 3 6 6 552
6 1 2 3 3 6 6 554
6 1 2 3 3 6 6 558
6 1 2 3 3 6 6 563
6 1 2 3 3 6 6 566
6 1 2 3 3 6 6 570
6 1 2 3 3 6 6 572
6 1 2 3 3 6 6 573
6 1 2 3 3 6 6 574
6 1 2 3 3 6 6 575
6 1 2 3 3 6 6 577
6 1 2 3 3 6 6 578
6 1 2 3 3 6 6 580
6 1 2 3 3 6 6 581
6 1 2 3 3 6 6 582
6 1 2 3 3 6 6 583
6 1 2 3 3 6 6 584
6 1 2 3 3 6 6 585
6 1 2 3 3 6 6 586
6 1 2 3 3 6 6 588
6 1 2 3 3 6 6 589
6 1 2 3 3 6 6 590
6 1 2 3 3 6 6 591
6 1 2 3 3 6 6 593
6 1 2 3 3 6 6 595
6 1 2 3 3 6 6 597
6 1 2 3 3 6 6 598
6 1 2 3 3 6 6 600
6 1 2 3 3 6 6 606
6 1 2 3 3 6 6 609
6 1 2 3 3 6 6 611
6 1 2 3 3 6 6 614
6 1 2 3 3 6 6 618
6 1 2 3 3 6 6 621
6 1 2 3 3 6 6 625
6 1 2 3 3 6 6 628
6 1 2 3 3 6 6 633
6 1 2 3 3 6 6 636
6 1 2 3 3 6 6 639
6 1 2 3 3 6 6 642
6 1 2 3 3 6 6 650
6 1 2 3 3 6 6 651
6 1 2 3 3 6 6 652
6 1 2 3 3 6 6 654
6 1 2 3 3 6 6 655
6 1 2 3 3 6 6 656
6 1 2 3 3 6 6 658
6 1 2 3 3 6 6 659
6 1 2 3 3 6 6 660
6 1 2 3 3 6 6 661
6 1 2 3 3 6 6 663
6 1 2 3 3 6 6 664
6 1 2 3 3 6 6 665
6 1 2 3 3 6 6 666
6 1 2 3 3 6 6 667
6 1 2 3 3 6 6 668
6 1 2 3 3 6 6 669
6 1 2 3 3 6 6 671
6 1 2 3 3 6 6 676
6 1 2 3 3 6 6 679
6 1 2 3 3 6 6 682
6 1 2 3 3 6 6 683
6 1 2 3 3 6 6 685
6 1 2 3 3 6 6 687
6 1 2 3 3 6 6 690
6 1 2 3 3 6 6 691
6 1 2 3 3 6 6 693
6 1 2 3 3 6 6 694
6 1 2 3 3 6 6 695
6 1 2 3 3 6 6 699
6 1 2 3 3 6 6 701
6 1 2 3 3 6 6 702
6 1 2 3 3 6 6 703
6 1 2 3 3 6 6 704
6 1 2 3 3 6 6 705
6 1 2 3 3 6 6 708
6 1 2 3 3 6 6 709
6 1 2 3 3 6 6 710
6 1 2 3 3 6 6 711
6 1 2 3 3 6 6 712
6 1 2 3 3 6 6 714
6 1 2 3 3 6 6 715
6 1 2 3 3 6 6 716
6 1 2 3 3 6 6 717
6 1 2 3 3 6 6 721
6 1 2 3 3 6 6 726
6 1 2 3 3 6 6 729
6 1 2 3 3 6 6 730
6 1 2 3 3 6 6 735
6 1 2 3 3 6 6 738
6 1 2 3 3 6 6 740
6 1 2 3 3 6 6 741
6 1 2 3 3 6 6 744
6 1 2 3 3 6 6 745
6 1 2 3 3 6 6 747
6 1 2 3 3 6 6 751
6 1 2 3 3 6 6 756
6 1 2 3 3 6 6 759
6 1 2 3 3 6 6 762
6 1 2 3 3 6 6 765
6 1 2 3 3 6 6 768
6 1 2 3 3 6 6 770
6 1 2 3 3 6 6 773
6 1 2 3 3 6 6 774
6 1 2 3 3 6 6 775
6 1 2 3 3 6 6 777
6 1 2 3 3 6 6 778
6 1 2 3 3 6 6 781
6 1 2 3 3 6 6 782
6 1 2 3 3 6 6 783
6 1 2 3 3 6 6 784
6 1 2 3 3 6 6 791
6 1 2 3 3 6 6 793
6 1 2 3 3 6 6 795
6 1 2 3 3 6 6 796
6 1 2 3 3 6 6 799
6 1 2 3 3 6 6 806
6 1 2 3 3 6 6 807
6 1 2 3 3 6 6 808
6 1 2 3 3 6 6 812
6 1 2 3 3 6 6 813
6 1 2 3 3 6 6 816
6 1 2 3 3 6 6 817
6 1 2 3 3 6 6 819
6 1 2 3 3 6 6 821
6 1 2 3 3 6 6 822
6 1 2 3 3 6 6 824
6 1 2 3 3 6 6 829
6 1 2 3 3 6 6 830
6 1 2 3 3 6 6 832
6 1 2 3 3 6 6 835
6 1 2 3 3 6 6 836
6 1 2 3 3 6 6 837
6 1 2 3 3 6 6 839
6 1 2 3 3 6 6 841
6 1 2 3 3 6 6 842
6 1 2 3 3 6 6 844
6 1 2 3 3 6 6 845
6 1 2 3 3 6 6 849
6 1 2 3 3 6 6 851
6 1 2 3 3 6 6 861
6 1 2 3 3 6 6 868
6 1 2 3 3 6 6 881
6 1 2 3 3 6 6 884
6 1 2 3 3 6 6 885
6 1 2 3 3 6 6 897
6 1 2 3 3 6 6 899
6 1 2 3 3 6 6 901
6 1 2 3 3 6 6 904
6 1 2 3 3 6 6 913
6 1 3 3 3 6 6 0
6 1 3 3 3 6 6 1
6 1 3 3 3 6 6 4
6 1 3 3 3 6 6 6
6 1 3 3 3 6 6 7
6 1 3 3 3 6 6 9
6 1 3 3 3 6 6 10
6 1 3 3 3 6 6 12
6 1 3 3 3 6 6 16
6 1 3 3 3 6 6 17
6 1 3 3 3 6 6 22
6 1 3 3 3 6 6 24
6 1 3 3 3 6 6 25
6 1 3 3 3 6 6 27
6 1 3 3 3 6 6 28
6 1 3 3 3 6 6 30
6 1 3 3 3 6 6 31
6 1 3 3 3 6 6 32
6 1 3 3 3 6 6 33
6 1 3 3 3 6 6 36
6 1 3 3 3 6 6 43
6 1 3 3 3 6 6 45
6 1 3 3 3 6 6 50
6 1 3 3 3 6 6 51
6 1 3 3 3 6 6 53
6 1 3 3 3 6 6 54
6 1 3 3 3 6 6 55
6 1 3 3 3 6 6 56
6 1 3 3 3 6 6 57
6 1 3 3 3 6 6 58
6 1 3 3 3 6 6 59
6 1 3 3 3 6 6 60
6 1 3 3 3 6 6 61
6 1 3 3 3 6 6 63
6 1 3 3 3 6 6 64
6 1 3 3 3 6 6 68
6 1 3 3 3 6 6 70
6 1 3 3 3 6 6 73
6 1 3 3 3 6 6 76
6 1 3 3 3 6 6 79
6 1 3 3 3 6 6 89
6 1 3 3 3 6 6 94
6 1 3 3 3 6 6 98
6 1 3 3 3 6 6 103
6 1 3 3 3 6 6 104
6 1 3 3 3 6 6 106
6 1 3 3 3 6 6 109
6 1 3 3 3 6 6 110
6 1 3 3 3 6 6 113
6 1 3 3 3 6 6 116
6 1 3 3 3 6 6 118
6 1 3 3 3 6 6 120
6 1 3 3 3 6 6 126
6 1 3 3 3 6 6 130
6 1 3 3 3 6 6 132
6 1 3 3 3 6 6 137
6 1 3 3 3 6 6 144
6 1 3 3 3 6 6 147
6 1 3 3 3 6 6 148
6 1 3 3 3 6 6 149
6 1 3 3 3 6 6 153
6 1 3 3 3 6 6 159
6 1 3 3 3 6 6 165
6 1 3 3 3 6 6 167
6 1 3 3 3 6 6 170
6 1 3 3 3 6 6 172
6 1 3 3 3 6 6 174
6 1 3 3 3 6 6 178
6 1 3 3 3 6 6 181
6 1 3 3 3 6 6 187
6 1 3 3 3 6 6 190
6 1 3 3 3 6 6 191
6 1 3 3 3 6 6 192
6 1 3 3 3 6 6 211
6 1 3 3 3 6 6 213
6 1 3 3 3 6 6 214
6 1 3 3 3 6 6 215
6 1 3 3 3 6 6 224
6 1 3 3 3 6 6 229
6 1 3 3 3 6 6 230
6 1 3 3 3 6 6 232
6 1 3 3 3 6 6 234
6 1 3 3 3 6 6 235
6 1 3 3 3 6 6 236
6 1 3 3 3 6 6 237
6 1 3 3 3 6 6 238
6 1 3 3 3 6 6 239
6 1 3 3 3 6 6 240
6 1 3 3 3 6 6 241
6 1 3 3 3 6 6 244
6 1 3 3 3 6 6 245
6 1 3 3 3 6 6 249
6 1 3 3 3 6 6 252
6 1 3 3 3 6 6 256
6 1 3 3 3 6 6 257
6 1 3 3 3 6 6 258
6 1 3 3 3 6 6 261
6 1 3 3 3 6 6 262
6 1 3 3 3 6 6 264
6 1 3 3 3 6 6 268
6 1 3 3 3 6 6 270
6 1 3 3 3 6 6 271
6 1 3 3 3 6 6 272
6 1 3 3 3 6 6 273
6 1 3 3 3 6 6 274
6 1 3 3 3 6 6 275
6 1 3 3 3 6 6 276
6 1 3 3 3 6 6 277
6 1 3 3 3 6 6 278
6 1 3 3 3 6 6 280
6 1 3 3 3 6 6 289
6 1 3 3 3 6 6 293
6 1 3 3 3 6 6 295
6 1 3 3 3 6 6 296
6 1 3 3 3 6 6 305
6 1 3 3 3 6 6 310
6 1 3 3 3 6 6 312
6 1 3 3 3 6 6 313
6 1 3 3 3 6 6 316
6 1 3 3 3 6 6 317
6 1 3 3 3 6 6 319
6 1 3 3 3 6 6 320
6 1 3 3 3 6 6 326
6 1 3 3 3 6 6 340
6 1 3 3 3 6 6 344
6 1 3 3 3 6 6 349
6 1 3 3 3 6 6 350
6 1 3 3 3 6 6 354
6 1 3 3 3 6 6 361
6 1 3 3 3 6 6 363
6 1 3 3 3 6 6 377
6 1 3 3 3 6 6 379
6 1 3 3 3 6 6 380
6 1 3 3 3 6 6 383
6 1 3 3 3 6 6 386
6 1 3 3 3 6 6 389
6 1 3 3 3 6 6 394
6 1 3 3 3 6 6 403
6 1 3 3 3 6 6 409
6 1 3 3 3 6 6 416
6 1 3 3 3 6 6 418
6 1 3 3 3 6 6 420
6 1 3 3 3 6 6 421
6 1 3 3 3 6 6 422
6 1 3 3 3 6 6 423
6 1 3 3 3 6 6 430
6 1 3 3 3 6 6 431
6 1 3 3 3 6 6 446
6 1 3 3 3 6 6 462
6 1 3 3 3 6 6 464
6 1 3 3 3 6 6 465
6 1 3 3 3 6 6 466
6 1 3 3 3 6 6 467
6 1 3 3 3 6 6 469
6 1 3 3 3 6 6 477
6 1 3 3 3 6 6 480
6 1 3 3 3 6 6 482
6 1 3 3 3 6 6 484
6 1 3 3 3 6 6 485
6 1 3 3 3 6 6 487
6 1 3 3 3 6 6 488
6 1 3 3 3 6 6 491
6 1 3 3 3 6 6 492
6 1 3 3 3 6 6 493
6 1 3 3 3 6 6 496
6 1 3 3 3 6 6 497
6 1 3 3 3 6 6 498
6 1 3 3 3 6 6 504
6 1 3 3 3 6 6 507
6 1 3 3 3 6 6 508
6 1 3 3 3 6 6 509
6 1 3 3 3 6 6 510
6 1 3 3 3 6 6 513
6 1 3 3 3 6 6 514
6 1 3 3 3 6 6 515
6 1 3 3 3 6 6 520
6 1 3 3 3 6 6 522
6 1 3 3 3 6 6 527
6 1 3 3 3 6 6 529
6 1 3 3 3 6 6 530
6 1 3 3 3 6 6 531
6 1 3 3 3 6 6 532
6 1 3 3 3 6 6 537
6 1 3 3 3 6 6 549
6 1 3 3 3 6 6 550
6 1 3 3 3 6 6 552
6 1 3 3 3 6 6 553
6 1 3 3 3 6 6 556
6 1 3 3 3 6 6 557
6 1 3 3 3 6 6 558
6 1 3 3 3 6 6 560
6 1 3 3 3 6 6 562
6 1 3 3 3 6 6 564
6 1 3 3 3 6 6 565
6 1 3 3 3 6 6 568
6 1 3 3 3 6 6 569
6 1 3 3 3 6 6 570
6 1 3 3 3 6 6 571
6 1 3 3 3 6 6 572
6 1 3 3 3 6 6 581
6 1 3 3 3 6 6 588
6 1 3 3 3 6 6 589
6 1 3 3 3 6 6 592
6 1 3 3 3 6 6 593
6 1 3 3 3 6 6 596
6 1 3 3 3 6 6 598
6 1 3 3 3 6 6 599
6 1 3 3 3 6 6 600
6 1 3 3 3 6 6 601
6 1 3 3 3 6 6 602
6 1 3 3 3 6 6 603
6 1 3 3 3 6 6 607
6 1 3 3 3 6 6 613
6 1 3 3 3 6 6 615
6 1 3 3 3 6 6 619
6 1 3 3 3 6 6 620
6 1 3 3 3 6 6 622
6 1 3 3 3 6 6 623
6 1 3 3 3 6 6 625
6 1 3 3 3 6 6 626
6 1 3 3 3 6 6 628
6 1 3 3 3 6 6 629
6 1 3 3 3 6 6 630
6 1 3 3 3 6 6 631
6 1 3 3 3 6 6 632
6 1 3 3 3 6 6 634
6 1 3 3 3 6 6 639
6 1 3 3 3 6 6 643
6 1 3 3 3 6 6 644
6 1 3 3 3 6 6 661
6 1 3 3 3 6 6 667
6 1 3 3 3 6 6 670
6 1 3 3 3 6 6 672
6 1 3 3 3 6 6 673
6 1 3 3 3 6 6 675
6 1 3 3 3 6 6 676
6 1 3 3 3 6 6 695
6 1 3 3 3 6 6 698
6 1 3 3 3 6 6 700
6 1 3 3 3 6 6 701
6 1 3 3 3 6 6 716
6 1 3 3 3 6 6 718
6 1 3 3 3 6 6 722
6 1 3 3 3 6 6 723
6 1 3 3 3 6 6 727
6 1 3 3 3 6 6 728
6 1 3 3 3 6 6 733
6 1 3 3 3 6 6 739
6 1 3 3 3 6 6 743
6 1 3 3 3 6 6 746
6 1 3 3 3 6 6 748
6 1 3 3 3 6 6 753
6 1 3 3 3 6 6 754
6 1 3 3 3 6 6 755
6 1 3 3 3 6 6 758
6 1 3 3 3 6 6 759
6 1 3 3 3 6 6 760
6 1 3 3 3 6 6 761
6 1 3 3 3 6 6 764
6 1 3 3 3 6 6 766
6 1 3 3 3 6 6 770
6 1 3 3 3 6 6 777
6 1 3 3 3 6 6 779
6 1 3 3 3 6 6 789
6 1 3 3 3 6 6 790
6 1 3 3 3 6 6 793
6 1 3 3 3 6 6 796
6 1 3 3 3 6 6 798
6 1 3 3 3 6 6 799
6 1 3 3 3 6 6 802
6 1 3 3 3 6 6 803
6 1 3 3 3 6 6 804
6 1 3 3 3 6 6 810
6 1 3 3 3 6 6 811
6 1 3 3 3 6 6 812
6 1 3 3 3 6 6 813
6 1 3 3 3 6 6 815
6 1 3 3 3 6 6 817
6 1 3 3 3 6 6 821
6 1 3 3 3 6 6 823
6 1 3 3 3 6 6 825
6 1 3 3 3 6 6 827
6 1 3 3 3 6 6 828
6 1 3 3 3 6 6 831
6 1 3 3 3 6 6 832
6 1 3 3 3 6 6 836
6 1 3 3 3 6 6 840
6 1 3 3 3 6 6 841
6 1 3 3 3 6 6 843
6 1 3 3 3 6 6 846
6 1 3 3 3 6 6 847
6 1 3 3 3 6 6 848
6 1 3 3 3 6 6 850
6 1 3 3 3 6 6 851
6 1 3 3 3 6 6 852
6 1 3 3 3 6 6 853
6 1 3 3 3 6 6 854
6 1 3 3 3 6 6 855
6 1 3 3 3 6 6 856
6 1 3 3 3 6 6 857
6 1 3 3 3 6 6 858
6 1 3 3 3 6 6 864
6 1 3 3 3 6 6 867
6 1 3 3 3 6 6 870
6 1 3 3 3 6 6 871
6 1 3 3 3 6 6 872
6 1 3 3 3 6 6 875
6 1 3 3 3 6 6 877
6 1 3 3 3 6 6 878
6 1 3 3 3 6 6 879
6 1 3 3 3 6 6 880
6 1 3 3 3 6 6 882
6 1 3 3 3 6 6 883
6 1 3 3 3 6 6 884
6 1 3 3 3 6 6 885
6 1 3 3 3 6 6 887
6 1 3 3 3 6 6 889
6 1 3 3 3 6 6 892
6 1 3 3 3 6 6 896
6 1 3 3 3 6 6 897
6 1 3 3 3 6 6 898
6 1 3 3 3 6 6 899
6 1 3 3 3 6 6 900
6 1 3 3 3 6 6 901
6 1 3 3 3 6 6 902
6 1 3 3 3 6 6 903
6 1 3 3 3 6 6 905
6 1 3 3 3 6 6 906
6 1 3 3 3 6 6 907
6 1 3 3 3 6 6 908
6 1 3 3 3 6 6 909
6 1 3 3 3 6 6 911
6 1 3 3 3 6 6 912
6 1 3 3 3 6 6 916
6 1 3 3 3 6 6 917
6 1 3 3 3 6 6 918
6 1 3 3 3 6 6 919
6 1 3 3 3 6 6 920
6 1 3 3 3 6 6 921
6 1 3 3 3 6 6 922
6 1 3 3 3 6 6 923
6 2 2 2 3 3 6 408
6 2 2 2 3 6 6 408
6 2 2 3 3 3 6 360
6 2 2 3 3 3 6 431
6 2 2 3 3 3 6 444
6 2 2 3 3 3 6 897
6 2 2 3 3 3 6 913
6 2 2 3 3 6 6 431
6 2 3 3 3 6 6 923
8 1 2 2 4 8 8 3
8 1 2 2 4 8 8 22
8 1 2 2 4 8 8 25
8 1 2 2 4 8 8 39
8 1 2 2 4 8 8 40
8 1 2 2 4 8 8 42
8 1 2 2 4 8 8 45
8 1 2 2 4 8 8 65
8 1 2 2 4 8 8 74
8 1 2 2 4 8 8 77
8 1 2 2 4 8 8 86
8 1 2 2 4 8 8 95
8 1 2 2 4 8 8 100
8 1 2 2 4 8 8 145
8 1 2 2 4 8 8 147
8 1 2 2 4 8 8 155
8 1 2 2 4 8 8 157
8 1 2 2 4 8 8 158
8 1 2 2 4 8 8 166
8 1 2 2 4 8 8 167
8 1 2 2 4 8 8 170
8 1 2 2 4 8 8 195
8 1 2 2 4 8 8 200
8 1 2 2 4 8 8 204
8 1 2 2 4 8 8 208
8 1 2 2 4 8 8 223
8 1 2 2 4 8 8 225
8 1 2 2 4 8 8 228
8 1 2 2 4 8 8 240
8 1 2 2 4 8 8 241
8 1 2 2 4 8 8 247
8 1 2 2 4 8 8 248
8 1 2 2 4 8 8 251
8 1 2 2 4 8 8 253
8 1 2 2 4 8 8 256
8 1 2 2 4 8 8 259
8 1 2 2 4 8 8 262
8 1 2 2 4 8 8 263
8 1 2 2 4 8 8 264
8 1 2 2 4 8 8 265
8 1 2 2 4 8 8 266
8 1 2 2 4 8 8 271
8 1 2 2 4 8 8 277
8 1 2 2 4 8 8 282
8 1 2 2 4 8 8 283
8 1 2 2 4 8 8 292
8 1 2 2 4 8 8 293
8 1 2 2 4 8 8 301
8 1 2 2 4 8 8 312
8 1 2 2 4 8 8 318
8 1 2 2 4 8 8 323
8 1 2 2 4 8 8 325
8 1 2 2 4 8 8 328
8 1 2 2 4 8 8 332
8 1 2 2 4 8 8 335
8 1 2 2 4 8 8 341
8 1 2 2 4 8 8 346
8 1 2 2 4 8 8 351
8 1 2 2 4 8 8 353
8 1 2 2 4 8 8 354
8 1 2 2 4 8 8 358
8 1 2 2 4 8 8 360
8 1 2 2 4 8 8 363
8 1 2 2 4 8 8 369
8 1 2 2 4 8 8 378
8 1 2 2 4 8 8 387
8 1 2 2 4 8 8 391
8 1 2 2 4 8 8 405
8 1 2 2 4 8 8 409
8 1 2 2 4 8 8 426
8 1 2 2 4 8 8 431
8 1 2 2 4 8 8 434
8 1 2 2 4 8 8 436
8 1 2 2 4 8 8 441
8 1 2 2 4 8 8 459
8 1 2 2 4 8 8 471
8 1 2 2 4 8 8 473
8 1 2 2 4 8 8 475
8 1 2 2 4 8 8 478
8 1 2 2 4 8 8 511
8 1 2 2 4 8 8 514
8 1 2 2 4 8 8 517
8 1 2 2 4 8 8 535
8 1 2 2 4 8 8 542
8 1 2 2 4 8 8 544
8 1 2 2 4 8 8 576
8 1 2 2 4 8 8 581
8 1 2 2 4 8 8 587
8 1 2 2 4 8 8 589
8 1 2 2 4 8 8 591
8 1 2 2 4 8 8 599
8 1 2 2 4 8 8 621
8 1 2 2 4 8 8 667
8 1 2 2 4 8 8 669
8 1 2 2 4 8 8 679
8 1 2 2 4 8 8 724
8 1 2 2 4 8 8 731
8 1 2 2 4 8 8 734
8 1 2 2 4 8 8 740
8 1 2 2 4 8 8 745
8 1 2 2 4 8 8 747
8 1 2 2 4 8 8 777
8 1 2 2 4 8 8 783
8 1 2 2 4 8 8 845
8 1 2 2 4 8 8 868
8 1 2 4 4 8 8 34
8 1 2 4 4 8 8 140
8 1 2 4 4 8 8 145
8 1 2 4 4 8 8 147
8 1 2 4 4 8 8 166
8 1 2 4 4 8 8 176
8 1 2 4 4 8 8 219
8 1 2 4 4 8 8 226
8 1 2 4 4 8 8 247
8 1 2 4 4 8 8 250
8 1 2 4 4 8 8 251
8 1 2 4 4 8 8 259
8 1 2 4 4 8 8 262
8 1 2 4 4 8 8 271
8 1 2 4 4 8 8 281
8 1 2 4 4 8 8 283
8 1 2 4 4 8 8 292
8 1 2 4 4 8 8 324
8 1 2 4 4 8 8 331
8 1 2 4 4 8 8 336
8 1 2 4 4 8 8 337
8 1 2 4 4 8 8 339
8 1 2 4 4 8 8 356
8 1 2 4 4 8 8 369
8 1 2 4 4 8 8 375
8 1 2 4 4 8 8 378
8 1 2 4 4 8 8 397
8 1 2 4 4 8 8 398
8 1 2 4 4 8 8 406
8 1 2 4 4 8 8 407
8 1 2 4 4 8 8 408
8 1 2 4 4 8 8 417
8 1 2 4 4 8 8 427
8 1 2 4 4 8 8 428
8 1 2 4 4 8 8 431
8 1 2 4 4 8 8 444
8 1 2 4 4 8 8 451
8 1 2 4 4 8 8 456
8 1 2 4 4 8 8 535
8 1 2 4 4 8 8 587
8 1 2 4 4 8 8 659
8 1 2 4 4 8 8 679
8 1 2 4 4 8 8 686
8 1 2 4 4 8 8 696
8 1 2 4 4 8 8 783
8 1 2 8 8 8 8 34
8 1 2 8 8 8 8 41
8 1 2 8 8 8 8 140
8 1 2 8 8 8 8 145
8 1 2 8 8 8 8 147
8 1 2 8 8 8 8 166
8 1 2 8 8 8 8 176
8 1 2 8 8 8 8 217
8 1 2 8 8 8 8 219
8 1 2 8 8 8 8 226
8 1 2 8 8 8 8 247
8 1 2 8 8 8 8 250
8 1 2 8 8 8 8 251
8 1 2 8 8 8 8 259
8 1 2 8 8 8 8 262
8 1 2 8 8 8 8 271
8 1 2 8 8 8 8 281
8 1 2 8 8 8 8 283
8 1 2 8 8 8 8 292
8 1 2 8 8 8 8 324
8 1 2 8 8 8 8 331
8 1 2 8 8 8 8 336
8 1 2 8 8 8 8 337
8 1 2 8 8 8 8 339
8 1 2 8 8 8 8 355
8 1 2 8 8 8 8 356
8 1 2 8 8 8 8 362
8 1 2 8 8 8 8 369
8 1 2 8 8 8 8 375
8 1 2 8 8 8 8 378
8 1 2 8 8 8 8 397
8 1 2 8 8 8 8 398
8 1 2 8 8 8 8 406
8 1 2 8 8 8 8 407
8 1 2 8 8 8 8 408
8 1 2 8 8 8 8 417
8 1 2 8 8 8 8 427
8 1 2 8 8 8 8 428
8 1 2 8 8 8 8 431
8 1 2 8 8 8 8 444
8 1 2 8 8 8 8 451
8 1 2 8 8 8 8 456
8 1 2 8 8 8 8 535
8 1 2 8 8 8 8 587
8 1 2 8 8 8 8 659
8 1 2 8 8 8 8 679
8 1 2 8 8 8 8 686
8 1 2 8 8 8 8 696
8 1 2 8 8 8 8 783
8 1 4 4 4 8 8 349
8 1 4 4 4 8 8 618
8 2 2 2 4 8 8 147
8 2 2 2 4 8 8 164
8 2 2 2 4 8 8 170
8 2 2 2 4 8 8 204
8 2 2 2 4 8 8 296
8 2 2 2 4 8 8 299
8 2 2 2 4 8 8 335
8 2 2 2 4 8 8 387
8 2 2 2 4 8 8 415
8 2 2 2 4 8 8 438
8 2 2 2 4 8 8 451
8 2 2 2 4 8 8 591
8 2 2 2 4 8 8 612
8 2 2 2 4 8 8 897
8 2 2 4 4 8 8 88
8 2 2 4 4 8 8 174
8 2 2 4 4 8 8 296
8 2 2 4 4 8 8 299
8 2 2 4 4 8 8 300
8 2 2 4 4 8 8 348
8 2 2 4 4 8 8 370
8 2 2 4 4 8 8 439
8 2 2 4 4 8 8 812
8 2 2 4 4 8 8 894
8 2 2 4 4 8 8 913
8 2 2 4 4 8 8 915
8 2 2 4 4 8 8 921
8 2 2 4 4 8 8 923
8 2 2 8 8 8 8 0
8 2 2 8 8 8 8 6
8 2 2 8 8 8 8 29
8 2 2 8 8 8 8 33
8 2 2 8 8 8 8 38
8 2 2 8 8 8 8 42
8 2 2 8 8 8 8 47
8 2 2 8 8 8 8 48
8 2 2 8 8 8 8 72
8 2 2 8 8 8 8 81
8 2 2 8 8 8 8 84
8 2 2 8 8 8 8 94
8 2 2 8 8 8 8 144
8 2 2 8 8 8 8 147
8 2 2 8 8 8 8 158
8 2 2 8 8 8 8 163
8 2 2 8 8 8 8 170
8 2 2 8 8 8 8 176
8 2 2 8 8 8 8 199
8 2 2 8 8 8 8 210
8 2 2 8 8 8 8 211
8 2 2 8 8 8 8 213
8 2 2 8 8 8 8 214
8 2 2 8 8 8 8 215
8 2 2 8 8 8 8 220
8 2 2 8 8 8 8 224
8 2 2 8 8 8 8 229
8 2 2 8 8 8 8 230
8 2 2 8 8 8 8 233
8 2 2 8 8 8 8 270
8 2 2 8 8 8 8 272
8 2 2 8 8 8 8 274
8 2 2 8 8 8 8 279
8 2 2 8 8 8 8 287
8 2 2 8 8 8 8 289
8 2 2 8 8 8 8 293
8 2 2 8 8 8 8 295
8 2 2 8 8 8 8 296
8 2 2 8 8 8 8 298
8 2 2 8 8 8 8 299
8 2 2 8 8 8 8 300
8 2 2 8 8 8 8 309
8 2 2 8 8 8 8 332
8 2 2 8 8 8 8 340
8 2 2 8 8 8 8 343
8 2 2 8 8 8 8 354
8 2 2 8 8 8 8 359
8 2 2 8 8 8 8 372
8 2 2 8 8 8 8 395
8 2 2 8 8 8 8 409
8 2 2 8 8 8 8 414
8 2 2 8 8 8 8 430
8 2 2 8 8 8 8 433
8 2 2 8 8 8 8 439
8 2 2 8 8 8 8 445
8 2 2 8 8 8 8 462
8 2 2 8 8 8 8 472
8 2 2 8 8 8 8 518
8 2 2 8 8 8 8 522
8 2 2 8 8 8 8 541
8 2 2 8 8 8 8 542
8 2 2 8 8 8 8 588
8 2 2 8 8 8 8 589
8 2 2 8 8 8 8 592
8 2 2 8 8 8 8 611
8 2 2 8 8 8 8 612
8 2 2 8 8 8 8 658
8 2 2 8 8 8 8 661
8 2 2 8 8 8 8 666
8 2 2 8 8 8 8 667
8 2 2 8 8 8 8 682
8 2 2 8 8 8 8 687
8 2 2 8 8 8 8 714
8 2 2 8 8 8 8 715
8 2 2 8 8 8 8 716
8 2 2 8 8 8 8 718
8 2 2 8 8 8 8 737
8 2 2 8 8 8 8 738
8 2 2 8 8 8 8 784
8 2 2 8 8 8 8 785
8 2 2 8 8 8 8 787
8 2 2 8 8 8 8 790
8 2 2 8 8 8 8 792
8 2 2 8 8 8 8 793
8 2 2 8 8 8 8 808
8 2 2 8 8 8 8 811
8 2 2 8 8 8 8 812
8 2 2 8 8 8 8 826
8 2 2 8 8 8 8 841
8 2 2 8 8 8 8 843
8 2 2 8 8 8 8 844
8 2 2 8 8 8 8 846
8 2 2 8 8 8 8 847
8 2 2 8 8 8 8 848
8 2 2 8 8 8 8 849
8 2 2 8 8 8 8 865
8 2 2 8 8 8 8 867
8 2 2 8 8 8 8 869
8 2 2 8 8 8 8 881
8 2 2 8 8 8 8 891
8 2 2 8 8 8 8 894
8 2 2 8 8 8 8 897
8 2 2 8 8 8 8 898
8 2 2 8 8 8 8 899
8 2 2 8 8 8 8 900
8 2 2 8 8 8 8 901
8 2 2 8 8 8 8 903
8 2 2 8 8 8 8 904
8 2 2 8 8 8 8 905
8 2 2 8 8 8 8 912
8 2 2 8 8 8 8 913
8 2 2 8 8 8 8 914
8 2 2 8 8 8 8 915
8 2 2 8 8 8 8 917
8 2 2 8 8 8 8 921
8 2 2 8 8 8 8 923
9 1 1 3 9 9 9 324
9 1 1 3 9 9 9 444
9 1 1 3 9 9 9 456
9 1 3 3 9 9 9 0
9 1 3 3 9 9 9 4
9 1 3 3 9 9 9 6
9 1 3 3 9 9 9 9
9 1 3 3 9 9 9 10
9 1 3 3 9 9 9 11
9 1 3 3 9 9 9 12
9 1 3 3 9 9 9 22
9 1 3 3 9 9 9 24
9 1 3 3 9 9 9 26
9 1 3 3 9 9 9 27
9 1 3 3 9 9 9 30
9 1 3 3 9 9 9 31
9 1 3 3 9 9 9 32
9 1 3 3 9 9 9 33
9 1 3 3 9 9 9 43
9 1 3 3 9 9 9 45
9 1 3 3 9 9 9 46
9 1 3 3 9 9 9 47
9 1 3 3 9 9 9 50
9 1 3 3 9 9 9 51
9 1 3 3 9 9 9 53
9 1 3 3 9 9 9 58
9 1 3 3 9 9 9 59
9 1 3 3 9 9 9 61
9 1 3 3 9 9 9 62
9 1 3 3 9 9 9 63
9 1 3 3 9 9 9 80
9 1 3 3 9 9 9 89
9 1 3 3 9 9 9 103
9 1 3 3 9 9 9 109
9 1 3 3 9 9 9 116
9 1 3 3 9 9 9 118
9 1 3 3 9 9 9 119
9 1 3 3 9 9 9 142
9 1 3 3 9 9 9 144
9 1 3 3 9 9 9 149
9 1 3 3 9 9 9 153
9 1 3 3 9 9 9 161
9 1 3 3 9 9 9 162
9 1 3 3 9 9 9 171
9 1 3 3 9 9 9 181
9 1 3 3 9 9 9 212
9 1 3 3 9 9 9 213
9 1 3 3 9 9 9 215
9 1 3 3 9 9 9 229
9 1 3 3 9 9 9 240
9 1 3 3 9 9 9 244
9 1 3 3 9 9 9 275
9 1 3 3 9 9 9 277
9 1 3 3 9 9 9 298
9 1 3 3 9 9 9 300
9 1 3 3 9 9 9 305
9 1 3 3 9 9 9 317
9 1 3 3 9 9 9 347
9 1 3 3 9 9 9 349
9 1 3 3 9 9 9 368
9 1 3 3 9 9 9 388
9 1 3 3 9 9 9 414
9 1 3 3 9 9 9 465
9 1 3 3 9 9 9 467
9 1 3 3 9 9 9 477
9 1 3 3 9 9 9 492
9 1 3 3 9 9 9 496
9 1 3 3 9 9 9 497
9 1 3 3 9 9 9 520
9 1 3 3 9 9 9 522
9 1 3 3 9 9 9 527
9 1 3 3 9 9 9 531
9 1 3 3 9 9 9 537
9 1 3 3 9 9 9 550
9 1 3 3 9 9 9 559
9 1 3 3 9 9 9 560
9 1 3 3 9 9 9 562
9 1 3 3 9 9 9 569
9 1 3 3 9 9 9 570
9 1 3 3 9 9 9 599
9 1 3 3 9 9 9 601
9 1 3 3 9 9 9 620
9 1 3 3 9 9 9 666
9 1 3 3 9 9 9 684
9 1 3 3 9 9 9 687
9 1 3 3 9 9 9 723
9 1 3 3 9 9 9 725
9 1 3 3 9 9 9 727
9 1 3 3 9 9 9 746
9 1 3 3 9 9 9 766
9 1 3 3 9 9 9 789
9 1 3 3 9 9 9 790
9 1 3 3 9 9 9 793
9 1 3 3 9 9 9 800
9 1 3 3 9 9 9 801
9 1 3 3 9 9 9 802
9 1 3 3 9 9 9 803
9 1 3 3 9 9 9 810
9 1 3 3 9 9 9 811
9 1 3 3 9 9 9 812
9 1 3 3 9 9 9 813
9 1 3 3 9 9 9 818
9 1 3 3 9 9 9 825
9 1 3 3 9 9 9 826
9 1 3 3 9 9 9 827
9 1 3 3 9 9 9 828
9 1 3 3 9 9 9 833
9 1 3 3 9 9 9 857
9 1 3 3 9 9 9 902
9 1 3 3 9 9 9 903
9 1 3 3 9 9 9 904
9 1 3 3 9 9 9 905
9 1 3 3 9 9 9 910
9 1 3 3 9 9 9 915
9 1 3 3 9 9 9 921
16 2 8 8 8 16 16 444
16 2 8 8 8 16 16 660
21 7 7 7 21 21 21 456
27 9 9 9 27 27 27 834
28 7 7 14 14 28 28 434
28 7 7 14 14 28 28 460
28 7 7 14 14 28 28 897
28 7 7 14 14 28 28 917
28 7 14 14 14 28 28 913
28 7 14 14 14 28 28 917
28 14 14 14 14 28 28 897
```
