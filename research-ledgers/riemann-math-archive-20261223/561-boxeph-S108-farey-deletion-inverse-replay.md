# Transfer 561 replay

All exact certificates are below. Run the Python files with standard library. Compile C++ using `g++ -O3 -std=c++17`; run `initial` on n=7,8,9,10,11 and `search 100` for the completed bounded covering census. H128 is not claimed.

## farey.py
```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
from random import Random

def farey(m):return sorted({F(a,b) for b in range(1,m+1) for a in range(b+1) if gcd(a,b)==1})
def candidates(A,B,m,r):
 a,b=A.numerator,A.denominator;c,d=B.numerator,B.denominator
 assert b*c-a*d==1
 L=[];R=[]
 for h in range(min(r,b-1)+1):
  s=(h*d)//b+1
  for z in range(r-h+1):
   k=(s+z)*b-h*d;num=(s+z)*a-h*c
   if k<=m:L.append((k,num))
 for h in range(min(r,d-1)+1):
  s=(h*b)//d+1
  for z in range(r-h+1):
   k=(s+z)*d-h*b;num=(s+z)*c-h*a
   if k<=m:R.append((k,num))
 return L,R

def val(t,L,R,D):return min([k*t-a for k,a in L if k not in D]+[a-k*t for k,a in R if k not in D])
def exact(m,D):
 r=len(D);best=F(-1);when=None;I=farey(m)
 for A,B in zip(I,I[1:]):
  L,R=candidates(A,B,m,r);L=[p for p in L if p[0] not in D];R=[p for p in R if p[0] not in D]
  T=[A,B]+[F(a+c,b+d) for b,a in L for d,c in R if A<=F(a+c,b+d)<=B]
  for t in T:
   z=val(t,L,R,set())
   if z>best:best=z;when=t
 return best,when

checks=0
for m in range(3,23):
 I=farey(m)
 for A,B in zip(I,I[1:]):
  L,R=candidates(A,B,m,2)
  for t in [(A+B)/2,(A+2*B)/3]:
   a,b=t.numerator,t.denominator
   actual=[min(a*v%b,b-a*v%b) for v in range(1,m+1)]
   approx=[(a*k-b*r,k) for k,r in L]+[(b*r-a*k,k) for k,r in R]
   approx.sort();order=sorted((x,i+1) for i,x in enumerate(actual))
   # Only deletions of some of the three smallest distinct-speed terms can affect the minimum.
   # Test all double deletions nevertheless.
   for D in combinations(range(1,m+1),2):
    x=next(z for z,v in order if v not in D);y=next(z for z,v in approx if v not in D);assert x==y,(m,A,B,t,D,x,y)
    checks+=1
print('two-deletion cell checks',checks)
rng=Random(561)
for _ in range(3000):
 m=rng.randrange(4,150);r=rng.randrange(1,min(8,m));D=set(rng.sample(range(1,m+1),r));t=F(rng.randrange(1,10001),10001)
 I=farey(m);A=max(a for a in I if a<=t);B=min(a for a in I if a>t)
 L,R=candidates(A,B,m,r);assert val(t,L,R,D)==min(min(v*t%1,1-(v*t%1)) for v in range(1,m+1) if v not in D)
print('random r-deletion checks',3000)
for m in range(3,18):
 for D in combinations(range(1,m+1),2):
  M,t=exact(m,set(D));best=max(F(min(min(a*v%b,b-a*v%b) for v in range(1,m+1) if v not in D),b) for b in range(2,2*m+1) for a in range(1,b//2+1) if gcd(a,b)==1)
  assert M==best,(m,D,M,t,best)
print('two-deletion exact maxima',sum(m*(m-1)//2 for m in range(3,18)))
```

```
two-deletion cell checks 348352
random r-deletion checks 3000
two-deletion exact maxima 815
```

