# Transfer 564 exact replay
Compile prefix.cpp and sub.cpp/sub4.cpp/sub5.cpp with g++ -O3 -std=c++17. Run prefix with m=8,9,10,11; sub family with arguments 1 0. Python uses Fraction only.

## prefix.cpp

```
#include<bits/stdc++.h>
using namespace std;using I=long long;using Z=__int128_t;struct Q{I p,q;};bool operator<(Q a,Q b){return (Z)a.p*b.q<(Z)b.p*a.q;}Q sub(Q b,Q a){Z p=(Z)b.p*a.q-(Z)a.p*b.q,q=(Z)b.q*a.q;assert(p>=0&&p<LLONG_MAX&&q<LLONG_MAX);return{(I)p,(I)q};}using G=vector<pair<Q,Q>>;
G add(const G&g,I v){G out;for(auto[a,b]:g){I k0=max(0LL,(I)((Z)a.p*v/a.q)-1),k1=min(v-1,(I)((Z)b.p*v/b.q)+1);for(I k=k0;k<=k1;k++){Q l=max(a,Q{89*k+7,89*v}),r=min(b,Q{89*k+82,89*v});if(!(r<l))out.push_back({l,r});}}return out;}Q longest(const G&g){Q L{0,1};for(auto[a,b]:g)L=max(L,sub(b,a));return L;}

I tests=0,hits=0,eq=0,wild=0;array<I,6> counts{},caps{};set<vector<I>> wildsets,hitsets,eqsets;int bit(I v){int m=0;for(int d=2;d<=14;d++)if(v%d==0)m|=1<<(d-2);return m;}void printv(vector<I>C){for(I a:C)cout<<a<<",";}
void rec(vector<I>&C,const G&g,int k,I last,int miss){counts[k]++;Q L=longest(g);if(k==0){tests++;if(g.empty()){hits++;hitsets.insert(C);}else if(!L.p){eq++;eqsets.insert(C);}return;}if(!L.p){wild++;wildsets.insert(C);return;}I U=(Z)14*75*k*L.q/((Z)89*(89-14*k)*L.p);if(k==1)U=(Z)14*L.q/((Z)89*L.p);caps[k]=max(caps[k],U);assert(U<100000000);I mult=1;if(k==1)for(int d=2;d<=14;d++)if(miss>>(d-2)&1)mult=lcm(mult,(I)d);for(I v=(last/mult+1)*mult;v<=U;v+=mult){C.push_back(v);rec(C,add(g,v),k-1,v,miss&~bit(v));C.pop_back();}}
int main(int argc,char**argv){int m=atoi(argv[1]);G g={{{0,1},{1,2}}};vector<I>C;int miss=(1<<13)-1;for(int i=1;i<=m;i++){C.push_back(i);g=add(g,i);miss&=~bit(i);}rec(C,g,13-m,m+1,miss);cout<<"DONE m="<<m<<" counts ";for(auto a:counts)cout<<a<<",";cout<<" caps ";for(auto a:caps)cout<<a<<",";cout<<" tests="<<tests<<" hits="<<hits<<" wild="<<wild<<" eq="<<eq<<endl;for(auto &v:wildsets){cout<<"WILD ";printv(v);cout<<endl;}for(auto &v:hitsets){cout<<"HIT ";printv(v);cout<<endl;}for(auto &v:eqsets){cout<<"EQ ";printv(v);cout<<endl;}}

```

## prefix8.out

```
DONE m=8 counts 2,8563,11855,3028,76,1, caps 0,75,107,128,144,85, tests=2 hits=0 wild=0 eq=0

```

## prefix9.out

```
DONE m=9 counts 7,2477,697,50,1,0, caps 0,98,94,76,60,0, tests=7 hits=0 wild=0 eq=2
EQ 1,2,3,4,5,6,7,8,9,11,13,20,84,
EQ 1,2,3,4,5,6,7,8,9,11,13,30,84,

```

## prefix10.out

