# Transfer 554 replay

Compile C++ and run each H=30,40,50,64,80,100, concatenate output into tower.out; then run Python files in the same directory.

C++ complete exact antichain test:
```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=long long;using Z=__uint128_t;
int H;vector<Z> masks;Z all;I nodes=0,dead=0,packdead=0,wild=0,leaf=0,shrink=0,slotprune=0,slotreduce=0,pairprune=0,pairreduce=0;set<vector<int>> hits;
int pc(Z x){return __builtin_popcountll((U)x)+__builtin_popcountll((U)(x>>64));}
int low(Z x){U l=(U)x;return l?__builtin_ctzll(l):64+__builtin_ctzll((U)(x>>64));}
void record(Z a){vector<int>v;while(a){int i=low(a);v.push_back(i+1);a&=a-1;}hits.insert(v);}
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
 set<Z>uniq;I points=0;
 for(int q=2;q<=2*H;q++)for(int p=1;p*2<=q;p++)if(gcd(p,q)==1){Z m=0;points++;for(int v=1;v<=H;v++){int r=p*v%q;if(27*min(r,q-r)<=2*q)m|=Z(1)<<(v-1);}if(!m){cout<<"empty mask at "<<p<<"/"<<q<<"\n";return 0;}uniq.insert(m);}
 vector<Z> vs(uniq.begin(),uniq.end());sort(vs.begin(),vs.end(),[](Z a,Z b){int x=pc(a),y=pc(b);return x!=y?x<y:a<b;});
 for(Z m:vs){bool redundant=0;for(Z q:masks)if((q&m)==q){redundant=1;break;}if(!redundant)masks.push_back(m);}
 cout<<"H "<<H<<" points "<<points<<" unique "<<vs.size()<<" minimal "<<masks.size()<<" sizes ";map<int,int>hist;for(Z v:masks)hist[pc(v)]++;for(auto [x,n]:hist)cout<<x<<":"<<n<<",";cout<<flush<<"\n";
 vector<int>todo(masks.size());iota(todo.begin(),todo.end(),0);go(0,all,13,todo);
 cout<<"H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" packdead "<<packdead<<" shrink "<<shrink<<" slotprune "<<slotprune<<" slotreduce "<<slotreduce<<" pairprune "<<pairprune<<" pairreduce "<<pairreduce<<" wildcard "<<wild<<" hits "<<hits.size()<<"\n";for(auto &v:hits){int d=0;for(int x:v){cout<<x<<",";d=gcd(d,x);}cout<<" gcd="<<d<<"\n";}cout<<flush;
}


```