## initial.cpp
```cpp
#include<bits/stdc++.h>
using namespace std;using I=long long;using Z=__int128_t;struct Q{I p,q;};bool operator<(Q a,Q b){return (Z)a.p*b.q<(Z)b.p*a.q;}Q sub(Q b,Q a){Z p=(Z)b.p*a.q-(Z)a.p*b.q,q=(Z)b.q*a.q;assert(p>=0&&p<LLONG_MAX&&q<LLONG_MAX);return{(I)p,(I)q};}using G=vector<pair<Q,Q>>;
G add(const G&g,I v){G out;for(auto[a,b]:g){I k0=max(0LL,(I)((Z)a.p*v/a.q)-1),k1=min(v-1,(I)((Z)b.p*v/b.q)+1);for(I k=k0;k<=k1;k++){Q l=max(a,Q{13*k+1,13*v}),r=min(b,Q{13*k+12,13*v});if(!(r<l))out.push_back({l,r});}}return out;}Q longest(const G&g){Q L{0,1};for(auto[a,b]:g)L=max(L,sub(b,a));return L;}
int initial;vector<I>counts,caps;I tests=0,hits=0,wild=0;int bit(I v){int m=0;for(int d=2;d<=14;d++)if(v%d==0)m|=1<<(d-2);return m;}void printv(vector<I>&C){for(I a:C)cout<<a<<",";}
void rec(vector<I>&C,const G&g,int k,I last,int miss){counts[k]++;Q L=longest(g);if(!L.p){wild++;if(wild<=100){cout<<"WILD k="<<k<<" G="<<g.size()<<" ";printv(C);cout<<endl;}return;}I U=(Z)22*k*L.q/((Z)13*(13-2*k)*L.p);if(k==1)U=(Z)2*L.q/((Z)13*L.p);caps[k]=max(caps[k],U);assert(U<100000000);if(k==1){I mult=1;for(int d=2;d<=14;d++)if(miss>>(d-2)&1)mult=lcm(mult,(I)d);for(I v=(last/mult+1)*mult;v<=U;v+=mult){tests++;if(add(g,v).empty()){hits++;C.push_back(v);cout<<"HIT ";printv(C);cout<<endl;C.pop_back();}}return;}for(I v=last+1;v<=U;v++){C.push_back(v);rec(C,add(g,v),k-1,v,miss&~bit(v));C.pop_back();}}
int main(int argc,char**argv){initial=atoi(argv[1]);assert(initial>=7&&initial<=11);int k=13-initial;counts.resize(k+1);caps.resize(k+1);G g={{{0,1},{1,2}}};vector<I>C;int miss=(1<<13)-1;for(int v=1;v<=initial;v++){C.push_back(v);g=add(g,v);miss&=~bit(v);}rec(C,g,k,initial,miss);cout<<"DONE initial="<<initial<<" counts ";printv(counts);cout<<" caps ";printv(caps);cout<<" tests="<<tests<<" hits="<<hits<<" wild="<<wild<<endl;}
```

```
WILD k=1 G=6 1,2,3,4,5,6,7,8,9,10,11,12,
DONE initial=11 counts 0,42,1, caps 0,70,53, tests=0 hits=0 wild=1
WILD k=1 G=6 1,2,3,4,5,6,7,8,9,10,11,12,
DONE initial=10 counts 0,281,37,1, caps 0,70,58,47, tests=0 hits=0 wild=1
WILD k=1 G=6 1,2,3,4,5,6,7,8,9,10,11,12,
DONE initial=9 counts 0,1704,547,43,1, caps 0,81,77,66,52, tests=1 hits=0 wild=1
WILD k=1 G=6 1,2,3,4,5,6,7,8,9,10,11,12,
DONE initial=8 counts 0,6552,7877,2059,65,1, caps 0,81,84,104,116,73, tests=1 hits=0 wild=1
WILD k=1 G=6 1,2,3,4,5,6,7,8,9,10,11,12,
DONE initial=7 counts 0,43426,1095539,6402880,40083,177,1, caps 0,101,539,867,980,613,184, tests=33 hits=0 wild=1
```

