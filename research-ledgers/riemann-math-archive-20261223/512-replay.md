# Transfer 512 exact replay

Each named section is a file. See note for inputs and partition commands.

## cyclic512.py

```python
from itertools import combinations,permutations
from fractions import Fraction as F
from math import comb,gcd
from random import Random
from functools import lru_cache
def C(n,k):return comb(n,k) if n>=k>=0 else 0
def deficit(S,n,b):
 if not S:return 0
 gaps=[(S[(i+1)%len(S)]-s)%n or n for i,s in enumerate(S)]
 return max(0,sum(x>b for x in gaps)-1)
def expected(n,s,b):
 if s<=1:return F(0)
 return F(sum((-1)**j*comb(s,j)*C(n-j*b-1,s-1) for j in range(2,s+1)),comb(n-1,s-1))
checks=0;near=0
for n in range(3,16):
 for b in range(1,n):
  for s in range(1,n+1):
   D=sum(deficit(S,n,b) for S in combinations(range(n),s))
   assert F(D,comb(n,s))==expected(n,s,b)
   if n<=2*b+1:assert D==0
   checks+=1
 for b in (max(1,(n-3)//2),max(1,(n-2)//2)):
  if n==2*b+2:
   Y={tuple(sorted((j,(j+b+1)%n))) for j in range(n)}
  elif n==2*b+3:
   d=b+1;Y={tuple(sorted((j,(j+d)%n))) for j in range(n)}
   Y|={tuple(sorted((j,(j+d)%n,(j+2*d)%n))) for j in range(n)}
  else:continue
  assert all(gcd(b+1,n)==1 for _ in [0]) if n%2 else True
  for s in range(n+1):
   for S in combinations(range(n),s):assert deficit(S,n,b)==int(S in Y);near+=1
print('random-order loss equalities',checks,'near-half named atoms',near)
# Minimum matching DP, exact on arbitrary nonnegative pair weights.
def matching(P):
 n=len(P)
 @lru_cache(None)
 def go(mask):
  if not mask:return 0
  i=(mask&-mask).bit_length()-1;t=mask^(1<<i)
  return min(P[i][j]+go(t^(1<<j)) for j in range(n) if t>>j&1)
 return go((1<<n)-1)
# Minimum cyclic second-order Hamilton DP. Fix start 0, choose its first successor.
def cycle(P,T):
 n=len(P);best=10**100
 for first in range(1,n):
  @lru_cache(None)
  def go(mask,i,j):
   if mask==(1<<n)-1:return P[j][0]+T[i,j,0]+T[j,0,first]
   return min(P[j][k]+T[i,j,k]+go(mask|1<<k,j,k) for k in range(1,n) if not mask>>k&1)
  best=min(best,P[0][first]+go(1|1<<first,0,first))
 return best
rng=Random(512);optim=0
for n in (4,6,8,5,7,9):
 b=(n-2)//2 if n%2==0 else (n-3)//2
 for _ in range(12 if n<9 else 3):
  W={s:rng.randrange(100) for k in [2,3] for s in combinations(range(n),k)}
  P=[[W[tuple(sorted((i,j)))] if i!=j else 0 for j in range(n)] for i in range(n)]
  T={(i,j,k):W[tuple(sorted((i,j,k)))] for i,j,k in permutations(range(n),3)}
  d=b+1
  if n%2==0:
   def cost(p):return sum(P[p[j]][p[j+d]] for j in range(d))
   goal=matching(P)
  else:
   def cost(p):return sum(P[p[j]][p[(j+d)%n]]+T[p[j],p[(j+d)%n],p[(j+2*d)%n]] for j in range(n))
   goal=cycle(P,T)
  assert goal==min(cost((0,)+p) for p in permutations(range(1,n)))
  optim+=1
print('exact matching/cyclic DP optimizations',optim)
```

## adaptive512.py