Completed output through H100:
```text
H 30 points 551 unique 333 minimal 108 sizes 2:7,3:57,4:40,5:4,
H 30 nodes 288 dead 0 packdead 28 shrink 4 slotprune 98 slotreduce 385 pairprune 1 pairreduce 2 wildcard 0 hits 6
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,12,26, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
1,2,3,4,5,6,7,8,9,11,12,13,20, gcd=1
1,2,3,4,5,6,7,8,9,11,13,20,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
H 40 points 983 unique 607 minimal 229 sizes 3:7,4:37,5:157,6:25,7:3,
H 40 nodes 2918 dead 0 packdead 528 shrink 12 slotprune 1241 slotreduce 5643 pairprune 6 pairreduce 19 wildcard 0 hits 10
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,12,26, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,36, gcd=1
1,2,3,4,5,6,7,8,9,11,12,13,20, gcd=1
1,2,3,4,5,6,7,8,9,11,13,20,24, gcd=1
1,2,3,4,5,6,7,8,9,11,13,20,36, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,22,24,26,40, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
H 50 points 1522 unique 961 minimal 347 sizes 3:1,4:8,5:16,6:185,7:129,8:1,9:7,
H 50 nodes 20141 dead 0 packdead 4160 shrink 19 slotprune 9965 slotreduce 53452 pairprune 30 pairreduce 83 wildcard 0 hits 12
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,12,26, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,36, gcd=1
1,2,3,4,5,6,7,8,9,11,12,13,20, gcd=1
1,2,3,4,5,6,7,8,9,11,13,20,24, gcd=1
1,2,3,4,5,6,7,8,9,11,13,20,36, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
2,4,6,8,10,12,14,16,18,22,24,26,40, gcd=2
2,4,6,8,10,12,14,16,18,22,26,40,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
H 64 points 2511 unique 1592 minimal 591 sizes 4:1,5:5,6:4,7:56,8:251,9:234,10:34,12:6,
H 64 nodes 197102 dead 0 packdead 41750 shrink 53 slotprune 106434 slotreduce 522225 pairprune 1599 pairreduce 4128 wildcard 0 hits 15
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,12,26, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,36, gcd=1
1,2,3,4,5,6,7,8,9,11,12,13,20, gcd=1
1,2,3,4,5,6,7,8,9,11,13,20,24, gcd=1
1,2,3,4,5,6,7,8,9,11,13,20,36, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,24,52, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
2,4,6,8,10,12,14,16,18,22,24,26,40, gcd=2
2,4,6,8,10,12,14,16,18,22,26,40,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,33,36,39,60, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
H 80 points 3903 unique 2487 minimal 947 sizes 6:4,7:2,8:7,9:26,10:270,11:521,12:96,13:15,15:6,
H 80 nodes 2645337 dead 0 packdead 590919 shrink 270 slotprune 1530665 slotreduce 7533182 pairprune 24081 pairreduce 55062 wildcard 0 hits 23
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,12,26, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,36, gcd=1
1,2,3,4,5,6,7,8,9,11,12,13,20, gcd=1
1,2,3,4,5,6,7,8,9,11,13,20,24, gcd=1
1,2,3,4,5,6,7,8,9,11,13,20,36, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,24,52, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,72, gcd=2
2,4,6,8,10,12,14,16,18,22,24,26,40, gcd=2
2,4,6,8,10,12,14,16,18,22,26,40,48, gcd=2
2,4,6,8,10,12,14,16,18,22,26,40,72, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,36,78, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
3,6,9,12,15,18,21,24,27,33,36,39,60, gcd=3
3,6,9,12,15,18,21,24,27,33,39,60,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
4,8,12,16,20,24,28,32,36,44,48,52,80, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
H 100 points 6116 unique 3889 minimal 1490 sizes 7:1,8:4,9:2,10:9,11:13,12:103,13:418,14:704,15:187,16:29,17:4,18:10,19:6,
H 100 nodes 31727639 dead 0 packdead 7336530 shrink 2811 slotprune 19272879 slotreduce 91054054 pairprune 359200 pairreduce 622691 wildcard 0 hits 27
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,12,26, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,36, gcd=1
1,2,3,4,5,6,7,8,9,11,12,13,20, gcd=1
1,2,3,4,5,6,7,8,9,11,13,20,24, gcd=1
1,2,3,4,5,6,7,8,9,11,13,20,36, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,24,52, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,72, gcd=2
2,4,6,8,10,12,14,16,18,22,24,26,40, gcd=2
2,4,6,8,10,12,14,16,18,22,26,40,48, gcd=2
2,4,6,8,10,12,14,16,18,22,26,40,72, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,36,78, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
3,6,9,12,15,18,21,24,27,33,36,39,60, gcd=3
3,6,9,12,15,18,21,24,27,33,39,60,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
4,8,12,16,20,24,28,32,36,40,44,52,96, gcd=4
4,8,12,16,20,24,28,32,36,44,48,52,80, gcd=4
4,8,12,16,20,24,28,32,36,44,52,80,96, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
5,10,15,20,25,30,35,40,45,55,60,65,100, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
7,14,21,28,35,42,49,56,63,70,77,84,91, gcd=7

```

