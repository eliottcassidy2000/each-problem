# Transfer 517 replay

Dependencies: 516 bank as final509.out, deep509.cc (510), high-all.out/facets508.out (508), tail-low514.cc (514). Recompute first-owner tail gate over six [0,154),... partitions and concatenate into group-low510.out. Compile joint517.cc with g++ -O3 -std=c++17 and run the same partitions; all closed roots independently have finite sufficient exclusions. The referee replaces main by the verification main.

## independence517.py

```python
from math import gcd
from itertools import combinations,product
from functools import reduce
from random import Random
R=Random(517)
def obstruction(v,q,S):
    G=reduce(gcd,(v[i]*q[i] for i in S))
    P={0}
    for i in S:
        P={(x+v[i]*r)%G for x in P for r in range(1,q[i])}
    return 0 in P
def independent(v,q):
    for n in range(2,len(v)+1):
        for S in combinations(range(len(v)),n):
            if obstruction(v,q,S):return False
    return True
def pair(v,q,i,j):
    g=gcd(v[i],v[j])
    return (v[j]//g)%q[i]==0 or (v[i]//g)%q[j]==0
n=0
for _ in range(3000):
    k=R.randint(2,5);v=R.sample(range(1,50),k);q=[R.randint(2,8) for _ in v]
    for i,j in combinations(range(k),2):
        assert pair(v,q,i,j)==(not obstruction(v,q,[i,j]));n+=1
    if _<500:
        for d in range(2,k+1):
            for S in combinations(range(k),d):
                G=reduce(gcd,(v[i]*q[i] for i in S))
                direct=any(sum(v[i]*r for i,r in zip(S,rr))%G==0 for rr in product(*(range(1,q[i]) for i in S)))
                assert direct==obstruction(v,q,S)
print('pair remainder vs resonance DP',n,'and 500 full direct residue banks')
for _ in range(5000):
    k=R.randint(2,6);v=R.sample(range(1,250),k);q=[R.randint(2,8)]*k
    pw=all(pair(v,q,i,j) for i,j in combinations(range(k),2))
    assert pw==independent(v,q)
print('5000 equal-duty pair/all-order comparisons')
# Nonvacuous constructed chains, arbitrary integer q.
for _ in range(200):
    q=R.randint(2,9);k=R.randint(2,6);v=[q**i*R.choice([x for x in range(1,12) if gcd(q,x)==1]) for i in range(k)]
    assert independent(v,[q]*k)
print('200 pairwise phase-independent valuation chains')
def pseudoforest(k,E):
    adj=[set() for _ in range(k)]
    for i,j in E:adj[i].add(j);adj[j].add(i)
    seen=set()
    for i in range(k):
        if i in seen:continue
        S={i};todo=[i];seen.add(i)
        for j in todo:
            for v in adj[j]-seen:seen.add(v);S.add(v);todo.append(v)
        if sum(len(adj[j]) for j in S)>2*len(S):return False
    return True
def orient(k,E):
    def rec(j,out):
        if j==len(E):return out[:]
        a,b=E[j]
        for x,y in [(a,b),(b,a)]:
            if out[x]<0:
                out[x]=y;z=rec(j+1,out)
                if z is not None:return z
                out[x]=-1
        return None
    return rec(0,[-1]*k)
counts=[]
for k in range(1,6):
    V=[2,3,5,7,11][:k];Es=list(combinations(range(k),2));N=0
    for mask in range(1<<len(Es)):
        E=[x for j,x in enumerate(Es) if mask>>j&1]
        t=orient(k,E);assert (t is not None)==pseudoforest(k,E)
        if t is not None:
            N+=1;q=[V[j] if j>=0 else 13 for j in t]
            assert [x for x in Es if pair(V,q,*x)]==E
    counts.append(N)
print('all labelled pseudoforest counts through 5',counts)
N=0
for a in range(2,15):
 for b in range(a+1,20):
  for c in range(b+1,25):
   if gcd(a,b)!=1 or gcd(a,c)!=1 or gcd(b,c)!=1:continue
   for qa,qb,qc in product([d for d in range(2,b+1) if b%d==0],[d for d in range(2,c+1) if c%d==0],[d for d in range(2,a+1) if a%d==0]):
    v=[a,b,c];q=[qa,qb,qc];k=[b+c,c-a,-a-b]
    assert sum(x*y for x,y in zip(v,k))==0 and all(x%d for x,d in zip(k,q))
    assert all(pair(v,q,i,j) for i,j in combinations(range(3),2)) and obstruction(v,q,[0,1,2]);N+=1
print('explicit triple resonance tests',N)
def strict(v,q):
    n=len(v);A=[[i!=j and (v[j]//gcd(v[i],v[j]))%q[i]==0 for j in range(n)] for i in range(n)]
    if any(not(A[i][j] or A[j][i]) for i,j in combinations(range(n),2)):return False
    E=[[j for j in range(n) if A[i][j] and not A[j][i]] for i in range(n)]
    S=set(range(n))
    while S:
        src=next((i for i in S if all(i not in E[j] for j in S)),None)
        if src is None:return False
        S.remove(src)
    return True
for _ in range(12000):
    k=R.randint(2,6);v=R.sample(range(1,100),k);q=[R.randint(2,8) for _ in v]
    assert strict(v,q)==independent(v,q)
print('12000 strict-digraph vs finite resonance banks')
primes=[2,3,5,7,11,13,17,19,23,29,31,37]
from math import prod
for k in range(3,8):
    # all distinct pairs bidirectional except the strict directed k-cycle.
    A=[[i!=j and i!=(j+1)%k for j in range(k)] for i in range(k)]
    q=primes[:k];v=[prod(q[i] for i in range(k) if A[i][j]) for j in range(k)]
    assert len(set(v))==k
    assert not independent(v,q) and not strict(v,q)
    for i in range(k):
        assert independent(v[:i]+v[i+1:],q[:i]+q[i+1:])
    print('minimal full-arity obstruction',k,v,q)
# Every labelled tournament is realized by a phase-independence complex.
for k in range(2,5):
    E=list(combinations(range(k),2));q=primes[:k];N=0
    for mask in range(1<<len(E)):
        A=[[False]*k for _ in range(k)]
        for j,(a,b) in enumerate(E):
            if mask>>j&1:A[a][b]=True
            else:A[b][a]=True
        v=[primes[k+j]*prod(q[i] for i in range(k) if A[i][j]) for j in range(k)]
        for d in range(2,k+1):
            for S in combinations(range(k),d):
                trans=all(not(A[i][j] and A[j][h] and A[h][i]) for i,j,h in product(S,repeat=3))
                assert independent([v[i] for i in S],[q[i] for i in S])==trans
                N+=1
    print('named tournament face comparisons',k,N)
from fractions import Fraction as F
def sweep(v,q,p):
    E={F(0),F(1)}
    for a,d,u in zip(v,q,p):
        for k in range(a):
            E.add(((k+u)/a)%1);E.add(((k+u+F(1,d))/a)%1)
    E=sorted(E)
    return sum(b-a for a,b in zip(E,E[1:]) if all((s*(a+b)/2-u)%1<F(1,d) for s,d,u in zip(v,q,p)))
# Ascending prime cycle has sharp full-arity interval [0,p_min/L].
for k in range(3,6):
    q=primes[:k];L=prod(q);v=[L//(q[i]*q[(i+1)%k]) for i in range(k)]
    p=[F(0)]*k;assert sweep(v,q,p)==F(q[0],L)
    p[0]=F(1,q[1]);assert sweep(v,q,p)==0
    print('minimal-cycle sharp phase endpoints',k,F(q[0],L))
```

