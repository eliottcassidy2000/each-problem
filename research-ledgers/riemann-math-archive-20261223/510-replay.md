# Transfer 510 exact replay

Each named code section is a file. Compile C++ using -O3 -std=c++17. See the note for inputs and partition commands.

## window510.py

```python
from itertools import product
from math import gcd
from fractions import Fraction as F
from collections import Counter
checks=0;sharp=0
for Q in range(2,13):
 for K in range(1,Q):
  g=gcd(K,Q)
  for bits in product(range(2),repeat=Q):
   z=[sum(bits[(j+t)%Q] for t in range(K)) for j in range(Q)]
   assert all(z[(j+1)%Q]-z[j]==bits[(j+K)%Q]-bits[j] for j in range(Q))
   assert len({sum(z[r::g]) for r in range(g)})==1
   assert (max(z)==min(z))==all(bits[j]==bits[(j+K)%Q] for j in range(Q))
   D=Q*max(z)-sum(z)
   if D:assert D>=g and D%g==0
   zz=z[1:]+z[:1];p=sum(z);# exact second-moment integral scaled by Q^2
   assert 2*sum(x*x+x*y+y*y for x,y in zip(z,zz))==6*sum(x*x for x in z)-sum((x-y)**2 for x,y in zip(z,zz))
   checks+=1
  # Make one descending step at -1, one ascending at g-1.
  x=[0]*Q;j=(g-1+K)%Q
  while True:
   x[j]=1
   if j==Q-1:break
   j=(j+K)%Q
  z=[sum(x[(j+t)%Q] for t in range(K)) for j in range(Q)]
  assert max(z)-min(z)==1 and Q*max(z)-sum(z)==g
  assert all(z[j]==min(z) for j in range(g))
  sharp+=1
for Q in range(2,151):
 for K in range(1,Q):
  g=gcd(Q,K);x=[0]*Q;j=(g-1+K)%Q
  while True:
   x[j]=1
   if j==Q-1:break
   j=(j+K)%Q
  z=[sum(x[:K])];
  for j in range(Q-1):z.append(z[-1]+x[(j+K)%Q]-x[j])
  assert Q*max(z)-sum(z)==g and max(z)-min(z)==1
  sharp+=1
print('grid exhaustive',checks,'sharp witnesses',sharp)
```

## kernel510.py

```python
from itertools import product
from collections import defaultdict,Counter
from math import gcd,comb
from fractions import Fraction as F
from random import Random
def zread(a,k):
 n=len(a);z=[sum(a[:k])]
 for j in range(n-1):z.append(z[-1]+a[(j+k)%n]-a[j])
 return tuple(z)
nchecks=0;fibers=0;matchecks=0
for Q in range(2,11):
 for K in range(1,Q):
  g=gcd(Q,K);T=defaultdict(list)
  for a in product(range(2),repeat=Q):T[zread(a,K)].append(a)
  for z,A in T.items():
   a=A[0];c=[r for r in range(g) if len(set(a[r::g]))==1];s=sum(a[r] for r in c)
   assert len(A)==comb(len(c),s)
   for b in A:
    d=[a[j]-b[j] for j in range(Q)]
    assert all(d[j]==d[j%g] for j in range(Q)) and sum(d[:g])==0
    nchecks+=1
   fibers+=1
rng=Random(510)
for _ in range(200):
 Q=rng.randrange(2,24);K=rng.randrange(1,Q);A=[tuple(rng.randrange(2) for _ in range(Q)) for i in range(4)];Z=[zread(a,K) for a in A]
 M=[[sum(2*z[j]*w[j]+z[j]*w[(j+1)%Q]+z[(j+1)%Q]*w[j]+2*z[(j+1)%Q]*w[(j+1)%Q] for j in range(Q)) for w in Z] for z in Z]
 for i,z in enumerate(Z):
  for k,w in enumerate(Z):
   # Exact integral by Simpson on each affine product (common denominator 6 Q^3).
   assert M[i][k]==sum(z[j]*w[j]+(z[j]+z[(j+1)%Q])*(w[j]+w[(j+1)%Q])+z[(j+1)%Q]*w[(j+1)%Q] for j in range(Q))
   assert M[i][k]==M[k][i]
   matchecks+=1
 for _ in range(20):
  c=[rng.randrange(-10,11) for z in Z];assert sum(c[i]*c[j]*M[i][j] for i in range(4) for j in range(4))>=0
print('binary fibers',fibers,'members',nchecks,'exact gram entries',matchecks)
```