check.py:
```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
def peaks(V):
 Q={a+b for a in V for b in V};best=F(0);T=set()
 for q in Q:
  for p in range(1,q//2+1):
   n=min(min(v*p%q,-v*p%q) for v in V);M=F(n,q)
   if M>best:best=M;T=set()
   if M==best:T.add(F(p,q))
 return best,sorted(T)
def read():
 seen=set()
 for l in open(__import__('pathlib').Path(__file__).with_name('tower.out')):
  if 'gcd=' not in l:continue
  V=tuple(map(int,l.split(' gcd=')[0].strip(',').split(',')));g=gcd(*V)
  V=tuple(v//g for v in V)
  if V in seen:continue
  seen.add(V);M,T=peaks(V)
  assert M<=F(2,27)
  print('primitive',V,'M',M,'T',T,'cover14',any(v%14==0 for v in V))
  for t in T:
   q=t.denominator;a=t.numerator;m=M*q
   assert m.denominator==1;m=int(m)
   res=sorted(v*a%q for v in V);gaps=[y-x for x,y in zip(res,res[1:])]
   print('  q,m',q,m,'tower',q==13*m+1,'distinct',len(set(res)),'small gaps',sum(d<m for d in gaps),'multiple',sum(r%m==0 for r in res),'res',res)
read()

```

Output:
```text
primitive (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13) M 1/14 T [Fraction(1, 14), Fraction(3, 14), Fraction(5, 14)] cover14 False
  q,m 14 1 tower True distinct 13 small gaps 0 multiple 13 res [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
  q,m 14 1 tower True distinct 13 small gaps 0 multiple 13 res [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
  q,m 14 1 tower True distinct 13 small gaps 0 multiple 13 res [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
primitive (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 26) M 2/27 T [Fraction(2, 27)] cover14 False
  q,m 27 2 tower True distinct 13 small gaps 1 multiple 12 res [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 25]
primitive (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24) M 1/14 T [Fraction(1, 14), Fraction(3, 14), Fraction(5, 14)] cover14 False
  q,m 14 1 tower True distinct 12 small gaps 1 multiple 13 res [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 13]
  q,m 14 1 tower True distinct 12 small gaps 1 multiple 13 res [1, 2, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13]
  q,m 14 1 tower True distinct 12 small gaps 1 multiple 13 res [1, 2, 3, 5, 6, 7, 8, 8, 9, 10, 11, 12, 13]
primitive (1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 20) M 2/27 T [Fraction(8, 27)] cover14 False
  q,m 27 2 tower True distinct 13 small gaps 4 multiple 6 res [2, 5, 7, 8, 10, 13, 15, 16, 18, 21, 23, 24, 25]
primitive (1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 20, 24) M 2/27 T [Fraction(8, 27)] cover14 False
  q,m 27 2 tower True distinct 13 small gaps 4 multiple 6 res [2, 3, 5, 7, 8, 10, 13, 16, 18, 21, 23, 24, 25]
primitive (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 36) M 3/41 T [Fraction(17, 41)] cover14 False
  q,m 41 3 tower False distinct 13 small gaps 2 multiple 4 res [3, 6, 10, 13, 16, 17, 20, 23, 27, 30, 34, 37, 38]
primitive (1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 20, 36) M 2/27 T [Fraction(8, 27)] cover14 False
  q,m 27 2 tower True distinct 12 small gaps 4 multiple 7 res [2, 5, 7, 8, 10, 13, 16, 18, 18, 21, 23, 24, 25]

```

lift.py:
```python
from fractions import Fraction as F
from math import gcd,lcm
def mval(V,t):return min(min(v*t%1,-v*t%1) for v in V)
def best(V):
 return max((F(min(min(v*p%q,-v*p%q) for v in V),q),F(p,q)) for q in {a+b for a in V for b in V} for p in range(q//2+1))
for m in (2,14,28):
 q=13*m+1;t=F(m,q);V=list(range(1,13))+[13*m]
 for i in (2,3,4,5,6,7,8,9,10,11):
  W=sorted([v for v in V if v!=i]+[i+q*i])
  assert mval(W,t)==mval(V,t)==t
  assert all(any(v%d==0 for v in W) for d in range(2,14))
  p=next((F(a,b) for b in range(14,100) for a in range(1,b//2+1) if gcd(a,b)==1 and mval(W,F(a,b))>F(1,13)),None)
  if p:
   print('m',m,'lift',i,'to',i+q*i,'local',t,'new witness',p,mval(W,p),'cover14',any(v%14==0 for v in W));break

```

