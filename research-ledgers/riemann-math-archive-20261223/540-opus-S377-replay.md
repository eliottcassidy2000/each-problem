# Exact core closure replays

```cpp
#include <bits/stdc++.h>
using namespace std; using I=long long; using Z=__int128_t;
struct R{I n,d;}; using E=vector<pair<R,R>>;
bool lessR(R a,R b){return (Z)a.n*b.d<(Z)b.n*a.d;}
I fl(Z n,Z d){return n>=0?n/d:-((-n+d-1)/d);}
I ce(Z n,Z d){return -fl(-n,d);}
I first(R a,I r){return ce((Z)14*r*a.n-a.d,(Z)14*a.d);}
I last(R b,I r){return fl((Z)14*r*b.n+b.d,(Z)14*b.d);}
E sub(const E& e,I r){
 E z; for(auto [a,b]:e){R t=a;
  for(I j=first(a,r),J=last(b,r);j<=J;j++){
   R x{14*j-1,14*r},y{14*j+1,14*r};
   if(lessR(t,x)){R c=lessR(x,b)?x:b;if(lessR(t,c))z.push_back({t,c});}
   if(lessR(t,y))t=y;if(!lessR(t,b))break;
  }
  if(lessR(t,b))z.push_back({t,b});
 }return z;
}
bool covers(const E&e,I r){for(auto [a,b]:e)if(first(b,r)>last(a,r))return false;return true;}
I upper(const E&e,int k){I hi=LLONG_MAX;for(auto[a,b]:e){Z n=(Z)b.n*a.d-(Z)a.n*b.d,d=(Z)a.d*b.d;assert(n>0);I u=(6*k*d)/(7*(7-k)*n);hi=min(hi,u);}return hi;}
set<vector<I>>hits;I calls[7],bound[7],tests;
vector<I>C,A;
void go(const E&e,int k,I lo){
 assert(!e.empty());calls[k]++;I hi=upper(e,k);bound[k]=max(bound[k],hi);
 assert(hi<1000000000);
 if(k==1){
   for(I r=lo;r<=hi;r++)if(!binary_search(C.begin(),C.end(),r)){tests++;if(covers(e,r)){vector<I>x=C;x.insert(x.end(),A.begin(),A.end());x.push_back(r);sort(x.begin(),x.end());hits.insert(x);}}
   return;
 }
 for(I r=lo;r<=hi;r++)if(!binary_search(C.begin(),C.end(),r)){
  E z=sub(e,r);assert(!z.empty());A.push_back(r);go(z,k-1,r+1);A.pop_back();
 }
}
void choose(const vector<I>&V,int j,int need,int k){
 if(!need){E e={{{0,1},{1,1}}};for(I r:C)e=sub(e,r);go(e,k,1);return;}
 for(int i=j;i+(need-1)<(int)V.size();i++){C.push_back(V[i]);choose(V,i+1,need-1,k);C.pop_back();}
}
void run(vector<I>V,int k,bool single){
 memset(calls,0,sizeof calls);memset(bound,0,sizeof bound);tests=0;hits.clear();C.clear();A.clear();
 if(single){C=V;E e={{{0,1},{1,1}}};for(I r:C)e=sub(e,r);go(e,k,1);C.clear();}
 else choose(V,0,(int)V.size()-k,k);
 cout<<"case "<<k<<" single "<<single<<" founder ";for(I r:V)cout<<r<<",";cout<<" calls ";for(int i=1;i<=k;i++)cout<<calls[i]<<",";cout<<" bounds ";for(int i=1;i<=k;i++)cout<<bound[i]<<",";cout<<" leaf tests "<<tests<<" hits "<<hits.size()<<"\n";for(auto &x:hits){for(I r:x)cout<<r<<",";cout<<"\n";}cout<<flush;
}
int main(int argc,char**argv){
 int k=argc>1?atoi(argv[1]):4;
 vector<I>A(13),B(11);iota(A.begin(),A.end(),1);iota(B.begin(),B.end(),1);B.push_back(13);B.push_back(24);
 if(k<0){vector<I>C(13+k);iota(C.begin(),C.end(),1);run(C,-k,true);}
 else {run(A,k,false);run(B,k,false);}
}
```