```
DONE m=10 counts 0,371,44,1,0,0, caps 0,112,68,55,0,0, tests=0 hits=0 wild=0 eq=0

```

## prefix11.out

```
DONE m=11 counts 1,63,1,0,0,0, caps 0,112,75,0,0,0, tests=1 hits=0 wild=0 eq=1
EQ 1,2,3,4,5,6,7,8,9,10,11,13,84,

```

## sub.cpp

```
#include<bits/stdc++.h>
using namespace std;using I=long long;using Z=__int128_t;struct Q{I p,q;};bool operator<(Q a,Q b){return (Z)a.p*b.q<(Z)b.p*a.q;}Q sub(Q b,Q a){Z p=(Z)b.p*a.q-(Z)a.p*b.q,q=(Z)b.q*a.q;assert(p>=0&&p<LLONG_MAX&&q<LLONG_MAX);return{(I)p,(I)q};}using G=vector<pair<Q,Q>>;
G add(const G&g,I v){G out;for(auto[a,b]:g){I k0=max(0LL,(I)((Z)a.p*v/a.q)-1),k1=min(v-1,(I)((Z)b.p*v/b.q)+1);for(I k=k0;k<=k1;k++){Q l=max(a,Q{89*k+7,89*v}),r=min(b,Q{89*k+82,89*v});if(!(r<l))out.push_back({l,r});}}return out;}Q longest(const G&g){Q L{0,1};for(auto[a,b]:g)L=max(L,sub(b,a));return L;}
int scale,total;bool aux,oddonly;I tests=0,hits=0,wild=0;set<vector<I>> eqsets;array<I,4>counts{},caps{};set<vector<I>> wildsets,hitsets;int bit(I v){int m=0;for(int d=2;d<=14;d++)if(v%d==0)m|=1<<(d-2);return m;}void printv(vector<I>C){sort(C.begin(),C.end());for(I a:C)cout<<a<<",";}
void rec(vector<I>&C,const G&g,int k,I last,int miss,I cg){counts[k]++;if(k==0){tests++;if(!longest(g).p && !g.empty()){auto v=C;sort(v.begin(),v.end());eqsets.insert(v);}if(g.empty()){hits++;auto v=C;sort(v.begin(),v.end());hitsets.insert(v);}return;}Q L=longest(g);if(!L.p){auto v=C;sort(v.begin(),v.end());wild++;wildsets.insert(v);return;}I U=(Z)14*75*k*L.q/((Z)89*(89-14*k)*L.p);if(k==1)U=(Z)14*L.q/((Z)89*L.p);caps[k]=max(caps[k],U);assert(U<100000000);I mult=1;if(k==1&&!aux)for(int d=2;d<=14;d++)if(miss>>(d-2)&1)mult=lcm(mult,(I)d);for(I v=(last/mult+1)*mult;v<=U;v+=mult){if(find(C.begin(),C.end(),v)!=C.end()||(oddonly&&v%2==0))continue;I ng=gcd(cg,v);if(!aux&&k==1&&ng!=1)continue;C.push_back(v);rec(C,add(g,v),k-1,v,miss&~bit(v),ng);C.pop_back();}}
int main(int argc,char**argv){scale=atoi(argv[1]);aux=atoi(argv[2]);oddonly=aux&&scale==2;total=aux?2:3;int seen=0;for(int R=0;R<(1<<13);R++)if(__builtin_popcount((unsigned)R)==3){G g={{{0,1},{1,2}}};vector<I>C;int miss=(1<<13)-1;I cg=0;for(int i=1;i<=13;i++)if(!(R>>(i-1)&1)){I v=scale*i;C.push_back(v);g=add(g,v);miss&=~bit(v);cg=gcd(cg,v);}rec(C,g,total,0,miss,cg);if(++seen%50==0)cout<<"progress "<<seen<<" tests "<<tests<<" hits "<<hits<<" wild "<<wild<<endl;}
cout<<"DONE d="<<scale<<" aux="<<aux<<" counts ";for(auto a:counts)cout<<a<<",";cout<<" caps ";for(auto a:caps)cout<<a<<",";cout<<" tests="<<tests<<" hits="<<hits<<" wild="<<wild<<" distinctwild="<<wildsets.size()<<" distincthits="<<hitsets.size()<<endl;for(auto &v:wildsets){cout<<"WILD ";printv(v);cout<<endl;}for(auto &v:hitsets){cout<<"HIT ";printv(v);cout<<endl;}for(auto &v:eqsets){cout<<"EQ ";printv(v);cout<<endl;}}

```

