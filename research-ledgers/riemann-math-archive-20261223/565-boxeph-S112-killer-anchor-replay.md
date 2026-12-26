# Transfer 565 exact replay
Run scripts from this directory; inverse.py supplies Fraction interval helpers for anchor.py and analytic.py. Compile prefix7correct.cpp with g++ -O3 -std=c++17 and run with argument 7.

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

## peakshort.py

```
from fractions import Fraction as F
from itertools import combinations
from random import Random
from math import lcm
def clear(C,t):return min(min(x*t%1,-x*t%1) for x in C)
def dist(x):return min(x%1,-x%1)
def exact(C):
 D={x+y for x,y in combinations(C,2)}|{2*x for x in C}
 best=F(-1);tmax=set()
 for d in D:
  for k in range(d//2+1):
   t=F(k,d);m=clear(C,t)
   if m>best:best=m;tmax={t}
   elif m==best:tmax.add(t)
 return best,sorted(tmax)
def envelope(C):
 # All individual kinks, and all possible pair intersections.
 D={x+y for x,y in combinations(C,2)}|{y-x for x,y in combinations(sorted(C),2)}|{2*x for x in C}
 ts=sorted({F(k,d) for d in D for k in range(d//2+1)}|{F(1,2)})
 vals=[clear(C,t) for t in ts]
 out=[(ts[0],vals[0])]
 for i in range(1,len(ts)-1):
  if (vals[i]-vals[i-1])*(ts[i+1]-ts[i])!=(vals[i+1]-vals[i])*(ts[i]-ts[i-1]):
   out.append((ts[i],vals[i]))
 out.append((ts[-1],vals[-1]))
 return out
def segment_max(P,W):
 best=F(0)
 for (l,fl),(r,fr) in zip(P,P[1:]):
  assert fl!=fr
  for t in (l,r):best=max(best,min(clear([W],t),fl if t==l else fr))
  t,y,direction=(r,fr,-1) if fr>fl else (l,fl,1)
  s=abs((fr-fl)/(r-l))
  x=W*t%1
  if x>F(1,2):x-=1
  if abs(x)>=y:continue
  delta=(y-direction*x)/(W+s)
  if delta<=r-l:
   z=t+direction*delta
   assert dist(W*z)==y-s*delta
   best=max(best,y-s*delta)
 return best
def peak_formula(P,W):
 mu=max(v for t,v in P)
 best=F(0)
 # full physical circle at endpoints: half circle peaks may have only one side.
 for i,(t,y) in enumerate(P):
  if y!=mu:continue
  x=W*t%1
  if x>F(1,2):x-=1
  if abs(x)>=mu:return mu
  for j,dr in ((i-1,-1),(i+1,1)):
   if j<0 or j>=len(P):continue
   u,z=P[j];s=(mu-z)/abs(t-u)
   delta=(mu-dr*x)/(W+s)
   assert delta<=abs(u-t)
   best=max(best,mu-s*delta)
 return best
rng=Random(565)
tot=0
for size in range(2,9):
 for _ in range(10):
  C=sorted(rng.sample(range(1,33),size));P=envelope(C);H=max(C)
  for W in [1,2,3,5,H+1,H+2,H*2,H*3]:
   if W in C:continue
   m=segment_max(P,W);z=exact(C+[W])[0];assert m==z,(C,W,m,z,P)
   tot+=1
  # explicit threshold from gap between non-global vertex heights and local segment widths
  mu=max(v for t,v in P);gap=min(mu-v for t,v in P if v!=mu)
  ell=min(abs(P[i][0]-P[j][0]) for i in range(len(P)) if P[i][1]==mu for j in [i-1,i+1] if 0<=j<len(P))
  W=int(max(2*mu/ell,2*mu*H/gap))+1
  for v in [W,W+1,W+5]:
   assert peak_formula(P,v)==segment_max(P,v)
print('segment replay',tot,'eventual peak replay',70*3)

```

## peakshort.out

```
segment replay 515 eventual peak replay 210

```

## anchor.py

