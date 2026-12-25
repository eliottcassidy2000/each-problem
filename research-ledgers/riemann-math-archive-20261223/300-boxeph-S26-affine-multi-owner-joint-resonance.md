# Transfer 300 — Boxeph S26: affine multi-owner resonance, CRT-exact coherence and the B2/B3/B4 cross kernel

Source [S26 close-out](https://github.com/eliottcassidy2000/math/commit/8e19648d52d674c28bf9e329902e6079ea47cbba), [THM-887](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/01-canon/theorems/THM-887-general-cluster-resonance-law.md) and [transfer 299](https://github.com/eliottcassidy2000/each-problem/commit/aaf065cdaeee075fb04198e70d59c05963552230). Frozen index 3864. The archived per-owner run envelope is sound, with the S26 correction to its factor. We now prove the limiting *joint* energy of any fixed affine fast cluster with a fixed slow frame, including proportional overlaps and arbitrarily large observer w. This goes beyond bounding absolute amplitudes separately.

## 1. Affine owner dictionary

Let section count C=7 for the actual application. Slow speeds are fixed positive integers; fast speeds e_i(t)=p_i t+d_i, p_i positive integers, d_i fixed integers, distinct affine functions, all eventually positive. At each genuine signed endpoint of the section predicate assign the smallest speed whose section jumps there, as in the source. The predicate may be any Boolean function of the named section labels. In the examples it is the swing predicate: exactly six distinct labels, with s absent.

At a boundary of fast owner i, write x=(k+c/C)/e_i, 0<=k<e_i and c mod C. The section of another fast owner j is computed from
    e_j x = (p_j/p_i)(k+c/C) + delta_ji x,
    delta_ji = d_j - p_j d_i/p_i.                      (1)
Thus the frame depends on the *actual residue* k mod p_i, on c, and a piecewise constant function of x. For each u mod p_i, c mod C, put L_ji(x)=(p_j/p_i)(u+c/C)+delta_ji x. The walls are x where C L_ji(x) is integral when delta_ji!=0, plus the fixed slow walls. On each open cell these are fixed labels. For proportional owners delta_ji=0, simultaneous jumps occur identically if C L_ji is integral; compare the full before/after vector, not two independent single flips. Assign to the smallest crossing fast owner (eventual order of speeds is lex order of (p,d)), and zero all other copies. For i itself the left label is c-1 and right is c. Define g_{i,u,c}(x) to be the resulting predicate jump sign +1, -1, or 0. For other fast owners with nonzero delta, the mark is their common left/right section at x off the finitely many walls.

These frames are finite rational step functions, independent of t. There are only O(1) exceptional collisions with fixed slow speeds and between nonproportional fast pairs: gcd(e_i,e_j) divides the fixed nonzero determinant p_i d_j-p_j d_i. Consequently, away from those exceptional fast positions, the signed i-owner sum is literally described by g_{i,u,c} on the arithmetic grids above. In particular M/t tends to
    sum_(i,u,c) integral |g_{i,u,c}(x)| dx.              (2)
Indeed the density of each k mod p_i grid in x is e_i/p_i=t+O(1). Joint jump ownership deals even with O(t) proportional collisions.

## 2. Per-owner rescaled mode projector (including subcombs)

For n=A t+R with fixed integers A,R, use the exact phase decomposition
    n x = A/p_i (k+c/C) + (R-A d_i/p_i)x.
The Riemann-sum limit of S_i(n)/t is therefore
    Z_i(A,R) =
      sum_(u,c) e(A(u+c/C)/p_i) int_0^1
           g_{i,u,c}(x) e((R-A d_i/p_i)x) dx.          (3)

Note the new phenomenon: A need not be a multiple of p_i. The periodic marks on k mod p_i support genuine side combs; the ordinary e_i Z comb formula misses them unless the marked frame is uniform in u. The mode mesh in the affine scale is t Z, not the individual e_i Z. The complete coefficient retains u.

More generally, on any sequence n(t)/t→theta, if theta is not an integer then S_i(n)/t→0. If theta=A is integer but |n-At|→infinity, again S_i(n)/t→0. Proof: on every g-frame interval and residue u, the step in k is p_i, hence the geometric ratio e(n p_i/e_i). If theta is not integer it stays bounded away from one. For theta=A and offset diverging sublinearly, the norm of the run sum is O(t/|n-At|), since n p_i/e_i-A = (p_i(n-At)-Ad_i)/e_i. Finite runs and O(1) exceptional endpoints preserve both zero limits.

The use of *fixed affine speeds* is essential. This is not a theorem for arbitrarily varying p_i or d_i.

## 3. Joint Q_s limits for unrestricted observer size

The exact identity Q_s(w)=2 sum_(l>=1) |S(lw)|²/l² from transfer 299 remains valid. But P=7 lcm(E) can now grow quadratically or faster; bounding w/t by one constant after mod P is no longer legitimate. Reduce independently per owner:
    w_i = w mod (7e_i), 0<=w_i<7e_i.
S_i(lw)=S_i(lw_i) exactly. Each w_i/t is bounded, so extract a subsequence where all have limiting slopes theta_i. Mark owners as active when theta_i=a_i/b_i in lowest terms and b_i w_i-a_i t=r_i is fixed on the subsequence. All other owners vanish after division by t at every fixed l, by section 2 (for a rational slope take a further subsequence with constant or escaping integer offset).

For the active ones, the limiting energy is
    lim Q_s(w)/t² = 2 sum_(l>=1) (1/l²)
            | sum_(i: b_i divides l) Z_i(a_i l/b_i, r_i l/b_i) |².  (4)
This is a complete subsequential law even for w~t², with all actual joint phases retained. Proof: pointwise fixed-l limits as above, M=O(t) gives a summable dominated bound. If no active owners, the limit is zero. It is possible for an active owner to give zero because Z vanishes; arithmetic near-hits alone do not lower-bound energy.

Joint rational rays obey CRT, not independent choices. For prescribed w_i=(a_i t+r_i)/b_i in their residue range, existence of w is precisely pairwise congruence w_i≡w_j mod 7 gcd(e_i,e_j). For nonproportional pairs these denominators divide 7|p_i d_j-p_j d_i| and are determined by t modulo the determinant. The integrality and compatibility tests are finite congruence checks: for each pair a period divisible by 7 |det| b_i b_j suffices. The residue-range tests become affine inequalities for large t. For proportional pairs gcd grows as an affine integer function (factor each speed into an integer multiple of a common primitive affine function); bounded affine residue differences meet the growing modulus infinitely often only when they are an exact integer multiple of that modulus as affine functions. This gives exact feasibility tests for fully prescribed affine rays, rather than an independence assumption. Owners that vanish in (4) need not be prescribed.

For the shared bounded-slope observer w=(a t+r)/b the formula collapses to 2/b² times the sum of |sum_i Z_i(ha,hr)|²/h², h>=1. This recovers transfer 299 when there is only one owner.

## 4. Finite B2/B3/B4 joint cross kernel

All frame walls and label phases are rational. For fixed integers A,R write H_i=R-A d_i/p_i. Each signed interval [u_0,v_0] of a frame record has sign z and basic phase phi=A(u+c/C)/p_i. For H_i=0 it contributes rational mass z(v_0-u_0) at phi to a finite register a_i. Otherwise integrate the interval: contribute +z/H_i at phi+H_i v_0 and -z/H_i at phi+H_i u_0 to a finite register b_i (reduce phases mod 1). Then
    Z_i(hA,hR) = a_hat_i(h) + b_hat_i(h)/(2 pi i h).
This uses directed endpoint differences; for nonintegral H_i the circle endpoint terms must not be dropped. It is a finite certificate of the whole sequence in h.

For two active owners i,j with ray denominators b_i^ray,b_j^ray, take L=lcm(b_i^ray,b_j^ray). Use A_i=(L/b_i^ray)a_i^ray, R_i=(L/b_i^ray)r_i^ray in the register construction; similarly j. Denote the resulting signed atomic registers A_i,B_i and A_j,B_j. Define B_k(X,Y)=sum_{x,y} X(x) Y(y) Bernoulli_k({x-y}). The ordered pair contribution to the limit (4) divided by pi² equals
   [2 B2(A_i,A_j) - (2/3)(B3(A_i,B_j)+B3(A_j,B_i))
                       - (1/6) B4(B_i,B_j)]/L².         (5)
Then sum over all ordered pairs, including i=j. Proof: expand real part of Z_i times conjugate Z_j. The mixed imaginary terms use sum sin(2pi h x)/h³=2pi³ B3(x)/3, while the diagonal cos terms use B2 and B4. This explicitly produces the B3 cross register when one shifted owner is on its exact mode and another is near-mode. Dropping B3 or replacing by a triangle inequality loses the signed coherence. All limits are rational multiples of pi²; no unspecified Fourier tail remains.

## 5. Exact witness bank

Slow frame {1,...,5}, s=0 unless noted. Two parallel fast owners t,t+d.

For d=1, the phases w≡a t mod 7t, w≡b(t+1) mod 7(t+1) require (a-b)t≡b mod 7. In particular the six simultaneous same nonzero tooth pairs (a=b) are **impossible**, although the separate modes both exist. All other 43 pairs mod 7 can occur along integer progressions. At d=7 all 49 pairs occur along suitable progressions: use gcd(t,7)=1 if a=b, and t=7u with (a-b)u≡b mod 7 if a!=b. This is the concrete compound-hit CRT condition.

Among the 301 compatible (s,a,b) charts at d=1, maximum of Q/(pi²t²) is 3749/108045 at s=0,6 and (a,b)=(2,3) or (5,4). Among all 343 charts at d=7, maximum is 814379/52942050 at s=0,6 and (3,1) or (4,6). These are maxima of the **joint exact-mode bank**, not all possible near-mode observers.

Signed cross terms genuinely act both ways:
* d=1,s=0,(a,b)=(2,3): individual limits 647/180075 and 2501/120050; joint 3749/108045, **positive cross +11099/1080450**.
* d=1,s=0,(a,b)=(1,4): cross **−871/120050**, so simultaneous compatible peaks can cancel. The joint limit is 19949/1080450.

At t=1201 for d=1, the maximizing (2,3) rays have CRT witness w=8661612; direct Q/(pi² t²) is .0348767685, versus predicted .0346985053. This is a real very-large observer, of order t². By contrast w=3t in the same family is an exact/near mixed ray, whose predicted limit is only 6932437/2593080000≈.00267344. No arithmetic gcd-only or bounded-w/t classifier can read both.

Different rational denominators work too: w congruent to t/2 mod 7t, and 2(t+1)/3 mod 7(t+1), for t≡38 mod42, yields b_1=2,b_2=3. Cross Fourier frequencies must be multiples of 6, while the individual energies use their own denominators. Formula (5) predicts 56087/19448100≈.0028839321; direct value at t=4994 is .0028848637.

Additional common-slope and proportional controls:
* fast (t,2t+1), s=0, w=t: the second owner alone has limit 12960433/7620480000>0 despite w/(2t+1)→1/2, *not* an ordinary single-owner comb tooth. The residue u mod 2 read supplies the subcomb. Total limit 140450213/41489280000, direct .0033874570 at t=1200.
* fast (t,2t), with simultaneous boundaries assigned to the smaller owner, s=0,w=2t+1: limit 5856407/194481000≈.0301130, direct .0307754097 at t=1200. Its coincidence-owned frame mass is 47/30 (not two unrelated combs).

Exactly enumerated rational frames for four affine families, 644 compatible exact-mode charts, 20 common-slope finite evaluations, five CRT exact-mode finite evaluations and three mixed-denominator evaluations. The finite direct bilinear referee uses signed prefixes of 1,x,x² after sorting w-dilated endpoints, so O(M log M) exact integer arithmetic without computing a dense quadratic matrix. 

A joint O(t) corollary follows from transfer 299's block proof if each reduced w_i/t is within O(1/t) of a fixed badly-approximable theta_i: step p_i/e_i gives the same separated phases, per-owner energy is O(t), and Cauchy bounds their finite sum by O(t). This is a sufficient Diophantine family, not a uniform multi-cluster estimate.

## 6. Active cross-repository connections

- [n=8 transition: finer self-converse contacts](https://github.com/eliottcassidy2000/math/commit/c8c6fb0765d84311a82f0828514a8e98b837d68a): connected palindromic score projections do not resolve actual flip contacts. Similarly the separate comb amplitudes fail to decide the signed support transfer.
- [CRT quarter-fold and metric irreducibility](https://github.com/eliottcassidy2000/math/commit/6cdf5d39e624856085c6185372f74a9196ff3825): local phase symmetries may fail to glue under a global witness. The incompatible same-tooth d=1 pair is a literal CRT instance.
- [Fejer kernel and localized overlap](https://github.com/eliottcassidy2000/math/commit/9f7fd6e4fc5dcfb2710bdf885cc5ec8f3bca59d5): the energy/top-mode observer uses pair geometry and distinct overlaps. Formula (5) is a signed marked overlap kernel, not a Hamilton extremum result.

Active layers consulted: [mediant hexagon and resonant circle transfer](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclic-clocks/mediant-hexagon-and-resonant-circle-transfer-euclid.md) retains masks before equidistribution; [420's row-bank vs lcm](https://github.com/eliottcassidy2000/numerology/blob/main/420/optimal-row-banks-vs-lcm.md) distinguishes matched cardinality from arithmetic period; [time orbit to composite Fourier phase](https://github.com/eliottcassidy2000/translations/blob/main/hardy-period-scalar-to-pair-and-z4-carry.md) preserves the right-hand side of a phase congruence. Peer [canonical regular core cospectral witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798183465937109) similarly needs a named three-site contact after the scalar spectrum is fixed: here signed B3 crossings are the information lost by a scalar owner profile. Next: the growing-denominator or genuinely balanced non-affine cluster remains a separate problem; generalize the exact pair kernel without assuming fixed affine data. No unrestricted LRC or Hamilton-spectrum proof follows.

## Replay code
```python
from fractions import Fraction as F
from math import floor,ceil,gcd,lcm
from collections import defaultdict
from itertools import product
C=7
def frame(s,slow,fast):
 out=[]
 for i,(p,d) in enumerate(fast):
  rows=[]
  for k,c in product(range(p),range(C)):
   base=F(k)+F(c,C)
   cuts={F(0),F(1)}
   for v in slow:cuts.update(F(j,C*v) for j in range(C*v))
   lines=[(F(q,p)*base,F(b)-F(q*d,p)) for q,b in fast]
   ties=[j for j,(A,D) in enumerate(lines) if D==0 and (C*A).denominator==1]
   if min(ties,key=lambda j:fast[j])!=i:continue
   for A,D in lines:
    if D:
     lo,hi=sorted((C*A,C*(A+D)))
     cuts.update((F(j,C)-A)/D for j in range(ceil(lo),floor(hi)+1))
   cuts=sorted(cuts)
   for u,v in zip(cuts,cuts[1:]):
    x=(u+v)/2
    before={floor(C*a*x)%C for a in slow};after=before.copy()
    for j,(A,D) in enumerate(lines):
     lab=floor(C*(A+D*x))%C
     after.add(lab);before.add((lab-1)%C if j in ties else lab)
    sig=int(len(after)==6 and s not in after)-int(len(before)==6 and s not in before)
    if sig:rows.append((k,c,u,v,sig))
  out.append(rows)
 return out
def bank(rows,fast,A,R):
 AA=defaultdict(F);BB=defaultdict(F)
 for i,recs in enumerate(rows):
  p,d=fast[i];v=F(R)-F(A*d,p)
  for k,c,u,x,z in recs:
   phi=F(A,p)*(k+F(c,7))
   if v==0:AA[phi%1]+=z*(x-u)
   else:
    BB[(phi+v*x)%1]+=z/v;BB[(phi+v*u)%1]-=z/v
 return {x:z for x,z in AA.items() if z},{x:z for x,z in BB.items() if z}
def bern(x,n):
 x=x%1
 if n==2:return x*x-x+F(1,6)
 if n==3:return x**3-F(3,2)*x*x+x/2
 if n==4:return x*x*(1-x)**2-F(1,30)
def bil(A,B,n):
 return sum(a*b*bern(x-y,n) for x,a in A.items() for y,b in B.items())
def val(A,B):return 2*bil(A,A,2)-F(4,3)*bil(A,B,3)-F(1,6)*bil(B,B,4)
def pairval(A,B,C,D):return 2*bil(A,C,2)-F(2,3)*(bil(A,D,3)+bil(C,B,3))-F(1,6)*bil(B,D,4)
def exact(t,s,slow,fast,w):
 E=slow+[p*t+d for p,d in fast];P=7*lcm(*E)
 cuts=sorted({k*P//(7*v) for v in E for k in range(7*v)}|{P})
 states=[]
 for x,y in zip(cuts,cuts[1:]):
  occ={(7*v*(x+y)//(2*P))%7 for v in E}
  states.append(int(len(occ)==6 and s not in occ))
 pts=[(x,states[i]-states[i-1]) for i,x in enumerate(cuts[:-1]) if states[i]!=states[i-1]]
 A=B=C=tot=0
 for x,e in sorted(((w*x)%P,e) for x,e in pts):
  tot+=e*(P*(x*A-B)-(x*x*A-2*x*B+C));A+=e;B+=e*x;C+=e*x*x
 return F(-4*tot,P*P*t*t),len(pts)
def rayenergy(rows,fast,rays):
 tot=F(0)
 for i,(a,b,r) in enumerate(rays):
  for j,(c,d,u) in enumerate(rays):
   L=lcm(b,d)
   A,B=bank([rows[i]],[fast[i]],L//b*a,L//b*r)
   C,D=bank([rows[j]],[fast[j]],L//d*c,L//d*u)
   tot+=pairval(A,B,C,D)/L**2
 return tot
if __name__=='__main__':
 slow=list(range(1,6))
 for fast in ([(1,0),(1,1)],[(1,0),(1,7)],[(1,0),(2,1)],[(1,0),(2,0)]):
  s=0;rows=frame(s,slow,fast);print('frame',fast,[len(x) for x in rows], 'mass',sum(v-u for rr in rows for k,c,u,v,z in rr),flush=True)
  for a,r in ((1,0),(2,1),(3,0),(3,7),(4,-2)):
   A,B=bank(rows,fast,a,r);q=val(A,B);assert q>=0
   xt,m=exact(1200,s,slow,fast,a*1200+r)
   print('common',a,r,q,float(q),float(xt),flush=True)
  if fast[1][0]==1:
   d=fast[1][1];cand=[]
   for s in range(7):
    rows=frame(s,slow,fast)
    for a,b in product(range(7),repeat=2):
     # CRT compatibility possible for some t modulo 7d
     can=any((a*t-b*(t+d))%(7*gcd(t,d))==0 for t in range(1,7*d+1))
     if can:cand.append((rayenergy(rows,fast,[(a,1,0),(b,1,b*d)]),s,a,b))
   mx=max(x[0] for x in cand);print('joint exact mode max',mx,[(s,a,b) for v,s,a,b in cand if v==mx], 'count',len(cand),flush=True)
   # Direct CRT test at a compatible large t, s=0 case
   from math import gcd
   for a,b in ((3,3),(3,4),(2,3)):
    test=next((t for t in range(1200,1200+7*d+1) if (a*t-b*(t+d))%(7*gcd(t,d))==0),None)
    if test is None:print('incompatible',d,a,b);continue
    t=test;g=7*gcd(t,d);M=7*t;N=7*(t+d);u=a*t;v=b*(t+d)
    w=u+M*((v-u)//g*pow(M//g,-1,N//g)%(N//g))
    rows=frame(0,slow,fast);q=rayenergy(rows,fast,[(a,1,0),(b,1,b*d)])
    xt,m=exact(t,0,slow,fast,w)
    print('CRT',d,a,b,t,w,q,float(q),float(xt),flush=True)

# Further mixed-denominator direct and signed-cross controls.
slow=list(range(1,6));fast=[(1,0),(1,1)];rows=frame(0,slow,fast)
for t in (38,1214,4994):
 u=t//2;v=2*(t+1)//3
 assert (v-u)%7==0 and t%2==0 and (t+1)%3==0
 M=7*t;N=7*(t+1);w=u+M*((v-u)//7*pow(t,-1,t+1)%(t+1))
 print(t,w,rayenergy(rows,fast,[(1,2,0),(2,3,2)]),exact(t,0,slow,fast,w)[0])
for a,b in ((2,3),(1,4)):
 A,B=bank([rows[0]],[fast[0]],a,0);C,D=bank([rows[1]],[fast[1]],b,b)
 print('signed cross',a,b,rayenergy(rows,fast,[(a,1,0),(b,1,b)])-val(A,B)-val(C,D))
fast=[(1,0),(2,1)];rows=frame(0,slow,fast)
print('halfcomb owner',val(*bank([rows[1]],[fast[1]],1,0)))

```
