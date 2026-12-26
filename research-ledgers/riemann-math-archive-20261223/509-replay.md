# Transfer 509 replay code

Each named section is a file. See transfer note for input and ordering.

## spline509.py

```python
from fractions import Fraction as F
from itertools import combinations,product
from collections import defaultdict
from random import Random
def gaps(V):
 Z=sorted({F(k,v) for v in V for k in range(v+1)})
 for a,b in zip(Z,Z[1:]):
  mid=(a+b)/2
  L=[(F((mid*v).__floor__(),v),F(1,v),v) for v in V]
  R=[(F((mid*v).__floor__()+1,v),F(-1,v),v) for v in V]
  d=min((r-l)/(s-t) for l,s,_ in L for r,t,_ in R)
  assert 0<d<=F(1,2)
  yield a,b,L,R,d
def profile(V):
 events=defaultdict(lambda:[F(0),F(0)]);deaths=[]
 for a,b,L,R,d in gaps(V):
  E={F(0),d}
  for S in [L,R]:
   for (x,s,_),(y,t,_) in combinations(S,2):
    if s!=t:
     z=(y-x)/(s-t)
     if 0<z<d:E.add(z)
  E=sorted(E);deaths.append(d)
  for h,k in zip(E,E[1:]):
   t=(h+k)/2;l,s,_=max(L,key=lambda z:z[0]+z[1]*t);r,u,_=min(R,key=lambda z:z[0]+z[1]*t)
   A=r-l;B=u-s
   assert A+B*t>0
   events[h][0]+=A;events[h][1]+=B
   events[k][0]-=A;events[k][1]-=B
 E=sorted(events);out=[];A=B=F(0)
 for h,k in zip(E,E[1:]):
  A+=events[h][0];B+=events[h][1]
  if out and out[-1][2:]==(A,B):out[-1]=(out[-1][0],k,A,B)
  else:out.append((h,k,A,B))
 return out,max(deaths),deaths
def evaluate(S,h):
 return sum((a+b*h for l,r,a,b in S if l<=h<r),F(0))
def direct(V,h):
 D=[]
 for v in V:
  for k in range(v+1):
   D.append((max(F(0),(k-h)/v),min(F(1),(k+h)/v)))
 D.sort();last=F(0);bad=F(0)
 for a,b in D:
  if b>last:bad+=b-max(a,last);last=b
 return 1-bad
def moment(S,r):
 return sum((a*(v**r-u**r)+F(r,r+1)*b*(v**(r+1)-u**(r+1)) for u,v,a,b in S),F(0))
rng=Random(509);checks=0;thin=0
for _ in range(220):
 V=sorted(rng.sample(range(1,40),rng.randint(2,9)));S,M,D=profile(V);H=max(V);K=len(D)
 assert len(S)<=K*(2*len(V)-1)
 assert all(x.denominator<=2*H for z in S for x in z[:2])
 eps=F(1,4*H*H)
 assert S[-1][1]==M and S[-1][0]<=M-eps
 for h in [F(rng.randint(0,500),1000) for _ in range(8)]+[M-eps,M,F(1,14),F(2,25)]:
  assert evaluate(S,h)==direct(V,h),(V,h,evaluate(S,h),direct(V,h))
  checks+=1
 # terminal slope formula from active bound at exact gap death
 slope=F(0)
 for a,b,L,R,d in gaps(V):
  if d!=M:continue
  Lm=max(x+s*M for x,s,_ in L);Rm=min(x+s*M for x,s,_ in R)
  assert Lm==Rm
  i=max(v for x,s,v in L if x+s*M==Lm);j=max(v for x,s,v in R if x+s*M==Rm)
  slope+=F(1,i)+F(1,j)
 assert -S[-1][3]==slope
 assert evaluate(S,M-eps)==eps*slope
 thin+=1
for V in [list(range(1,14)),list(range(1,12))+[13,24],[1,2,3,5,7,8,9,10,11,12,17,19],[1,2,4,8,16,32]]:
 S,M,D=profile(V)
 print(V,'max',M,'knots',len(S)+1,'components at death',D.count(M),'last slope',-S[-1][3],'E[min]',moment(S,1),'E[min²]',moment(S,2))
print(checks,'exact curve comparisons;',thin,'terminal slope checks')
```

## large509.cc