## core.py
```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
lam=F(1,13);d=2*lam;c=d*(1-d)
def G(V,l=lam):
 bad=[]
 for v in V:
  for j in range(v+1):
   a=max(F(0),(j-l)/v);b=min(F(1),(j+l)/v);bad.append((a,b))
 out=[];r=F(0)
 for a,b in sorted(bad):
  if a>r:out.append((r,a))
  r=max(r,b)
 if r<1:out.append((r,F(1)))
 return out

def check(V):
 # M strictly below threshold; all representative rational peaks hit strictly.
 H=max(V)
 for b in range(2,2*H+1):
  for a in range(1,b//2+1):
   if gcd(a,b)==1 and all(13*min(a*v%b,b-a*v%b)>=b for v in V):return False
 return True

def rec(C,Gc,k,last,missing,hits,counts,wild):
 counts[len(counts)-1-k]+=1
 if not Gc:
  wild.append((C,k));return
 ell=max(b-a for a,b in Gc)
 if k==1:
  U=int(d/ell)
 else:U=int(k*c/((1-k*d)*ell))
 for v in range(last+1,U+1):
  if v in C:continue
  Cv=C+[v]
  ms=[x for x in missing if v%x]
  if k==1:
   if not ms and check(Cv):hits.append(Cv)
  else:rec(Cv,G(Cv),k-1,v,ms,hits,counts,wild)

C=list(range(1,12));g=G(C);print('core11 length',max(b-a for a,b in g));hits=[];counts=[0]*2;wild=[]
rec(C,g,2,11,[x for x in range(2,15) if not any(v%x==0 for v in C)],hits,counts,wild)
print('initial 11-core',counts,'hits',hits,'wild',wild)
for k in [3,4]:
 C=list(range(1,14-k));g=G(C);print('core',len(C),'length',max(b-a for a,b in g),flush=True);hits=[];counts=[0]*k;wild=[]
 rec(C,g,k,C[-1],[x for x in range(2,15) if not any(v%x==0 for v in C)],hits,counts,wild)
 print('initial',len(C),'core',counts,'hits',hits,'wild',wild,flush=True)
```

```
core11 length 1/143
initial 11-core [42, 1] hits [] wild [([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 1)]
core 10 length 1/65
initial 10 core [37, 281, 1] hits [] wild [([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 1)]
core 9 length 1/39
initial 9 core [43, 547, 1704, 1] hits [] wild [([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 1)]
```

## dilate.py
```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
lam=F(1,13);d=2*lam;c=d*(1-d)
def add(G,v):
 out=[]
 for a,b in G:
  for k in range(max(0,int(a*v)-1),min(v-1,int(b*v)+1)+1):
   l=max(a,(k+lam)/v);r=min(b,(k+1-lam)/v)
   if l<=r:out.append((l,r))
 return out
def good(C):
 G=[(F(0),F(1,2))]
 for v in C:G=add(G,v)
 return G
def longest(G):return max((b-a for a,b in G),default=F(0))
def cov(V):return all(any(v%x==0 for v in V) for x in range(2,15))
C0=set(range(1,14));bound=0;check=0;fail=[];wild=[]
for D in combinations(range(1,14),2):
 C=sorted(C0-set(D));G=good(C);L=longest(G);assert L>0,(C,G);U=int(d/L);bound=max(bound,U)
 for v in range(1,U+1):
  if v in C:continue
  check+=1
  if not add(G,v):fail.append((C,v))
print('11-of-13 core, one added:',check,'cap',bound,'fails',fail,flush=True)
count=[0,0];bounds=[0,0];hits=[];wild=[]
for D in combinations(range(1,14),2):
 C=[2*x for x in sorted(C0-set(D))];G=good(C);L=longest(G);U=int(2*c/((1-2*d)*L));bounds[0]=max(bounds[0],U)
 for u in range(1,U+1,2):
  count[0]+=1;G1=add(G,u);L1=longest(G1)
  if not L1:wild.append((C,u,G1));continue
  W=int(d/L1);bounds[1]=max(bounds[1],W)
  for v in range(u+2,W+1,2):
   count[1]+=1
   if cov(C+[u,v]) and not add(G1,v):hits.append(C+[u,v])
print('double scale, two odds',count,bounds,'hits',hits,'wild',wild,flush=True)
# If wild weak points are finite, use one full CRT period for exact congruence classes.
for C,u,G in wild:
 if not G:print('EMPTY CORE!',C,u);continue
 Q=lcm(2,*(a.denominator for a,b in G),*range(2,15));R=[]
 for v in range(1,Q,2):
  if cov(C+[u,v]) and not add(G,v):R.append(v)
 print('wild CRT',C,u,Q,R[:30],len(R),flush=True)
count=[0,0];bounds=[0,0];hits=[];wild2=[]
for D in combinations(range(1,14),2):
 C=sorted(C0-set(D));G=good(C);L=longest(G);U=int(2*c/((1-2*d)*L));bounds[0]=max(bounds[0],U)
 for u in range(1,U+1):
  if u in C:continue
  count[0]+=1;G1=add(G,u);L1=longest(G1)
  if not L1:wild2.append((tuple(sorted(C+[u])),u,tuple(G1)));continue
  W=int(d/L1);bounds[1]=max(bounds[1],W)
  for v in range(u+1,W+1):
   if v in C:continue
   count[1]+=1
   if cov(C+[u,v]) and not add(G1,v):hits.append(tuple(sorted(C+[u,v])))
print('undilated, any two additional',count,bounds,'hits',len(set(hits)),sorted(set(hits))[:20],'wild unique cores',sorted(set(C for C,u,G in wild2)),len(wild2),flush=True)
```

