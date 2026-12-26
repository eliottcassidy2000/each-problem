# Transfer 520 replay

Run universal520.py, multipart519.py (threshold bound), then python gen520.py 13 > 13.in and python gen520.py 0 > all.in; g++ -O3 fast520.cc -o fast520; ./fast520 < 13.in; ./fast520 < all.in. All dependencies below.

## mst519.py

```
from fractions import Fraction as F
from math import gcd,isqrt
from itertools import combinations
def cov(a,b,q=7):
 g=gcd(a,b);A=a//g;B=b//g;r=F(B%q,q);s=F(A%q,q)
 h=min(r,s) if (A//q-B//q)%2==0 else max(F(0),r+s-1)
 return (h-r*s)/(A*B)
def bank(eps,ratio=None):
 # universal deficit <= 1/(4AB)
 bound=int(F(1,4)/eps)
 V={}
 for a in range(1,isqrt(bound)+1):
    for b in range(a+1,bound//a+1):
     if gcd(a,b)>1 or ratio and b>ratio*a:continue
     d=-cov(a,b)
     if d>=eps:V[F(b,a)]=d
 return V
def clique_witness(V,t,k):
 # any bad clique can be dilated to start at 1, so remaining vertices are ratios in V >=t
 R=[a for a,d in V.items() if d>=t];N=len(R);R.sort()
 if k==2:return [F(1),R[0]] if R else None
 A=[0]*N
 for i,a in enumerate(R):
  for j in range(i+1,N):
   if V.get(R[j]/a,F(0))>=t:A[i]|=1<<j
 def rec(X,s):
  if len(s)==k-1:return [F(1)]+[R[i] for i in s]
  if X.bit_count()<k-1-len(s):return None
  while X:
   i=(X&-X).bit_length()-1;X^=1<<i
   if X.bit_count()+1<k-1-len(s):break
   C=rec(X&A[i],s+[i])
   if C:return C
  return None
 return rec((1<<N)-1,[])
def bounds(eps,ratio=None):
 V=bank(eps,ratio);ds=sorted(set(V.values()));D=[];print('ratios',ratio,'N',len(V),'thresholds',len(ds))
 for k in range(2,8):
  lo=-1;hi=len(ds)
  while hi-lo>1:
   m=(lo+hi)//2
   if clique_witness(V,ds[m],k):lo=m
   else:hi=m
  d=eps if lo<0 else ds[lo];D.append(d)
  print(k,d, float(d),clique_witness(V,d,k))
 print('Hunter lower',F(6,49)-sum(D),float(F(6,49)-sum(D)))
 return D
if __name__=='__main__':
 bounds(F(1,4900),13)
 bounds(F(1,4900))

```

## multipart519.py

```
from mst519 import *
from collections import Counter
def multipart(V,t,k,n=7,ratio=None):
    R=sorted([a for a,d in V.items() if d>=t]);U=set(R)|{1/a for a in R}
    ri={a:i for i,a in enumerate(R)};N=len(R)
    # necessary degree: smallest component size <=floor(n/k)
    if 2*N<n-n//k:return None
    A=[0]*N
    for i,a in enumerate(R):
        for z in R:
            j=ri.get(a*z)
            if j is not None:A[i]|=1<<j
    def bad(a,b):return b/a in U
    def extend(reps):
        if k==n:return [[a] for a in reps]
        C=[]
        for j,r in enumerate(reps):
            other=[a for h,a in enumerate(reps) if h!=j]
            P={other[0]*u for u in U if other[0]*u>r}
            if ratio:P={a for a in P if a<=ratio}
            P.difference_update(reps)
            for a in other[1:]:P.intersection_update({a*u for u in U})
            C.extend((a,j) for a in P)
        C.sort()
        G=[[a] for a in reps];used=set(reps)
        def more(i,t):
            if not t:return [g[:] for g in G]
            if len(C)-i<t:return None
            for h in range(i,len(C)):
                a,j=C[h]
                if a in used or any(not bad(a,b) for z,g in enumerate(G) if z!=j for b in g):continue
                used.add(a);G[j].append(a)
                ans=more(h+1,t-1)
                if ans:return ans
                G[j].pop();used.remove(a)
            return None
        return more(0,n-k)
    def rec(X,s):
        if len(s)==k-1:return extend([F(1)]+[R[i] for i in s])
        if X.bit_count()<k-1-len(s):return None
        while X:
            i=(X&-X).bit_length()-1;X^=1<<i
            if X.bit_count()+1<k-1-len(s):break
            ans=rec(X&A[i],s+[i])
            if ans:return ans
        return None
    return rec((1<<N)-1,[])
def calc(eps,ratio=None):
 V=bank(eps,ratio);ds=sorted(set(V.values()));D=[]
 for k in range(2,8):
    lo=-1;hi=len(ds)
    while hi-lo>1:
        m=(lo+hi)//2
        if multipart(V,ds[m],k,ratio=ratio):lo=m
        else:hi=m
    d=eps if lo<0 else ds[lo];D.append(d)
    print(k,d,multipart(V,d,k,ratio=ratio),flush=True)
 print('Hunter lower',F(6,49)-sum(D),float(F(6,49)-sum(D)),flush=True)
 return D
if __name__=='__main__':
 calc(F(1,4900),13)
 calc(F(1,4900))

```