## deep509.cc

```cpp
#include <bits/stdc++.h>

using namespace std;using Mask=bitset<924>;
const int Q=693000,U=2048;
using I=pair<int,int>;
struct Card{vector<I> v;int len;};
vector<array<int,6>> bases; vector<vector<Card>> cards;
void gen(int start,vector<int>&v){
 if(v.size()==6){array<int,6>b;copy(v.begin(),v.end(),b.begin());bases.push_back(b);return;}
 for(int i=start;i<=12;i++){v.push_back(i);gen(i+1,v);v.pop_back();}
}
int mod(int x,int q){return (x%q+q)%q;}
long long divceil(long long x,long long y){return (x+y-1)/y;}
long long prim(long long x,int f){return (x/Q)*f+min<long long>(x%Q,f);}
void setup(){
 vector<int>v;gen(1,v);
 for(auto B:bases){
  set<int> e={0,Q/2};
  for(int b:B)for(int k=0;k<=b;k++)for(int s:{-2,2}){int z=(25*k+s)*(Q/(25*b));if(0<=z && z<=Q/2)e.insert(z);}
  vector<int> E(e.begin(),e.end());vector<I>A;
  for(int i=1;i<(int)E.size();i++){int a=E[i-1],b=E[i];bool ok=true;
   for(int w:B){int r=w*(a+b)%(2*Q);if(25*min(r,2*Q-r)<=4*Q){ok=false;break;}}
   if(ok){if(!A.empty()&&A.back().second==a)A.back().second=b;else A.emplace_back(a,b);}
  }
  vector<Card>C;int len=0;for(auto [a,b]:A)len+=b-a;C.push_back({A,len});
  for(auto [a,b]:A)C.push_back({{{a,b}},b-a});
  // Include unions of two longest intervals, when distinct.
  auto V=A;sort(V.begin(),V.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
  if(V.size()>2)C.push_back({{V[0],V[1]},V[0].second-V[0].first+V[1].second-V[1].first});
  cards.push_back(move(C));
 }
}
struct Data{array<int,7> sums;vector<pair<int,int>> vals;int tail;};
Data evaluate(const Card&C,int m){
 int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25),len=C.len;
 vector<pair<int,int>> V;
 for(int u=(m==1?13:1);u<=U;u++)if(gcd(u,m)==1){
  long long D=0;for(auto [a,b]:C.v)D+=prim((long long)u*b+sh,f)-prim((long long)u*a+sh,f);
  int M=divceil(D,u);V.push_back({M,u});
 }
 // periodic centered primitive oscillation f*(Q-f)/Q. All Q quantities exact.
 long long den=(long long)Q*(U+1);
 int tail=min<long long>(len,divceil((long long)f*len*(U+1)+(long long)C.v.size()*f*(Q-f),den));
 Data R;R.vals=V;R.tail=tail;
 for(int j=0;j<6;j++)V.push_back({tail,0});sort(V.rbegin(),V.rend());
 R.sums[0]=0;for(int k=1;k<=6;k++)R.sums[k]=R.sums[k-1]+V[k-1].first;
 return R;
}
vector<map<int,vector<Data>>> cache(924);
const vector<Data>& get(int i,int m){
 auto&cx=cache[i];auto it=cx.find(m);if(it!=cx.end())return it->second;
 vector<Data>D;for(auto&C:cards[i])D.push_back(evaluate(C,m));
 return cx.emplace(m,move(D)).first->second;
}
string hexout(Mask x){string s;for(int i=0;i<924;i+=4){int v=0;for(int j=0;j<4;j++)if(i+j<924 && x[i+j])v|=1<<j;s.push_back("0123456789abcdef"[v]);}while(s.size()>1&&s.back()=='0')s.pop_back();reverse(s.begin(),s.end());return s;}
Mask hexin(string s){Mask x;reverse(s.begin(),s.end());for(int i=0;i<(int)s.size();i++){int v=isdigit(s[i])?s[i]-'0':s[i]-'a'+10;for(int j=0;j<4;j++)if(v>>j&1)x.set(4*i+j);}return x;}
int main(int argc,char**argv){
 setup();ifstream in("postprofile509.out"),h("facets508.out");ofstream out("large509.out"), bounded("deep509-bounds.txt");
 long long tested=0,rm=0,checks=0,roots=0;int types=0,high=0,one=0,oneRm=0;long long forced=0,allforced=0,m1forced=0,m1cases=0,rounds=0;string line, hl;
 struct Initial{vector<bitset<U+1>> a;vector<bool> tail;};map<array<int,8>,Initial> init;
 {ifstream ii("postprofile509-bounds.txt");string l;while(getline(ii,l)){istringstream st(l);int c,i;array<int,8>K;st>>c>>i;K[0]=c;K[1]=i;for(int j=2;j<8;j++)st>>K[j];Initial v;size_t p=l.find('|');while(p!=string::npos){size_t n=l.find('|',p+1);string z=l.substr(p+1,n-p-1);replace(z.begin(),z.end(),':',' ');replace(z.begin(),z.end(),',',' ');istringstream ss(z);int m,k,t,u;ss>>m>>k>>t;bitset<U+1>b;while(ss>>u)b.set(u);v.tail.push_back(t);v.a.push_back(b);p=n;}init[K]=move(v);}}
 map<array<int,7>,string> fm;while(getline(h,hl)){istringstream z(hl);array<int,7>K;for(int&v:K)z>>v;fm[K]=hl;}
 struct Row{string line,hl;array<int,7>K;Mask x,y;};vector<Row> R;
 while(getline(in,line)){istringstream z(line);Row r;r.line=line;for(int&v:r.K)z>>v;string p;z>>p;r.x=hexin(p);r.hl=fm.at(r.K);R.push_back(r);}
 int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):924;
 if(argc>1){out.close();bounded.close();out.open("deep509-"+to_string(lo)+".out");bounded.open("deep509-"+to_string(lo)+"-bounds.txt");}
 for(int i=lo;i<hi;i++){for(auto&r:R)if(r.x.test(i)){line=r.line;hl=r.hl;
  istringstream s(line), t(hl);int c,cc;array<int,6>M,N;s>>c;t>>cc;assert(c==cc);for(int i=0;i<6;i++){s>>M[i];t>>N[i];assert(M[i]==N[i]);}string mask,facets;s>>mask;t>>facets;
  bool m1=M[0]==1;
  vector<pair<int,int>> typesM;for(int m:M){if(typesM.empty()||typesM.back().first!=m)typesM.emplace_back(m,1);else typesM.back().second++;}
  struct Test{int tau;array<array<int,6>,6>w;};vector<Test>TT;
  {stringstream ss(facets);string p;while(getline(ss,p,';')){replace(p.begin(),p.end(),',',' ');istringstream z(p);Test t;t.w={};array<int,6>count{};for(int j=0;j<6;j++){int w;z>>w;int k=0;while(typesM[k].first!=M[j])k++;t.w[k][count[k]++]=w;}z>>t.tau;TT.push_back(t);}}
  {
   tested++;if(m1)one++;
   vector<const vector<Data>*> V;for(auto [m,k]:typesM)V.push_back(&get(i,m));bool ok=true;
   int G=V.size(), J=cards[i].size();
   vector<bitset<U+1>> allowed(G);vector<bool> tail(G,true);
   for(int k=0;k<G;k++)for(auto [mass,u]:(*V[k])[0].vals)allowed[k].set(u);
   array<int,8>K;K[0]=c;K[1]=i;for(int j=0;j<6;j++)K[j+2]=M[j];if(init.count(K)){allowed=init[K].a;tail=init[K].tail;for(int k=0;k<G;k++)if(tail[k])for(int u=513;u<=U;u++)if(gcd(u,typesM[k].first)==1)allowed[k].set(u);}
   bool change=true;
   while(ok&&change){
    rounds++;change=false;
    vector<vector<array<int,7>>> top(G,vector<array<int,7>>(J));
    for(int k=0;k<G&&ok;k++){
     if(!tail[k] && (int)allowed[k].count()<typesM[k].second){ok=false;break;}
     for(int j=0;j<J;j++){
      vector<int> a;const auto&D=(*V[k])[j];for(auto [mass,u]:D.vals)if(allowed[k][u])a.push_back(mass);
      if(tail[k])for(int z=0;z<6;z++)a.push_back(D.tail);
      if(a.size()>6){nth_element(a.begin(),a.begin()+6,a.end(),greater<int>());a.resize(6);}sort(a.rbegin(),a.rend());a.resize(6,0);top[k][j][0]=0;for(int z=1;z<=6;z++)top[k][j][z]=top[k][j][z-1]+a[z-1];
     }
    }
    if(!ok)break;
    for(int j=0;j<J&&ok;j++){
     int L=cards[i][j].len;
     for(auto&t:TT){
      int sum=0;array<int,6> con{},other{};for(int k=0;k<G;k++){for(int z=0;z<typesM[k].second;z++){int v=top[k][j][z+1]-top[k][j][z];con[k]+=t.w[k][z]*v;if(z+1<typesM[k].second)other[k]+=t.w[k][z+1]*v;}sum+=con[k];}
      checks++;
      if(sum<t.tau*L){ok=false;break;}
      for(int k=0;k<G;k++)if(t.w[k][0]){
       int numerator=t.tau*L-sum+con[k]-other[k];
       if(numerator<=0)continue;int need=divceil(numerator,t.w[k][0]);
       const auto&D=(*V[k])[j];
       if(tail[k]&&D.tail<need){tail[k]=false;change=true;}
       for(auto [mass,u]:D.vals)if(mass<need&&allowed[k][u]){allowed[k].reset(u);change=true;}
      }
     }
    }
   }
   if(ok){
    int f=0;for(int k=0;k<G;k++)if(!tail[k])f+=typesM[k].second;
    if(f){forced++;if(f==6)allforced++;bounded<<c<<" "<<i;for(int m:M)bounded<<" "<<m;
      for(int k=0;k<G;k++){bounded<<" | "<<typesM[k].first<<":"<<typesM[k].second<<":"<<tail[k]<<":";for(int u=1;u<=U;u++)if(allowed[k][u])bounded<<u<<",";}bounded<<"\n";}
    if(m1){m1cases++;if(!tail[0])m1forced++;}
   }
   if(ok){r.y.set(i);roots++;}else{rm++;if(m1)oneRm++;}
  }
 }cache[i].clear();if(i%20==0)cerr<<"root "<<i<<" tested "<<tested<<" removed "<<rm<<" remain "<<roots<<"\n";
 }
 for(auto&r:R)if(r.y.any()){for(int v:r.K)out<<v<<" ";out<<hexout(r.y)<<"\n";types++;}
 cerr<<"tested "<<tested<<" removed "<<rm<<" remaining "<<roots<<" types "<<types<<" checks "<<checks<<" order1 "<<one<<" order1removed "<<oneRm<<" forced "<<forced<<" allforced "<<allforced<<" m1forced "<<m1forced<<" m1cases "<<m1cases<<" rounds "<<rounds<<"\n";
}
```