```python
from functools import lru_cache
from collections import Counter
from math import ceil
def solver(Q,L,K,boolean=False):
 F=L-K+1;S=L+K-1
 arr=[]
 for j in range(Q):
  d={}
  for a in range(Q):
   v=sum((x-a)%Q<L for x in range(j,j+K))
   if boolean:v=int(v==K)
   d[v]=d.get(v,0)|(1<<a)
  arr.append(tuple(d.values()))
 good=[sum(1<<a for a in range(Q) if (j-a)%Q<F) for j in range(Q)]
 @lru_cache(None)
 def go(M):
  if any(M&~G==0 for G in good):return 0
  best=Q
  for V in arr:
   children=[M&v for v in V if M&v]
   if len(children)<2:continue
   cost=1
   for c in sorted(children,key=int.bit_count,reverse=True):
    cost=max(cost,1+go(c))
    if cost>=best:break
   best=min(best,cost)
  return best
 return go((1<<Q)-1)
stats=Counter();examples={}
for Q in range(3,15):
 for K in range(1,Q):
  for L in range(K,Q):
   if L+K>Q+1:continue
   F=L-K+1;S=L+K-1;lo=ceil((Q-F)/S)
   z=solver(Q,L,K);b=solver(Q,L,K,True)
   assert lo<=z<=lo+1 and b==ceil((Q-F)/F)
   stats['cases']+=1;stats['lower']+=z==lo;stats['plusone']+=z==lo+1;stats['gain']+=z<b
   if z==lo+1 and 'plus' not in examples:examples['plus']=(Q,L,K,z,b,lo)
   if z<b and 'gain' not in examples:examples['gain']=(Q,L,K,z,b,lo)
print(stats,examples)
for Q,L,K in [(24,12,12),(31,15,15),(25,8,8),(32,9,9)]:
 z=solver(Q,L,K);F=L-K+1;S=L+K-1
 print((Q,L,K),'count',z, 'boolean',ceil((Q-F)/F),'lower',ceil((Q-F)/S))
```

## erosion512.py

```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from random import Random
def gaplines(V):
 Z=sorted({F(k,v) for v in V for k in range(v+1)})
 for a,b in zip(Z,Z[1:]):
  t=(a+b)/2
  L=[(F((t*v).__floor__(),v),F(1,v),v) for v in V]
  R=[(F((t*v).__floor__()+1,v),-F(1,v),v) for v in V]
  d=min((r-l)/(s-u) for l,s,_ in L for r,u,_ in R)
  yield L,R,d
def widths(lines,h):
 return sorted([min(a+s*h for a,s,_ in R)-max(a+s*h for a,s,_ in L) for L,R,d in lines if h<d])
def terminal(V):
 G=list(gaplines(V));M=max(d for L,R,d in G);S=[]
 for L,R,d in G:
  if d!=M:continue
  p=max(a+s*M for a,s,_ in L);q=min(a+s*M for a,s,_ in R);assert p==q
  i=max(v for a,s,v in L if a+s*M==p);j=max(v for a,s,v in R if a+s*M==q)
  S.append(F(1,i)+F(1,j))
 return M,sorted(S)
for V in [list(range(1,14)),list(range(1,12))+[13,24]]:
 M,S=terminal(V);print(V,M,Counter(S),'sum',sum(S),'squares',sum(x*x for x in S))
# finite erosion curve reconstruction exact at every grid component length;
# terminal h strip uses width = slope*(M-h) on each terminal component.
rng=Random(512);checks=0
for _ in range(200):
 V=sorted(rng.sample(range(1,45),rng.randint(2,8)));G=list(gaplines(V));M,S=terminal(V);ep=F(1,4*max(V)**2)
 W=widths(G,M-ep)
 assert W==sorted(x*ep for x in S)
 for h in [M-ep,F(1,14),F(1,9),F(1,25),M]:
  A=widths(G,h)
  B=Counter(A)
  def E(l):return sum(max(F(0),w-l) for w in A)
  for w,k in B.items():
   eps=min([w]+[abs(w-v) for v in B if v!=w])/2
   assert (E(w+eps)+E(w-eps)-2*E(w))/eps==k
   checks+=1
print('terminal/erosion recovery',checks)
G=[list(gaplines(V)) for V in [list(range(1,14)),list(range(1,12))+[13,24]]]
E={F(0)}
for G1 in G:
 for L,R,d in G1:
  E.add(d)
  for Z in [L,R]:
   for (a,s,_),(b,t,_) in combinations(Z,2):
    if s!=t:
     h=(b-a)/(s-t)
     if 0<h<d:E.add(h)
def lines(G,h):
 O=[]
 for L,R,d in G:
  if h>=d:continue
  a,s,_=max(L,key=lambda x:x[0]+x[1]*h);b,t,_=min(R,key=lambda x:x[0]+x[1]*h)
  O.append((b-a,t-s))
 return Counter(O)
E=sorted(E);div_width=[];div_mass=[]
for a,b in zip(E,E[1:]):
 h=(a+b)/2;X,Y=[lines(g,h) for g in G]
 if X!=Y:div_width.append((a,b,X,Y))
 if tuple(sum(v[i]*k for v,k in X.items()) for i in [0,1])!=tuple(sum(v[i]*k for v,k in Y.items()) for i in [0,1]):div_mass.append((a,b))
a,b,X,Y=div_width[-1]
print('last width divergence',a,b,'last mass divergence',div_mass[-1], 'same interval',b,E[-1])
print('only AP',X-Y,'only GW',Y-X)
```