```
exec(open('inverse.py').read().split('# prove threshold')[0])
from random import Random
from math import gcd
def ceil(x):return -((-x.numerator)//x.denominator)
def anchor(a,b):
 for d in range(1,max(a.denominator,b.denominator)+1):
  k=ceil(a*d)
  if F(k,d)<=b:return F(k,d)
 raise Exception
def hit(I,W,l):
 # strict bad if one integer in open (Wb-l,Wa+l)
 for a,b in I:
  k=(W*b-l).numerator//(W*b-l).denominator+1
  if not k<W*a+l:return True
 return False
def checks(C,l):
 I=safe(C,l)
 if not I:return
 A=[anchor(a,b) for a,b in I]
 P=lcm(*(a.denominator for a in A));E=lcm(*(z.denominator for J in I for z in J))
 for W in range(1,100):
  assert hit(I,W,l)==bool(add(I,W,l))
  if hit(I,W,l):assert hit(I,W+P,l)
 return len(I),P,E,A
for C in [list(range(1,13)),list(range(1,12))+[13],list(range(1,10))+[11,13,20],list(range(1,10))+[11,13,30],sorted(set(range(1,14))-{6})]:
 for l in [F(14,183),F(1,13),F(7,89)]:
  res=checks(C,l);print('core',C,'lambda',l,'components/anchor/endpoints',res)
r=Random(565);n=0
for _ in range(200):
 C=sorted(r.sample(range(1,80),r.randrange(2,13)))
 for l in [F(1,len(C)+1),F(1,len(C)+2)]:
  if checks(C,l):n+=1
print('random nonempty cells',n,'checks',n*99)

```

## anchor.out

```
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] lambda 14/183 components/anchor/endpoints (6, 13, 5072760, [Fraction(1, 13), Fraction(2, 13), Fraction(3, 13), Fraction(4, 13), Fraction(5, 13), Fraction(6, 13)])
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] lambda 1/13 components/anchor/endpoints (6, 13, 13, [Fraction(1, 13), Fraction(2, 13), Fraction(3, 13), Fraction(4, 13), Fraction(5, 13), Fraction(6, 13)])
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] lambda 7/89 components/anchor/endpoints None
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13] lambda 14/183 components/anchor/endpoints (2, 12, 183183, [Fraction(1, 12), Fraction(5, 12)])
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13] lambda 1/13 components/anchor/endpoints (2, 12, 65065, [Fraction(1, 12), Fraction(5, 12)])
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13] lambda 7/89 components/anchor/endpoints (2, 12, 89089, [Fraction(1, 12), Fraction(5, 12)])
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 20] lambda 14/183 components/anchor/endpoints (2, 12, 183183, [Fraction(1, 12), Fraction(5, 12)])
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 20] lambda 1/13 components/anchor/endpoints (2, 12, 65065, [Fraction(1, 12), Fraction(5, 12)])
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 20] lambda 7/89 components/anchor/endpoints (2, 12, 89089, [Fraction(1, 12), Fraction(5, 12)])
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 30] lambda 14/183 components/anchor/endpoints (4, 5772, 16486470, [Fraction(1, 12), Fraction(4, 39), Fraction(11, 37), Fraction(5, 12)])
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 30] lambda 1/13 components/anchor/endpoints (4, 5772, 195195, [Fraction(1, 12), Fraction(4, 39), Fraction(11, 37), Fraction(5, 12)])
core [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 30] lambda 7/89 components/anchor/endpoints (3, 444, 1336335, [Fraction(1, 12), Fraction(11, 37), Fraction(5, 12)])
core [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13] lambda 14/183 components/anchor/endpoints (2, 575, 7137, [Fraction(4, 25), Fraction(4, 23)])
core [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13] lambda 1/13 components/anchor/endpoints (2, 575, 22308, [Fraction(4, 25), Fraction(4, 23)])
core [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13] lambda 7/89 components/anchor/endpoints (2, 575, 152724, [Fraction(4, 25), Fraction(4, 23)])
random nonempty cells 400 checks 39600

```

## grid.py

```
from fractions import Fraction as F
from random import Random
from math import gcd
def dist(x):return min(x%1,-x%1)
def clear(C,t):return min(dist(v*t) for v in C)
r=Random(565);tests=0
lam=F(14,183)
for _ in range(3000):
 # complete nonzero residue set or arbitrary 12 speeds free of 13
 C=sorted([i+13*r.randrange(0,25) for i in range(1,13)] if _%2 else r.sample([i for i in range(1,300) if i%13],12))
 a,H=min(C),max(C);W=13*(r.randrange(H//13+1,40*H//13+1))
 if len(set(v%13 for v in C))<12:
  c=next(i for i in range(1,13) if all(v%13!=i for v in C))
  k=pow(c,-1,13);t=F(k,13)-F(1,13*W)
  assert clear(C+[W],t)>=F(1,13)
 else:
  k=pow(a%13,-1,13);t=F(k,13)-F(1,13*(W+a))
  assert clear(C+[W],t)>=F(W,13*(W+a))
  if F(W,H)>=F(2576,169):
   if W>=182*a:assert clear(C+[W],t)>=lam
   else:
    l=lam/a;u=(1-lam)/H
    assert (u-l)*W>=2*lam
    # earliest safe point from l
    phase=W*l%1
    if phase<lam:tt=l+(lam-phase)/W
    elif phase>1-lam:tt=l+(1+lam-phase)/W
    else:tt=l
    assert tt<=u and clear(C+[W],tt)>=lam
 tests+=1
print('literal residue/shift controls',tests)

```