## low510.py

```python
from itertools import combinations
from fractions import Fraction as F
from collections import Counter
Q=693000;U=2048
B=list(combinations(range(1,13),6))
def card(b):
 E={0,Q//2}
 for v in b:
  for k in range(v+1):
   for s in [-2,2]:
    z=(25*k+s)*(Q//(25*v))
    if 0<=z<=Q//2:E.add(z)
 E=sorted(E);A=[]
 for a,b2 in zip(E,E[1:]):
  if all(25*min(v*(a+b2)%(2*Q),-v*(a+b2)%(2*Q))>4*Q for v in b):
   if A and A[-1][1]==a:A[-1]=(A[-1][0],b2)
   else:A.append((a,b2))
 C=[A]+[[g] for g in A]
 if A:
  Z=sorted(A,key=lambda p:p[0]-p[1])
  C += [Z[:k] for k in range(2,min(len(Z),8)+1)]
 return [(sum(b-a for a,b in c),len(c)) for c in C]
cards=[card(b) for b in B]
Fbank={tuple(map(int,l.split()[:7])):[tuple(map(int,z.split(','))) for z in l.split()[7].split(';')] for l in open('facets508.out')}
R=[]
for l in open('final509.out'):
 k=tuple(map(int,l.split()[:7]));m=k[1:];bits=int(l.split()[7],16)
 for i in range(924):
  if not bits>>i&1:continue
  cc=0;best=None
  for w in Fbank[k]:
   A=sum(w[j]*(4*m[j]%25) for j in range(6));delta=25*w[6]-A
   if delta<=0:continue
   C=sum(w[j]*(4*m[j]%25)*(25-(4*m[j]%25)) for j in range(6))
   if C==0:continue
   for W,K in cards[i]:
    if W==0:continue
    U0=(K*C*Q)//(25*W*delta)
    if best is None or U0<best[0]:best=(U0,w)
  if best:R.append((k,i,*best))
print('forced some',len(R),'distribution',Counter(min(x[2]//20,20)*20 for x in R))
print('smallest', sorted(R,key=lambda x:x[2])[:8])
open('low510.out','w').writelines(' '.join(map(str,(*k,i,u,*w)))+'\n' for k,i,u,w in R)
```