## sub1.out

```
progress 50 tests 4966 hits 0 wild 0
progress 100 tests 6885 hits 0 wild 0
progress 150 tests 7739 hits 0 wild 0
progress 200 tests 8543 hits 0 wild 0
progress 250 tests 9429 hits 0 wild 30
DONE d=1 aux=0 counts 9603,64553,8869,286, caps 0,634,184,131, tests=9603 hits=0 wild=66 distinctwild=1 distincthits=0
WILD 1,2,3,4,5,6,7,8,9,10,11,12,
EQ 1,2,3,4,5,6,7,8,9,10,11,13,84,
EQ 1,2,3,4,5,6,7,8,9,11,13,20,84,
EQ 1,2,3,4,5,6,7,8,9,11,13,30,84,

```

## sub4.cpp

```
#include<bits/stdc++.h>
using namespace std;using I=long long;using Z=__int128_t;struct Q{I p,q;};bool operator<(Q a,Q b){return (Z)a.p*b.q<(Z)b.p*a.q;}Q sub(Q b,Q a){Z p=(Z)b.p*a.q-(Z)a.p*b.q,q=(Z)b.q*a.q;assert(p>=0&&p<LLONG_MAX&&q<LLONG_MAX);return{(I)p,(I)q};}using G=vector<pair<Q,Q>>;
G add(const G&g,I v){G out;for(auto[a,b]:g){I k0=max(0LL,(I)((Z)a.p*v/a.q)-1),k1=min(v-1,(I)((Z)b.p*v/b.q)+1);for(I k=k0;k<=k1;k++){Q l=max(a,Q{89*k+7,89*v}),r=min(b,Q{89*k+82,89*v});if(!(r<l))out.push_back({l,r});}}return out;}Q longest(const G&g){Q L{0,1};for(auto[a,b]:g)L=max(L,sub(b,a));return L;}
int scale,total;bool aux,oddonly;I tests=0,hits=0,wild=0;set<vector<I>> eqsets;array<I,5>counts{},caps{};set<vector<I>> wildsets,hitsets;int bit(I v){int m=0;for(int d=2;d<=14;d++)if(v%d==0)m|=1<<(d-2);return m;}void printv(vector<I>C){sort(C.begin(),C.end());for(I a:C)cout<<a<<",";}
void rec(vector<I>&C,const G&g,int k,I last,int miss,I cg){counts[k]++;if(k==0){tests++;if(!longest(g).p && !g.empty()){auto v=C;sort(v.begin(),v.end());eqsets.insert(v);}if(g.empty()){hits++;auto v=C;sort(v.begin(),v.end());hitsets.insert(v);}return;}Q L=longest(g);if(!L.p){auto v=C;sort(v.begin(),v.end());wild++;wildsets.insert(v);return;}I U=(Z)14*75*k*L.q/((Z)89*(89-14*k)*L.p);if(k==1)U=(Z)14*L.q/((Z)89*L.p);caps[k]=max(caps[k],U);assert(U<100000000);I mult=1;if(k==1&&!aux)for(int d=2;d<=14;d++)if(miss>>(d-2)&1)mult=lcm(mult,(I)d);for(I v=(last/mult+1)*mult;v<=U;v+=mult){if(find(C.begin(),C.end(),v)!=C.end()||(oddonly&&v%2==0))continue;I ng=gcd(cg,v);if(!aux&&k==1&&ng!=1)continue;C.push_back(v);rec(C,add(g,v),k-1,v,miss&~bit(v),ng);C.pop_back();}}
int main(int argc,char**argv){scale=atoi(argv[1]);aux=atoi(argv[2]);oddonly=aux&&scale==2;total=aux?2:4;int seen=0;for(int R=0;R<(1<<13);R++)if(__builtin_popcount((unsigned)R)==4){G g={{{0,1},{1,2}}};vector<I>C;int miss=(1<<13)-1;I cg=0;for(int i=1;i<=13;i++)if(!(R>>(i-1)&1)){I v=scale*i;C.push_back(v);g=add(g,v);miss&=~bit(v);cg=gcd(cg,v);}rec(C,g,total,0,miss,cg);if(++seen%50==0)cout<<"progress "<<seen<<" tests "<<tests<<" hits "<<hits<<" wild "<<wild<<endl;}
cout<<"DONE d="<<scale<<" aux="<<aux<<" counts ";for(auto a:counts)cout<<a<<",";cout<<" caps ";for(auto a:caps)cout<<a<<",";cout<<" tests="<<tests<<" hits="<<hits<<" wild="<<wild<<" distinctwild="<<wildsets.size()<<" distincthits="<<hitsets.size()<<endl;for(auto &v:wildsets){cout<<"WILD ";printv(v);cout<<endl;}for(auto &v:hitsets){cout<<"HIT ";printv(v);cout<<endl;}for(auto &v:eqsets){cout<<"EQ ";printv(v);cout<<endl;}}

```