## cut520.py

```
from mst519 import *
from itertools import combinations
from functools import lru_cache
from math import lcm
@lru_cache(None)
def cost(a,b):
 r=b/a
 return max(F(0),-cov(r.denominator,r.numerator))
def solve(t,ratio=None):
 R=sorted(bank(t,ratio))
 U=set(R)|{1/r for r in R}
 D={}
 N=0;best=F(0);w=None
 for b in R:
  A=sorted({b*r for r in U if b*r>1 and b*r!=b and (not ratio or b*r<=ratio)})
  B=[r for r in R if r>b]
  C=[F(1),b]+A+B; C=sorted(set(C)); idx={a:i for i,a in enumerate(C)}
  W=[[cost(a,z) if a!=z else F(0) for z in C] for a in C]
  den=lcm(*(v.denominator for row in W for v in row))
  M=[[int(v*den) for v in row] for row in W]
  IA=[idx[a] for a in A];IB=[idx[a] for a in B]
  i,j=idx[F(1)],idx[b]
  bmax=int(best*den); local=None
  def test(X):
   nonlocal N,bmax,local
   N+=1
   X=list(X);u=X.pop();ds=[M[u][v] for v in X];s=0
   while X:
    k=min(range(len(X)),key=ds.__getitem__);s+=ds[k];u=X.pop(k);ds.pop(k)
    for h,v in enumerate(X):ds[h]=min(ds[h],M[u][v])
   if s>bmax:bmax=s;local=tuple(sorted(C[v] for v in X0))
  # enumerate B side (containing b) and common A side, 1 and b fixed
  for k in range(6):
   if k>len(IB):break
   for Y in combinations(IB,k):
    XA=[a for a in IA if a not in Y and all(W[a][y]>=t for y in Y)]
    if len(XA)<5-k:continue
    for Z in combinations(XA,5-k):
     X0=(i,j)+Y+Z;test(X0)
  if local:
   s=F(bmax,den)
   if s>best: best=s;w=local; print('best',t,ratio,b,best,float(best),w,'count',N,flush=True)
 print('TOTAL',t,ratio,N,best,w,flush=True)
 return best,w
if __name__=='__main__':
 for ratio in [13,None]:
  solve(F(1,392),ratio)
```

## gen520.py

```
from cut520 import *
def emit(ratio):
 R=sorted(bank(F(1,392),ratio));U=set(R)|{1/r for r in R};print(len(R))
 for b in R:
  A=sorted({b*r for r in U if b*r>1 and b*r!=b and (not ratio or b*r<=ratio)})
  B=[r for r in R if r>b];C=sorted(set([F(1),b]+A+B));idx={a:i for i,a in enumerate(C)}
  W=[[cost(a,z) if a!=z else F(0) for z in C] for a in C]
  d=lcm(392,539,490,*(v.denominator for row in W for v in row))
  assert d.bit_length()<55
  print(len(C),len(A),len(B),idx[F(1)],idx[b],d,d//392,d//(490 if ratio else 539)*(3 if ratio else 4))
  print(*(idx[a] for a in A));print(*(idx[a] for a in B))
  for row in W:print(*(int(v*d) for v in row))
  print(*(str(a) for a in C))
if __name__=='__main__':emit(int(__import__('sys').argv[1]) or None)
```

