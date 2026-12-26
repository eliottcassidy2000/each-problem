# Transfer 484 — the live-floor grid has an exact Dedekind covariance register

Source: [S128c47](https://github.com/eliottcassidy2000/math/commit/ca8e7b8697be2ed2964fc4c2febd98ad29a74f7e), with the [audited THM-984](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-984-live-floor-bridge-reduction-capstone.md). The updated source explicitly distinguishes the Lean interval-counting and live-count consumer from the remaining application layer, and corrects the erroneous original tight-control claim (six live points at modulus 14 despite zero measure). We give that application layer on paper and a new exact second-moment register that does not enumerate the potentially enormous common endpoint period. No Lean kernel claim, no proof of the required trapped-core measure floor.

## 1. The actual closed set, open components, and isolated marks

Let V be a nonempty finite family of positive integer speeds (absolute values for signed speeds), N>2 an integer. Write S=Σv and G={t in [0,1): all ||vt||≥1/N}. The strictly good set uses > instead. Its and G's measure μ are equal. The threshold endpoints of runner v are (Nj+1)/(Nv) and (Nj+N−1)/(Nv), j=0,...,v−1. Partition by these 2S endpoint occurrences, merging coincidences, and test each open interval by its midpoint. A threshold point has a bad open side for at least one runner; thus two strict live intervals cannot share an endpoint. No G point equals 0 or 1. By continuity, G is the disjoint union of closures [L_i,R_i] of the K positive-length strict components and a finite set Z of isolated safe points.

Every left endpoint L_i needs a threshold event of the rising kind (bad to good); every isolated point needs such an event too, since points just to its left are not safe. The chosen events have distinct physical times. There are S rising events. Therefore K+|Z|≤S, improving the abstract 2S component budget by two. This constructs the safe decomposition and measure equality without assuming the reduction partition.

For the q-grid, define C(q) as the number of safe j/q, j=0,...,q−1. Define C_strict(q) analogously. For one interval, the closed count is floor(qR)−ceil(qL)+1, and the open count is ceil(qR)−floor(qL)−1. Since these counts are ≥q(R−L)−1, C_strict(q)≥qμ−K. Thus q> K/μ suffices when μ>0, even for strict live; for example q= floor(K/μ)+1. For the half-floor guarantee use ceil(2K/μ). This does NOT claim that this bound is the smallest witness denominator: the archived [THM-1002 pair-sum theorem](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-1002-pair-sum-denominator-bound-and-the-bounded-gap-case.md) already gives a much shorter adaptive witness search for finding one maximum; our question is the entire grid-count fluctuation, not rediscovery of that theorem.

## 2. Split the signed discrepancy from the endpoint hits

Let β(x)={x}−1/2 for nonintegral x, and β(x)=0 for integral x. Write the reduced endpoints as x=a/m (gcd(a,m)=1) with signed weights ε=+1 at the L side and −1 at the R side. Let E be the list of these signed endpoints. Make a separate unsigned list H of (denominator m,weight h_m) for every component endpoint with weight 1/2, and each isolated safe point with weight 1.

Set X(q)=Σ_E ε β(qa/m), Y(q)=Σ_H h_m 1[m divides q]. Then exactly
```
C(q) = q μ + X(q) + Y(q).
C_strict(q) = q μ + X(q) - Y_end(q).
```
Here Y_end uses only component endpoints. This follows by subtracting the two integer endpoint-roundings, including equality. Let P be the lcm of denominators in H (empty lcm 1). X is odd under q→−q, and Y is even and nonnegative. Both are periodic mod P. In particular:
* C(q+P)=C(q)+Pμ, so C is an affine-periodic integer-valued function; Pμ is an integer.
* C(q)+C(P−q)=Pμ+2Y(q) for 0<q<P.
* For μ>0, at least half of the q in ANY complete period of positive moduli have a live point (the half with X≥0). No short prefix assertion follows from this symmetry.
* For μ=0, C(q)=Y(q) and all live points are isolated; missing all those denominators is exactly the obstruction. For AP 1..13 and GW 1..11,13,24 at N=14 the actual six atoms have denominator 14. Thus C(q)=6·1[14|q], not zero identically.

## 3. The covariance calculation using only gcd and Euclidean recursion

Choose q uniformly in one complete period P. Define the classical sawtooth sum s(h,d)=Σ_(r=0)^(d−1) β(r/d)β(hr/d), with s(h,1)=0. For two reduced fractions a/m,b/n write d=gcd(m,n), and h≡b a^{-1} mod d when d>1. Then

```
E[β(qa/m)] = 0
E[β(qa/m) β(qb/n)] = d/(mn) · s(h,d)
Cov(1[m|q], 1[n|q]) = (d−1)/(mn)
Cov(β(qa/m), 1[n|q]) = 0.
```

Proof: conditional on q mod d, a residue r, the two CRT lifts are independent. The mean of β(qa/m) in that fiber is (d/m) β(ar/d): sum over the equally spaced m/d points and use the multiplication formula for β, including the hit value 0. The second mean is (d/n) β(br/d). Multiply, then average over r; substitute ar→r mod d. For d=1 both means vanish. The hit covariance is 1/lcm(m,n)−1/(mn). The mixed covariance is zero by reflection (all spins flip, divisibility does not). The same proof works with multiplicities, not just distinct denominators. Cauchy–Schwarz gives the sharp bound |s(h,d)|≤s(1,d)=(d−1)(d−2)/(12d), with equality for h=±1 (for d≤2 all terms zero). Classical Dedekind reciprocity gives the Euclidean evaluation s(h,d)=−1/4+(h/d+d/h+1/(hd))/12−s(d mod h,h), for 0<h<d coprime, base d=1. The replay below independently compares that recursion with the literal covariance.

Hence the mean correction η and variance σ² of C(q)−qμ are exactly

```
η   = Σ_H h_m/m
σ_X² = Σ_(E×E) ε_i ε_j d_ij/(m_i m_j) s(a_j a_i^{-1},d_ij)
σ_Y² = Σ_(H×H) h_i h_j (gcd(m_i,m_j)−1)/(m_i m_j)
σ²  = σ_X²+σ_Y².
```

The d=1 summand in σ_X² is defined as zero. This is computable by quadratic endpoint pairs and logarithmic-size Euclidean recursion, without a P-sized loop. For strict counts use the same σ_X² and the variance of Y_end, and mean correction −η_end. In particular the second moments separate the potentially signed angular correction from the nonnegative physical endpoint correction. An unmarked count of endpoints cannot make this separation.

For every Q≥1 and μ>0, the proportion of failing closed q in [Q,Q+P−1] is at most
```
min(1/2, σ²/(σ²+(Qμ+η)^2)).
```
Because failure forces X+Y−η≤−(Qμ+η), apply Cantelli (or minimize E[(X+Y−η−c)^2]/(Qμ+η+c)^2 over c≥0); the half-period bound is from §2. For strict counts the analogous second-moment bound holds with Qμ−η_end>0 and variance σ_X²+σ_Yend². These are full-period quantile bounds, NOT deterministic short-modulus tail bounds. They quantify robustness of an already positive measure, not positivity of the measure.

## 4. Restrict the modulus to an arithmetic progression

For reduced x=a/m and q≡r mod d, set g=gcd(m,d), M=m/g. Averaging over a complete progression period (or any integer number of its periods),

```
E β(qx) = β(M r x)/M
Pr(m|q) = 1/M if g divides r, else 0.
```
The proof again uses the same multiplication formula on the M equally spaced points. Thus the signed mean and hit mean in a prescribed congruence class are computable by endpoint-wise finite reads. In particular selecting multiples of d leaves the signed read mean zero and increases the hit mean to Σ_H h_m gcd(m,d)/m. This is not an independence assumption for several clocks. It is a direct response to the [peer's oriented missing-modulus filter](https://github.com/eliottcassidy2000/each-problem/commit/52391af28d3dd674435040d8cf89c4e65e68a16f): joint CRT compression is legitimate for these named endpoint reads, whereas a physical opposite-sign pinch at a common time still has to be tested separately.

## 5. Exact checks

6,400 direct covariance comparisons, 264 packet-period examples covering 69,569 q residues, including direct grid counts at q≤25; 13,440 conditional-progression comparisons. All exact rational arithmetic. Example at N=14, V=(1,...,11,13,25): K=4, |Z|=6, P=26950, μ=152/13475, η=6231/13475, σ_X²=265838674/181575625, σ_Y²=510792939/181575625. Both tight controls have μ=0, P=14, η=3/7, σ_X²=0, σ_Y²=117/49. A component-only register would miss the latter entirely.

### Three archive roots and active cross-repo layers

* [Coupled denominator rays](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3), indexed by [AS-C10](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md), separates finite slices from connected phase dimension. Here the shared slice is literally gcd(m,n), so no transcendence assumption enters. Could the same slicing price conditional high-depth moment defects?
* [20–41–42 full-period Fibonacci comparison](https://github.com/eliottcassidy2000/math/commit/020dcabbc1ec278a8722ebf1c97ee6c49008bfe0), reached via the [numerology first-42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md), keeps actual finite periods instead of a coincident number. Here period P controls the range of any probabilistic statement; it cannot be silently replaced by max V.
* [Dyadic width-fraction terminal erasure](https://github.com/eliottcassidy2000/math/blob/3beb08e018643616c5e606d30755aeaaacf18d8b/research/gilbreath-terminal-erasure-all-dyadic-width-fractions.md) solves a different finite conditional factorization, keeping vulnerable pairs rather than just erasure mass. Here reduced endpoint pairs are the necessary data for the fluctuation variance. Could endpoint pairs yield a comparable sharp critical scale for modulus-subsampled live detection?
* [Prime-knot and midpoint translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) likewise keeps a signed favorable surplus separately from the genuine oscillatory read. The analogy is structural only; nothing here proves RH.
* [Peer matching component law](https://github.com/eliottcassidy2000/each-problem/commit/94b57af1c50712f84da7b639a6aed7eeea32e80c) factors balanced-cut failure by actual shared components. The gcd slice above is the exact arithmetic counterpart of conditioning before multiplying.

Next: seek a usable short progression or carefully selected bank where the exact signed mean is favorable without traversing P. The common-period estimate cannot solve the trapped-core positivity problem, and no new census or unrestricted LRC result follows.

## Python replay
```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm

def beta(a,m):
    r=a%m
    return F(2*r-m,2*m) if r else F(0)

def ded(h,k):
    if k==1:return F(0)
    h%=k
    assert gcd(h,k)==1
    return (F(h,k)+F(k,h)+F(1,h*k))/12-F(1,4)-ded(k%h,h)
def cov(a,m,b,n):
    d=gcd(m,n)
    return F(d,m*n)*ded(b*pow(a,-1,d)%d,d) if d>1 else F(0)
def chart(V,N):
    E=sorted({F(N*j+s,N*v) for v in V for j in range(v) for s in (1,N-1)} | {F(0),F(1)})
    def good(x,strict=False):
        return all((min((v*x)%1,(-v*x)%1)>F(1,N) if strict else min((v*x)%1,(-v*x)%1)>=F(1,N)) for v in V)
    I=[(x,y) for x,y in zip(E,E[1:]) if good((x+y)/2,True)]
    # A threshold endpoint cannot lie in a strict live component.
    ends={x for ab in I for x in ab}
    assert len(ends)==2*len(I)
    Z=[x for x in E if x not in ends and good(x)]
    assert len(I)+len(Z)<=sum(V)
    return I,Z
def moments(I,Z):
    W=[(x.numerator,x.denominator,c) for l,r in I for x,c in ((l,1),(r,-1))]
    H=[(m,F(1,2)) for a,m,c in W]+[(x.denominator,F(1)) for x in Z]
    P=lcm(*(m for m,_ in H))
    mu=sum((r-l for l,r in I),F(0))
    h=sum((c/m for m,c in H),F(0))
    vx=sum((c*e*cov(a,m,b,n) for a,m,c in W for b,n,e in W),F(0))
    vh=sum((c*e*F(gcd(m,n)-1,m*n) for m,c in H for n,e in H),F(0))
    return W,H,P,mu,h,vx,vh
def ceil(x):return -((-x.numerator)//x.denominator)
def count(I,Z,q,closed=True):
    return sum((r*q).__floor__()-ceil(l*q)+1 if closed else ceil(r*q)-(l*q).__floor__()-1 for l,r in I)+(sum(q%x.denominator==0 for x in Z) if closed else 0)
nc=0
for m in range(1,17):
 for n in range(1,17):
  for a in range(1,m+1):
   if gcd(a,m)!=1:continue
   for b in range(1,n+1):
    if gcd(b,n)!=1:continue
    P=lcm(m,n)
    assert cov(a,m,b,n)==sum((beta(a*q,m)*beta(b*q,n) for q in range(P)),F(0))/P
    nc+=1
print('covariance checks',nc)
nr=0;np=0
for N in (4,7,14):
 for k in range(2,5):
  for V in combinations(range(1,8),k):
   I,Z=chart(V,N)
   W,H,P,mu,h,vx,vh=moments(I,Z)
   if P>2500:continue
   sx=sy=sxx=syy=sxy=F(0)
   for q in range(1,P+1):
    x=sum((c*beta(a*q,m) for a,m,c in W),F(0))
    y=sum((c for m,c in H if q%m==0),F(0))
    assert count(I,Z,q)==q*mu+x+y
    assert count(I,[],q,False)==q*mu+x-sum((F(1,2) for a,m,c in W if q%m==0),F(0))
    if q<=25:
     assert count(I,Z,q)==sum(all(N*min((v*j)%q,(-v*j)%q)>=q for v in V) for j in range(q))
    sx+=x;sy+=y;sxx+=x*x;syy+=y*y;sxy+=x*y;nr+=1
   assert sx==sxy==0 and sy/P==h and sxx/P==vx and syy/P-h*h==vh
   np+=1
print('packet-period checks',np,nr)
for N,V in [(14,tuple(range(1,14))),(14,(1,2,3,4,5,6,7,8,9,10,11,13,24)),(14,tuple(range(1,12))+(13,25)),(14,(1,2,4,8,16)),(14,(1,3,7,9,13,19))]:
 I,Z=chart(V,N)
 W,H,P,mu,h,vx,vh=moments(I,Z)
 print(N,V,len(I),len(Z),P,mu,h,vx,vh,'q14',count(I,Z,14))

nc=0
for m in range(1,21):
 for a in range(1,m+1):
  if gcd(a,m)!=1:continue
  for d in range(1,15):
   step=m//gcd(m,d)
   for r in range(d):
    Q=[r+d*j for j in range(step)]
    assert sum((beta(a*q,m) for q in Q),F(0))/step==beta(a*r*step,m)/step
    assert F(sum(q%m==0 for q in Q),step)==(F(1,step) if r%gcd(m,d)==0 else 0)
    nc+=1
print('conditional progression checks',nc)

```