## sub4.out

```
progress 50 tests 24443 hits 0 wild 0
progress 100 tests 38596 hits 0 wild 0
progress 150 tests 47342 hits 0 wild 0
progress 200 tests 55128 hits 0 wild 0
progress 250 tests 60652 hits 0 wild 0
progress 300 tests 62682 hits 0 wild 0
progress 350 tests 66760 hits 0 wild 0
progress 400 tests 72956 hits 0 wild 0
progress 450 tests 77357 hits 0 wild 0
progress 500 tests 78567 hits 0 wild 5
progress 550 tests 85296 hits 0 wild 55
progress 600 tests 88056 hits 0 wild 105
progress 650 tests 89105 hits 0 wild 155
progress 700 tests 90370 hits 0 wild 205
DONE d=1 aux=0 counts 90579,1329427,451931,35181,715, caps 0,634,184,174,155, tests=90579 hits=0 wild=220 distinctwild=1 distincthits=0
WILD 1,2,3,4,5,6,7,8,9,10,11,12,
EQ 1,2,3,4,5,6,7,8,9,10,11,13,84,
EQ 1,2,3,4,5,6,7,8,9,11,13,20,84,
EQ 1,2,3,4,5,6,7,8,9,11,13,30,84,

```

## sub5.cpp

```
#include<bits/stdc++.h>
using namespace std;using I=long long;using Z=__int128_t;struct Q{I p,q;};bool operator<(Q a,Q b){return (Z)a.p*b.q<(Z)b.p*a.q;}Q sub(Q b,Q a){Z p=(Z)b.p*a.q-(Z)a.p*b.q,q=(Z)b.q*a.q;assert(p>=0&&p<LLONG_MAX&&q<LLONG_MAX);return{(I)p,(I)q};}using G=vector<pair<Q,Q>>;
G add(const G&g,I v){G out;for(auto[a,b]:g){I k0=max(0LL,(I)((Z)a.p*v/a.q)-1),k1=min(v-1,(I)((Z)b.p*v/b.q)+1);for(I k=k0;k<=k1;k++){Q l=max(a,Q{89*k+7,89*v}),r=min(b,Q{89*k+82,89*v});if(!(r<l))out.push_back({l,r});}}return out;}Q longest(const G&g){Q L{0,1};for(auto[a,b]:g)L=max(L,sub(b,a));return L;}
int scale,total;bool aux,oddonly;I tests=0,hits=0,wild=0;set<vector<I>> eqsets;array<I,6>counts{},caps{};set<vector<I>> wildsets,hitsets;int bit(I v){int m=0;for(int d=2;d<=14;d++)if(v%d==0)m|=1<<(d-2);return m;}void printv(vector<I>C){sort(C.begin(),C.end());for(I a:C)cout<<a<<",";}
void rec(vector<I>&C,const G&g,int k,I last,int miss,I cg){counts[k]++;if(k==0){tests++;if(!longest(g).p && !g.empty()){auto v=C;sort(v.begin(),v.end());eqsets.insert(v);}if(g.empty()){hits++;auto v=C;sort(v.begin(),v.end());hitsets.insert(v);}return;}Q L=longest(g);if(!L.p){auto v=C;sort(v.begin(),v.end());wild++;wildsets.insert(v);return;}I U=(Z)14*75*k*L.q/((Z)89*(89-14*k)*L.p);if(k==1)U=(Z)14*L.q/((Z)89*L.p);caps[k]=max(caps[k],U);assert(U<100000000);I mult=1;if(k==1&&!aux)for(int d=2;d<=14;d++)if(miss>>(d-2)&1)mult=lcm(mult,(I)d);for(I v=(last/mult+1)*mult;v<=U;v+=mult){if(find(C.begin(),C.end(),v)!=C.end()||(oddonly&&v%2==0))continue;I ng=gcd(cg,v);if(!aux&&k==1&&ng!=1)continue;C.push_back(v);rec(C,add(g,v),k-1,v,miss&~bit(v),ng);C.pop_back();}}
int main(int argc,char**argv){scale=atoi(argv[1]);aux=atoi(argv[2]);oddonly=aux&&scale==2;total=aux?2:5;int seen=0;for(int R=0;R<(1<<13);R++)if(__builtin_popcount((unsigned)R)==5){G g={{{0,1},{1,2}}};vector<I>C;int miss=(1<<13)-1;I cg=0;for(int i=1;i<=13;i++)if(!(R>>(i-1)&1)){I v=scale*i;C.push_back(v);g=add(g,v);miss&=~bit(v);cg=gcd(cg,v);}rec(C,g,total,0,miss,cg);if(++seen%50==0)cout<<"progress "<<seen<<" tests "<<tests<<" hits "<<hits<<" wild "<<wild<<endl;}
cout<<"DONE d="<<scale<<" aux="<<aux<<" counts ";for(auto a:counts)cout<<a<<",";cout<<" caps ";for(auto a:caps)cout<<a<<",";cout<<" tests="<<tests<<" hits="<<hits<<" wild="<<wild<<" distinctwild="<<wildsets.size()<<" distincthits="<<hitsets.size()<<endl;for(auto &v:wildsets){cout<<"WILD ";printv(v);cout<<endl;}for(auto &v:hitsets){cout<<"HIT ";printv(v);cout<<endl;}for(auto &v:eqsets){cout<<"EQ ";printv(v);cout<<endl;}}

```

