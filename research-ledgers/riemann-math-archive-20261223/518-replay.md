# Transfer 518 replay

Dependencies: 517 bank as final517.out, deep509.cc from 510, high-all.out/facets508.out from 508, tail-low514.cc from 514. Run saturation518.py to close the five scale25 pairs, subtract those marks from final517.out as final509.out. Run tail-low514 over six [0,154),... partitions and concatenate into group-low510.out. Compile joint518.cc and run the same partitions. The source is scoped to remaining bank m<25; for general input with m divisible25 do not use the saturated-midpoint filter without separately handling switch endpoints. Independent verifier uses the same code with test main.

## digit518.py

```python
from fractions import Fraction as F
from math import gcd,ceil,lcm
from collections import Counter
from random import Random
from itertools import combinations
R=Random(518)
def budget(v,fs,d0,d1):
    assert d1%d0==0 and all(x%d0==0 for x in v)
    return sum(F(ceil(f*(d1//gcd(d1,x))),d1//gcd(d1,x)) for x,f in zip(v,fs))
def proof(groups,ds,t):
    # groups contain (v, duty, start), ds strict divisibility chain from 1
    d=ds[-1];B=[]
    for a,b,G in zip(ds,ds[1:],groups):
        B.append(budget([v for v,f,u in G],[f for v,f,u in G],a,b))
    bound=F(1)
    for b in B:bound*=max(F(0),1-b)
    n=0
    for j in range(d):
        x=t+F(j,d)
        if all((v*x-u)%1>=f for G in groups for v,f,u in G):n+=1
    assert F(n,d)>=bound,(groups,ds,t,n,bound)
    return F(n,d),bound
N=positive=0
for _ in range(1200):
    ds=[1]
    for i in range(R.randint(1,3)):ds.append(ds[-1]*R.choice([2,3,5,7]))
    groups=[]
    for a,b in zip(ds,ds[1:]):
        G=[]
        for i in range(R.randint(1,4)):
            G.append((a*R.randint(1,10),F(R.randint(1,3),R.randint(7,17)),F(R.randrange(11),11)))
        groups.append(G)
    val,lo=proof(groups,ds,F(R.randrange(37),37))
    N+=1;positive+=lo>0
print('mixed radix exact grid tests',N,'positive budget',positive)
# Equal duty prime groups, with rational starts.
for _ in range(300):
    p=R.choice([3,5,7]);k=R.randint(1,3);ds=[p**j for j in range(k+1)];G=[]
    for j in range(k):
        G.append([(p**j*R.choice([a for a in range(1,15) if gcd(a,p)==1]),F(1,p),F(R.randrange(31),31)) for h in range(R.randint(1,p-1))])
    val,lo=proof(G,ds,F(R.randrange(71),71));assert lo>0
print('300 phase-uniform prime valuation checks')
# Evaluate every split of a fixed velocity valuation histogram with dynamic programming.
def valp(x,p):
    e=0
    while x%p==0:e+=1;x//=p
    return e
def best(v,p,q,alpha):
    C=Counter(valp(x,p) for x in v);E=sorted(C);s=valp(q,p);assert p**s==q
    H=[F(0)]*(len(E)+1);H[0]=F(1)
    for j in range(1,len(E)+1):
        b=E[j] if j<len(E) else E[-1]+s
        for i in range(j):
            z=sum(F(C[e]*ceil(alpha*p**(b-e)),p**(b-e)) for e in E[i:j])
            H[j]=max(H[j],H[i]*max(F(0),1-z))
    return H[-1]
for _ in range(600):
    p=R.choice([2,3,5]);s=R.choice([1,2]);q=p**s;f=F(1,q)
    v=[p**R.randrange(4)*R.choice([a for a in range(1,10) if gcd(a,p)==1]) for i in range(R.randint(1,8))]
    C=Counter(valp(x,p) for x in v);E=sorted(C);N=len(E)
    vals=[]
    for mask in range(1<<max(0,N-1)):
        j0=0;val=F(1)
        for j in range(1,N+1):
            if j==N or mask>>(j-1)&1:
                b=E[j] if j<N else E[-1]+s
                z=sum(F(C[e]*ceil(f*p**(b-e)),p**(b-e)) for e in E[j0:j])
                val*=max(F(0),1-z);j0=j
        vals.append(val)
    assert best(v,p,q,f)==max(vals)
print('600 exact optimal valuation partition checks')
v=list(range(1,7))+[7*i for i in range(1,7)]+[49]
print('13-speed six-six-one bound',best(v,7,7,F(1,7)))
```

