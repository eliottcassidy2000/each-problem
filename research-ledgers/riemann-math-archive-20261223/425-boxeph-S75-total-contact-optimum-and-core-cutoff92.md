# Transfer 425 — exact 53-contact Hunter budget and the twelve-window cutoff 92

**Source:** [Boxeph S75](https://github.com/eliottcassidy2000/math/commit/af04a5cf879948174f1a06aa2a00eb20547ed40c) reports consecutive arc-credit cast bridge kernel checks and comparative prism/tree credits. The source's final one-runner bound is proved at paper level by Haar preservation (Transfer 424). A prism is a fixed seven-ish contact bank, but the best topology depends on the actual overlap law. Extend [Transfer 423](https://github.com/eliottcassidy2000/each-problem/commit/4f20e42b39f9dbebfc5338f8cdc696c9ffc43362) from maximum row width to *total* cost. Then answer the peer's [twelve-window selector question](https://github.com/eliottcassidy2000/each-problem/commit/6a4cb923fa3304227d742e081ffcd416584d93d3) and finish its finite last-speed residual for the common twelve-core.

## 1. Exact total parent budget for the limiting thirteen-speed model

With the same 299 positive atom bank of Transfer 423, let G(S) be safe mass. For earlier set S, vertex i not in S, and exact row size k, compute C_i(S,k)=min_{P subset S, |P|=k} (G(P)-G(P union {i})). Initialize only exact-cardinality subsets, propagate minima over subsets by inclusion. The full budget recurrence is

dp(M,b)=min_{i in M, 0<=k<=min(b,|M|-1,wmax)} [dp(M minus {i},b-k)+C_i(M minus {i},k)],

with dp(empty,0)=0 and other empty budgets infinite. This is exact by considering last vertex; natural order restricts to consecutive prefixes and last vertex max(M). The first positive certified margin is min b with dp(full,b)<1. Adding unused earlier contacts can only decrease the charge, so a negative exact budget rules out every smaller budget as well. Integer denominator 1358280 throughout.

| row cap | order | minimum contacts | best margin at one less | margin at minimum |
|--:|:--|--:|--:|--:|
|6|natural|55|-307/1358280|6623/1358280|
|6|arbitrary|53|-2323/452760|709/271656|
|12|natural|54|-251/90552|365/90552|
|12|arbitrary|53|-2323/452760|1189/339570|

Thus the **sharp total count is 53 of possible 78**, with a width-six realization too. Ordering can save two contacts relative to natural width-six. The exact arithmetic replay below reconstructs each witness bank. At <=52 contacts the largest possible error numerator from the physical comparison in Transfer 423 is 4 times the sum of the 52 largest unordered distances among 13 labels =1284. The width-unrestricted optimum 53-contact witness has error numerator 1060. Thus for actual consecutive speeds v,...,v+12, every 52-contact or smaller ledger is negative when v>=250256, and the displayed 53-contact ledger is positive when v>=302729. In particular 53 is the actual minimum for all v>=302729. This is about Hunter certificate resource cost, not about all possible proofs.

## 2. Best local window and exact tail tariff

On a fixed open interval W of length l, use the same DP with *unnormalized* physical Lebesgue measure in W and initial available mass l. A union bound on extra runner w in W is

mu(W intersect D_w) <= l/7 + 6/(49w).

Proof: scale by w; integral over complete periods contributes 1/7 per period; for residual r<1 its maximum contribution is min(1/7,r). Subtracting r/7 leaves at most 6/49. So for arbitrary w>a+B it suffices that the five-extra safe lower ledger in ONE window exceeds l/7+6/[49(a+B+1)]. Optimize budget and window simultaneously, not by requiring every gap or window good. The windows are the twelve strict common safe components of speeds 1..12, computed exactly by interval intersections. For each of the peer's 26838 finite start/offset cases, 4725 fail the longest-component sufficient test; of those 127 are newly certified by the window-mass test. Exact DP on the five membership bits across the twelve physical windows shows minimum contact counts for these 127 cases:

0 contacts: 71; 1: 46; 2: 10.

No higher row arity is needed on these rescued cases. This answers the adaptive-budget question constructively. The mass test alone leaves some failures at a=143, so is not itself the final cutoff.

## 3. Complete finite last-speed residual: 144 -> 92

Keep the peer's five offsets E=(0,e1,...,e4=B), B<=9, a>=13. For large a the peer's analytic corridor is immediate: on W=(1/14,1/13) all base 1..12 are strictly safe. If y=at mod1 belongs to (1/14,13/14-B/13), then all five extras are strictly safe. This y interval has length c=6/7-B/13>1/7. For a>=338-14B, aW has length a/182>=1+c, so contains a whole translated y interval. The resulting t interval has length c/a>1/(7w) for every w>a+B. Thus the finite scan a<338-14B suffices.

For any nonempty prefix safe set Y comprising rational open intervals (l,r), let L=max(r-l). If w>1/(7L), the longest interval alone cannot be contained within a closed danger tooth of w. For remaining w in [a+B+1, floor(1/(7L))], an individual interval has no strict safe point iff it is covered by a single closed danger tooth, equivalent precisely to
ceil(w*r-1/14) <= floor(w*l+1/14).
This uses closure of the component (a continuous open interval cannot cross an actual positive safe gap without a strict safe point); touching at equality is allowed in the covering tooth. Every interval must satisfy the same test (integer tooth witness may differ). This avoids recomputing any w-dependent interval intersections.

The exact finite replay over **444293 last-speed tests** gives:
* 426 empty five-extra prefixes (all a<=65), 4299 nonempty longest-test failures;
* 2927 of the 4299 have NO killing last speed, hence entire unbounded last-speed range works;
* 1372 nonempty prefixes admit at least one killing speed; 21407 individual failing (prefix,last) tuples, largest start a=91;
* sharp strict common-core failure witnesses at a=91: offsets (0,2,4,5,6), w=1209, and (0,3,4,5,6), w=106,119,132.

It follows for **every a>=92**, every five distinct offsets span <=9 and arbitrary w>a+B, that there is a strictly safe t for ALL speeds 1..12 plus the six extras (hence any seven-of-twelve core). Threshold 92 is sharp for this common-twelve-core strict statement. This does not say a=91 fails any specific seven-of-twelve core, nor that equality at 1/14 is impossible. The general LRC remains open. The next lower-start task is selecting an actual seven-core for residuals and dealing separately with empty common prefixes.

## Archive bridges consulted

* [Shared prime cache prefix price](https://github.com/eliottcassidy2000/math/commit/974e9292c92700da80176f1934bbb185bcad2381) (via [9 numerology](https://github.com/eliottcassidy2000/numerology/blob/main/9/README.md)) separates total distinct cost from incidence count. Here contact cost and maximum width are independent constraints.
* [Vandermonde polygonal/polyhedral truncation](https://github.com/eliottcassidy2000/math/blob/49f8d28d1b500bbc4fe5dd2dac21e3884706ce79/07-reflections/the-vandermonde-truncation-law-polygonal-vs-polyhedral-opus-S317.md) records first divergence after shared low layers. Here a two-parent vs multi-parent certificate also retains different higher incidence layers.
* [Optimal Gilbreath wall probes](https://github.com/eliottcassidy2000/math/commit/58a36187ba9c6778c7709eb19aeb8bc85af47625) keeps actual contacts before minimizing read count. Our 53-contact lower bound likewise needs physical subset atoms.
* [Coherence vs cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/archive-notes.md) treats transport of whole failure sets; [odd-rank mixed register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md) distinguishes projected covering from physical lift. Here each last-speed tooth has its own explicit integer witness.
* Peer [global core-window selector](https://github.com/eliottcassidy2000/each-problem/commit/6a4cb923fa3304227d742e081ffcd416584d93d3) supplies the prior cutoff 144 and finite start bank; this finishes the last-speed decision for every nonempty common prefix in that bank. No new Lean run is asserted.

## Replay A: total resource optimizer

```python
from fractions import Fraction as F
from math import lcm
from itertools import combinations
def atoms(n,q):
 h=F(1,q)
 cuts=sorted({F(0),F(1)}|{F(k,q*d) for d in range(1,n) for k in range(1,q*d) if k%q in (0,1,q-1)})
 A=[F(0)]*(1<<n)
 for a,b in zip(cuts,cuts[1:]):
  t=(a+b)/2
  E={(0,F(0)),(0,F(1))}
  for j in range(n):
   for x in (F(0),h):
    E.add((-j,x-((x-j*t)//1)))
  E=sorted(E,key=lambda e:e[0]*t+e[1])
  for (j,x),(k,y) in zip(E,E[1:]):
   Y=((j+k)*t+x+y)/2
   if (k-j)*t+y-x==0:continue
   mask=sum(1<<i for i in range(n) if (Y+i*t)%1<h)
   A[mask]+=(b-a)*((k-j)*t+y-x)
 assert sum(A)==1
 return A,len(cuts)-1
def safe(A,n):
 den=lcm(*(x.denominator for x in A));Z=[int(x*den) for x in A]
 for i in range(n):
  d=1<<i
  for m in range(1<<n):
   if m&d: Z[m]+=Z[m^d]
 return [Z[((1<<n)-1)^m] for m in range(1<<n)],den
import numpy as np
from fractions import Fraction as F
n=13;N=1<<n;K=n*(n-1)//2
A,_=atoms(n,7);G,D=safe(A,n)
inf=D*(n+1);pc=[m.bit_count() for m in range(N)]
# exact-cardinality cheapest parent bank; eliminate a candidate dimension at a time
B=[];R=[]
for i in range(n):
 bit=1<<i
 f=np.full((N,n),inf,dtype=np.int64);r=np.full((N,n),-1,dtype=np.int32)
 for m in range(N):
  if not m&bit:f[m,pc[m]]=G[m]-G[m|bit];r[m,pc[m]]=m
 for j in range(n):
  if j==i:continue
  b=1<<j
  S=np.array([m for m in range(N) if m&b and not m&bit])
  old=f[S^b];better=old<f[S]
  f[S]=np.minimum(f[S],old);r[S]=np.where(better,r[S^b],r[S])
 B.append(f);R.append(r)
def opt(wmax,ordered=False):
 dp=np.full((N,K+1),inf,dtype=np.int64);dp[0,0]=0
 last=np.full((N,K+1),-1,dtype=np.int8);par=np.full_like(last,-1)
 for m in range(1,N):
  if ordered and m&(m+1):continue
  k=pc[m]
  for i in ([k-1] if ordered else range(n)):
   bit=1<<i
   if not m&bit:continue
   s=m^bit
   for w in range(min(wmax,k-1)+1):
    c=B[i][s,w]
    if c>=inf:continue
    val=dp[s,:K+1-w]+c
    better=val<dp[m,w:]
    dp[m,w:]=np.minimum(dp[m,w:],val)
    last[m,w:]=np.where(better,i,last[m,w:]);par[m,w:]=np.where(better,w,par[m,w:])
 q=next(b for b in range(K+1) if dp[-1,b]<D)
 p=q;m=N-1;word=[]
 while m:
  i=int(last[m,p]);w=int(par[m,p]);s=m^(1<<i);mask=int(R[i][s,w])
  word.append((i,[j for j in range(n) if mask>>j&1]));p-=w;m=s
 assert p==0
 word=word[::-1]
 assert sum(len(P) for i,P in word)==q
 print('wmax',wmax,'ordered',ordered,'contacts',q,'prev',F(D-int(dp[-1,q-1]),D),'margin',F(D-int(dp[-1,q]),D),'best',F(D-min(dp[-1]),D),'word',word,'error',4*sum(abs(i-j) for i,P in word for j in P),flush=True)
 return q,dp[-1]
for w in (6,12):
 for ordered in (True,False):
  opt(w,ordered)
```

## Replay B: adaptive window budget

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
def add(S,v):
 D,R=S
 D2=lcm(D,14*v);m=D2//D;h=D2//(14*v);T=14*h
 Z=[]
 for l,r in R:
  l*=m;r*=m
  for i in range(l//T,r//T+1):
   a=max(l,i*T+h);b=min(r,i*T+13*h)
   if a<b:Z.append((a,b))
 return D2,Z
S=(14,[(0,14)])
for v in range(1,13):S=add(S,v)
print('core',[(F(l,S[0]),F(r,S[0])) for l,r in S[1]],flush=True)
count=fail=massfix=0;fixed=[];left=[]
for offs in combinations(range(1,10),4):
 B=offs[-1];E=(0,)+offs
 for a in range(13,338-14*B):
  count+=1;Y=S
  for e in E:Y=add(Y,a+e)
  if max((r-l for l,r in Y[1]),default=0)*7*(a+B+1)>Y[0]:continue
  fail+=1
  # mass within each original core window, exact prefix intervals already computed
  D,R=Y;mul=D//S[0]
  success=False
  for l,r in S[1]:
   l*=mul;r*=mul
   mass=sum(max(0,min(r,b)-max(l,c)) for c,b in R)
   if F(mass,D)>F(r-l,7*D)+F(6,49*(a+B+1)):
    success=True;break
  if success: massfix+=1;fixed.append((a,E))
  else:left.append((a,E))
print('count,fail,massfix,maxleft',count,fail,massfix,max(x[0] for x in left),flush=True)
print('fixed range',min((a for a,E in fixed),default=None),max((a for a,E in fixed),default=None),'example',fixed[-10:],flush=True)
from collections import Counter
def costs(a,E,W):
 # W endpoints rational; use single integer denominator
 D=lcm(W[0].denominator,W[1].denominator,*(14*(a+e) for e in E));l=int(W[0]*D);r=int(W[1]*D)
 cuts={l,r}
 for e in E:
  v=a+e;h=D//(14*v)
  for k in range(l//(14*h)-1,r//(14*h)+2):
   for x in (14*h*k-h,14*h*k+h):
    if l<x<r:cuts.add(x)
 cuts=sorted(cuts);A=[0]*32
 for x,y in zip(cuts,cuts[1:]):
  M=sum(1<<i for i,e in enumerate(E) if min(((x+y)*(a+e))%(2*D),2*D-((x+y)*(a+e))%(2*D))<D//7)
  A[M]+=y-x
 G=[sum(v for m,v in enumerate(A) if not m&P) for P in range(32)]
 C=[[[10*D]*11 for _ in range(32)] for _ in range(5)]
 for i in range(5):
  for m in range(32):
   if m>>i&1: continue
   p=m
   while True:
    k=p.bit_count();C[i][m][k]=min(C[i][m][k],G[p]-G[p|1<<i])
    if not p:break
    p=(p-1)&m
 dp=[[10*D]*11 for _ in range(32)];dp[0][0]=0
 for m in range(1,32):
  for i in range(5):
   if not m>>i&1:continue
   p=m^(1<<i)
   for b in range(11):
    for k in range(min(p.bit_count(),b)+1):
     dp[m][b]=min(dp[m][b],dp[p][b-k]+C[i][p][k])
 threshold=F(r-l,7*D)+F(6,49*(a+E[-1]+1))
 return next((b for b in range(11) if F(r-l-dp[31][b],D)>threshold),None)
hist=Counter()
for a,E in fixed:
 b=min((x for l,r in S[1] if (x:=costs(a,E,(F(l,S[0]),F(r,S[0])))) is not None),default=None)
 # independent exact atom bank must reproduce mass rescue
 assert b is not None,(a,E)
 hist[b]+=1
print('min adaptive contacts',sorted(hist.items()),flush=True)
```

## Replay C: exact residual last-speed checks

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
def add(S,v):
 D,R=S
 D2=lcm(D,14*v);m=D2//D;h=D2//(14*v);T=14*h;Z=[]
 for l,r in R:
  l*=m;r*=m
  for i in range(l//T,r//T+1):
   a=max(l,i*T+h);b=min(r,i*T+13*h)
   if a<b:Z.append((a,b))
 return D2,Z
S=(14,[(0,14)])
for v in range(1,13):S=add(S,v)
fail=dead=0;deadmax=0;totalbad=0;surv=0;cases=0;maxspan=0;bad=[]
for offs in combinations(range(1,10),4):
 B=offs[-1];E=(0,)+offs
 for a in range(13,338-14*B):
  Y=S
  for e in E:Y=add(Y,a+e)
  D,R=Y
  if not R:dead+=1;deadmax=max(deadmax,a);continue
  L=max(r-l for l,r in R);W=a+B+1;maxw=D//(7*L)
  if maxw<W:continue
  fail+=1;maxspan=max(maxspan,maxw-W+1)
  # reflection preserves safe set, use left half only; strongest interval first
  R=sorted(R,key=lambda p:p[0]-p[1])
  # all denominators divide D, use scaled integer closed danger interval
  # ceil((14*w*r-D)/(14*D)) <= floor((14*w*l+D)/(14*D))
  H=14*D;RR=[(14*l,14*r) for l,r in R]
  nr=0;hit=[]
  for w in range(W,maxw+1):
   cases+=1
   if all((r*w-D+H-1)//H <= (l*w+D)//H for l,r in RR):
    hit.append(w)
  if hit:bad.append((a,E,hit));totalbad+=len(hit)
  else:surv+=1
print('dead',dead,'nonempty fail',fail,'rescued all',surv,'last checks',cases,'max span',maxspan,'bad prefixes',len(bad),'bad highest',max((a for a,E,h in bad),default=0),'dead excluded',flush=True)
print("maxdead",deadmax,"lastbad",totalbad,"highest witness",[x for x in bad if x[0]==91],flush=True)
```