## universal520.py

```
from mst519 import *
for q in range(2,40):
    v=min((F(1,q*q)+cov(a,b,q),a,b) for a in range(1,2*q) for b in range(a+1,3*q) if gcd(a,b)==1)
    assert v==(F(1,q*(2*q-1)),1,2*q-1)
for V,goal in [((6,20,22,33,60,66,72),F(3,490)),((18,66,242,363,726,792,858),F(4,539))]:
    P={a:a for a in V}
    def root(a):
        while P[a]!=a:a=P[a]
        return a
    T=[]
    for w,a,b in sorted((max(F(0),-cov(a,b)),a,b) for a,b in combinations(V,2)):
        if root(a)!=root(b):P[root(a)]=root(b);T.append((w,a,b))
    assert sum(w for w,*_ in T)==goal
    print(V,T,goal)
print('38 finite q audits; two exact sharpness witnesses')
```

## fast520.cc

```
#include<bits/stdc++.h>
using namespace std;
using ll=long long;
ll M[100][100],d,t,cap,best; int n,i,j; vector<int>A,B,Y; vector<string>C; long long cnt=0,above=0; int X[7]; vector<int>w;
void test(){
 ++cnt;ll z[7];bool used[7]={};for(int k=0;k<7;k++)z[k]=M[X[0]][X[k]];used[0]=true;ll s=0;
 for(int k=1;k<7;k++){int a=-1;for(int h=1;h<7;h++)if(!used[h]&&(a<0||z[h]<z[a]))a=h;s+=z[a];used[a]=true;for(int h=1;h<7;h++)if(!used[h])z[h]=min(z[h],M[X[a]][X[h]]);}
 if(s>cap)above++;
 if(s>best){best=s;w.assign(X,X+7);}
}
void moreA(const vector<int>&P,int start,int k){if(k==7){test();return;}for(int h=start;h+(7-k)<=(int)P.size();h++){X[k]=P[h];moreA(P,h+1,k+1);}}
void moreB(int start,int k,const vector<int>&P){
 moreA(P,0,k);
 if(k==7)return;
 for(int h=start;h<(int)B.size();h++){int b=B[h];vector<int>Q;for(auto a:P)if(a!=b&&M[a][b]>=t)Q.push_back(a);if(k+1+(int)Q.size()+(int)B.size()-h-1<7)continue;X[k]=b;moreB(h+1,k+1,Q);}
}
int main(){int r;cin>>r;while(r--){int a,b;cin>>n>>a>>b>>i>>j>>d>>t>>cap;A.resize(a);B.resize(b);C.resize(n);for(int&x:A)cin>>x;for(int&x:B)cin>>x;for(int x=0;x<n;x++)for(int y=0;y<n;y++)cin>>M[x][y];for(auto&x:C)cin>>x;X[0]=i;X[1]=j;best=-1;moreB(0,2,A);cout<<C[j]<<" "<<best<<"/"<<d<<" ";for(auto x:w)cout<<C[x]<<",";cout<<" "<<cnt<<" above "<<above<<endl;}cout<<"TOTAL "<<cnt<<" above "<<above<<endl;return above!=0;}
```

## 13.out