## third512.cc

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
int main(int argc,char**argv){
 setup();map<array<int,7>,Vec>P;{ifstream in("high-all.out");string l;while(getline(in,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))P[K].push_back(stoi(z));}}
 struct R{array<int,7>K;int i,U;array<int,7>w;A6 cap;};vector<vector<R>>rows(924);
 ifstream in("group-low510.out");R r;while(in>>r.K[0]){for(int j=1;j<7;j++)in>>r.K[j];in>>r.i>>r.U;for(int&w:r.w)in>>w;for(int&v:r.cap)in>>v;rows[r.i].push_back(r);}
 int L=argc>1?atoi(argv[1]):0,H=argc>2?atoi(argv[2]):924;
 ofstream out("third512-"+to_string(L)+".out");
 long long roots=0,closed=0,br=0,checks=0,fail=0,gates=0,br2=0,fail2=0,cfail=0,gates3=0,br3=0,fail3=0,cond2=0;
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
       if(check2(D,R2,TT,m,u,m2,v,checks)){fail2++;continue;}
       BC C2;C2.C=move(D);auto g3=gate(C2,R2,TT,m,u,checks,m2,v);
       if(g3.B==0){fail2++;continue;}
       if(g3.B>BMAX){ok=false;break;}
       gates3++;bool ok3=true;Vec ind2=ind;ind2.erase(ind2.begin()+s);
       for(int q=0;q<(int)R2.size()&&ok3;q++){
        if(q&&R2[q]==R2[q-1])continue;bool w3=false;
        for(int j=q;j<(int)R2.size()&&R2[j]==R2[q];j++)if(g3.t.w[j])w3=true;
        if(!w3)continue;int m3=R2[q];auto T3=tests2(M,P.at(r.K),f,ind[s],ind2[q]);Vec R3=R2;R3.erase(R3.begin()+q);
        if(T3.empty()){ok3=false;break;}
        for(int w=m3==1?13:1;w<=g3.cap[q];w++)if(gcd(w,m3)==1&&(m!=m3||u!=w)&&(m2!=m3||v!=w)){
         br3++;auto D3=cut(C2.C[0],m3,w);
         if(check2(D3,R3,T3,m,u,m2,v,checks)){fail3++;}else{ok3=false;break;}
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
 cerr<<"roots "<<roots<<" closed "<<closed<<" firstbranches "<<br<<" firstreject "<<fail<<" gates "<<gates<<" secondbranches "<<br2<<" secondreject "<<fail2<<" conditionalfirstreject "<<cfail<<" thirdgates "<<gates3<<" thirdbranches "<<br3<<" thirdreject "<<fail3<<" conditionalsecondreject "<<cond2<<" checks "<<checks<<'\n';
}
```

## third256.cc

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
const int S=256,BMAX=256;
vector<S7> suffix(const Card&C,int m,int f1,int u1,int f2=-1,int u2=-1,int f3=-1,int u3=-1){
 int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25);
 long long den=(long long)Q*(S+1);
 int tail=min<long long>(C.len,divceil((long long)f*C.len*(S+1)+(long long)C.v.size()*f*(Q-f),den));
 vector<S7> vals(S+1);S7 top{};for(int i=1;i<=6;i++)top[i]=tail;vals[S]=top;
 for(int u=S;u>0;u--){
  if(u>=(m==1?13:1)&&gcd(u,m)==1&&(m!=f1||u!=u1)&&(m!=f2||u!=u2)&&(m!=f3||u!=u3)){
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
bool check2(const vector<Card>&C,Vec R,vector<TT>&T,int m1,int u1,int m2,int u2,long long&checks,int m3=-1,int u3=-1){
 if(C.empty()||T.empty())return false;
 for(auto&a:C){
  map<int,Sum>Z;
  for(int m:R)if(!Z.count(m)){auto s=suffix(a,m,m1,u1,m2,u2,m3,u3)[0];Z[m]=s;}
  for(auto&t:T){int up=0;for(int p=0;p<(int)R.size();){int q=p+1;while(q<(int)R.size()&&R[q]==R[p])q++;auto&z=Z[R[p]];for(int h=p;h<q;h++)up+=t.w[h]*z[h-p+1];p=q;}checks++;if(up<t.tau*a.len)return true;}
 }
 return false;
}
int main(int argc,char**argv){
 setup();map<array<int,7>,Vec>P;{ifstream in("high-all.out");string l;while(getline(in,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))P[K].push_back(stoi(z));}}
 struct R{array<int,7>K;int i,U;array<int,7>w;A6 cap;};vector<vector<R>>rows(924);
 ifstream in("group-low510.out");R r;while(in>>r.K[0]){for(int j=1;j<7;j++)in>>r.K[j];in>>r.i>>r.U;for(int&w:r.w)in>>w;for(int&v:r.cap)in>>v;rows[r.i].push_back(r);}
 int L=argc>1?atoi(argv[1]):0,H=argc>2?atoi(argv[2]):924;
 ofstream out("third256-"+to_string(L)+".out");
 long long roots=0,closed=0,br=0,checks=0,fail=0,gates=0,br2=0,fail2=0,cfail=0,gates3=0,br3=0,fail3=0,cond2=0;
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
       if(check2(D,R2,TT,m,u,m2,v,checks)){fail2++;continue;}
       BC C2;C2.C=move(D);auto g3=gate(C2,R2,TT,m,u,checks,m2,v);
       if(g3.B==0){fail2++;continue;}
       if(g3.B>BMAX){ok=false;break;}
       gates3++;bool ok3=true;Vec ind2=ind;ind2.erase(ind2.begin()+s);
       for(int q=0;q<(int)R2.size()&&ok3;q++){
        if(q&&R2[q]==R2[q-1])continue;bool w3=false;
        for(int j=q;j<(int)R2.size()&&R2[j]==R2[q];j++)if(g3.t.w[j])w3=true;
        if(!w3)continue;int m3=R2[q];auto T3=tests2(M,P.at(r.K),f,ind[s],ind2[q]);Vec R3=R2;R3.erase(R3.begin()+q);
        if(T3.empty()){ok3=false;break;}
        for(int w=m3==1?13:1;w<=g3.cap[q];w++)if(gcd(w,m3)==1&&(m!=m3||u!=w)&&(m2!=m3||v!=w)){
         br3++;auto D3=cut(C2.C[0],m3,w);
         if(check2(D3,R3,T3,m,u,m2,v,checks,m3,w)){fail3++;}else{ok3=false;break;}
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
 cerr<<"roots "<<roots<<" closed "<<closed<<" firstbranches "<<br<<" firstreject "<<fail<<" gates "<<gates<<" secondbranches "<<br2<<" secondreject "<<fail2<<" conditionalfirstreject "<<cfail<<" thirdgates "<<gates3<<" thirdbranches "<<br3<<" thirdreject "<<fail3<<" conditionalsecondreject "<<cond2<<" checks "<<checks<<'\n';
}
```

## closed512.txt

```text
4 1 1 1 2 4 4 1
4 1 1 1 2 4 4 34
4 1 1 1 2 4 4 41
4 1 1 1 2 4 4 65
4 1 1 1 2 4 4 77
4 1 1 1 2 4 4 78
4 1 1 1 2 4 4 82
4 1 1 1 2 4 4 83
4 1 1 1 2 4 4 86
4 1 1 1 2 4 4 91
4 1 1 1 2 4 4 111
4 1 1 1 2 4 4 114
4 1 1 1 2 4 4 117
4 1 1 1 2 4 4 124
4 1 1 1 2 4 4 127
4 1 1 1 2 4 4 134
4 1 1 1 2 4 4 136
4 1 1 1 2 4 4 139
4 1 1 1 2 4 4 140
4 1 1 1 2 4 4 141
4 1 1 1 2 4 4 146
4 1 1 1 2 4 4 147
4 1 1 1 2 4 4 150
4 1 1 1 2 4 4 155
4 1 1 1 2 4 4 157
4 1 1 1 2 4 4 158
4 1 1 1 2 4 4 160
4 1 1 1 2 4 4 161
4 1 1 1 2 4 4 164
4 1 1 1 2 4 4 166
4 1 1 1 2 4 4 170
4 1 1 1 2 4 4 176
4 1 1 1 2 4 4 185
4 1 1 1 2 4 4 188
4 1 1 1 2 4 4 191
4 1 1 1 2 4 4 195
4 1 1 1 2 4 4 196
4 1 1 1 2 4 4 198
4 1 1 1 2 4 4 199
4 1 1 1 2 4 4 201
4 1 1 1 2 4 4 204
4 1 1 1 2 4 4 205
4 1 1 1 2 4 4 206
4 1 1 1 2 4 4 208
4 1 1 1 2 4 4 209
4 1 1 1 2 4 4 212
4 1 1 1 2 4 4 216
4 1 1 1 2 4 4 217
4 1 1 1 2 4 4 219
4 1 1 1 2 4 4 223
4 1 1 1 2 4 4 226
4 1 1 1 2 4 4 227
4 1 1 1 2 4 4 240
4 1 1 1 2 4 4 243
4 1 1 1 2 4 4 247
4 1 1 1 2 4 4 248
4 1 1 1 2 4 4 250
4 1 1 1 2 4 4 251
4 1 1 1 2 4 4 253
4 1 1 1 2 4 4 258
4 1 1 1 2 4 4 259
4 1 1 1 2 4 4 260
4 1 1 1 2 4 4 262
4 1 1 1 2 4 4 263
4 1 1 1 2 4 4 264
4 1 1 1 2 4 4 265
4 1 1 1 2 4 4 266
4 1 1 1 2 4 4 269
4 1 1 1 2 4 4 271
4 1 1 1 2 4 4 273
4 1 1 1 2 4 4 276
4 1 1 1 2 4 4 277
4 1 1 1 2 4 4 281
4 1 1 1 2 4 4 282
4 1 1 1 2 4 4 283
4 1 1 1 2 4 4 287
4 1 1 1 2 4 4 290
4 1 1 1 2 4 4 292
4 1 1 1 2 4 4 293
4 1 1 1 2 4 4 294
4 1 1 1 2 4 4 296
4 1 1 1 2 4 4 299
4 1 1 1 2 4 4 301
4 1 1 1 2 4 4 302
4 1 1 1 2 4 4 307
4 1 1 1 2 4 4 313
4 1 1 1 2 4 4 314
4 1 1 1 2 4 4 317
4 1 1 1 2 4 4 318
4 1 1 1 2 4 4 319
4 1 1 1 2 4 4 321
4 1 1 1 2 4 4 322
4 1 1 1 2 4 4 323
4 1 1 1 2 4 4 324
4 1 1 1 2 4 4 325
4 1 1 1 2 4 4 328
4 1 1 1 2 4 4 329
4 1 1 1 2 4 4 331
4 1 1 1 2 4 4 332
4 1 1 1 2 4 4 333
4 1 1 1 2 4 4 334
4 1 1 1 2 4 4 335
4 1 1 1 2 4 4 336
4 1 1 1 2 4 4 337
4 1 1 1 2 4 4 339
4 1 1 1 2 4 4 341
4 1 1 1 2 4 4 343
4 1 1 1 2 4 4 345
4 1 1 1 2 4 4 346
4 1 1 1 2 4 4 348
4 1 1 1 2 4 4 351
4 1 1 1 2 4 4 353
4 1 1 1 2 4 4 354
4 1 1 1 2 4 4 355
4 1 1 1 2 4 4 356
4 1 1 1 2 4 4 357
4 1 1 1 2 4 4 358
4 1 1 1 2 4 4 360
4 1 1 1 2 4 4 362
4 1 1 1 2 4 4 363
4 1 1 1 2 4 4 367
4 1 1 1 2 4 4 369
4 1 1 1 2 4 4 372
4 1 1 1 2 4 4 375
4 1 1 1 2 4 4 378
4 1 1 1 2 4 4 381
4 1 1 1 2 4 4 384
4 1 1 1 2 4 4 387
4 1 1 1 2 4 4 391
4 1 1 1 2 4 4 394
4 1 1 1 2 4 4 395
4 1 1 1 2 4 4 397
4 1 1 1 2 4 4 400
4 1 1 1 2 4 4 401
4 1 1 1 2 4 4 402
4 1 1 1 2 4 4 404
4 1 1 1 2 4 4 405
4 1 1 1 2 4 4 406
4 1 1 1 2 4 4 407
4 1 1 1 2 4 4 411
4 1 1 1 2 4 4 413
4 1 1 1 2 4 4 415
4 1 1 1 2 4 4 417
4 1 1 1 2 4 4 419
4 1 1 1 2 4 4 422
4 1 1 1 2 4 4 424
4 1 1 1 2 4 4 427
4 1 1 1 2 4 4 429
4 1 1 1 2 4 4 431
4 1 1 1 2 4 4 434
4 1 1 1 2 4 4 435
4 1 1 1 2 4 4 436
4 1 1 1 2 4 4 438
4 1 1 1 2 4 4 439
4 1 1 1 2 4 4 440
4 1 1 1 2 4 4 441
4 1 1 1 2 4 4 442
4 1 1 1 2 4 4 444
4 1 1 1 2 4 4 447
4 1 1 1 2 4 4 451
4 1 1 1 2 4 4 452
4 1 1 1 2 4 4 454
4 1 1 1 2 4 4 455
4 1 1 1 2 4 4 456
4 1 1 1 2 4 4 457
4 1 1 1 2 4 4 458
4 1 1 1 2 4 4 459
4 1 1 1 2 4 4 460
4 1 1 1 2 4 4 461
4 1 1 1 2 4 4 471
4 1 1 1 2 4 4 475
4 1 1 1 2 4 4 478
4 1 1 1 2 4 4 499
4 1 1 1 2 4 4 506
4 1 1 1 2 4 4 511
4 1 1 1 2 4 4 512
4 1 1 1 2 4 4 514
4 1 1 1 2 4 4 517
4 1 1 1 2 4 4 528
4 1 1 1 2 4 4 534
4 1 1 1 2 4 4 535
4 1 1 1 2 4 4 536
4 1 1 1 2 4 4 538
4 1 1 1 2 4 4 542
4 1 1 1 2 4 4 544
4 1 1 1 2 4 4 545
4 1 1 1 2 4 4 546
4 1 1 1 2 4 4 548
4 1 1 1 2 4 4 551
4 1 1 1 2 4 4 554
4 1 1 1 2 4 4 565
4 1 1 1 2 4 4 566
4 1 1 1 2 4 4 567
4 1 1 1 2 4 4 570
4 1 1 1 2 4 4 571
4 1 1 1 2 4 4 576
4 1 1 1 2 4 4 577
4 1 1 1 2 4 4 580
4 1 1 1 2 4 4 581
4 1 1 1 2 4 4 583
4 1 1 1 2 4 4 584
4 1 1 1 2 4 4 585
4 1 1 1 2 4 4 586
4 1 1 1 2 4 4 587
4 1 1 1 2 4 4 589
4 1 1 1 2 4 4 591
4 1 1 1 2 4 4 598
4 1 1 1 2 4 4 621
4 1 1 1 2 4 4 624
4 1 1 1 2 4 4 633
4 1 1 1 2 4 4 637
4 1 1 1 2 4 4 639
4 1 1 1 2 4 4 640
4 1 1 1 2 4 4 642
4 1 1 1 2 4 4 649
4 1 1 1 2 4 4 654
4 1 1 1 2 4 4 657
4 1 1 1 2 4 4 658
4 1 1 1 2 4 4 660
4 1 1 1 2 4 4 663
4 1 1 1 2 4 4 669
4 1 1 1 2 4 4 672
4 1 1 1 2 4 4 674
4 1 1 1 2 4 4 676
4 1 1 1 2 4 4 679
4 1 1 1 2 4 4 680
4 1 1 1 2 4 4 686
4 1 1 1 2 4 4 688
4 1 1 1 2 4 4 689
4 1 1 1 2 4 4 690
4 1 1 1 2 4 4 692
4 1 1 1 2 4 4 693
4 1 1 1 2 4 4 697
4 1 1 1 2 4 4 699
4 1 1 1 2 4 4 703
4 1 1 1 2 4 4 704
4 1 1 1 2 4 4 706
4 1 1 1 2 4 4 707
4 1 1 1 2 4 4 708
4 1 1 1 2 4 4 712
4 1 1 1 2 4 4 713
4 1 1 1 2 4 4 731
4 1 1 1 2 4 4 747
4 1 1 1 2 4 4 782
4 1 1 1 2 4 4 783
4 1 1 1 2 4 4 799
4 1 1 1 2 4 4 802
4 1 1 1 2 4 4 803
4 1 1 1 2 4 4 809
4 1 1 1 2 4 4 816
4 1 1 1 2 4 4 831
4 1 1 1 2 4 4 832
4 1 1 1 2 4 4 833
4 1 1 1 2 4 4 839
4 1 1 4 4 4 4 11
4 1 2 4 4 4 4 489
4 1 2 4 4 4 4 854
4 2 2 4 4 4 4 808
6 1 2 3 3 3 6 356
6 1 2 3 3 6 6 204
6 1 2 3 3 6 6 253
6 1 2 3 3 6 6 434
6 1 2 3 3 6 6 460
6 1 2 3 3 6 6 461
6 1 2 3 3 6 6 587
6 1 3 3 3 6 6 163
6 1 3 3 3 6 6 207
6 1 3 3 3 6 6 265
6 1 3 3 3 6 6 286
6 1 3 3 3 6 6 291
6 1 3 3 3 6 6 298
6 1 3 3 3 6 6 309
6 1 3 3 3 6 6 314
6 1 3 3 3 6 6 322
6 1 3 3 3 6 6 329
6 1 3 3 3 6 6 333
6 1 3 3 3 6 6 338
6 1 3 3 3 6 6 358
6 1 3 3 3 6 6 368
6 1 3 3 3 6 6 390
6 1 3 3 3 6 6 397
6 1 3 3 3 6 6 417
6 1 3 3 3 6 6 436
6 1 3 3 3 6 6 438
6 1 3 3 3 6 6 440
6 1 3 3 3 6 6 453
6 1 3 3 3 6 6 454
6 1 3 3 3 6 6 458
6 1 3 3 3 6 6 472
6 1 3 3 3 6 6 502
6 1 3 3 3 6 6 563
6 1 3 3 3 6 6 573
6 1 3 3 3 6 6 579
6 1 3 3 3 6 6 585
6 1 3 3 3 6 6 649
6 1 3 3 3 6 6 653
6 1 3 3 3 6 6 678
6 1 3 3 3 6 6 679
6 1 3 3 3 6 6 692
6 1 3 3 3 6 6 703
6 1 3 3 3 6 6 763
6 1 3 3 3 6 6 819
6 1 3 3 3 6 6 829
6 1 3 3 3 6 6 838
6 1 3 3 3 6 6 891
6 1 3 3 3 6 6 895
6 1 3 3 3 6 6 913
6 1 3 3 3 6 6 914
6 2 2 3 3 3 6 204
6 2 2 3 3 3 6 400
6 2 2 3 3 3 6 456
6 2 2 3 3 3 6 460
6 2 2 3 3 6 6 460
7 7 7 7 7 7 7 164
8 1 2 2 4 8 8 140
8 1 2 2 4 8 8 281
8 1 2 2 4 8 8 408
8 1 2 2 4 8 8 427
8 1 2 2 4 8 8 444
8 1 2 2 4 8 8 456
8 1 4 8 8 8 8 660
8 2 2 2 4 8 8 786
8 2 4 8 8 8 8 415
8 2 4 8 8 8 8 435
8 2 4 8 8 8 8 812
8 2 4 8 8 8 8 897
8 2 4 8 8 8 8 904
8 2 4 8 8 8 8 913
8 2 4 8 8 8 8 915
8 2 4 8 8 8 8 917
8 2 4 8 8 8 8 921
8 2 4 8 8 8 8 923
9 1 3 3 9 9 9 87
9 1 3 3 9 9 9 114
9 1 3 3 9 9 9 137
9 1 3 3 9 9 9 152
9 1 3 3 9 9 9 182
9 1 3 3 9 9 9 263
9 1 3 3 9 9 9 278
9 1 3 3 9 9 9 297
9 1 3 3 9 9 9 413
9 1 3 3 9 9 9 448
9 1 3 3 9 9 9 579
9 1 3 3 9 9 9 838
14 7 7 7 7 14 14 686
14 7 7 7 7 14 14 712
14 7 7 7 7 14 14 868
14 7 7 7 7 14 14 881
14 7 7 7 7 14 14 894
14 7 7 14 14 14 14 923
21 7 7 7 21 21 21 164
21 7 7 7 21 21 21 290
21 7 7 7 21 21 21 339
21 7 7 7 21 21 21 356
21 7 7 7 21 21 21 360
21 7 7 7 21 21 21 397
21 7 7 7 21 21 21 408
21 7 7 7 21 21 21 415
21 7 7 7 21 21 21 427
21 7 7 7 21 21 21 431
21 7 7 7 21 21 21 435
28 7 7 14 14 28 28 686
28 7 7 14 14 28 28 712
28 7 7 14 14 28 28 845
28 7 7 14 14 28 28 868
```