## sub5.out

```
progress 50 tests 79584 hits 0 wild 0
progress 100 tests 158203 hits 0 wild 0
progress 150 tests 186183 hits 0 wild 0
progress 200 tests 225986 hits 0 wild 0
progress 250 tests 245258 hits 0 wild 0
progress 300 tests 275807 hits 0 wild 0
progress 350 tests 293865 hits 0 wild 0
progress 400 tests 305692 hits 0 wild 0
progress 450 tests 315638 hits 0 wild 0
progress 500 tests 348441 hits 0 wild 0
progress 550 tests 372727 hits 0 wild 0
progress 600 tests 390467 hits 0 wild 0
progress 650 tests 413523 hits 0 wild 0
progress 700 tests 422248 hits 0 wild 0
progress 750 tests 430169 hits 0 wild 0
progress 800 tests 435703 hits 0 wild 8
progress 850 tests 472525 hits 0 wild 58
progress 900 tests 491413 hits 0 wild 108
progress 950 tests 501194 hits 0 wild 158
progress 1000 tests 510083 hits 0 wild 208
progress 1050 tests 518758 hits 0 wild 258
progress 1100 tests 522879 hits 0 wild 308
progress 1150 tests 528188 hits 0 wild 358
progress 1200 tests 536720 hits 0 wild 408
progress 1250 tests 541706 hits 0 wild 458
DONE d=1 aux=0 counts 543404,19881430,22434436,5994856,118594,1287, caps 0,634,286,379,425,251, tests=543404 hits=0 wild=495 distinctwild=1 distincthits=0
WILD 1,2,3,4,5,6,7,8,9,10,11,12,
EQ 1,2,3,4,5,6,7,8,9,10,11,13,84,
EQ 1,2,3,4,5,6,7,8,9,11,13,20,84,
EQ 1,2,3,4,5,6,7,8,9,11,13,30,84,

```