```
8/5 88016500/30270240000 1,8/5,22/5,16/3,36/5,52/5,64/5, 6650 above 0
9/5 308880000/68108040000 1,9/5,81/25,81/20,6,33/5,81/10, 11480 above 0
9/4 61776000/13621608000 1,9/4,5/4,81/20,81/16,15/2,33/4, 14945 above 0
8/3 151866000/54486432000 1,8/3,11/4,9/2,8,10,12, 17409 above 0
11/4 833976000/199783584000 1,11/4,11/9,55/36,99/20,99/16,121/16, 19488 above 0
10/3 183474720/29967537600 1,10/3,11/3,11/2,10,11,12, 21072 above 0
11/3 917373600/149837688000 1,11/3,11/2,10,11,12,13, 22326 above 0
9/2 1359072000/299675376000 1,9/2,27/22,27/20,2,5/2,81/10, 23371 above 0
11/2 41184000/9081072000 1,11/2,11/9,3/2,33/20,22/9,55/18, 23959 above 0
13/2 65340000/16648632000 1,13/2,13/11,13/9,39/22,39/20,26/11, 24478 above 0
8 61389900/19978358400 1,8,16/11,16/9,12/5,32/11,32/9, 24961 above 0
25/3 3180228480/973944972000 1,25/3,50/39,50/33,50/27,25/11,5/2, 25429 above 0
9 7550400/1664863200 1,9,18/11,2,27/11,27/10,4, 26222 above 0
10 7550400/1664863200 1,10,10/9,20/11,20/9,30/11,3, 27509 above 0
11 44616000/9837828000 1,11,11/10,11/9,2,22/9,3, 29511 above 0
12 301158000/49189140000 1,12,12/11,6/5,24/11,36/11,18/5, 32514 above 0
25/2 32123520/9837828000 1,25/2,25/24,25/22,5/4,25/18,3/2, 36882 above 0
13 4633200/756756000 1,13,13/12,13/11,13/10,26/11,39/11, 43070 above 0
TOTAL 43070 above 0
```

## all.out

```
8/5 14563692000/3723239520000 1,8/5,10/3,25/3,12,25,40, 76190 above 0
9/5 37992240000/8377288920000 1,9/5,81/25,81/20,6,33/5,81/10, 155747 above 0
9/4 17096508000/3350915568000 1,9/4,6,81/8,27,243/4,90, 241970 above 0
8/3 23313420000/6701831136000 1,8/3,24/5,22/3,12,52/3,24, 338351 above 0
11/4 103280443200/24573380832000 1,11/4,121/12,99/8,121/8,55/2,143/2, 448401 above 0
10/3 112836952800/18430035624000 1,10/3,100/9,110/9,55/3,100/3,110/3, 575776 above 0
11/3 45590688000/6143345208000 1,11/3,121/9,121/6,121/3,44,143/3, 724540 above 0
9/2 236818296000/36860071248000 1,9/2,27/20,2,81/4,54,243/2, 899095 above 0
11/2 91181376000/12286690416000 1,11/2,3/2,121/6,121/4,121/2,66, 1103830 above 0
13/2 717420132000/159726975408000 1,13/2,13/11,26/11,117/4,65,169, 1343688 above 0
8 718726115250/159726975408000 1,8,16/9,64/3,36,96,320, 1623385 above 0
25/3 4172459765760/1197952315560000 1,25/3,50/39,50/33,25/11,100/33,250/3, 1949024 above 0
9 2037333870000/399317438520000 1,9,18/11,2,27/10,4,108, 2326829 above 0
10 2579500404000/399317438520000 1,10,20/11,30/11,3,100/3,110, 2763054 above 0
11 2963394720000/399317438520000 1,11,2,3,121/3,121/2,121, 3265139 above 0
12 987798240000/133105812840000 1,12,12/11,24/11,36/11,44,66, 3841668 above 0
25/2 3109284921600/798634877040000 1,25/2,25/22,25/13,25/11,50/11,125, 4500698 above 0
13 2963394720000/399317438520000 1,13,13/12,13/11,26/11,39/11,143/3, 5251467 above 0
24 538487235000/133105812840000 1,24,3,9,15,66,108, 6102146 above 0
25 1491575342400/399317438520000 1,25,2,25/11,50/11,275/3,250, 7064744 above 0
26 1817928684000/399317438520000 1,26,13/5,143/2,143,169,286, 8150752 above 0
27 592045740000/92150178120000 1,27,9/4,6,243/4,90,243/2, 9372516 above 0
40 52239330000/10238908680000 1,40,40/27,10/3,80/9,15,90, 10743270 above 0
41 30579120000/10238908680000 1,41,41/27,41/26,41/25,41/13,82/25, 12277209 above 0
TOTAL 12277209 above 0
```