## branch510.cc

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
int main(int argc,char**argv){
 setup();map<array<int,7>,vector<int>>P;{ifstream in("high-all.out");string l;while(getline(in,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))P[K].push_back(stoi(z));}}
 struct R{array<int,7>K;int i,U;array<int,7>w;};vector<vector<R>>rows(924);
 ifstream in("low510.out");R r;while(in>>r.K[0]){for(int j=1;j<7;j++)in>>r.K[j];in>>r.i>>r.U;for(int&w:r.w)in>>w;rows[r.i].push_back(r);}
 int L=argc>1?atoi(argv[1]):0,H=argc>2?atoi(argv[2]):924,B=argc>3?atoi(argv[3]):60;
 ofstream out("branch510-"+to_string(L)+".out"),rec("branch510-"+to_string(L)+"-stats.txt");
 long long roots=0,closed=0,br=0,checks=0,fail=0;
 for(int i=L;i<H;i++){
  map<pair<int,int>,Cache> bank;
  for(auto&r:rows[i])if(r.U<=B){
   roots++;A6 M;copy(r.K.begin()+1,r.K.end(),M.begin());bool all=true;int nbranch=0,nfail=0;
   for(int f=0;f<6&&all;f++){if(f&&M[f]==M[f-1])continue;bool positive=false;for(int j=f;j<6&&M[j]==M[f];j++)if(r.w[j])positive=true;if(!positive)continue;
    int m=M[f];auto Ts=tests(M,P.at(r.K),f);if(Ts.empty()){all=false;break;}
    vector<int>R;for(int j=0;j<6;j++)if(j!=f)R.push_back(M[j]);
    for(int u=(m==1?13:1);u<=r.U;u++)if(gcd(u,m)==1){
     br++;nbranch++;auto key=make_pair(m,u);auto it=bank.find(key);
     if(it==bank.end()){Cache v;v.C=cut(cards[i][0],m,u);it=bank.emplace(key,move(v)).first;}
     auto& C=it->second.C;auto&S=it->second.S;bool bad=false;
     for(int j=0;j<(int)C.size()&&!bad;j++){
      for(int v:R)if(!S.count(v)){vector<Sum>Z;for(auto &a:C)Z.push_back(eval(a,v,m,u));S[v]=move(Z);}
      for(auto&t:Ts){int up=0;for(int k=0;k<5;){int q=k+1;while(q<5&&R[q]==R[k])q++;auto& z=S[R[k]][j];for(int h=k;h<q;h++)up+=t.w[h]*(z[h-k+1]-z[h-k]);k=q;}
       checks++;if(up<t.tau*C[j].len){bad=true;break;}}
     }
     if(bad){fail++;nfail++;}else{all=false;break;}
    }
   }
   if(all){closed++;for(int x:r.K)out<<x<<' ';out<<i<<'\n';}
   rec<<i<<' '<<r.U<<' '<<nbranch<<' '<<nfail<<' '<<all<<'\n';
  }
 }
 cerr<<"roots "<<roots<<" closed "<<closed<<" branches "<<br<<" bad "<<fail<<" checks "<<checks<<'\n';
}
```

## exact-low510.cc

```cpp
#define main oldmain
#include "deep509.cc"
#undef main
const int T=1024;
using S7=array<int,7>;
struct Row{array<int,7>K;vector<S7>F;Mask X;};
int main(int argc,char**argv){
 setup();map<array<int,7>,vector<S7>>F;
 {ifstream q("facets508.out");string l;while(getline(q,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);while(getline(ss,p,';')){replace(p.begin(),p.end(),',',' ');istringstream r(p);S7 w;for(int&v:w)r>>v;F[K].push_back(w);}}}
 ifstream in("final509.out");vector<Row>R;string l;
 while(getline(in,l)){istringstream s(l);Row r;for(int&v:r.K)s>>v;string x;s>>x;r.X=hexin(x);r.F=F.at(r.K);R.push_back(r);}
 int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):924;
 ofstream out("exact-low510-"+to_string(lo)+".out");int roots=0,nog=0;
 for(int i=lo;i<hi;i++){
  map<int,vector<vector<S7>>>cache;
  for(auto&r:R)if(r.X.test(i)){
   for(int j=1;j<7;j++){int m=r.K[j];if(cache.count(m))continue;vector<vector<S7>>bank;
    for(auto&C:cards[i]){
      int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25);
      long long den=(long long)Q*(T+1);
      int tail=min<long long>(C.len,divceil((long long)f*C.len*(T+1)+(long long)C.v.size()*f*(Q-f),den));
      vector<S7>vals(T+1);S7 top{};for(int j=1;j<=6;j++)top[j]=tail;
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
   int best=T+1;S7 keep{};
   for(auto&w:r.F)for(int j=0;j<(int)cards[i].size();j++){
    int W=cards[i][j].len;if(!W)continue;
    auto bound=[&](int u){int sum=0;for(int k=0;k<6;){int q=k+1;while(q<6&&r.K[q+1]==r.K[k+1])q++;auto&V=cache[r.K[k+1]][j][u];for(int h=k;h<q;h++)sum+=w[h]*V[h-k+1];k=q;}return sum<w[6]*W;};
    if(!bound(best==T+1?T:best-1))continue;
    int a=0,b=best==T+1?T:best-1;while(a<b){int m=(a+b)/2;if(bound(m))b=m;else a=m+1;}
    if(a<best){best=a;keep=w;}
   }
   roots++;if(best>T){nog++;continue;}for(int v:r.K)out<<v<<' ';out<<i<<' '<<best;for(int w:keep)out<<' '<<w;out<<'\n';
  }
 }
 cerr<<"roots "<<roots<<" missing "<<nog<<"\n";
}
```

## group-low510.cc

```cpp
#define main oldmain
#include "deep509.cc"
#undef main
const int T=1024;
using S7=array<int,7>;
struct Row{array<int,7>K;vector<S7>F;Mask X;};
int main(int argc,char**argv){
 setup();map<array<int,7>,vector<S7>>F;
 {ifstream q("facets508.out");string l;while(getline(q,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);while(getline(ss,p,';')){replace(p.begin(),p.end(),',',' ');istringstream r(p);S7 w;for(int&v:w)r>>v;F[K].push_back(w);}}}
 ifstream in("final509.out");vector<Row>R;string l;
 while(getline(in,l)){istringstream s(l);Row r;for(int&v:r.K)s>>v;string x;s>>x;r.X=hexin(x);r.F=F.at(r.K);R.push_back(r);}
 int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):924;
 ofstream out("group-low510-"+to_string(lo)+".out");int roots=0,nog=0;
 for(int i=lo;i<hi;i++){
  map<int,vector<vector<S7>>>cache;
  for(auto&r:R)if(r.X.test(i)){
   for(int j=1;j<7;j++){int m=r.K[j];if(cache.count(m))continue;vector<vector<S7>>bank;
    for(auto&C:cards[i]){
      int f=(4*m%25)*(Q/25),sh=(2*m%25)*(Q/25);
      long long den=(long long)Q*(T+1);
      int tail=min<long long>(C.len,divceil((long long)f*C.len*(T+1)+(long long)C.v.size()*f*(Q-f),den));
      vector<S7>vals(T+1);S7 top{};for(int j=1;j<=6;j++)top[j]=tail;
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

## group-branch510.cc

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
int main(int argc,char**argv){
 setup();map<array<int,7>,vector<int>>P;{ifstream in("high-all.out");string l;while(getline(in,l)){istringstream s(l);array<int,7>K;for(int&v:K)s>>v;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))P[K].push_back(stoi(z));}}
 struct R{array<int,7>K;int i,U;array<int,7>w;A6 cap;};vector<vector<R>>rows(924);
 ifstream in("group-low510.out");R r;while(in>>r.K[0]){for(int j=1;j<7;j++)in>>r.K[j];in>>r.i>>r.U;for(int&w:r.w)in>>w;for(int&v:r.cap)in>>v;rows[r.i].push_back(r);}
 int L=argc>1?atoi(argv[1]):0,H=argc>2?atoi(argv[2]):924,B=argc>3?atoi(argv[3]):60;
 ofstream out("group-branch510-"+to_string(L)+".out"),rec("group-branch510-"+to_string(L)+"-stats.txt");
 long long roots=0,closed=0,br=0,checks=0,fail=0;
 for(int i=L;i<H;i++){
  map<pair<int,int>,Cache> bank;
  for(auto&r:rows[i])if(r.U<=B){
   roots++;A6 M;copy(r.K.begin()+1,r.K.end(),M.begin());bool all=true;int nbranch=0,nfail=0;
   for(int f=0;f<6&&all;f++){if(f&&M[f]==M[f-1])continue;bool positive=false;for(int j=f;j<6&&M[j]==M[f];j++)if(r.w[j])positive=true;if(!positive)continue;
    int m=M[f];auto Ts=tests(M,P.at(r.K),f);if(Ts.empty()){all=false;break;}
    vector<int>R;for(int j=0;j<6;j++)if(j!=f)R.push_back(M[j]);
    for(int u=(m==1?13:1);u<=r.cap[f];u++)if(gcd(u,m)==1){
     br++;nbranch++;auto key=make_pair(m,u);auto it=bank.find(key);
     if(it==bank.end()){Cache v;v.C=cut(cards[i][0],m,u);it=bank.emplace(key,move(v)).first;}
     auto& C=it->second.C;auto&S=it->second.S;bool bad=false;
     for(int j=0;j<(int)C.size()&&!bad;j++){
      for(int v:R)if(!S.count(v)){vector<Sum>Z;for(auto &a:C)Z.push_back(eval(a,v,m,u));S[v]=move(Z);}
      for(auto&t:Ts){int up=0;for(int k=0;k<5;){int q=k+1;while(q<5&&R[q]==R[k])q++;auto& z=S[R[k]][j];for(int h=k;h<q;h++)up+=t.w[h]*(z[h-k+1]-z[h-k]);k=q;}
       checks++;if(up<t.tau*C[j].len){bad=true;break;}}
     }
     if(bad){fail++;nfail++;}else{all=false;break;}
    }
   }
   if(all){closed++;for(int x:r.K)out<<x<<' ';out<<i<<'\n';}
   rec<<i<<' '<<r.U<<' '<<nbranch<<' '<<nfail<<' '<<all<<'\n';
  }
 }
 cerr<<"roots "<<roots<<" closed "<<closed<<" branches "<<br<<" bad "<<fail<<" checks "<<checks<<'\n';
}
```

## closed510.txt

```text
4 1 2 2 4 4 4 14
4 1 2 2 4 4 4 18
4 1 2 2 4 4 4 54
4 1 2 2 4 4 4 106
4 1 2 2 4 4 4 108
4 1 2 2 4 4 4 184
4 1 2 2 4 4 4 222
4 1 2 2 4 4 4 224
4 1 2 2 4 4 4 232
4 1 2 2 4 4 4 236
4 1 2 2 4 4 4 237
4 1 2 2 4 4 4 242
4 1 2 2 4 4 4 249
4 1 2 2 4 4 4 252
4 1 2 2 4 4 4 255
4 1 2 2 4 4 4 296
4 1 2 2 4 4 4 312
4 1 2 2 4 4 4 315
4 1 2 2 4 4 4 344
4 1 2 2 4 4 4 363
4 1 2 2 4 4 4 373
4 1 2 2 4 4 4 379
4 1 2 2 4 4 4 396
4 1 2 2 4 4 4 412
4 1 2 2 4 4 4 414
4 1 2 2 4 4 4 425
4 1 2 2 4 4 4 433
4 1 2 2 4 4 4 508
4 1 2 2 4 4 4 543
4 1 2 2 4 4 4 582
4 1 2 2 4 4 4 678
4 1 2 2 4 4 4 702
4 1 2 2 4 4 4 846
4 1 2 2 4 4 4 908
5 1 5 5 5 5 5 39
5 1 5 5 5 5 5 44
5 1 5 5 5 5 5 71
5 1 5 5 5 5 5 80
5 1 5 5 5 5 5 157
5 1 5 5 5 5 5 226
5 1 5 5 5 5 5 229
5 1 5 5 5 5 5 244
5 1 5 5 5 5 5 262
5 1 5 5 5 5 5 271
5 1 5 5 5 5 5 349
5 1 5 5 5 5 5 350
5 1 5 5 5 5 5 464
5 1 5 5 5 5 5 533
5 1 5 5 5 5 5 551
5 1 5 5 5 5 5 587
5 1 5 5 5 5 5 598
5 1 5 5 5 5 5 603
5 1 5 5 5 5 5 669
5 1 5 5 5 5 5 676
5 1 5 5 5 5 5 715
5 1 5 5 5 5 5 729
5 1 5 5 5 5 5 784
5 1 5 5 5 5 5 806
6 1 1 3 3 6 6 539
6 1 1 3 3 6 6 683
6 1 2 2 3 3 6 223
6 1 2 2 3 3 6 250
6 1 2 2 3 6 6 223
6 1 2 2 3 6 6 250
6 1 2 2 6 6 6 14
6 1 2 2 6 6 6 18
6 1 2 2 6 6 6 54
6 1 2 2 6 6 6 73
6 1 2 2 6 6 6 106
6 1 2 2 6 6 6 108
6 1 2 2 6 6 6 184
6 1 2 2 6 6 6 222
6 1 2 2 6 6 6 224
6 1 2 2 6 6 6 232
6 1 2 2 6 6 6 236
6 1 2 2 6 6 6 237
6 1 2 2 6 6 6 242
6 1 2 2 6 6 6 249
6 1 2 2 6 6 6 252
6 1 2 2 6 6 6 255
6 1 2 2 6 6 6 296
6 1 2 2 6 6 6 301
6 1 2 2 6 6 6 312
6 1 2 2 6 6 6 315
6 1 2 2 6 6 6 344
6 1 2 2 6 6 6 363
6 1 2 2 6 6 6 373
6 1 2 2 6 6 6 379
6 1 2 2 6 6 6 396
6 1 2 2 6 6 6 412
6 1 2 2 6 6 6 414
6 1 2 2 6 6 6 421
6 1 2 2 6 6 6 425
6 1 2 2 6 6 6 433
6 1 2 2 6 6 6 508
6 1 2 2 6 6 6 543
6 1 2 2 6 6 6 582
6 1 2 2 6 6 6 678
6 1 2 2 6 6 6 702
6 1 2 2 6 6 6 846
6 1 2 2 6 6 6 908
6 1 2 3 3 6 6 18
6 1 2 3 3 6 6 31
6 1 2 3 3 6 6 153
6 1 2 3 3 6 6 310
6 1 2 3 3 6 6 700
6 1 2 3 3 6 6 823
6 2 2 3 3 3 6 450
8 1 2 2 4 8 8 14
8 1 2 2 4 8 8 54
8 1 2 2 4 8 8 64
8 1 2 2 4 8 8 66
8 1 2 2 4 8 8 214
8 1 2 2 4 8 8 218
8 1 2 2 4 8 8 224
8 1 2 2 4 8 8 232
8 1 2 2 4 8 8 236
8 1 2 2 4 8 8 252
8 1 2 2 4 8 8 284
8 1 2 2 4 8 8 290
8 1 2 2 4 8 8 314
8 1 2 2 4 8 8 321
8 1 2 2 4 8 8 338
8 1 2 2 4 8 8 372
8 1 2 2 4 8 8 375
8 1 2 2 4 8 8 398
8 1 2 2 4 8 8 407
8 1 2 2 4 8 8 415
8 1 2 2 4 8 8 424
8 1 2 2 4 8 8 428
8 1 2 2 4 8 8 429
8 1 2 2 4 8 8 430
8 1 2 2 4 8 8 442
8 1 2 2 4 8 8 543
8 1 2 2 4 8 8 583
8 1 2 2 4 8 8 660
8 1 2 2 4 8 8 708
8 1 2 4 4 8 8 360
8 1 2 4 4 8 8 391
8 1 2 4 4 8 8 660
8 1 2 8 8 8 8 360
8 1 2 8 8 8 8 391
8 1 2 8 8 8 8 660
8 2 2 2 4 8 8 280
8 2 2 2 4 8 8 405
8 2 2 2 4 8 8 424
33 11 11 11 33 33 33 834
33 11 11 11 33 33 33 911
```