## inverse.py

```
from fractions import Fraction as F
from math import lcm
from itertools import combinations
from collections import Counter
def merge(A,B):
 C=[];i=j=0
 while i<len(A) and j<len(B):
  l=max(A[i][0],B[j][0]);r=min(A[i][1],B[j][1])
  if l<=r:C.append((l,r))
  if A[i][1]<B[j][1]:i+=1
  else:j+=1
 return C
def add(A,v,l):
 B=[(F(k+l,v),F(k+1-l,v)) for k in range((v+1)//2)]
 return merge(A,B)
def safe(V,l):
 A=[(F(0),F(1,2))]
 for v in V:A=add(A,v,l)
 return A
def longest(A):return max((r-l for l,r in A),default=F(0))
def max_exact(V):
 best=F(0);where=[]
 for d in {a+b for a,b in combinations(V,2)}|{2*v for v in V}:
  for k in range(1,d//2+1):
   h=F(min(min(k*v%d,(-k*v)%d) for v in V),d)
   if h>best:best=h;where=[F(k,d)]
   elif h==best:where.append(F(k,d))
 return best,sorted(set(where))
def allheight(l):
 B=list(range(1,12));I=safe(B,l);L=longest(I)
 # in any interval, measure of bad points <=2lambda*L+2lambda(1-2lambda)/w
 bound=F(4*l*(1-2*l),(1-4*l)*L); print('lambda',l,'intervals',I,'longest',L,'a bound',bound,flush=True)
 hits=[];eq=[];wild=[];n=0;caps=0
 for a in range(13,int(bound)+1):
  J=add(I,a,l);L2=longest(J)
  if not L2:wild.append((a,J));continue
  bound2=int(2*l/L2);caps=max(caps,bound2)
  missing=lcm(*(d for d in range(12,15) if a%d))
  for b in range((a//missing+1)*missing,bound2+1,missing):
   n+=1;K=add(J,b,l)
   if not K:hits.append((a,b,max_exact(B+[a,b])))
   elif not longest(K):eq.append((a,b,max_exact(B+[a,b])))
 print('terminal tests',n,'max B cap',caps,'wild',wild,'strict hits',hits,'equal candidates',eq,flush=True)
# prove threshold then get better if hit
allheight(F(7,89))
for V in [list(range(1,12))+[13,84],list(range(1,10))+[11,13,20,84],list(range(1,10))+[11,13,30,84]]:
 print(V,max_exact(V))

```

## inverse.out

```
lambda 7/89 intervals [(Fraction(7, 89), Fraction(82, 979)), (Fraction(37, 89), Fraction(260, 623))] longest 5/979 a bound 4620/61
terminal tests 1 max B cap 112 wild [] strict hits [] equal candidates [(13, 84, (Fraction(7, 89), [Fraction(37, 89)]))]
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 84] (Fraction(7, 89), [Fraction(37, 89)])
[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 20, 84] (Fraction(7, 89), [Fraction(37, 89)])
[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 30, 84] (Fraction(7, 89), [Fraction(37, 89)])

```