## saturation518.py

```python
from fractions import Fraction as F
from math import gcd,floor,ceil
from itertools import combinations
from collections import defaultdict
from pathlib import Path
B=list(combinations(range(1,13),6))
def intervals(B):
    E={F(0),F(1,2)}
    for w in B:
        for k in range(w+1):
            for s in [-2,2]:
                z=F(25*k+s,25*w)
                if 0<=z<=F(1,2):E.add(z)
    E=sorted(E);V=[]
    for a,b in zip(E,E[1:]):
        x=(a+b)/2
        if all(min(w*x%1,1-w*x%1)>F(2,25) for w in B):
            if V and V[-1][1]==a:V[-1]=(V[-1][0],b)
            else:V.append((a,b))
    return V
def const_m5(u,V):
    R=[]
    for a,b in V:
        k=floor(u*(a+b)/2+F(1,2))
        if u*a<k-F(2,5) or u*b>k+F(2,5):return
        R.append(-k*pow(u,-1,5)%5)
    return tuple(R)
def const_m25(u,V):
    R=[]
    for a,b in V:
        k=floor(u*(a+b)/2)
        if u*a<k or u*b>k+1:return
        R.append((2-k)*pow(u,-1,5)%5)
    return tuple(R)
def mask(c,m,u,x):
    return sum(1<<j for j in range(c) if min((u*(x+j)/m)%1,1-(u*(x+j)/m)%1)<F(2,25))
def check_cover(V,u,S):
    # On each interval every mask is necessarily constant: the m25 floor and m5 nearest integer are constant.
    for a,b in V:
        x=(a+b)/2;z=mask(25,5,u,x)
        for v in S:z|=mask(25,25,v,x)
        if z!=(1<<25)-1:return False
    return True
closed=[]
for l in Path('final517.out').read_text().splitlines():
    *K,s=l.split();c,*m=map(int,K)
    if (c,m)!=(25,[5,25,25,25,25,25]):continue
    for i in range(924):
        if not (int(s,16)>>i&1):continue
        V=intervals(B[i]);L=max(b-a for a,b in V)
        U5=floor(F(4,5)/L);U25=floor(1/L)
        F5=defaultdict(list);F25=defaultdict(list)
        for u in range(1,U5+1):
            if gcd(u,5)==1:
                r=const_m5(u,V)
                if r is not None:F5[r].append(u)
        for u in range(1,U25+1):
            if gcd(u,25)==1:
                r=const_m25(u,V)
                if r is not None:F25[r].append(u)
        n=surv=0
        for r,S in F5.items():
            for u in S:
                for T in combinations(F25[r],5):
                    n+=1
                    if check_cover(V,u,T):surv+=1;print('survivor',i,u,T)
        print(i,B[i],len(V),L,U5,U25,'valid5',sum(map(len,F5.values())),'valid25',sum(map(len,F25.values())),'largest aligned25',max([len(F25[r]) for r in F5] or [0]),'tuples',n,'surv',surv)
        if not surv:closed.append((tuple([c]+m),i))
print('closed',len(closed))
Path('closed-saturation518.txt').write_text(''.join(' '.join(map(str,(*K,i)))+'\n' for K,i in closed))
```

## face518.py

```python
from itertools import combinations
S={1,4,8,9,10,12,13};T={3,8,9,10,11,13,14}
def cyc(C,E):
 a,b,c=C
 return ((b-a)%15 in E and (c-b)%15 in E and (a-c)%15 in E) or ((a-b)%15 in E and (b-c)%15 in E and (c-a)%15 in E)
def faces(E,k):
 return [B for B in combinations(range(15),k) if all(not cyc(C,E) for C in combinations(B,3))]
def rank2(cols):
 P={}
 for x in cols:
  while x:
   p=x.bit_length()-1
   if p not in P:P[p]=x;break
   x^=P[p]
 return len(P)
for E in [S,T]:
 F=[faces(E,k) for k in range(1,8)]
 R=[0]
 for A,B in zip(F,F[1:]):
  pos={x:i for i,x in enumerate(A)}
  R.append(rank2(sum(1<<pos[f[:j]+f[j+1:]] for j in range(len(f))) for f in B))
 beta=[len(F[i])-R[i]-R[i+1] for i in range(len(F)-1)]
 print(sorted(E),'faces',[len(x) for x in F],'boundary ranks',R,'F2 Betti',beta,'chi',sum((-1)**i*len(x) for i,x in enumerate(F)))
print('named triangle (0,1,2)',cyc((0,1,2),S),cyc((0,1,2),T))
from collections import Counter
from itertools import chain
def reduced_betti(K):
 # K set of all faces, including empty; dimensions by size
 maxk=max(map(len,K));F=[sorted(x for x in K if len(x)==k) for k in range(maxk+1)]
 R=[0]
 for A,B in zip(F,F[1:]):
  pos={x:i for i,x in enumerate(A)}
  R.append(rank2(sum(1<<pos[f[:j]+f[j+1:]] for j in range(len(f))) for f in B))
 R.append(0)
 return {k-1:len(F[k])-R[k]-R[k+1] for k in range(maxk+1) if len(F[k])-R[k]-R[k+1]}
for E in [S,T]:
 K={()}
 for k in range(1,7):K.update(faces(E,k))
 P=Counter();deck=Counter()
 for A in K:
  sa=set(A);link={tuple(x for x in B if x not in sa) for B in K if sa<=set(B)}
  for d,b in reduced_betti(link).items():P[d+2*len(A)]+=b;deck[(len(A),d)]+=b
 print('uniform C3 fiber predicted reduced F2 Betti',dict(sorted(P.items())),'link deck',dict(sorted(deck.items())))
```