```python
from fractions import Fraction as F
from itertools import combinations
from math import floor,ceil
from collections import Counter
from time import monotonic
lam=F(1,14)
def subtract(E,r):
 out=[]
 for a,b in E:
  j0=ceil(r*a-lam);j1=floor(r*b+lam);t=a
  for j in range(j0,j1+1):
   x=F(14*j-1,14*r);y=F(14*j+1,14*r)
   if t<x:out.append((t,min(x,b)))
   if y>t:t=y
   if t>=b:break
  if t<b:out.append((t,b))
 return out
def essential(C):
 E=[(F(0),F(1))]
 for r in C:E=subtract(E,r)
 return E
def covers(E,r):
 for a,b in E:
  if ceil(r*b-lam)>floor(r*a+lam):return False
 return True
def search(V,k):
 hits=set();calls=Counter();max_bound=Counter();cores=0;start=monotonic()
 for C in combinations(V,len(V)-k):
  C=set(C);E=essential(sorted(C));assert E
  def go(E,left,low,add):
   calls[left]+=1
   L=max(b-a for a,b in E)
   upper=floor(F(6*left,7*(7-left))/L)
   max_bound[left]=max(max_bound[left],upper)
   if left==1:
    for r in range(low,upper+1):
     if r not in C and covers(E,r):
      hits.add(tuple(sorted(C|set(add+[r]))))
    return
   for r in range(low,upper+1):
    if r in C:continue
    EE=subtract(E,r)
    assert EE,('early tight',C,add,r)
    go(EE,left-1,r+1,add+[r])
  go(E,k,1,[])
  cores+=1
 print('k',k,'cores',cores,'calls',calls,'bounds',max_bound,'hits',sorted(hits),'secs',monotonic()-start,flush=True)
 return hits
if __name__=='__main__':
 A=tuple(range(1,14));B=tuple(range(1,12))+(13,24)
 for V in [A,B]:
  print('founder',V,flush=True)
  for k in (1,2,3):
   search(V,k)
```

```python
from core import *
for V in [tuple(range(1,14)),tuple(range(1,12))+(13,24)]:
 print('founder',V)
 for i in V:
  E=essential([a for a in V if a!=i])
  L=max(b-a for a,b in E);hi=floor(1/(7*L))
  good=[r for r in range(1,hi+1) if (r not in V or r==i) and covers(E,r)]
  pmax=max(min((i*t)%1,1-(i*t)%1) for a,b in E for t in (a,b))
  assert pmax<=lam
  print(i,L,hi,good,'phase tolerance',lam-pmax)
```

```text
case 3 single 0 founder 1,2,3,4,5,6,7,8,9,10,11,12,13, calls 26155,5953,286, bounds 76,107,88, leaf tests 17497 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
case 3 single 0 founder 1,2,3,4,5,6,7,8,9,10,11,13,24, calls 32564,6835,286, bounds 62,84,102, leaf tests 17634 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
case 4 single 0 founder 1,2,3,4,5,6,7,8,9,10,11,12,13, calls 388954,208628,23742,715, bounds 76,137,114,104, leaf tests 100431 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
case 4 single 0 founder 1,2,3,4,5,6,7,8,9,10,11,13,24, calls 497141,255831,27392,715, bounds 76,115,114,104, leaf tests 106123 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
case 5 single 0 founder 1,2,3,4,5,6,7,8,9,10,11,12,13, calls 4053104,5361830,1637295,72144,1287, bounds 84,181,185,200,150, leaf tests 409147 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
case 5 single 0 founder 1,2,3,4,5,6,7,8,9,10,11,13,24, calls 5326480,6976160,2117911,84467,1287, bounds 84,157,185,200,150, leaf tests 453919 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
case 6 single 1 founder 1,2,3,4,5,6,7, calls 5870,50176,189890,5567,77,1, bounds 48,103,226,280,210,84, leaf tests 417 hits 2
1,2,3,4,5,6,7,8,9,10,11,12,13,
1,2,3,4,5,6,7,8,9,10,11,13,24,
founder (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13)
1 1/28 4 [1] phase tolerance 0
2 11/728 9 [2] phase tolerance 1/182
3 1/84 12 [3] phase tolerance 0
4 9/1232 19 [4] phase tolerance 1/154
5 1/140 20 [5] phase tolerance 0
6 5/1848 52 [6] phase tolerance 3/154
7 3/208 9 [7] phase tolerance 1/112
8 2/147 10 [8] phase tolerance 1/98
9 1/91 13 [9] phase tolerance 0
10 4/637 22 [10] phase tolerance 3/98
11 1/112 16 [11] phase tolerance 0
12 1/245 35 [12, 24] phase tolerance 3/70
13 1/168 24 [13] phase tolerance 0
founder (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24)
1 3/112 5 [1] phase tolerance 0
2 11/728 9 [2] phase tolerance 1/182
3 1/84 12 [3] phase tolerance 0
4 9/1232 19 [4] phase tolerance 1/154
5 11/1680 21 [5] phase tolerance 0
6 1/176 25 [6] phase tolerance 3/154
7 17/1008 8 [7] phase tolerance 1/112
8 11/2352 30 [8] phase tolerance 1/98
9 1/91 13 [9] phase tolerance 0
10 4/637 22 [10] phase tolerance 3/98
11 1/112 16 [11] phase tolerance 0
13 1/112 16 [13] phase tolerance 0
24 1/245 35 [12, 24] phase tolerance 1/70
```
