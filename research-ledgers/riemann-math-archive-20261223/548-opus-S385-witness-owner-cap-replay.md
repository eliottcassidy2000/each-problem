# Replay transfer 548

Python exact local, density, and floor-sum checks:
```python
from fractions import Fraction as F
from math import floor,ceil,gcd
def tooth(v,j):return (F(14*j-1,14*v),F(14*j+1,14*v))
def covered(I,vs):
 a,b=I; arcs=sorted((max(a,l),min(b,r)) for v in vs for j in range(floor(v*a)-1,ceil(v*b)+2) for l,r in [tooth(v,j)] if max(a,l)<=min(b,r))
 x=a
 for l,r in arcs:
  if l>x:return False
  x=max(x,r)
  if x>=b:return True
 return False
def blocks(v,x):return min(v*x%1,-v*x%1)<=F(1,14)
# Strict point branching loses a closed-cover seam.
x=F(1,14);I=(x-F(1,1000),x+F(1,1000))
assert covered(I,[13,15])
assert all(min(v*x%1,-v*x%1)==F(1,14) for v in [13,15])
print('touching',I,x,[(v,tooth(v,1)) for v in [13,15]])
# Infinite family: two near-adjacent teeth with numerator-one gap;
# mediant gives the sole midpoint-covering high frequency.
for v in range(20,10000,7): # v ≡6 mod 7
 assert v%7==6
 i=(6*v-1)//7; w=v+1
 l1,r1=tooth(v,i);l2,r2=tooth(w,i+1)
 assert l2-r1==F(1,14*v*w)
 # use unreduced endpoint numerators; their mediant, denominator 14*(2v+1)
 h=14*(v+w); x=F((14*i+1)+(14*(i+1)-1),h)
 assert r1<x<l2
 delta=min(x-l1,r2-x)
 E=(x-delta,x+delta);L=2*delta
 B=floor(F(3,4)/L)
 assert covered(E,[v,w,h]) and not blocks(v,x) and not blocks(w,x) and blocks(h,x)
 assert h>B
 if v in (20,104,1000): print('bounded-branch failure',v,w,h,'E',E,'x',x,'B',B)
print('infinite family checked',len(range(20,10000,7)))
# Exact density and prefix counting.
from random import Random
rng=Random(548)
for _ in range(5000):
 q=rng.randint(2,160);p=rng.randrange(1,q);d=gcd(p,q);p//=d;q//=d
 T=rng.randrange(1,600);A=T//q;R=T%q
 actual=sum(14*min(w*p%q,-w*p%q)<=q for w in range(1,T+1))
 prediction=A*(2*(q//14)+1)+sum(14*min(w*p%q,-w*p%q)<=q for w in range(1,R+1))
 assert actual==prediction
print('rational prefix checks 5000')
# Euclidean prefix count (index w=0..N-1). General b and a nonnegative.
def fs(N,q,a,b):
 ans=0
 while True:
  ans+=N*(N-1)//2*(a//q)+N*(b//q)
  a%=q;b%=q
  y=a*N+b
  if y<q:return ans
  N,b=divmod(y,q);q,a=a,q
def hitprefix(N,p,q,strict=False):# w=0..N-1
 b=(q-1 if strict else q)//14
 return N+fs(N,q,p,b)-fs(N,q,p,q-b-1)
def hits(L,H,p,q,strict=False):
 def pref(n):return hitprefix(n,p,q,strict)
 out=[]
 def visit(a,b,c,d):
  if c==d:return
  if d-c==b-a+1:out.extend(range(a,b+1));return
  m=(a+b)//2; t=pref(m+1)
  visit(a,m,c,t);visit(m+1,b,t,d)
 visit(L,H,pref(L),pref(H+1))
 return out
for _ in range(10000):
 q=rng.randint(2,10000);p=rng.randrange(1,q);d=gcd(p,q);p//=d;q//=d
 N=rng.randrange(0,1000);L=rng.randrange(0,500);H=L+rng.randrange(0,300)
 for strict in [False,True]:
  def hit(w):
   z=14*min(w*p%q,-w*p%q)
   return z<q if strict else z<=q
  assert hitprefix(N,p,q,strict)==sum(hit(w) for w in range(N))
  assert hits(L,H,p,q,strict)==[w for w in range(L,H+1) if hit(w)]
print('Euclidean prefix and listing 40000 assertions')
# The midpoint owner's height divided by the archive cap can grow without bound.
for v in range(20,10000,7):
 i=(6*v-1)//7; w=v+1
 l1,r1=tooth(v,i);l2,r2=tooth(w,i+1)
 h0=14*(v+w);x=F(28*i+14,h0)
 D=min(x-l1,r2-x);B=floor(F(3,4)/(2*D))
 h=h0*(v//14); assert (h*x).denominator==1
 le,re=tooth(h,int(h*x)); assert le<=r1<l2<=re
 assert h>B and F(h,B)>=F(3*v,8) # coarse linear lower bound
 if v in (20,104,1000):print('unbounded owner',v,w,h,'cap',B,'ratio',F(h,B))
print('unbounded ratio replay',len(range(20,10000,7)))

```