## joint518.cc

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
struct Gate{int B=10000,j=-1;TT t;Vec cap;map<int,Vec>allowed;};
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
struct SatCell{int a,b;ULL U;};
long long satCards=0,satReject=0,satGate=0,satTuples=0,satFinite=0;
Gate saturation(const vector<SatCell>&C,int c,const Vec&R,const Fixed&F,int limit){
 Gate g;if(C.empty()||R.empty())return g;
 map<int,Vec>A;map<int,int>N;for(int m:R)N[m]++;
 bool all=true;long long choices=1;
 for(auto[m,n]:N){int f=4*m%25,B=10000;
   for(auto &z:C){long long L=z.b-z.a;if(f)B=min<long long>(B,(long long)f*Q/(25*L));else if(z.U!=((1ULL<<c)-1))B=min<long long>(B,21LL*m*Q/(25*L));}
   if(B>512){all=false;continue;}
   Vec V;
   for(int u=m==1?13:1;u<=B;u++)if(gcd(u,m)==1&&find(F.begin(),F.end(),make_pair(m,u))==F.end()){
    bool ok=true;for(auto &z:C){
     if(f){long long x=25LL*u*z.a+2LL*m*Q,y=25LL*u*z.b+2LL*m*Q,k=x/(25LL*Q);if(y>k*25LL*Q+(long long)f*Q){ok=false;break;}}
     ULL mask=actual(c,{{m,u}},z.a,z.b);
     if((mask&~z.U)||__builtin_popcountll(mask)!=(4*m+24)/25*(c/m)){ok=false;break;}
    }if(ok)V.push_back(u);
   }
   if((int)V.size()<n){satReject++;return Gate{0};}
   A[m]=V;
   for(int j=0;j<n;j++)choices=min(2001LL,choices*(long long)V.size());
   if((int)V.size()<=limit&&(int)V.size()<g.B){g.B=V.size();g.t={Vec(R.size()),1};g.cap=Vec(R.size());int k=find(R.begin(),R.end(),m)-R.begin();g.t.w[k]=1;for(int j=k;j<(int)R.size()&&R[j]==m;j++)g.cap[j]=V.back();g.allowed[m]=V;}
 }
 // Tiny finite bank: necessary midpoint cover on each saturated cell.
 if(all&&choices<=2000){satFinite++;vector<vector<vector<ULL>>>M;
  for(int m:R){vector<vector<ULL>>W;for(int u:A[m]){vector<ULL>Z;for(auto&z:C)Z.push_back(actual(c,{{m,u}},z.a,z.b));W.push_back(move(Z));}M.push_back(move(W));}
  vector<ULL>U(C.size());vector<int>idx(R.size(),-1);
  function<bool(int)>rec=[&](int j){if(j==(int)R.size()){satTuples++;for(int k=0;k<(int)C.size();k++)if(U[k]!=C[k].U)return false;return true;}
   int start=j&&R[j]==R[j-1]?idx[j-1]+1:0;
   for(int i=start;i<(int)M[j].size();i++){bool ok=true;for(int k=0;k<(int)C.size();k++)if(U[k]&M[j][i][k]){ok=false;break;}if(!ok)continue;idx[j]=i;for(int k=0;k<(int)C.size();k++)U[k]|=M[j][i][k];if(rec(j+1))return true;for(int k=0;k<(int)C.size();k++)U[k]^=M[j][i][k];}return false;
  };if(!rec(0)){satReject++;return Gate{0};}
 }
 if(g.B<10000)satGate++;return g;
}
long long poolCards=0,poolReject=0,poolGate=0;
Gate jointG(const Card&C,int c,const Vec&R,const Fixed&F,long long&checks,long long&jcards,int limit){
 Gate best;
 set<int>E;
 for(auto[m,u]:F)for(int k=-m;k<=u/2+m;k++)for(int sign:{-2,2}){long long x=(25LL*k+sign*m)*Q,den=25LL*u;if(x<0||x>den*(Q/2))continue;E.insert(x/den);E.insert(divceil(x,den));}
 map<ULL,vector<I>>G;ULL all=(1ULL<<c)-1;vector<SatCell>sat;int cap=0;for(int m:R)cap+=(4*m+24)/25*(c/m);
 for(auto[a,b]:C.v){vector<int>Z{a};for(auto p=E.upper_bound(a);p!=E.end()&&*p<b;p++)Z.push_back(*p);Z.push_back(b);
  for(int j=1;j<(int)Z.size();j++){int x=Z[j-1],y=Z[j];if(y-x<=1)continue;ULL raw=all^actual(c,F,x,y);int f=__builtin_popcountll(raw);if(f>cap){satReject++;return Gate{0};}if(f==cap){sat.push_back({x,y,raw});satCards++;}ULL free=canon(c,raw);auto &V=G[free];if(!V.empty()&&V.back().second==x)V.back().second=y;else V.emplace_back(x,y);}}
 auto sg=saturation(sat,c,R,F,limit);if(sg.B<10000)return sg;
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
 ofstream out("joint518-"+to_string(L)+".out");long long roots=0,closed=0;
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
    int v=R[j];for(int z=v==1?13:1;z<=g.cap[j];z++)if(gcd(z,v)==1&&find(F.begin(),F.end(),make_pair(v,z))==F.end()&&(!g.allowed.count(v)||binary_search(g.allowed[v].begin(),g.allowed[v].end(),z))){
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
 cerr<<" checks "<<st.checks<<" pcards "<<st.pcards<<" jcards "<<st.jcards<<" satCards "<<satCards<<" satReject "<<satReject<<" satGate "<<satGate<<" satFinite "<<satFinite<<" satTuples "<<satTuples<<" poolCards "<<poolCards<<" poolReject "<<poolReject<<" poolGate "<<poolGate<<" parityReject "<<parityReject<<" countReject "<<countReject<<" yes "<<js.yes<<" no "<<js.no<<" unknown "<<js.unknown<<" cachehit "<<js.cachehit<<'\n';
}
```

## verify518-main.cc

```cpp
int main(){
 mt19937 gen(518);int yes=0,gates=0,loops=0;
 for(int t=0;t<200000&&yes<3000;t++){
  loops++;int c=2+gen()%21;Vec D,R;for(int m=2;m<=c;m++)if(c%m==0)D.push_back(m);if(D.empty())continue;
  int r=1+gen()%3;for(int j=0;j<r;j++)R.push_back(D[gen()%D.size()]);sort(R.begin(),R.end());
  Fixed F;for(int m:R){int u=1+gen()%35;while(gcd(u,m)!=1||find(F.begin(),F.end(),make_pair(m,u))!=F.end())u++;F.push_back({m,u});}
  int a=1+gen()%(Q/2-500),b=a+100+(gen()%400);ULL U=0;bool ok=true;
  for(auto[m,u]:F){int f=4*m%25;long long lo=25LL*u*a+2LL*m*Q,hi=25LL*u*b+2LL*m*Q,k=lo/(25LL*Q);if(!f||hi>=k*25LL*Q+(long long)f*Q||lo<=k*25LL*Q){ok=false;break;}
   ULL mask=actual(c,{{m,u}},a,b);if((U&mask)||__builtin_popcountll(mask)!=(4*m+24)/25*(c/m)){ok=false;break;}U|=mask;}
  if(!ok)continue;yes++;
  auto g=saturation({{a,b,U}},c,R,{},32);
  assert(g.B!=0);
  if(g.B<10000){gates++;for(auto[m,u]:F)if(g.allowed.count(m))assert(binary_search(g.allowed[m].begin(),g.allowed[m].end(),u));}
 }
 cerr<<"realizable saturated-card nonrejection checks "<<yes<<" finite gates "<<gates<<" proposed cases "<<loops<<'\n';
}
```