## joint517.cc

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
vector<TT> tests2(A6 M,const Vec&P,int a,int b=-1,int c=-1,int d=-1){
 Vec R;for(int j=0;j<6;j++)if(j!=a&&j!=b&&j!=c&&j!=d)R.push_back(M[j]);
 Vec F;for(int p:P)if(!(p>>a&1)&&(b<0||!(p>>b&1))&&(c<0||!(p>>c&1))&&(d<0||!(p>>d&1))){int y=0,k=0;for(int j=0;j<6;j++)if(j!=a&&j!=b&&j!=c&&j!=d){y|=((p>>j)&1)<<k;k++;}F.push_back(y);}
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
 vector<S7> vals(S+1);S7 top{};for(int i=1;i<=6;i++)top[i]=tail;
 int d=Q;for(auto[a,b]:C.v)d=gcd(d,gcd(a,b));int period=Q/d;
 if(period<=128){int mean=divceil((long long)f*C.len,Q);for(int i=1;i<=6;i++)top[i]=mean;
   auto psi=[&](long long v){int r=v%Q;return (long long)Q*min(r,f)-(long long)f*r;};
   auto ins=[&](int v){for(int i=1;i<=6;i++)if(v>top[i]){for(int k=6;k>i;k--)top[k]=top[k-1];top[i]=v;break;}};
   for(int r=0;r<period;r++)if(gcd(r,gcd(period,m))==1){long long D=0;for(auto[a,b]:C.v)D+=psi((long long)r*b+sh)-psi((long long)r*a+sh);if(D<=0)continue;
    int u=S+1+((r-(S+1))%period+period)%period;
    for(int k=0;k<6;k++){while(gcd(u,m)!=1)u+=period;int v=divceil((long long)f*C.len*u+D,(long long)Q*u);if(v<=top[6])break;ins(v);u+=period;}
   }
 }
 vals[S]=top;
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
long long parityReject=0,countReject=0;
int cover(int c,ULL U,const Vec&R,int flags){
 vector<JGroup>G;
 for(int j=0;j<(int)R.size();j++){int m=R[j],k=4*m/25+(flags>>j&1);auto it=find_if(G.begin(),G.end(),[&](auto&g){return g.m==m&&g.k==k;});if(it==G.end()){
  JGroup a{m,k,1,{}};for(auto v:masks(c,m,k))if(v&U)a.V.push_back(v&U);sort(a.V.begin(),a.V.end());a.V.erase(unique(a.V.begin(),a.V.end()),a.V.end());G.push_back(move(a));
 }else it->n++;}
 // Quotient parity max-plus filter. All actual covers obey the excess inequality.
 for(int d:{2,3,5})if(c%d==0){
  int D=1<<d;vector<int>dp(D,-10000);dp[0]=0;
  auto sig=[&](ULL x){int k=0;while(x){int v=__builtin_ctzll(x);x&=x-1;k^=1<<(v%d);}return k;};
  for(auto&g:G){vector<int>f(D,-10000);f[0]=0;for(auto p:g.V)f[sig(p)]=max(f[sig(p)],__builtin_popcountll(p));
   for(int r=0;r<g.n;r++){vector<int>z(D,-10000);for(int a=0;a<D;a++)if(dp[a]>=0)for(int b=0;b<D;b++)if(f[b]>=0)z[a^b]=max(z[a^b],dp[a]+f[b]);dp=move(z);}
  } int mx=-10000;for(int a=0;a<D;a++)mx=max(mx,dp[a]-__builtin_popcount(a^sig(U)));
  if(mx<__builtin_popcountll(U)){parityReject++;return 0;}
 }
 // Saturating quotient count is stronger than parity; simple mixed-radix state.
 for(int d:{2,3,5})if(c%d==0){
  vector<int>t(d),base(d,1);for(int j=0;j<c;j++)if(U>>j&1)t[j%d]++;
  int K=1;for(int j=0;j<d;j++){base[j]=K;K*=t[j]+1;}
  if(K>4096)continue;vector<int>cur{0};
  auto vec=[&](ULL p){vector<int>a(d);while(p){int j=__builtin_ctzll(p);p&=p-1;a[j%d]++;}return a;};
  for(auto&g:G){vector<vector<int>>V;V.push_back(vector<int>(d));for(auto p:g.V)V.push_back(vec(p));sort(V.begin(),V.end());V.erase(unique(V.begin(),V.end()),V.end());
    for(int r=0;r<g.n;r++){vector<char>seen(K);vector<int>next;for(int x:cur)for(auto&a:V){int z=0;for(int j=0;j<d;j++)z+=min(t[j],x/base[j]%(t[j]+1)+a[j])*base[j];if(!seen[z]){seen[z]=1;next.push_back(z);}}cur=move(next);}
  }
  if(find(cur.begin(),cur.end(),K-1)==cur.end()){countReject++;return 0;}
 }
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
long long poolCards=0,poolReject=0,poolGate=0;
Gate jointG(const Card&C,int c,const Vec&R,const Fixed&F,long long&checks,long long&jcards,int limit){
 Gate best;
 set<int>E;
 for(auto[m,u]:F)for(int k=-m;k<=u/2+m;k++)for(int sign:{-2,2}){long long x=(25LL*k+sign*m)*Q,den=25LL*u;if(x<0||x>den*(Q/2))continue;E.insert(x/den);E.insert(divceil(x,den));}
 map<ULL,vector<I>>G;ULL all=(1ULL<<c)-1;
 for(auto[a,b]:C.v){vector<int>Z{a};for(auto p=E.upper_bound(a);p!=E.end()&&*p<b;p++)Z.push_back(*p);Z.push_back(b);
  for(int j=1;j<(int)Z.size();j++){int x=Z[j-1],y=Z[j];if(y-x<=1)continue;ULL free=canon(c,all^actual(c,F,x,y));auto &V=G[free];if(!V.empty()&&V.back().second==x)V.back().second=y;else V.emplace_back(x,y);}}
 Vec M,N;for(int v:R){if(M.empty()||M.back()!=v){M.push_back(v);N.push_back(1);}else N.back()++;}
 struct Pool{vector<I>V;int target=0,n=0;};map<Vec,Pool>pool;
 for(auto&[free,V]:G){const auto &T=facets(c,free,R);if(T.empty())continue;int len=0;for(auto[a,b]:V)len+=b-a;
  for(auto&t:T){auto& p=pool[t.w];p.n++;p.target+=t.tau*len;p.V.insert(p.V.end(),V.begin(),V.end());}
  vector<Card>A{{V,len}};sort(V.begin(),V.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
  for(int j=0;j<min(2,(int)V.size());j++)A.push_back({{V[j]},V[j].second-V[j].first});
  for(auto&C:A){jcards++;if(C.len<=0)continue;
   if(T.size()==1&&accumulate(T[0].w.begin(),T[0].w.end(),0)==0)return Gate{0};
   vector<vector<S7>>Z;for(int v:M){auto[m,u]=F[0];int m2=-1,u2=-1;if(F.size()>1){m2=F[1].first;u2=F[1].second;}Z.push_back(suffix(C,v,m,u,m2,u2));}
   for(auto&t:T){auto bad=[&](int h){int up=0,p=0;for(int i=0;i<(int)M.size();i++)for(int k=1;k<=N[i];k++)up+=t.w[p++]*Z[i][h][k];checks++;return up<t.tau*C.len;};
     if(bad(0))return Gate{0};int hi=min(limit,best.B-1);if(hi<1||!bad(hi))continue;int lo=1;while(lo<hi){int h=(lo+hi)/2;if(bad(h))hi=h;else lo=h+1;}best.B=lo;best.t=t;best.cap.assign(R.size(),lo);
   }
  }
 }
 for(auto &[w,p]:pool)if(p.n>1&&p.target>0){
   sort(p.V.begin(),p.V.end());vector<I>V;int len=0;for(auto[a,b]:p.V){len+=b-a;if(!V.empty()&&V.back().second==a)V.back().second=b;else V.emplace_back(a,b);}
   Card C{V,len};poolCards++;vector<vector<S7>>Z;for(int v:M){auto[m,u]=F[0];int m2=-1,u2=-1;if(F.size()>1){m2=F[1].first;u2=F[1].second;}Z.push_back(suffix(C,v,m,u,m2,u2));}
   auto bad=[&](int h){int up=0,j=0;for(int i=0;i<(int)M.size();i++)for(int k=1;k<=N[i];k++)up+=w[j++]*Z[i][h][k];checks++;return up<p.target;};
   if(bad(0)){poolReject++;return Gate{0};}int hi=min(limit,best.B-1);if(hi<1||!bad(hi))continue;int lo=1;while(lo<hi){int h=(lo+hi)/2;if(bad(h))hi=h;else lo=h+1;}best.B=lo;best.t={w,1};best.cap.assign(R.size(),lo);poolGate++;
 }
 return best;
}

struct Stats{long long nodes[6]={},reject[6]={},physical[6]={},jgate[6]={},ngate[6]={},memohit=0,checks=0,pcards=0,jcards=0;}st;
vector<TT> testsN(A6 M,const Vec&P,int fmask){
 Vec R, F;for(int j=0;j<6;j++)if(!(fmask>>j&1))R.push_back(M[j]);
 for(int p:P)if(!(p&fmask)){int z=0,k=0;for(int j=0;j<6;j++)if(!(fmask>>j&1))z|=(p>>j&1)<<k++;F.push_back(z);}
 if(F.empty())return {{Vec(R.size()),1}};
 vector<TT>T;int N=1;for(int v:R)N*=3;
 for(int n=1;n<N;n++){int x=n;TT t{};t.w.resize(R.size());bool ok=true;for(int j=0;j<(int)R.size();j++){t.w[j]=x%3;x/=3;if(j&&R[j]==R[j-1]&&t.w[j]>t.w[j-1])ok=false;}if(!ok)continue;
  int tau=100;for(int f:F){int z=0;for(int j=0;j<(int)R.size();j++)if(f>>j&1)z+=t.w[j];tau=min(z,tau);}if(tau){t.tau=tau;T.push_back(t);}
 }
 sort(T.begin(),T.end(),[](const TT&a,const TT&b){return accumulate(a.w.begin(),a.w.end(),0)*b.tau<accumulate(b.w.begin(),b.w.end(),0)*a.tau;});
 vector<TT>keep;for(auto&a:T){bool dom=false;for(auto&b:keep){bool yes=true;for(int j=0;j<(int)R.size();j++)if(b.w[j]*a.tau>a.w[j]*b.tau)yes=false;if(yes){dom=true;break;}}if(!dom)keep.push_back(a);}return keep;
}
int main(int argc,char**argv){
 setup();map<array<int,7>,Vec>P;{ifstream in("high-all.out");string l;while(getline(in,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))P[K].push_back(stoi(z));}}
 struct Row{array<int,7>K;int i,U;array<int,7>w;A6 cap;};vector<vector<Row>>rows(924);
 ifstream in("group-low510.out");Row r;while(in>>r.K[0]){for(int j=1;j<7;j++)in>>r.K[j];in>>r.i>>r.U;for(int&w:r.w)in>>w;for(int&v:r.cap)in>>v;rows[r.i].push_back(r);}
 int L=argc>1?atoi(argv[1]):0,H=argc>2?atoi(argv[2]):924;
 ofstream out("joint517-"+to_string(L)+".out");long long roots=0,closed=0;
 for(int i=L;i<H;i++)for(auto&r:rows[i]){
  roots++;A6 M;copy(r.K.begin()+1,r.K.end(),M.begin());auto&base=cards[i][0];int c=r.K[0];
  map<int,vector<TT>>Tbank;
  function<bool(Fixed,int,vector<Card>)>dfs=[&](Fixed F,int fmask,vector<Card>C)->bool{
   int d=F.size();st.nodes[d]++;
   
   // Do not memoize across distinct inward-rounding sequences: positive cards may differ.
   Vec R,ind;for(int j=0;j<6;j++)if(!(fmask>>j&1)){R.push_back(M[j]);ind.push_back(j);}
   if(R.empty())return false;
   if(!Tbank.count(fmask))Tbank[fmask]=testsN(M,P.at(r.K),fmask);
   auto&T=Tbank[fmask];auto[m,u]=F[0];int m2=-1,u2=-1;if(d>=2){m2=F[1].first;u2=F[1].second;}
   int cap=d<=2?128:d==3?64:0;
   BC Cb;Cb.C=move(C);Gate g;
   if(d<=3)g=gate(Cb,R,T,m,u,st.checks,m2,u2);
   else if(check2(Cb.C,R,T,m,u,m2,u2,st.checks))g.B=0;
   if(g.B==0){st.reject[d]++;return true;}
   if(g.B>cap){
    if(physical(base,c,R,F,st.checks,st.pcards)){st.physical[d]++;st.reject[d]++;return true;}
    g=jointG(base,c,R,F,st.checks,st.jcards,d<4?32:0);
    if(g.B==0){st.reject[d]++;return true;}
    if(d>=4||g.B>32)return false;st.jgate[d]++;
   }else st.ngate[d]++;
   for(int j=0;j<(int)R.size();j++){
    if(j&&R[j]==R[j-1])continue;bool pos=false;for(int h=j;h<(int)R.size()&&R[h]==R[j];h++)if(g.t.w[h])pos=true;if(!pos)continue;
    int v=R[j];for(int z=v==1?13:1;z<=g.cap[j];z++)if(gcd(z,v)==1&&find(F.begin(),F.end(),make_pair(v,z))==F.end()){
     auto FF=F;FF.push_back({v,z});vector<Card>D;if(!Cb.C.empty())D=cut(Cb.C[0],v,z);
     if(!dfs(FF,fmask|(1<<ind[j]),move(D)))return false;
    }
   }
   st.reject[d]++;return true;
  };
  bool all=true;
  for(int j=0;j<6&&all;j++){
   if(j&&M[j]==M[j-1])continue;bool pos=false;for(int h=j;h<6&&M[h]==M[j];h++)if(r.w[h])pos=true;if(!pos)continue;
   int m=M[j];for(int u=m==1?13:1;u<=r.cap[j];u++)if(gcd(u,m)==1){if(!dfs({{m,u}},1<<j,cut(base,m,u))){all=false;break;}}
  }
  if(all){closed++;for(int v:r.K)out<<v<<' ';out<<i<<'\n';out.flush();}
 }
 cerr<<"roots "<<roots<<" closed "<<closed;for(int d=1;d<=4;d++)cerr<<" nodes"<<d<<" "<<st.nodes[d]<<" reject"<<d<<" "<<st.reject[d]<<" physical"<<d<<" "<<st.physical[d]<<" jointgate"<<d<<" "<<st.jgate[d]<<" normalgate"<<d<<" "<<st.ngate[d];
 cerr<<" checks "<<st.checks<<" pcards "<<st.pcards<<" jcards "<<st.jcards<<" poolCards "<<poolCards<<" poolReject "<<poolReject<<" poolGate "<<poolGate<<" parityReject "<<parityReject<<" countReject "<<countReject<<" yes "<<js.yes<<" no "<<js.no<<" unknown "<<js.unknown<<" cachehit "<<js.cachehit<<'\n';
}
```

## verify517-main.cc

```cpp
int main(){
 mt19937 gen(517);int checks=0,unknown=0,fc=0;
 for(int t=0;t<12000;t++){
  int c=2+gen()%14;ULL U=gen()&((1ULL<<c)-1);Vec D,R;for(int m=1;m<=c;m++)if(c%m==0)D.push_back(m);int r=1+gen()%5;for(int j=0;j<r;j++)R.push_back(D[gen()%D.size()]);sort(R.begin(),R.end());int p=gen()%(1<<r);
  auto brute=[&](ULL free,int flags){unordered_set<ULL>S{0};for(int j=0;j<r;j++){int m=R[j],k=4*m/25+(flags>>j&1);unordered_set<ULL>T;for(auto x:S)for(auto y:masks(c,m,k))T.insert(x|(y&free));S.swap(T);}return S.count(free)>0;};
  bool y=brute(U,p);int z=cover(c,U,R,p);if(z<0)unknown++;else assert((z==1)==y);assert(brute(canon(c,U),p)==y);checks++;
  auto T=facets(c,canon(c,U),R);if(y){for(auto&a:T){int w=0;for(int j=0;j<r;j++)if(p>>j&1)w+=a.w[j];assert(w>=a.tau);fc++;}}
 }
 cerr<<"joint cover/canon checks "<<checks<<" unknown "<<unknown<<" count rejects "<<countReject<<" parity rejects "<<parityReject<<" feasible facet checks "<<fc<<"\n";
}
```