Output:
```text
touching (Fraction(493, 7000), Fraction(507, 7000)) 1/14 [(13, (Fraction(1, 14), Fraction(15, 182))), (15, (Fraction(13, 210), Fraction(1, 14)))]
bounded-branch failure 20 21 574 E (Fraction(10207, 12054), Fraction(253, 294)) x 35/41 B 54
bounded-branch failure 104 105 2926 E (Fraction(262711, 307230), Fraction(1261, 1470)) x 179/209 B 274
bounded-branch failure 1000 1001 28014 E (Fraction(24030007, 28042014), Fraction(12013, 14014)) x 1715/2001 B 2626
infinite family checked 1426
rational prefix checks 5000
Euclidean prefix and listing 40000 assertions
unbounded owner 20 21 574 cap 54 ratio 287/27
unbounded owner 104 105 20482 cap 274 ratio 10241/137
unbounded owner 1000 1001 1988994 cap 2626 ratio 994497/1313
unbounded ratio replay 1426

```

Finite-height pair-slot C++ replay:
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
 for(int q=2;q<=2*H;q++)for(int p=1;p*2<=q;p++)if(gcd(p,q)==1){Z m=0;points++;for(int v=1;v<=H;v++){int r=p*v%q;if(14*min(r,q-r)<=q)m|=Z(1)<<(v-1);}if(!m){cout<<"empty mask at "<<p<<"/"<<q<<"\n";return 0;}uniq.insert(m);}
 vector<Z> vs(uniq.begin(),uniq.end());sort(vs.begin(),vs.end(),[](Z a,Z b){int x=pc(a),y=pc(b);return x!=y?x<y:a<b;});
 for(Z m:vs){bool redundant=0;for(Z q:masks)if((q&m)==q){redundant=1;break;}if(!redundant)masks.push_back(m);}
 cout<<"H "<<H<<" points "<<points<<" unique "<<vs.size()<<" minimal "<<masks.size()<<" sizes ";map<int,int>hist;for(Z v:masks)hist[pc(v)]++;for(auto [x,n]:hist)cout<<x<<":"<<n<<",";cout<<flush<<"\n";
 vector<int>todo(masks.size());iota(todo.begin(),todo.end(),0);go(0,all,13,todo);
 cout<<"H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" packdead "<<packdead<<" shrink "<<shrink<<" slotprune "<<slotprune<<" slotreduce "<<slotreduce<<" pairprune "<<pairprune<<" pairreduce "<<pairreduce<<" wildcard "<<wild<<" hits "<<hits.size()<<"\n";for(auto &v:hits){int d=0;for(int x:v){cout<<x<<",";d=gcd(d,x);}cout<<" gcd="<<d<<"\n";}cout<<flush;
}

```

Completed outputs through H100 (run with H as argument):
```text
H 40 points 983 unique 604 minimal 226 sizes 3:7,4:73,5:128,6:16,7:2,
H 40 nodes 2084 dead 0 packdead 396 shrink 5 slotprune 894 slotreduce 4513 pairprune 1 pairreduce 2 wildcard 0 hits 4
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
H 64 points 2511 unique 1594 minimal 601 sizes 4:2,5:4,6:10,7:92,8:337,9:135,10:21,
H 64 nodes 128928 dead 0 packdead 28755 shrink 26 slotprune 68200 slotreduce 354983 pairprune 340 pairreduce 960 wildcard 0 hits 6
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
H 80 points 3903 unique 2495 minimal 952 sizes 6:4,7:4,8:20,9:72,10:458,11:335,12:40,13:14,15:5,
H 80 nodes 1171638 dead 0 packdead 300438 shrink 157 slotprune 638284 slotreduce 3247600 pairprune 6857 pairreduce 16605 wildcard 0 hits 9
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
H 90 points 4940 unique 3150 minimal 1206 sizes 6:2,7:2,8:5,9:9,10:75,11:289,12:654,13:137,14:10,15:17,16:6,
H 90 nodes 4709233 dead 0 packdead 1159611 shrink 393 slotprune 2703200 slotreduce 13706561 pairprune 33131 pairreduce 73378 wildcard 0 hits 9
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
H 100 points 6116 unique 3916 minimal 1475 sizes 7:2,8:3,9:3,10:16,11:25,12:202,13:757,14:368,15:69,16:20,18:8,19:2,
H 100 nodes 16077905 dead 0 packdead 4228925 shrink 1070 slotprune 9263876 slotreduce 47300689 pairprune 115564 pairreduce 224503 wildcard 0 hits 11
1,2,3,4,5,6,7,8,9,10,11,12,13, gcd=1
1,2,3,4,5,6,7,8,9,10,11,13,24, gcd=1
2,4,6,8,10,12,14,16,18,20,22,24,26, gcd=2
2,4,6,8,10,12,14,16,18,20,22,26,48, gcd=2
3,6,9,12,15,18,21,24,27,30,33,36,39, gcd=3
3,6,9,12,15,18,21,24,27,30,33,39,72, gcd=3
4,8,12,16,20,24,28,32,36,40,44,48,52, gcd=4
4,8,12,16,20,24,28,32,36,40,44,52,96, gcd=4
5,10,15,20,25,30,35,40,45,50,55,60,65, gcd=5
6,12,18,24,30,36,42,48,54,60,66,72,78, gcd=6
7,14,21,28,35,42,49,56,63,70,77,84,91, gcd=7

```