```cpp
#include <bits/stdc++.h>

using namespace std;using Mask=bitset<924>;
const int Q=693000,U=512;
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
  // Adjacent blocks and largest-component prefixes; retain original cards.
  for(int a=0;a<(int)A.size();a++)for(int b=a+2;b<=(int)A.size();b++){
   if(a==0&&b==(int)A.size())continue;vector<I> W(A.begin()+a,A.begin()+b);int l=0;for(auto [x,y]:W)l+=y-x;C.push_back({W,l});
  }
  for(int k=3;k<(int)V.size();k++){vector<I>W(V.begin(),V.begin()+k);int l=0;for(auto [x,y]:W)l+=y-x;C.push_back({W,l});}
  // Positive subintervals, and synchronized phase fractions of every component.
  for(int div:{2,3,4}){
   vector<vector<I>> W(div);
   for(auto [a,b]:A)for(int j=0;j<div;j++){int x=a+(b-a)*j/div,y=a+(b-a)*(j+1)/div;if(x<y){C.push_back({{{x,y}},y-x});W[j].emplace_back(x,y);}}
   for(auto V:W){int L=0;for(auto [a,b]:V)L+=b-a;if(L)C.push_back({V,L});}
  }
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
 setup();ifstream in("input.out"),h("facets508.out");ofstream out("large509.out"), bounded("large509-bounds.txt");
 long long tested=0,rm=0,checks=0,roots=0;int types=0,high=0,one=0,oneRm=0;long long forced=0,allforced=0,m1forced=0,m1cases=0,rounds=0;string line, hl;
 struct Initial{vector<bitset<U+1>> a;vector<bool> tail;};map<array<int,8>,Initial> init;
 {ifstream ii("input-bounds.txt");string l;while(getline(ii,l)){istringstream st(l);int c,i;array<int,8>K;st>>c>>i;K[0]=c;K[1]=i;for(int j=2;j<8;j++)st>>K[j];Initial v;size_t p=l.find('|');while(p!=string::npos){size_t n=l.find('|',p+1);string z=l.substr(p+1,n-p-1);replace(z.begin(),z.end(),':',' ');replace(z.begin(),z.end(),',',' ');istringstream ss(z);int m,k,t,u;ss>>m>>k>>t;bitset<U+1>b;while(ss>>u)b.set(u);v.tail.push_back(t);v.a.push_back(b);p=n;}init[K]=move(v);}}
 map<array<int,7>,string> fm;while(getline(h,hl)){istringstream z(hl);array<int,7>K;for(int&v:K)z>>v;fm[K]=hl;}
 struct Row{string line,hl;array<int,7>K;Mask x,y;};vector<Row> R;
 while(getline(in,line)){istringstream z(line);Row r;r.line=line;for(int&v:r.K)z>>v;string p;z>>p;r.x=hexin(p);r.hl=fm.at(r.K);R.push_back(r);}
 int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):924;
 if(argc>1){out.close();bounded.close();out.open("large509-"+to_string(lo)+".out");bounded.open("large509-"+to_string(lo)+"-bounds.txt");}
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
   array<int,8>K;K[0]=c;K[1]=i;for(int j=0;j<6;j++)K[j+2]=M[j];if(init.count(K)){allowed=init[K].a;tail=init[K].tail;for(int k=0;k<G;k++)if(tail[k])for(int u=129;u<=U;u++)if(gcd(u,typesM[k].first)==1)allowed[k].set(u);}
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

## finish509.py

```python
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
B=list(combinations(range(1,13),6));Q=693000
def good(v,t):return 25*min((t*v).numerator%(t*v).denominator,(-(t*v).numerator)%(t*v).denominator)>2*(t*v).denominator
# base intervals, integer endpoints
def intervals(B):
 E={0,Q//2}
 for v in B:
  for k in range(v+1):
   for s in [-2,2]:
    z=(25*k+s)*(Q//(25*v))
    if 0<=z<=Q//2:E.add(z)
 E=sorted(E)
 return [(a,b) for a,b in zip(E,E[1:]) if all(25*min(w*(a+b)%(2*Q),-w*(a+b)%(2*Q))>4*Q for w in B)]
def full(V):
 E={F(0),F(1,2)}
 for v in V:
  for k in range(v//2+1):
   for s in [-2,2]:
    z=F(25*k+s,25*v)
    if 0<=z<=F(1,2):E.add(z)
 E=sorted(E)
 for a,b in zip(E,E[1:]):
  t=(a+b)/2
  if all(good(v,t) for v in V):return t
 return None
stats=Counter();closed=[]
for line in open('large509-bounds.txt'):
 h,*G=line.strip().split(' | ');c,i,*ms=map(int,h.split());G=[p.split(':') for p in G]
 if not all(g[2]=='0' for g in G):continue
 marks=[]
 for a,b in intervals(B[i]):
  for j in range(c):
   for k in [1,2,3]:marks.append((a*(4-k)+b*k+4*Q*j,4*Q*c))
 allcomb=[]
 for m,k,_,us in G:allcomb.append(list(combinations([int(u) for u in us.split(',') if u],int(k))))
 survive=[]
 for groups in product(*allcomb):
  V=tuple(c*b for b in B[i])+tuple(c//int(g[0])*u for g,group in zip(G,groups) for u in group)
  assert len(set(V))==12
  stats['tuples']+=1
  for x,d in marks:
   if all(25*min(v*x%d,-v*x%d)>2*d for v in V):break
  else:
   stats['full']+=1
   t=full(V)
   if t is None:survive.append(V)
 stats['survive']+=len(survive)
 print(c,i,ms,'survive',survive,flush=True)
 if not survive:closed.append((c,*ms,i))
print(stats)
open('closed509.txt','w').writelines(' '.join(map(str,x))+'\n' for x in closed)
```

## branch509.cc

```cpp
#define main old_main
#include "large509.cc"
#undef main
struct Opt{int m,s;bool tail;bitset<U+1> allowed;};
struct Test{int tau,sum;array<int,6>w,ct,ct2;};
vector<Card> mkcards(array<int,6>B,vector<int>u){
 vector<int> V(B.begin(),B.end());V.insert(V.end(),u.begin(),u.end());vector<I>D;
 for(int v:V)for(int k=0;k<=v/2+1;k++){
  long long a=(long long)(25*k-2)*Q,b=(long long)(25*k+2)*Q,den=25*v;
  int lo=max(0LL,a<0?0:a/den),hi=min((long long)Q/2,divceil(b,den));
  if(lo<hi)D.emplace_back(lo,hi);
 }
 sort(D.begin(),D.end());vector<I>A;int x=0;
 for(auto [a,b]:D){if(a>x)A.emplace_back(x,a);x=max(x,b);}if(x<Q/2)A.emplace_back(x,Q/2);
 vector<Card>C;int len=0;for(auto [a,b]:A)len+=b-a;if(!len)return C;C.push_back({A,len});
 sort(A.begin(),A.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
 for(int j=0;j<min(3,(int)A.size());j++)C.push_back({{A[j]},A[j].second-A[j].first});
 if(A.size()>3)C.push_back({{A[0],A[1]},A[0].second-A[0].first+A[1].second-A[1].first});
 for(int n=3;n<=(int)A.size()&&n<=8;n++){vector<I>W(A.begin(),A.begin()+n);int l=0;for(auto [x,y]:W)l+=y-x;C.push_back({W,l});}
 return C;
}
vector<Test> tests(vector<Opt>&O,vector<int>&Gs,int n1){
 vector<int>M,gid;for(int j=1;j<(int)O.size();j++)for(int k=0;k<O[j].s;k++){M.push_back(O[j].m);gid.push_back(j-1);}
 int n=M.size(),cap=1;for(int i=0;i<n;i++)cap*=3;vector<Test>T;
 for(int code=1;code<cap;code++){
  int z=code;Test t;t.w.fill(0);t.ct.fill(0);t.ct2.fill(0);t.sum=0;bool ok=true,odd=false;
  for(int j=0;j<n;j++){t.w[j]=z%3;z/=3;t.sum+=t.w[j];if(t.w[j]==1)odd=true;if(j&&M[j]==M[j-1]&&t.w[j]>t.w[j-1])ok=false;}
  if(!ok||!odd)continue;
  t.tau=100;for(int g:Gs){int v=0;for(int j=0;j<n;j++)if(g>>(j+n1)&1)v+=t.w[j];t.tau=min(t.tau,v);}
  if(!t.tau)continue;
  for(int j=0;j<n;j++)if(t.w[j]){t.ct[gid[j]]++;if(t.w[j]==2)t.ct2[gid[j]]++;}
  T.push_back(t);
 }
 sort(T.begin(),T.end(),[](Test&a,Test&b){return a.sum*b.tau<b.sum*a.tau;});vector<Test>TT;
 for(auto t:T){bool dominated=false;for(auto u:TT){bool yes=true;for(int j=0;j<n;j++)if(u.w[j]*t.tau>t.w[j]*u.tau)yes=false;if(yes){dominated=true;break;}}if(!dominated)TT.push_back(t);}
 return TT;
}
bool test(array<int,6>B,vector<int>u,vector<Opt> O,vector<Test>&T,long long&checks,ostream&detail,bool noPattern){
 auto C=mkcards(B,u); if(C.empty())return true;
 if(noPattern)return false; if(T.empty())return true;
 O.erase(O.begin());int G=O.size(),J=C.size();
 vector<vector<Data>> V(G);for(int k=0;k<G;k++)for(auto&c:C)V[k].push_back(evaluate(c,O[k].m));
 bool ok=true,change=true;
 while(ok&&change){
  change=false;vector<vector<array<int,7>>> top(G,vector<array<int,7>>(J));
  for(int k=0;k<G&&ok;k++){
   if(!O[k].tail&&(int)O[k].allowed.count()<O[k].s){ok=false;break;}
   for(int j=0;j<J;j++){
    vector<int>a;for(auto [mass,v]:V[k][j].vals)if(O[k].allowed[v])a.push_back(mass);
    if(O[k].tail)for(int z=0;z<6;z++)a.push_back(V[k][j].tail);
    sort(a.rbegin(),a.rend());a.resize(6,0);top[k][j][0]=0;for(int z=1;z<=6;z++)top[k][j][z]=top[k][j][z-1]+a[z-1];
   }
  }
  for(int j=0;j<J&&ok;j++)for(auto&t:T){
   int L=C[j].len,sum=0;for(int k=0;k<G;k++)sum+=top[k][j][t.ct[k]]+top[k][j][t.ct2[k]];
   checks++;if(sum<t.tau*L){ok=false;break;}
   for(int k=0;k<G;k++)if(t.ct[k]){
    int num=t.tau*L-sum+top[k][j][t.ct[k]]+top[k][j][t.ct2[k]]-top[k][j][t.ct[k]-1]-(t.ct2[k]?top[k][j][t.ct2[k]-1]:0);
    if(num<=0)continue;int need=divceil(num,t.ct2[k]?2:1);
    if(O[k].tail&&V[k][j].tail<need){O[k].tail=false;change=true;}
    for(auto [mass,v]:V[k][j].vals)if(mass<need&&O[k].allowed[v]){O[k].allowed.reset(v);change=true;}
   }
  }
 }
 if(ok){for(auto&o:O){detail<<" | "<<o.m<<":"<<o.s<<":"<<o.tail<<":";for(int u=1;u<=U;u++)if(o.allowed[u])detail<<u<<",";}}return ok;
}
int main(){
 setup();map<array<int,7>,vector<int>> H;{ifstream q("high-all.out");string l;while(getline(q,l)){istringstream s(l);array<int,7>K;for(int&i:K)s>>i;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))H[K].push_back(stoi(z));}}
 ifstream in("large509-bounds.txt");ofstream out("branch509-closed.txt"),sur("branch509-surviving-tuples.txt");string l;
 long long cases=0,tuples=0,passed=0,closed=0,checks=0;
 while(getline(in,l)){
  istringstream s(l);int c,i;array<int,7>K;s>>c>>i;K[0]=c;for(int j=1;j<7;j++)s>>K[j];if(K[1]!=1)continue;
  vector<Opt>O;size_t st=l.find('|');
  while(st!=string::npos){size_t next=l.find('|',st+1);string g=l.substr(st+1,next-st-1);replace(g.begin(),g.end(),':',' ');replace(g.begin(),g.end(),',',' ');istringstream a(g);Opt o;a>>o.m>>o.s>>o.tail;int u;while(a>>u)o.allowed.set(u);O.push_back(o);st=next;}
  if(O[0].tail)continue;int n1=O[0].s;vector<int>Gs;for(int g:H[K])if((g&((1<<n1)-1))==0)Gs.push_back(g);
  vector<Test>T=Gs.empty()?vector<Test>{}:tests(O,Gs,n1);bool any=false;vector<int>u;
  function<void(int)> rec=[&](int start){if((int)u.size()==n1){tuples++;stringstream detail;if(test(bases[i],u,O,T,checks,detail,Gs.empty())){any=true;passed++;sur<<c<<" "<<i;for(int j=1;j<7;j++)sur<<" "<<K[j];sur<<" | ";for(int z:u)sur<<z<<",";sur<<detail.str()<<"\n";}return;}for(int j=start;j<=U;j++)if(O[0].allowed[j]){u.push_back(j);rec(j+1);u.pop_back();}};
  cases++;rec(1);if(!any){closed++;out<<c;for(int j=1;j<7;j++)out<<" "<<K[j];out<<" "<<i<<"\n";}
 }
 cerr<<"cases "<<cases<<" tuples "<<tuples<<" passed "<<passed<<" closed "<<closed<<" checks "<<checks<<"\n";
}
```

## pair509.py

```python
from fractions import Fraction as F
from itertools import combinations
from math import floor,ceil,gcd
B=list(combinations(range(1,13),6));h=F(2,25)
def intersect(A,B):
 O=[];i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j];l=max(a,c);r=min(b,d)
  if l<r:O.append((l,r))
  if b<d:i+=1
  else:j+=1
 return O
def subtract(A,B):
 O=[];i=0
 for a,b in A:
  while i<len(B) and B[i][1]<=a:i+=1
  j=i;l=a
  while j<len(B) and B[j][0]<b:
   c,d=B[j]
   if l<c:O.append((l,min(c,b)))
   l=max(l,d)
   if l>=b:break
   j+=1
  if l<b:O.append((l,b))
 return O
def bad(u):
 return [(max(F(0),(F(k)-h)/u),min(F(1,2),(F(k)+h)/u)) for k in range(u//2+2) if F(k)-h<F(u,2) and F(k)+h>0]
f=F(8,25);sh=F(4,25)
def high(u):
 return [(max(F(0),(F(k)-sh)/u),min(F(1,2),(F(k)+f-sh)/u)) for k in range(u//2+2) if F(k)-sh<F(u,2) and F(k)+f-sh>0]
def count(A):return sum((b-a for a,b in A),F(0))
from collections import Counter
stats=Counter();survivors=[];failed=[]
for line in open('branch509-surviving-tuples.txt'):
 a,us,g2,*rest=line.strip().split(' | ');c,i,*ms=map(int,a.split());u1=int(us.rstrip(','));m,n,tail,bank=g2.split(':');assert m=='2' and n in ('1','2')
 bank=set(int(x) for x in bank.split(',') if x);tail=int(tail)
 def allowed(u):return u%2==1 and (u in bank or (u>512 and tail))
 A=[(F(0),F(1,2))]
 for b in (*B[i],u1): A=subtract(A,bad(b))
 assert A
 W=max(b-a for a,b in A);L=count(A)
 cap=min(floor(2*f*(1-f)/((1-2*f)*W)),floor(2*len(A)*f*(1-f)/((1-2*f)*L)))
 keep=[]
 if n=='1':cap=floor(f/W)
 for u in range(1,cap+1):
  if not allowed(u):continue
  stats['first']+=1
  R=subtract(A,high(u))
  if not R:keep.append((u,0));continue
  if n=='1':continue
  bound=floor(f/max(b-a for a,b in R))
  if bound>1000000:keep.append((u,-1));continue
  for v in range(u+2,bound+1,2):
   if not allowed(v):continue
   stats['second']+=1
   if not subtract(R,high(v)):keep.append((u,v))
 print(c,i,u1,'cap',cap,'survive',keep,flush=True)
 if keep:survivors.append((c,i,*ms,u1,keep))
 else:failed.append((c,i,*ms,u1))
print(stats,'surviving',len(survivors))
open('pair509-surviving.txt','w').writelines(str(x)+'\n' for x in survivors)
```

## profilecards509.py

```python
from fractions import Fraction as F
from itertools import combinations,product
Q=693000;H=F(2,25)
# same lex order as the root bitmask bank
with open('profilecards509.txt','w') as out:
 allN=0;mx=0
 for i,V in enumerate(combinations(range(1,13),6)):
  Z=sorted({F(k,v) for v in V for k in range(v//2+1)}|{F(1,2)})
  G=[];Kn={H}
  for a,b in zip(Z,Z[1:]):
   t=(a+b)/2
   L=[(F((t*v).__floor__(),v),F(1,v)) for v in V]
   R=[(F((t*v).__floor__()+1,v),F(-1,v)) for v in V]+[(F(1,2),F(0))]
   d=min((r-l)/(s-u) for l,s in L for r,u in R)
   if d<=H:continue
   G.append((L,R,d));Kn.add(d)
   for S in [L,R]:
    for (x,s),(y,u) in combinations(S,2):
     if s!=u:
      z=(y-x)/(s-u)
      if H<z<d:Kn.add(z)
  K=sorted(Kn);Hvals=K+[(a+b)/2 for a,b in zip(K,K[1:])]
  cards=set()
  for h in Hvals:
   V2=[]
   for L,R,d in G:
    if h>=d:continue
    a=max(x+s*h for x,s in L);b=min(x+s*h for x,s in R)
    lo=(a*Q).__ceil__();hi=(b*Q).__floor__()
    if lo<hi:V2.append((lo,hi));cards.add(((lo,hi),))
   if V2:cards.add(tuple(V2))
  allN+=len(cards);mx=max(mx,len(cards))
  out.write(str(i)+' '+str(len(cards))+'\n')
  for C in sorted(cards):
   out.write(str(len(C))+' '+' '.join(f'{a} {b}' for a,b in C)+'\n')
print('profile cards',allN,'max',mx)
```

## profile509.cc

```cpp
#include <bits/stdc++.h>

using namespace std;using Mask=bitset<924>;
const int Q=693000,U=512;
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
 vector<int>v;gen(1,v);ifstream in("profilecards509.txt");
 for(int i=0;i<924;i++){int j,n;in>>j>>n;assert(i==j);vector<Card>C;for(int k=0;k<n;k++){int s;in>>s;Card c;c.len=0;for(int z=0;z<s;z++){int a,b;in>>a>>b;c.v.emplace_back(a,b);c.len+=b-a;}C.push_back(c);}cards.push_back(move(C));}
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
 setup();ifstream in("post509.out"),h("facets508.out");ofstream out("large509.out"), bounded("profile509-bounds.txt");
 long long tested=0,rm=0,checks=0,roots=0;int types=0,high=0,one=0,oneRm=0;long long forced=0,allforced=0,m1forced=0,m1cases=0,rounds=0;string line, hl;
 struct Initial{vector<bitset<U+1>> a;vector<bool> tail;};map<array<int,8>,Initial> init;
 {ifstream ii("post509-bounds.txt");string l;while(getline(ii,l)){istringstream st(l);int c,i;array<int,8>K;st>>c>>i;K[0]=c;K[1]=i;for(int j=2;j<8;j++)st>>K[j];Initial v;size_t p=l.find('|');while(p!=string::npos){size_t n=l.find('|',p+1);string z=l.substr(p+1,n-p-1);replace(z.begin(),z.end(),':',' ');replace(z.begin(),z.end(),',',' ');istringstream ss(z);int m,k,t,u;ss>>m>>k>>t;bitset<U+1>b;while(ss>>u)b.set(u);v.tail.push_back(t);v.a.push_back(b);p=n;}init[K]=move(v);}}
 map<array<int,7>,string> fm;while(getline(h,hl)){istringstream z(hl);array<int,7>K;for(int&v:K)z>>v;fm[K]=hl;}
 struct Row{string line,hl;array<int,7>K;Mask x,y;};vector<Row> R;
 while(getline(in,line)){istringstream z(line);Row r;r.line=line;for(int&v:r.K)z>>v;string p;z>>p;r.x=hexin(p);r.hl=fm.at(r.K);R.push_back(r);}
 int lo=argc>1?atoi(argv[1]):0,hi=argc>2?atoi(argv[2]):924;
 if(argc>1){out.close();bounded.close();out.open("profile509-"+to_string(lo)+".out");bounded.open("profile509-"+to_string(lo)+"-bounds.txt");}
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

## branch509p.cc

```cpp
#define main old_main
#include "large509.cc"
#undef main
struct Opt{int m,s;bool tail;bitset<U+1> allowed;};
struct Test{int tau,sum;array<int,6>w,ct,ct2;};
vector<Card> mkcards(array<int,6>B,vector<int>u){
 vector<int> V(B.begin(),B.end());V.insert(V.end(),u.begin(),u.end());vector<I>D;
 for(int v:V)for(int k=0;k<=v/2+1;k++){
  long long a=(long long)(25*k-2)*Q,b=(long long)(25*k+2)*Q,den=25*v;
  int lo=max(0LL,a<0?0:a/den),hi=min((long long)Q/2,divceil(b,den));
  if(lo<hi)D.emplace_back(lo,hi);
 }
 sort(D.begin(),D.end());vector<I>A;int x=0;
 for(auto [a,b]:D){if(a>x)A.emplace_back(x,a);x=max(x,b);}if(x<Q/2)A.emplace_back(x,Q/2);
 vector<Card>C;int len=0;for(auto [a,b]:A)len+=b-a;if(!len)return C;C.push_back({A,len});
 sort(A.begin(),A.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
 for(int j=0;j<min(3,(int)A.size());j++)C.push_back({{A[j]},A[j].second-A[j].first});
 if(A.size()>3)C.push_back({{A[0],A[1]},A[0].second-A[0].first+A[1].second-A[1].first});
 for(int n=3;n<=(int)A.size()&&n<=8;n++){vector<I>W(A.begin(),A.begin()+n);int l=0;for(auto [x,y]:W)l+=y-x;C.push_back({W,l});}
 return C;
}
vector<Test> tests(vector<Opt>&O,vector<int>&Gs,int n1){
 vector<int>M,gid;for(int j=1;j<(int)O.size();j++)for(int k=0;k<O[j].s;k++){M.push_back(O[j].m);gid.push_back(j-1);}
 int n=M.size(),cap=1;for(int i=0;i<n;i++)cap*=3;vector<Test>T;
 for(int code=1;code<cap;code++){
  int z=code;Test t;t.w.fill(0);t.ct.fill(0);t.ct2.fill(0);t.sum=0;bool ok=true,odd=false;
  for(int j=0;j<n;j++){t.w[j]=z%3;z/=3;t.sum+=t.w[j];if(t.w[j]==1)odd=true;if(j&&M[j]==M[j-1]&&t.w[j]>t.w[j-1])ok=false;}
  if(!ok||!odd)continue;
  t.tau=100;for(int g:Gs){int v=0;for(int j=0;j<n;j++)if(g>>(j+n1)&1)v+=t.w[j];t.tau=min(t.tau,v);}
  if(!t.tau)continue;
  for(int j=0;j<n;j++)if(t.w[j]){t.ct[gid[j]]++;if(t.w[j]==2)t.ct2[gid[j]]++;}
  T.push_back(t);
 }
 sort(T.begin(),T.end(),[](Test&a,Test&b){return a.sum*b.tau<b.sum*a.tau;});vector<Test>TT;
 for(auto t:T){bool dominated=false;for(auto u:TT){bool yes=true;for(int j=0;j<n;j++)if(u.w[j]*t.tau>t.w[j]*u.tau)yes=false;if(yes){dominated=true;break;}}if(!dominated)TT.push_back(t);}
 return TT;
}
bool test(array<int,6>B,vector<int>u,vector<Opt> O,vector<Test>&T,long long&checks,ostream&detail,bool noPattern){
 auto C=mkcards(B,u); if(C.empty())return true;
 if(noPattern)return false; if(T.empty())return true;
 O.erase(O.begin());int G=O.size(),J=C.size();
 vector<vector<Data>> V(G);for(int k=0;k<G;k++)for(auto&c:C)V[k].push_back(evaluate(c,O[k].m));
 bool ok=true,change=true;
 while(ok&&change){
  change=false;vector<vector<array<int,7>>> top(G,vector<array<int,7>>(J));
  for(int k=0;k<G&&ok;k++){
   if(!O[k].tail&&(int)O[k].allowed.count()<O[k].s){ok=false;break;}
   for(int j=0;j<J;j++){
    vector<int>a;for(auto [mass,v]:V[k][j].vals)if(O[k].allowed[v])a.push_back(mass);
    if(O[k].tail)for(int z=0;z<6;z++)a.push_back(V[k][j].tail);
    sort(a.rbegin(),a.rend());a.resize(6,0);top[k][j][0]=0;for(int z=1;z<=6;z++)top[k][j][z]=top[k][j][z-1]+a[z-1];
   }
  }
  for(int j=0;j<J&&ok;j++)for(auto&t:T){
   int L=C[j].len,sum=0;for(int k=0;k<G;k++)sum+=top[k][j][t.ct[k]]+top[k][j][t.ct2[k]];
   checks++;if(sum<t.tau*L){ok=false;break;}
   for(int k=0;k<G;k++)if(t.ct[k]){
    int num=t.tau*L-sum+top[k][j][t.ct[k]]+top[k][j][t.ct2[k]]-top[k][j][t.ct[k]-1]-(t.ct2[k]?top[k][j][t.ct2[k]-1]:0);
    if(num<=0)continue;int need=divceil(num,t.ct2[k]?2:1);
    if(O[k].tail&&V[k][j].tail<need){O[k].tail=false;change=true;}
    for(auto [mass,v]:V[k][j].vals)if(mass<need&&O[k].allowed[v]){O[k].allowed.reset(v);change=true;}
   }
  }
 }
 if(ok){for(auto&o:O){detail<<" | "<<o.m<<":"<<o.s<<":"<<o.tail<<":";for(int u=1;u<=U;u++)if(o.allowed[u])detail<<u<<",";}}return ok;
}
int main(){
 setup();map<array<int,7>,vector<int>> H;{ifstream q("high-all.out");string l;while(getline(q,l)){istringstream s(l);array<int,7>K;for(int&i:K)s>>i;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))H[K].push_back(stoi(z));}}
 ifstream in("profile509-bounds.txt");ofstream out("branch509p-closed.txt"),sur("branch509-surviving-tuples.txt");string l;
 long long cases=0,tuples=0,passed=0,closed=0,checks=0;
 while(getline(in,l)){
  istringstream s(l);int c,i;array<int,7>K;s>>c>>i;K[0]=c;for(int j=1;j<7;j++)s>>K[j];if(K[1]!=1)continue;
  vector<Opt>O;size_t st=l.find('|');
  while(st!=string::npos){size_t next=l.find('|',st+1);string g=l.substr(st+1,next-st-1);replace(g.begin(),g.end(),':',' ');replace(g.begin(),g.end(),',',' ');istringstream a(g);Opt o;a>>o.m>>o.s>>o.tail;int u;while(a>>u)o.allowed.set(u);O.push_back(o);st=next;}
  if(O[0].tail)continue;int n1=O[0].s;vector<int>Gs;for(int g:H[K])if((g&((1<<n1)-1))==0)Gs.push_back(g);
  vector<Test>T=Gs.empty()?vector<Test>{}:tests(O,Gs,n1);bool any=false;vector<int>u;
  function<void(int)> rec=[&](int start){if((int)u.size()==n1){tuples++;stringstream detail;if(test(bases[i],u,O,T,checks,detail,Gs.empty())){any=true;passed++;sur<<c<<" "<<i;for(int j=1;j<7;j++)sur<<" "<<K[j];sur<<" | ";for(int z:u)sur<<z<<",";sur<<detail.str()<<"\n";}return;}for(int j=start;j<=U;j++)if(O[0].allowed[j]){u.push_back(j);rec(j+1);u.pop_back();}};
  cases++;rec(1);if(!any){closed++;out<<c;for(int j=1;j<7;j++)out<<" "<<K[j];out<<" "<<i<<"\n";}
 }
 cerr<<"cases "<<cases<<" tuples "<<tuples<<" passed "<<passed<<" closed "<<closed<<" checks "<<checks<<"\n";
}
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

## branch509d.cc

```cpp
#define main old_main
#include "deep509.cc"
#undef main
struct Opt{int m,s;bool tail;bitset<U+1> allowed;};
struct Test{int tau,sum;array<int,6>w,ct,ct2;};
vector<Card> mkcards(array<int,6>B,vector<int>u){
 vector<int> V(B.begin(),B.end());V.insert(V.end(),u.begin(),u.end());vector<I>D;
 for(int v:V)for(int k=0;k<=v/2+1;k++){
  long long a=(long long)(25*k-2)*Q,b=(long long)(25*k+2)*Q,den=25*v;
  int lo=max(0LL,a<0?0:a/den),hi=min((long long)Q/2,divceil(b,den));
  if(lo<hi)D.emplace_back(lo,hi);
 }
 sort(D.begin(),D.end());vector<I>A;int x=0;
 for(auto [a,b]:D){if(a>x)A.emplace_back(x,a);x=max(x,b);}if(x<Q/2)A.emplace_back(x,Q/2);
 vector<Card>C;int len=0;for(auto [a,b]:A)len+=b-a;if(!len)return C;C.push_back({A,len});
 sort(A.begin(),A.end(),[](I a,I b){return a.second-a.first>b.second-b.first;});
 for(int j=0;j<min(3,(int)A.size());j++)C.push_back({{A[j]},A[j].second-A[j].first});
 if(A.size()>3)C.push_back({{A[0],A[1]},A[0].second-A[0].first+A[1].second-A[1].first});
 for(int n=3;n<=(int)A.size()&&n<=8;n++){vector<I>W(A.begin(),A.begin()+n);int l=0;for(auto [x,y]:W)l+=y-x;C.push_back({W,l});}
 return C;
}
vector<Test> tests(vector<Opt>&O,vector<int>&Gs,int n1){
 vector<int>M,gid;for(int j=1;j<(int)O.size();j++)for(int k=0;k<O[j].s;k++){M.push_back(O[j].m);gid.push_back(j-1);}
 int n=M.size(),cap=1;for(int i=0;i<n;i++)cap*=3;vector<Test>T;
 for(int code=1;code<cap;code++){
  int z=code;Test t;t.w.fill(0);t.ct.fill(0);t.ct2.fill(0);t.sum=0;bool ok=true,odd=false;
  for(int j=0;j<n;j++){t.w[j]=z%3;z/=3;t.sum+=t.w[j];if(t.w[j]==1)odd=true;if(j&&M[j]==M[j-1]&&t.w[j]>t.w[j-1])ok=false;}
  if(!ok||!odd)continue;
  t.tau=100;for(int g:Gs){int v=0;for(int j=0;j<n;j++)if(g>>(j+n1)&1)v+=t.w[j];t.tau=min(t.tau,v);}
  if(!t.tau)continue;
  for(int j=0;j<n;j++)if(t.w[j]){t.ct[gid[j]]++;if(t.w[j]==2)t.ct2[gid[j]]++;}
  T.push_back(t);
 }
 sort(T.begin(),T.end(),[](Test&a,Test&b){return a.sum*b.tau<b.sum*a.tau;});vector<Test>TT;
 for(auto t:T){bool dominated=false;for(auto u:TT){bool yes=true;for(int j=0;j<n;j++)if(u.w[j]*t.tau>t.w[j]*u.tau)yes=false;if(yes){dominated=true;break;}}if(!dominated)TT.push_back(t);}
 return TT;
}
bool test(array<int,6>B,vector<int>u,vector<Opt> O,vector<Test>&T,long long&checks,ostream&detail,bool noPattern){
 auto C=mkcards(B,u); if(C.empty())return true;
 if(noPattern)return false; if(T.empty())return true;
 O.erase(O.begin());int G=O.size(),J=C.size();
 vector<vector<Data>> V(G);for(int k=0;k<G;k++)for(auto&c:C)V[k].push_back(evaluate(c,O[k].m));
 bool ok=true,change=true;
 while(ok&&change){
  change=false;vector<vector<array<int,7>>> top(G,vector<array<int,7>>(J));
  for(int k=0;k<G&&ok;k++){
   if(!O[k].tail&&(int)O[k].allowed.count()<O[k].s){ok=false;break;}
   for(int j=0;j<J;j++){
    vector<int>a;for(auto [mass,v]:V[k][j].vals)if(O[k].allowed[v])a.push_back(mass);
    if(O[k].tail)for(int z=0;z<6;z++)a.push_back(V[k][j].tail);
    sort(a.rbegin(),a.rend());a.resize(6,0);top[k][j][0]=0;for(int z=1;z<=6;z++)top[k][j][z]=top[k][j][z-1]+a[z-1];
   }
  }
  for(int j=0;j<J&&ok;j++)for(auto&t:T){
   int L=C[j].len,sum=0;for(int k=0;k<G;k++)sum+=top[k][j][t.ct[k]]+top[k][j][t.ct2[k]];
   checks++;if(sum<t.tau*L){ok=false;break;}
   for(int k=0;k<G;k++)if(t.ct[k]){
    int num=t.tau*L-sum+top[k][j][t.ct[k]]+top[k][j][t.ct2[k]]-top[k][j][t.ct[k]-1]-(t.ct2[k]?top[k][j][t.ct2[k]-1]:0);
    if(num<=0)continue;int need=divceil(num,t.ct2[k]?2:1);
    if(O[k].tail&&V[k][j].tail<need){O[k].tail=false;change=true;}
    for(auto [mass,v]:V[k][j].vals)if(mass<need&&O[k].allowed[v]){O[k].allowed.reset(v);change=true;}
   }
  }
 }
 if(ok){for(auto&o:O){detail<<" | "<<o.m<<":"<<o.s<<":"<<o.tail<<":";for(int u=1;u<=U;u++)if(o.allowed[u])detail<<u<<",";}}return ok;
}
int main(){
 setup();map<array<int,7>,vector<int>> H;{ifstream q("high-all.out");string l;while(getline(q,l)){istringstream s(l);array<int,7>K;for(int&i:K)s>>i;string p;s>>p;stringstream ss(p);string z;while(getline(ss,z,','))H[K].push_back(stoi(z));}}
 ifstream in("deep509-bounds.txt");ofstream out("branch509d-closed.txt"),sur("branch509-surviving-tuples.txt");string l;
 long long cases=0,tuples=0,passed=0,closed=0,checks=0;
 while(getline(in,l)){
  istringstream s(l);int c,i;array<int,7>K;s>>c>>i;K[0]=c;for(int j=1;j<7;j++)s>>K[j];if(K[1]!=1)continue;
  vector<Opt>O;size_t st=l.find('|');
  while(st!=string::npos){size_t next=l.find('|',st+1);string g=l.substr(st+1,next-st-1);replace(g.begin(),g.end(),':',' ');replace(g.begin(),g.end(),',',' ');istringstream a(g);Opt o;a>>o.m>>o.s>>o.tail;int u;while(a>>u)o.allowed.set(u);O.push_back(o);st=next;}
  if(O[0].tail)continue;int n1=O[0].s;vector<int>Gs;for(int g:H[K])if((g&((1<<n1)-1))==0)Gs.push_back(g);
  vector<Test>T=Gs.empty()?vector<Test>{}:tests(O,Gs,n1);bool any=false;vector<int>u;
  function<void(int)> rec=[&](int start){if((int)u.size()==n1){tuples++;stringstream detail;if(test(bases[i],u,O,T,checks,detail,Gs.empty())){any=true;passed++;sur<<c<<" "<<i;for(int j=1;j<7;j++)sur<<" "<<K[j];sur<<" | ";for(int z:u)sur<<z<<",";sur<<detail.str()<<"\n";}return;}for(int j=start;j<=U;j++)if(O[0].allowed[j]){u.push_back(j);rec(j+1);u.pop_back();}};
  cases++;rec(1);if(!any){closed++;out<<c;for(int j=1;j<7;j++)out<<" "<<K[j];out<<" "<<i<<"\n";}
 }
 cerr<<"cases "<<cases<<" tuples "<<tuples<<" passed "<<passed<<" closed "<<closed<<" checks "<<checks<<"\n";
}
```