```
11-of-13 core, one added: 269 cap 30 fails []
double scale, two odds [2321, 6909] [148, 60] hits [] wild []
undilated, any two additional [1450, 5335] [74, 112] hits 0 [] wild unique cores [(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12)] 12
```

## search.cpp
```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=long long;using Z=__uint128_t;
int H;vector<Z> masks;Z all;I nodes=0,dead=0,packdead=0,wild=0,leaf=0,shrink=0,slotprune=0,slotreduce=0,pairprune=0,pairreduce=0;set<vector<int>> hits;
int pc(Z x){return __builtin_popcountll((U)x)+__builtin_popcountll((U)(x>>64));}
int low(Z x){U l=(U)x;return l?__builtin_ctzll(l):64+__builtin_ctzll((U)(x>>64));}
void record(Z a){vector<int>v;while(a){int i=low(a);v.push_back(i+1);a&=a-1;}int g=0;for(int x:v)g=std::gcd(g,x);if(g==1){for(int x:v)cout<<x<<",";cout<<" primitive cov hit nodes="<<nodes<<endl;exit(0);}hits.insert(v);}
void fill(Z a,Z free,int k){if(!k){record(a);return;}while(pc(free)>=k){Z b=free&-free;free^=b;fill(a|b,free,k-1);}}
void go(Z chosen,Z free,int k,const vector<int>& todo){
 nodes++;if(pc(free)<k){dead++;return;}
 if(todo.empty()){if(k)wild++;fill(chosen,free,k);return;}
 if(!k){dead++;return;}
 int best;Z pivot;
 while(true){
  best=200;pivot=0;Z pack=0;int rank=0;array<Z,14> parts;
  for(int ix:todo){Z d=masks[ix]&free;int p=pc(d);if(!p){dead++;return;}if(p<best){best=p;pivot=d;}
   if(!(d&pack)){pack|=d;parts[rank++]=d;if(rank>k){packdead++;return;}}
  }
  if(rank<k){
   pack=pivot;parts[0]=pivot;rank=1;
   for(int ix:todo){Z d=masks[ix]&free;if(!(d&pack)){pack|=d;parts[rank++]=d;if(rank>k){packdead++;return;}}}
  }
  if(rank==k){
   // Each slot contains exactly one still-selected speed. A constraint
   // supported on just one slot restricts that slot to its intersection.
   bool change=true;
   while(change){change=false;for(int ix:todo){Z d=masks[ix]&pack;int only=-1;for(int j=0;j<rank;j++)if(d&parts[j]){if(only<0)only=j;else{only=-2;break;}}
    if(only==-1){slotprune++;return;}
    if(only>=0&& (parts[only]&d)!=parts[only]){pack^=parts[only];parts[only]&=d;pack|=parts[only];change=true;slotreduce++;}
   }}
   // For a tight packing, each part is a variable with exactly one value.
   // Clauses using exactly two variables jointly constrain their two choices.
   if(k<=6 && k>=2){
    bool again=true;
    while(again){
     again=false;
     vector<Z> constraints[14][14];
     for(int ix:todo){Z d=masks[ix]&pack;int a=-1,b=-1;bool many=false;
      for(int j=0;j<rank;j++)if(d&parts[j]){if(a<0)a=j;else if(b<0)b=j;else{many=true;break;}}
      if(a<0){pairprune++;return;}
      if(!many&&b<0){Z now=parts[a]&d;if(now!=parts[a]){pack^=parts[a];parts[a]=now;pack|=now;again=true;slotreduce++;}}
      else if(!many)constraints[a][b].push_back(d);
     }
     for(int a=0;a<rank;a++)for(int b=a+1;b<rank;b++)if(!constraints[a][b].empty()){
      Z left=0,right=0,origA=parts[a],origB=parts[b];
      for(Z x=origA;x;){Z z=x&-x;x^=z;Z ys=origB;for(Z d:constraints[a][b])if(!(z&d)){ys&=d;if(!ys)break;}
       if(ys){left|=z;right|=ys;}
      }
      if(!left){pairprune++;return;}
      if(left!=origA||right!=origB){pairreduce++;again=true;pack^=origA|origB;parts[a]=left;parts[b]=right;pack|=left|right;}
     }
    }
   }
   if(pack!=free){free=pack;shrink++;continue;}
  }
  break;
 }
 if(k==1){Z both=free;for(int ix:todo)both&=masks[ix];while(both){Z b=both&-both;both^=b;record(chosen|b);}return;}
 while(pivot){Z b=pivot&-pivot;pivot^=b;free^=b;vector<int> t;t.reserve(todo.size());for(int ix:todo)if(!(masks[ix]&b))t.push_back(ix);
  go(chosen|b,free,k-1,t);
 }
}
void print(Z x){for(int a=0;a<H;a++)if((x>>a)&1)cout<<a+1<<",";}
int main(int argc,char**argv){H=atoi(argv[1]);assert(H<=128);all=H==128?~Z(0):((Z(1)<<H)-1);
 set<Z>uniq;I points=0;Z cov=0;for(int v=14;v<=H;v+=14)cov|=Z(1)<<(v-1);uniq.insert(cov);
 for(int q=2;q<=2*H;q++)for(int p=1;p*2<=q;p++)if(gcd(p,q)==1){Z m=0;points++;for(int v=1;v<=H;v++){int r=p*v%q;if(13*min(r,q-r)<q)m|=Z(1)<<(v-1);}if(!m){cout<<"empty mask at "<<p<<"/"<<q<<"\n";return 0;}uniq.insert(m);}
 vector<Z> vs(uniq.begin(),uniq.end());sort(vs.begin(),vs.end(),[](Z a,Z b){int x=pc(a),y=pc(b);return x!=y?x<y:a<b;});
 for(Z m:vs){bool redundant=0;for(Z q:masks)if((q&m)==q){redundant=1;break;}if(!redundant)masks.push_back(m);}
 cout<<"H "<<H<<" points "<<points<<" unique "<<vs.size()<<" minimal "<<masks.size()<<" sizes ";map<int,int>hist;for(Z v:masks)hist[pc(v)]++;for(auto [x,n]:hist)cout<<x<<":"<<n<<",";cout<<flush<<"\n";
 vector<int>todo(masks.size());iota(todo.begin(),todo.end(),0);go(0,all,13,todo);
 cout<<"H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" packdead "<<packdead<<" shrink "<<shrink<<" slotprune "<<slotprune<<" slotreduce "<<slotreduce<<" pairprune "<<pairprune<<" pairreduce "<<pairreduce<<" wildcard "<<wild<<" hits "<<hits.size()<<"\n";for(auto &v:hits){int d=0;for(int x:v){cout<<x<<",";d=gcd(d,x);}cout<<" gcd="<<d<<"\n";}cout<<flush;
}


```

```
H 100 points 6116 unique 3911 minimal 1482 sizes 7:2,8:3,9:2,10:5,11:9,12:62,13:206,14:676,15:434,16:57,17:9,18:10,19:6,21:1,
H 100 nodes 46981120 dead 0 packdead 10616646 shrink 6680 slotprune 28766628 slotreduce 129201557 pairprune 662309 pairreduce 1074804 wildcard 0 hits 16
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,24,52, gcd=2
2,4,6,8,10,12,14,16,18,20,22,24,78, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,72, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,96, gcd=2
2,4,6,8,10,12,14,16,18,22,24,26,40, gcd=2
2,4,6,8,10,12,14,16,18,22,26,40,48, gcd=2
2,4,6,8,10,12,14,16,18,22,26,40,72, gcd=2
2,4,6,8,10,12,14,16,18,22,26,40,96, gcd=2
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
4,8,12,16,20,24,28,32,36,40,44,52,96, gcd=4
4,8,12,16,20,24,28,32,36,44,48,52,80, gcd=4
4,8,12,16,20,24,28,32,36,44,52,80,96, gcd=4
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
7,14,21,28,35,42,49,56,63,70,77,84,91, gcd=7
```