## grid.out

```
literal residue/shift controls 3000

```

## analytic.py

```
from fractions import Fraction as F
exec(open('inverse.py').read().split('# prove threshold')[0])
B=list(range(1,10))+[11,13,84];l=F(7,89);I=safe(B,l)
assert I==[(F(96,979),F(82,801)),(F(186,623),F(349,1157)),(F(37,89),F(37,89))]
assert F(1,10)>I[0][0] and F(1,10)<I[0][1]
assert 2*l/longest(I)==F(693,19)
for v in [10,20,30]:assert add(I,v,l)==[I[-1]]
print('two positive components, 1/10 interior, cap 693/19, exact equality v=10,20,30')

```

## analytic.out

```
two positive components, 1/10 interior, cap 693/19, exact equality v=10,20,30

```

## prefix7correct.cpp

```
#include<bits/stdc++.h>
using namespace std;using I=long long;using Z=__int128_t;struct Q{I p,q;};bool operator<(Q a,Q b){return (Z)a.p*b.q<(Z)b.p*a.q;}Q sub(Q b,Q a){Z p=(Z)b.p*a.q-(Z)a.p*b.q,q=(Z)b.q*a.q;assert(p>=0&&p<LLONG_MAX&&q<LLONG_MAX);return{(I)p,(I)q};}using G=vector<pair<Q,Q>>;
G add(const G&g,I v){G out;for(auto[a,b]:g){I k0=max(0LL,(I)((Z)a.p*v/a.q)-1),k1=min(v-1,(I)((Z)b.p*v/b.q)+1);for(I k=k0;k<=k1;k++){Q l=max(a,Q{89*k+7,89*v}),r=min(b,Q{89*k+82,89*v});if(!(r<l))out.push_back({l,r});}}return out;}Q longest(const G&g){Q L{0,1};for(auto[a,b]:g)L=max(L,sub(b,a));return L;}

I tests=0,hits=0,eq=0,wild=0;array<I,7> counts{},caps{};set<vector<I>> wildsets,hitsets,eqsets;int bit(I v){int m=0;for(int d=2;d<=14;d++)if(v%d==0)m|=1<<(d-2);return m;}void printv(vector<I>C){for(I a:C)cout<<a<<",";}
void rec(vector<I>&C,const G&g,int k,I last,int miss){counts[k]++;Q L=longest(g);if(k==0){tests++;if(g.empty()){hits++;hitsets.insert(C);}else if(!L.p){eq++;eqsets.insert(C);}return;}if(!L.p){wild++;wildsets.insert(C);return;}I U=(Z)14*75*k*L.q/((Z)89*(89-14*k)*L.p);if(k==1)U=(Z)14*L.q/((Z)89*L.p);caps[k]=max(caps[k],U);assert(U<100000000);I mult=1;if(k==1)for(int d=2;d<=14;d++)if(miss>>(d-2)&1)mult=lcm(mult,(I)d);for(I v=(last/mult+1)*mult;v<=U;v+=mult){C.push_back(v);rec(C,add(g,v),k-1,v,miss&~bit(v));C.pop_back();}}
int main(int argc,char**argv){int m=atoi(argv[1]);G g={{{0,1},{1,2}}};vector<I>C;int miss=(1<<13)-1;for(int i=1;i<=m;i++){C.push_back(i);g=add(g,i);miss&=~bit(i);}rec(C,g,13-m,m+1,miss);cout<<"DONE m="<<m<<" counts ";for(auto a:counts)cout<<a<<",";cout<<" caps ";for(auto a:caps)cout<<a<<",";cout<<" tests="<<tests<<" hits="<<hits<<" wild="<<wild<<" eq="<<eq<<endl;for(auto &v:wildsets){cout<<"WILD ";printv(v);cout<<endl;}for(auto &v:hitsets){cout<<"HIT ";printv(v);cout<<endl;}for(auto &v:eqsets){cout<<"EQ ";printv(v);cout<<endl;}}

```

## prefix7correct.out

```
DONE m=7 counts 55,79750,4182492,28026463,96362,259,1, caps 0,133,974,1490,1668,983,267, tests=55 hits=0 wild=0 eq=0

```