Output:
```text
m 2 lift 2 to 56 local 2/27 new witness 7/15 2/15 cover14 True
m 14 lift 2 to 368 local 14/183 new witness 8/17 2/17 cover14 True
m 28 lift 2 to 732 local 28/365 new witness 7/15 2/15 cover14 True

```

towertheorem.py:
```python
from fractions import Fraction as F
from random import Random
def best(V):
 vbest=F(0);T=set()
 for q in {a+b for a in V for b in V}:
  for p in range(q//2+1):
   m=min(min(v*p%q,-v*p%q) for v in V)
   if m*q==0:continue
   if m*vbest.denominator>vbest.numerator*q:vbest=F(m,q);T=set()
   if m*vbest.denominator==vbest.numerator*q:T.add(F(p,q))
 return vbest,T
checks=0
for n in range(2,16):
 for k in (1,2,3,5,14):
  V=tuple(range(1,n))+(n*k,)
  M,T=best(V)
  assert M==F(k,n*k+1)
  if k>=2:assert T=={F(k,n*k+1)}
  checks+=1
print('tower theorem exact replays',checks)
# arbitrary fixed rational bank; constructive fresh witness.
from math import gcd,lcm,isqrt
def phase(v,t):return min(v*t%1,-v*t%1)
V=list(range(1,13))+[182];t0=F(14,183);T0=F(8,17);C=[v for v in V if v!=2]
assert min(phase(v,T0) for v in C)>=F(2,17)
for D0 in [1,17,17*19*23, lcm(*range(2,101))]:
 D=lcm(D0,183,*range(2,15))
 p=1009
 # D may include p, use another prime to get coprime modulus
 while gcd(D,p)!=1 or any(p%d==0 for d in range(2,isqrt(p)+1)):p+=1
 a=round(F(8*p,17));t=F(a,p)
 assert all(phase(v,t)>F(1,13) for v in C)
 j=((p//2)*pow(a,-1,p)-2)*pow(D,-1,p)%p
 w=2+D*(j+p)
 W=C+[w]
 assert w>182 and all(any(v%d==0 for v in W) for d in range(2,15))
 assert all(phase(v,t)>F(1,13) for v in W)
 assert phase(w,t0)==phase(2,t0) and w% D==2
 print('finite bank period',D0,'lift digits',len(str(w)),'new witness',t,'gap',min(phase(v,t) for v in W))

```

Output:
```text
tower theorem exact replays 70
finite bank period 1 lift digits 11 new witness 475/1009 gap 118/1009
finite bank period 17 lift digits 12 new witness 475/1009 gap 118/1009
finite bank period 7429 lift digits 15 new witness 475/1009 gap 118/1009
finite bank period 69720375229712477164533808935312303556800 lift digits 45 new witness 475/1009 gap 118/1009

```

fano.py:
```python
from itertools import combinations
from collections import Counter
R=[{(i+j)%7 for j in (1,2,4)} for i in range(7)]
for k in range(8):
 H=Counter(len(set().union(*(R[i] for i in J))) for J in combinations(range(7),k))
 print('rows',k,'distinct carrier cost histogram',dict(sorted(H.items())))

```

Output:
```text
rows 0 distinct carrier cost histogram {0: 1}
rows 1 distinct carrier cost histogram {3: 7}
rows 2 distinct carrier cost histogram {5: 21}
rows 3 distinct carrier cost histogram {6: 28, 7: 7}
rows 4 distinct carrier cost histogram {6: 7, 7: 28}
rows 5 distinct carrier cost histogram {7: 21}
rows 6 distinct carrier cost histogram {7: 7}
rows 7 distinct carrier cost histogram {7: 1}

```
