# Transfer 495 — critical six-tail confinement at 1/12: first speed at most 6310

Source: [Klein S315](https://github.com/eliottcassidy2000/math/commit/d08a88098ee7896cc86310ff47aef7fe7ce92747), which records complete radius three, failure of a top-degree hitting-set count at radius four, and the exact first-moment ceiling r*2h<1. The exact interval-owner recursion of Transfer 494 now closes radii up to six at h=2/25. Here we attack a different, genuinely critical boundary problem: six outside teeth at h=1/12, where r*2h=1 and the earlier owner cutoff has no positive slack.

**Result.** Let B be any six-element subset of {1,...,12}, let a be the least of six distinct outside speeds, and suppose M(B union tails)<=1/12. Let W be the length of the longest strictly good interval of B in [0,1/2] at this threshold. Then

```
  a <= floor(281775/(2183 W)) <= 6310.
```

All 924 literal B bases were checked, and their minimum W is exactly 9/440 at B={1,4,7,9,10,11}, interval [49/132,47/120]. The root-specific first-speed caps range from 1445 to 6310; there are 2,575,146 named choices with a>=13, compared with 169 million from the recent [first-cluster smoothing cap](https://app.slack.com/archives/C0CR5PHT4LR/p1798286443020909). This is a further effective bound, not the complete critical census. It does not solve seven replacements at 2/25, where the surplus is positive.

## 1. Physical pair overlap in a fully covered interval

Put h=1/12, alpha=1/6, and I a literal live interval of B of length W. The six closed bad teeth must cover I. By periodic averaging the excess multiplicity satisfies

```
  int_I (depth-1)_+ <= 6 alpha(1-alpha)/a = 5/(6a).
```

Every individual pair overlap, and the sum of pair overlaps incident with any one named tail, is bounded by the right side. The latter is a star bound: at each point in the named bad set the other bad sets contribute exactly depth−1, and outside it they contribute zero.

For two speeds u<v choose a reduced Dirichlet relation qv=pu+r with 1<=q<=M=85, p>=q, gcd(p,q)=1 and |r|/u<=e=1/85. The nearest rational approximation to v/u supplies this relation, including its actual integer residual r. On a frozen period of length q/u, centered at t0, the physical fast phase is (p+epsilon)x+c where x is normalized time in [-1/2,1/2] and epsilon=r/u. Replacing it by p x+c is a one-sided change in tooth mass. As in [Transfer 481](https://github.com/eliottcassidy2000/each-problem/commit/3dddedd5ea4a6f9ef5f98b975aa605ac20e7e9c7), its maximal loss over one complete normalized period is at most |epsilon| K_p, where

```
 K_p=[1+(p+1+e)^2]/[4p(p-e)].
```

Proof: an endpoint at y moves to p y/(p+epsilon), and all endpoints whose displacement meets the normalized period satisfy |y|<=(1+e/p)/2. On each half-axis the sign of motion is fixed, so only one endpoint lattice of spacing 1/p can lose bad mass. Integrate |x| on length-1/p cells centered at the affected endpoints, using convexity. Each half is enclosed by [-1/(2p),(p+1+e)/(2p)] or its reflection, giving the displayed constant on multiplying by |epsilon|/(p-e). In particular K_p decreases with p.

The frozen overlap is the periodized trapezoid

```
 J_pq(theta) = (1/pq) sum_{j in Z} max(0,min(2 min(P,Q),P+Q-|j+theta|)),
 P=p/12, Q=q/12.
```

This follows by identifying the q slow/p fast circular teeth and counting their pairwise center differences; the coprime condition makes all pq difference classes distinct. Its mean is alpha²=1/36. Its Fourier coefficients away from zero are products of the coefficients at frequencies pn and qn of the original tooth indicator, hence J>=1/36-1/(3pq) by the absolute Fourier tail. For p+q>6, the finite minimum over p<=24 at the piecewise-linear breakpoints is 1/72 (p,q=4,3). For p>=24 the Fourier bound is already at least 1/72. Therefore the uniform lower bound

```
 G(q)=max(1/72,1/36-1/(3q²))
```

holds whenever p+q>6. It is independent of the actual initial phase.

For p+q<=6 the trapezoid has at most one nonzero translated summand except at boundaries, maximum 1/(6p), Lipschitz constant 1/(pq). Averaging over a full frozen period versus its center costs at most |r|/(4pu), so put D_pq=K_p+1/(4p), Qrem=q. For p=q=1 align the complete periods about actual slow-tooth centers: then all losing endpoints meeting the slow tooth have |y|<=(1+e)/12 and at most one from each half-lattice participates; replace D_11 by (1+e)/(6(1-e))+1/4 and Qrem by 2 to allow both end fragments. Thus in every small-slope case

```
 P_I(u,v) >= int_I J_pq(r t)dt - D_pq |r| W/u - Qrem/(6u).
```

The result keeps a single physical residual r all along the interval. No independent resampling between centers is used.

## 2. Forced short slopes and residuals

For p+q>6, each full period contributes at least G(q)-K_max(4,q)/M. Dropping the final partial period costs at most qG(q)/u in this lower estimate. Comparing with the pair overlap allowance 5/(6a) forces

```
 a W <= (qG(q)+5/6)/(G(q)-K_max(4,q)/M).
```

The exact maximum over q=1,...,85 is 84927360700/657991501 at q=85.

For p+q<=6 and |r|W>=1, an interval of transverse length x=n+z, n>=1, contains n periods of J plus a residual part with mass at least max(0,1/36-(1-z)/(6p)). Consequently its average mass is at least 1/(72-6p) (the minimum of this coarse bound is at n=1,z=1-p/6). The one-sided freeze estimate implies

```
 a W <= (5+Qrem)/(6(1/(72-6p)-D_pq/M)).
```

The exact maximum over reduced small slopes is 281775/2183 at (p,q)=(2,1), larger than the previous maximum. Both denominators are positive. Thus if aW>281775/2183 all pairs have reduced p+q<=6 and |r|<1/W.

In particular, write H=floor((281775/2183)/W)+1 and R=ceil(1/W)-1. Assuming a>=H, every additional speed is the affine line w=(p a+r)/q for a slope in {1,2,3,3/2,4,5}, |r|<=R; when the slope is 1 require r>0. Integrality depends only on a mod 2. The cross-relation p'/q' of two such lines equals their literal slope ratio: otherwise the nonzero coefficient q's_j-p's_i has denominator <=2 and magnitude >=1/2, while the total allowed offset after multiplying by a is at most (1+q'+p')R<=8R. That contradicts a>=H>16R. Distinct lines are also distinct speeds. Hence relation compatibility and all offset charges are exact in this chart.

## 3. The complete high-affine exclusion

For each root B choose its actual longest interval I. There are 141 distinct such intervals. Define each named pair charge, rounded *down* in units 10^-8, as

```
 charge = floor(10^8 max(0,H int_I J_pq(r t)dt-D_pq |r| W-Qrem/6)).
```

This is <=10^8 a P_I by the proven inequality. Drop any edge whose charge exceeds ceil(10^8*5/6); for each partial clique track the sum of incident charges at each named tail including the fixed base a. A violation of that same bound at a named center is irrevocable because charges are nonnegative. For either residue of a mod 2, a cover with a>=H would require a compatible five-line clique with all six star budgets. Enumerating the exact affine banks gives zero survivors on **every one of the 1,848 root/residue charts**, including the 282 unique longest-interval/residue charts. The simple global-H=6311 run also excludes all such charts; the adaptive H(W) version proves the sharper per-base bound.

```text
global H=6311, R=48: base-compatible candidates 41852, recursive nodes 8323,
star prunes 106, surviving root/residue charts 0.
adaptive H(W), R(W): base-compatible candidates 61002, recursive nodes 18124,
star prunes 212, surviving root/residue charts 0.
caps min 1445, max 6310, sum 2586234 (subtract 12 per root for outside speeds>=13).
```

The counts are weighted over all 924 roots (shared intervals can reuse a cached graph). Independent exact trapezoid integration verified 2,000 named interval/offset cases. The integer charge rounding is one-sided and cannot eliminate a feasible physical solution.

## 4. Compact ratio law on much of the remaining bank

For another tail v>a, the a-tooth set in I has mass mu_a and N components. On each such interval, the v-tooth occupancy is at least alpha times its length minus alpha(1-alpha)/v. Hence P_I(a,v)>=alpha mu_a-N alpha(1-alpha)/v. If alpha mu_a>5/(6a), the overlap allowance bounds **every** other tail (not just its first owner):

```
 v <= N alpha(1-alpha)/(alpha mu_a-5/(6a)).
```

Since mu_a>=alpha W-alpha(1-alpha)/a and N<=aW+2, putting s=aW gives for s>185/6 the simpler v/a<=(5s+10)/(s-185/6). In particular s>380/7 forces v<12a. At the actual root intervals one can compute the individual bound without replacing mu_a by a lower estimate. The endpoint grid Q=12*27720 is exact. For d=F(a*b)-F(a*l) in grid units (F the bad tooth primitive), the cap is finite iff d>5Q, and then v<=floor(5 N Q a/(6(d-5Q))). Over the 2,575,146 root-specific a values, 1,977,612 have a finite bound for all other outside speeds, 1,553,331 satisfy v<=12a, 986,279 satisfy v<=8a. The largest individual finite cap is 5,108,180; a finite cap is not a proof of coverage. The remaining 597,534 named a choices require a genuine mixed-scale search.

## Replay

The following Python enumerates every adaptive high-affine chart. All phase integrals and inequalities are rational. The finite p<=24 minimum and the uniform window minimum are printed as controls. The graph code deliberately rounds charges down. It is the literal candidate/edge chart, not a numerical simulation.

```python
from fractions import Fraction as F
from math import gcd
def tent(p,q,t):
 P,Q=F(p,12),F(q,12);R=P+Q;t=t%1
 return sum(max(F(0),min(2*min(P,Q),R-abs(t+j))) for j in range(-int(R)-2,int(R)+3))/(p*q)
vals=[]
for p in range(1,25):
 for q in range(1,p+1):
  if gcd(p,q)!=1 or p+q<=6:continue
  t0={F(0),F(1,2),F(p+q,12)%1,F(q-p,12)%1,F(p-q,12)%1,F(-p-q,12)%1}
  vals.append((min(tent(p,q,t) for t in t0),p,q))
print(sorted(vals)[:15])
from itertools import combinations
from collections import Counter
def safe(B):
 I=[(F(0),F(1,2))]
 for v in B:
  I=[(max(l,F(12*k+1,12*v)),min(h,F(12*k+11,12*v))) for l,h in I for k in range(l*v//1,-(-h*v//1)) if max(l,F(12*k+1,12*v))<min(h,F(12*k+11,12*v))]
 return sorted(I,key=lambda x:x[1]-x[0],reverse=True)
roots=[(B,safe(B)) for B in combinations(range(1,13),6)]
print('min',min((I[0][1]-I[0][0],B,I[0]) for B,I in roots),'longest unique',len(set(I[0] for B,I in roots)),'all unique',len(set(z for B,I in roots for z in I)))
from functools import lru_cache
from time import time
M=85;e=F(1,M);H=6311;scale=10**8;cap=(5*scale+5)//6
keys=[(p,q) for p in range(1,6) for q in range(1,p+1) if gcd(p,q)==1 and p+q<=6]
def K(p):return (1+(p+1+e)**2)/(4*p*(p-e))
def D(p,q):return (1+e)/(6*(1-e))+F(1,4) if p==q==1 else K(p)+F(1,4*p)
def rem(p,q):return 2 if p==q==1 else q
def primitive(p,q,x):
 k=x//1;t=x-k;fl=t>F(1,2)
 if fl:t=1-t
 R=F(p+q,12);d=F(p-q,12);t=min(t,R)
 z=2*F(q,12)*min(t,d)
 if t>d:z+=R*(t-d)-(t*t-d*d)/2
 z/=p*q
 return F(k,36)+(F(1,36)-z if fl else z)
def integral(p,q,r,l,h):
 if not r:return (h-l)*F(1,6*p)
 return (primitive(p,q,r*h)-primitive(p,q,r*l))/r
@lru_cache(None)
def charges(I):
 l,h=I;W=h-l;H=F(41327000,6549)*F(9,440)/W;H=H//1+1;R=-(-1//W)-1
 return {(p,q,r):max(0,(scale*(H*integral(p,q,r,l,h)-D(p,q)*r*W-F(rem(p,q),6)))//1) for p,q in keys for r in range(R+1)}
def relation(x,y,R=48):
 s,b=x;t,c=y
 if s>t:s,t,b,c=t,s,c,b
 z=t/s;p,q=z.numerator,z.denominator;r=q*c-p*b
 if r.denominator!=1 or (p,q) not in keys or abs(r)>R:return None
 return p,q,abs(int(r))
@lru_cache(None)
def stock(res,R):
 V=[]
 for p,q in keys:
  for r in range(-R,R+1):
   if p==q and r<=0:continue
   if (p*res+r)%q:continue
   V.append((F(p,q),F(r,q)))
 E=[[] for _ in V]
 for i,x in enumerate(V):
  for j,y in enumerate(V[:i]):
   z=relation(x,y,R)
   if z is not None:E[i].append((j,z))
 return V,E

def search(I,res,star=True):
 W=I[0][1]-I[0][0];R=-(-1//W)-1;V,E=stock(res,R);N=len(V);bs=[charges(z) for z in I];Z=(F(1),F(0))
 def read(z):return tuple(b[z] for b in bs)
 base=[read(relation(Z,v,R)) for v in V];ok=[max(z)<=cap for z in base];P=sum(1<<i for i,b in enumerate(ok) if b)
 neigh=[0]*N;W={}
 for i,es in enumerate(E):
  if not ok[i]:continue
  for j,z in es:
   if not ok[j]:continue
   w=read(z)
   if max(w)<=cap:
    neigh[i]|=1<<j;neigh[j]|=1<<i;W[j,i]=w
 nodes=pruned=0;sol=None
 def dfs(P,C,loads):
  nonlocal nodes,pruned,sol
  nodes+=1
  if len(C)==5:sol=C[:];return True
  while len(C)+P.bit_count()>=5:
   bit=P&-P;i=bit.bit_length()-1;P^=bit;newP=P&neigh[i]
   if newP.bit_count()+len(C)+1<5:continue
   new=[list(z) for z in loads];new.append(list(base[i]))
   for j,z in enumerate(base[i]):new[0][j]+=z
   for h,k in enumerate(C,1):
    for j,z in enumerate(W[min(i,k),max(i,k)]):new[h][j]+=z;new[-1][j]+=z
   if star and any(z>cap for row in new for z in row):pruned+=1;continue
   if dfs(newP,C+[i],new):return True
  return False
 dfs(P,[],[[0]*len(I)])
 return sum(ok),nodes,pruned,sol
if __name__=='__main__':
 T=time();agg=[0,0,0];surv=[];fullsurv=[];by={}
 for k,(B,I) in enumerate(roots):
  for r in range(2):
   key=(I[0],r)
   if key not in by:by[key]=search(I[:1],r)
   cnt,n,pr,s=by[key]
   if s is not None:
    fullsurv.append((B,r,s))
    surv.append((B,r,s))
   agg[0]+=cnt;agg[1]+=n;agg[2]+=pr
  if (k+1)%100==0:print('root',k+1,'elapsed',time()-T,'single survivors',len(surv),'full',len(fullsurv),flush=True)
 print('agg',agg,'surv',len(surv),'full',len(fullsurv),fullsurv[:5])
 print('cache',charges.cache_info(),'unique',len(by), 'stocks',stock.cache_info())
 caps=[F(41327000,6549)*F(9,440)/(I[0][1]-I[0][0])//1 for B,I in roots]
 print('caps min max total',min(caps),max(caps),sum(caps),'old',183039*924,'uniform6310',6310*924)
```

For the exact compact-ratio count, run the following after importing the above as module `critical`:

```python
from critical import roots
from fractions import Fraction as F
from collections import Counter
Q=12*27720;t=Q//12
def P(x):
 k,r=divmod(x,Q)
 return 2*t*k+min(r,t)+max(0,r-Q+t)
c=Counter();maxv=0
for B,I in roots:
 l,h=I[0];a0=int(l*Q);b0=int(h*Q)
 cap=F(281775,2183)/(h-l)//1
 for a in range(13,cap+1):
  c['all']+=1;d=P(a*b0)-P(a*a0)
  if d<=5*Q:continue
  c['finite']+=1
  N=-(-(a*b0+t)//Q)-(a*a0-t)//Q-1
  v=5*N*Q*a//(6*(d-5*Q));maxv=max(maxv,v)
  for k in (7,8,9,10,12,24):
   if v<=k*a:c[k]+=1
print(c,maxv)
```

## Fresh archive lenses

- [THM-1200 two sevens parity extension](https://github.com/eliottcassidy2000/math/blob/51a8de535a727c2d43820eba219a653f77ff2e51/01-canon/theorems/THM-1200-two-sevens-parity-extension.md) explicitly notes the even-order Fourier-zero/arity coincidence. Here 6 is genuinely the critical arity at 1/12, not the Paley-seven numeral.
- [Zeckendorf ribbon and mod-seven aliquot clock](https://github.com/eliottcassidy2000/math/blob/6071fd34e52f9cb722a069a6b2785331284ab8c1/05-knowledge/results/zeckendorf_aliquot_permutohedron7_20261130/README.md) keeps literal interval conflicts, not just marked seam multiplicities; the star load likewise attaches to the common center. The [number-seven atlas](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md) distinguishes the numerical echo.
- [Gilbreath disjoint hulls and four-color cut test](https://github.com/eliottcassidy2000/math/blob/741ffd1cedee66b37fb06597d64047110ddb6daf/research/ramanujan_gilbreath_disjoint_hulls_cut_colors_and_wedge_phase_20261213.md) forces connected overlap components before tiling; in the present model each physical overlap consumes an actual shared budget. No orange-region or prime-adjacency theorem follows.
- [AS-C07 shared multiscale witness](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md) cautions against independently useful marginals without one common lift. [Odd-rank spread mixed obstruction](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md) gives a distinct projected-partition vs literal-lift collision argument.
- The [peer's exact tooth overlap Euclidean replay](https://github.com/eliottcassidy2000/each-problem/blob/533d9c16d4a5326f2b3404827295af125658ca81/research-ledgers/riemann-math-archive-20261223/critical-six-runner-actual-tooth-overlap-euclidean.md) now enables subtracting literal pair overlap before applying the remaining positive-slack four-tail search. Our compact bound plus that gate is the natural next practical refinement; the lower-a critical census remains unexecuted. No unrestricted LRC result.
