# Transfer 515 replay

The previous verified bank, tail gate and registries are dependencies: 514 bank as final509.out, deep509.cc and group-low510.cc from 510, high-all.out/facets508.out from 508, tail-low514.cc from 514. Compute tail-low514 on six partitions and concatenate as group-low510.out. Compile joint515.cc with g++ -O3 -std=c++17 and run [0,154), [154,308), [308,462), [462,616), [616,770), [770,924). The independent referee uses the same production code with the test main from verify515-main.cc.

## nesting515.py

```python
from fractions import Fraction as F
from math import gcd,lcm,floor
from random import Random
R=Random(515)
def arcs(start,length):
    start%=1
    if start+length<=1:return [(start,start+length)]
    return [(start,F(1)),(F(0),start+length-1)]
def overlap(u,v):
    return sum(max(F(0),min(b,d)-max(a,c)) for a,b in u for c,d in v)
def sweep(speeds, starts, widths):
    events={F(0),F(1)}
    for v,a,w in zip(speeds,starts,widths):
        for k in range(v):
            events.add(((a+k)/v)%1);events.add(((a+w+k)/v)%1)
    es=sorted(events)
    return sum(b-a for a,b in zip(es,es[1:]) if all((v*(a+b)/2-s)%1<w for v,s,w in zip(speeds,starts,widths)))
def pair(a,b,u,v,alpha,beta):
    g=gcd(a,b);A=a//g;B=b//g
    r=(B*alpha)%1;s=(A*beta)%1
    cov=overlap(arcs(B*u,r),arcs(A*v,s))-r*s
    return alpha*beta+cov/(A*B)
def slab(speeds,starts,widths):
    L=lcm(*speeds)
    D=[L//v for v in speeds]
    events={F(0),F(1)}
    for d,a,w in zip(D,starts,widths):
        events.update({(d*a)%1,(d*(a+w))%1})
    es=sorted(events)
    return sum((b-a)*sum(all(((j+(a+b)/2)/d-u)%1<w for d,u,w in zip(D,starts,widths)) for j in range(L))/L for a,b in zip(es,es[1:]))
def triangle(speeds,starts,widths):
    a,b,c=speeds;L=a*b*c
    D=[b*c,a*c,a*b]
    events={F(0),F(1)}
    for d,u,w in zip(D,starts,widths):events.update({(d*u)%1,(d*(u+w))%1})
    es=sorted(events);ans=F(0)
    for x,y in zip(es,es[1:]):
        z=(x+y)/2
        def residues(r,s,m,n):return (r+m*((s-r)*pow(m,-1,n)%n))%(m*n)
        B=[[((residues(j,k,b,c)+z)/D[0]-starts[0])%1<widths[0] for k in range(c)] for j in range(b)]
        A=[[((residues(i,k,a,c)+z)/D[1]-starts[1])%1<widths[1] for k in range(c)] for i in range(a)]
        C=[[((residues(i,j,a,b)+z)/D[2]-starts[2])%1<widths[2] for j in range(b)] for i in range(a)]
        ans+=(y-x)*sum(A[i][k] and B[j][k] and C[i][j] for i in range(a) for j in range(b) for k in range(c))/L
    return ans
def params():return F(R.randrange(0,31),31),F(R.randrange(1,29),29)
for _ in range(2400):
    a,b=[R.randint(1,90) for i in range(2)];u,alpha=params();v,beta=params();g=gcd(a,b);A=a//g;B=b//g
    val=pair(a,b,u,v,alpha,beta);r=B*alpha%1;s=A*beta%1
    assert val==sweep([a,b],[u,v],[alpha,beta])
    assert alpha*beta+(max(F(0),r+s-1)-r*s)/(A*B)<=val<=alpha*beta+(min(r,s)-r*s)/(A*B)
    # two phase choices attain extrema: align starts or oppose the intervals
    for pos,E in [(F(0),min(r,s)),(r,max(F(0),r+s-1))]:
        vp=(B*u+pos)/A
        assert pair(a,b,u,vp,alpha,beta)==alpha*beta+(E-r*s)/(A*B)
print('2400 exact pair sweeps; 4800 phase-extremum checks')
for _ in range(200):
    sp=[R.randint(1,9) for i in range(3)];p=[params() for i in sp];u,w=zip(*p)
    assert slab(sp,u,w)==sweep(sp,u,w)
print('200 arbitrary triple slab sweeps')
for _ in range(250):
    while True:
        sp=[R.randint(2,12) for i in range(3)]
        if all(gcd(sp[i],sp[j])==1 for i in range(3) for j in range(i)):break
    u,w=zip(*(params() for i in sp))
    assert triangle(sp,u,w)==sweep(sp,u,w)
print('250 CRT triangle checks')
from collections import Counter
a,b,c=2,3,5
L=a*b*c
D=(b*c,a*c,a*b);K=(c,a,b)
hist=Counter()
for i in range(D[0]):
    for j in range(D[1]):
        for k in range(D[2]):
            x=sum(all((t-s)%d<h for s,d,h in zip((i,j,k),D,K)) for t in range(L))
            hist[x]+=1
assert hist=={0:300,1:300,2:300},hist
print('cyclic-duty integer-start triangle count histogram:',hist)
for A in range(1,30):
    for B in range(A,30):
        if gcd(A,B)>1:continue
        f=F(1,7);r=B*f%1;s=A*f%1
        lo=f*f+(max(F(0),r+s-1)-r*s)/(A*B)
        assert (lo>0)==(A+B>7)
        assert lo>=f*f-F(12,49*A*B)
print('coprime 1/7 floor threshold and grid bound checked')
```

## quotient515.py

```python
from functools import lru_cache
from math import gcd
from random import Random
from itertools import product
from collections import Counter
R=Random(515)
@lru_cache(None)
def masks(c,m,k):
    return sorted({sum(1<<j for j in range(c) if (a+d*j)%m<k) for a in range(m) for d in range(m) if gcd(d,m)==1})
def verify(c,U,owners):
    V=[sorted({M&U for M in masks(c,m,k)}) for m,k in owners]
    if sum(max(x.bit_count() for x in v) for v in V)<U.bit_count():return 'capacity'
    parity=True;count=True
    for d in [2,3,5]:
        if c%d:continue
        J=[sum(1<<j for j in range(c) if j%d==r) for r in range(d)]
        tgt=tuple((U&x).bit_count() for x in J)
        def vector(x):return tuple((x&j).bit_count() for j in J)
        W=[{vector(x) for x in v} for v in V]
        def sig(a):return sum((x%2)<<j for j,x in enumerate(a))
        f={0:0}
        for w in W:
            g={}
            for a,x in f.items():
                for b in w:
                    k=a^sig(b);g[k]=max(g.get(k,-1),x+sum(b))
            f=g
        if max(x-(k^sig(tgt)).bit_count() for k,x in f.items())<sum(tgt):parity=False
        S={(0,)*d}
        for w in W:
            S={tuple(min(z,a+b) for z,a,b in zip(tgt,x,y)) for x in S for y in w}
        if tgt not in S:count=False
    # If parity fails then quotient count may still pass in principle: parity detects excess
    # of individual sites only via projection, so if counts pass, parity adjusted mass >= |U|.
    assert parity or not count
    S={0}
    for v in V:S={x|y for x in S for y in v}
    exact=U in S
    if exact:assert parity and count
    return 'parity' if not parity else 'count' if not count else 'OR' if not exact else 'feasible'
C=Counter()
for _ in range(12000):
    c=R.choice([6,8,9,10,12,15]);D=[m for m in range(1,c+1) if c%m==0]
    U=R.randrange(1,1<<c)
    owners=[(m,4*m//25+R.randrange(2)) for m in [R.choice(D) for _ in range(R.randrange(2,7))]]
    C[verify(c,U,owners)]+=1
print(C)
```

## joint515.cc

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
long long parityReject=0;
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
 ofstream out("joint515-"+to_string(L)+".out");
 long long roots=0,closed=0,br=0,checks=0,fail=0,gates=0,br2=0,fail2=0,cfail=0,gates3=0,br3=0,fail3=0,cond2=0,phys1=0,phys2=0,phys3=0,pcards=0,joint2=0,joint3=0,jcards=0,gate4=0,br4=0,fail4=0,cond3=0;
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
         if(check2(D3,R3,T3,m,u,m2,v,checks)){fail3++;}else if(physical(cards[i][0],r.K[0],R3,{{m,u},{m2,v},{m3,w}},checks,pcards)){fail3++;phys3++;}else if(joint(cards[i][0],r.K[0],R3,{{m,u},{m2,v},{m3,w}},checks,jcards)){fail3++;joint3++;}else{
          BC C3;C3.C=move(D3);auto g4=gate(C3,R3,T3,m,u,checks,m2,v);
          if(g4.B==0){fail3++;continue;}
          if(g4.B>64){ok3=false;break;}
          gate4++;bool ok4=true;Vec ind3=ind2;ind3.erase(ind3.begin()+q);
          for(int zz=0;zz<(int)R3.size()&&ok4;zz++){
           if(zz&&R3[zz]==R3[zz-1])continue;bool pos4=false;for(int h=zz;h<(int)R3.size()&&R3[h]==R3[zz];h++)if(g4.t.w[h])pos4=true;
           if(!pos4)continue;int m4=R3[zz];auto T4=tests2(M,P.at(r.K),f,ind[s],ind2[q],ind3[zz]);Vec R4=R3;R4.erase(R4.begin()+zz);
           if(T4.empty()){ok4=false;break;}
           for(int z=m4==1?13:1;z<=g4.cap[zz];z++)if(gcd(z,m4)==1&&(m4!=m||z!=u)&&(m4!=m2||z!=v)&&(m4!=m3||z!=w)){
            br4++;auto D4=cut(C3.C[0],m4,z);Fixed F4{{m,u},{m2,v},{m3,w},{m4,z}};
            if(check2(D4,R4,T4,m,u,m2,v,checks)||physical(cards[i][0],r.K[0],R4,F4,checks,pcards)||joint(cards[i][0],r.K[0],R4,F4,checks,jcards))fail4++;else{ok4=false;break;}
           }
          }
          if(ok4){fail3++;cond3++;}else{ok3=false;break;}
         }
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
 cerr<<"roots "<<roots<<" closed "<<closed<<" firstbranches "<<br<<" firstreject "<<fail<<" gates "<<gates<<" secondbranches "<<br2<<" secondreject "<<fail2<<" conditionalfirstreject "<<cfail<<" thirdgates "<<gates3<<" thirdbranches "<<br3<<" thirdreject "<<fail3<<" conditionalsecondreject "<<cond2<<" phys1 "<<phys1<<" phys2 "<<phys2<<" phys3 "<<phys3<<" pcards "<<pcards<<" joint2 "<<joint2<<" joint3 "<<joint3<<" jcards "<<jcards<<" searchcalls "<<js.calls<<" nodes "<<js.nodes<<" yes "<<js.yes<<" no "<<js.no<<" unknown "<<js.unknown<<" cachehit "<<js.cachehit<<" parityReject "<<parityReject<<" gate4 "<<gate4<<" br4 "<<br4<<" fail4 "<<fail4<<" cond3 "<<cond3<<" checks "<<checks<<'\n';
}
```

## verify515-main.cc

```cpp
int main(){
 mt19937 gen(515);int checks=0,unknown=0,fc=0;
 for(int t=0;t<12000;t++){
  int c=2+gen()%14;ULL U=gen()&((1ULL<<c)-1);Vec D,R;for(int m=1;m<=c;m++)if(c%m==0)D.push_back(m);int r=1+gen()%5;for(int j=0;j<r;j++)R.push_back(D[gen()%D.size()]);sort(R.begin(),R.end());int p=gen()%(1<<r);
  auto brute=[&](ULL free,int flags){unordered_set<ULL>S{0};for(int j=0;j<r;j++){int m=R[j],k=4*m/25+(flags>>j&1);unordered_set<ULL>T;for(auto x:S)for(auto y:masks(c,m,k))T.insert(x|(y&free));S.swap(T);}return S.count(free)>0;};
  bool y=brute(U,p);int z=cover(c,U,R,p);if(z<0)unknown++;else assert((z==1)==y);assert(brute(canon(c,U),p)==y);checks++;
  auto T=facets(c,canon(c,U),R);if(y){for(auto&a:T){int w=0;for(int j=0;j<r;j++)if(p>>j&1)w+=a.w[j];assert(w>=a.tau);fc++;}}
 }
 cerr<<"joint cover/canon checks "<<checks<<" unknown "<<unknown<<" parity rejects "<<parityReject<<" feasible facet checks "<<fc<<"\n";
}
```
