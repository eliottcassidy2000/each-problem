# Transfer 712 — exact additive-triple run count, tangent hits and sharp eroded-start bound

Source [THM-1245 / S128c84](https://github.com/eliottcassidy2000/math/commit/21c03330c63f1f4e0090a41336eb71d0fa777136) left the periodic witness formula conditional on 698 finite checks and distinguished raw measure from the eroded start complex. Here the formula is proved for **every primitive additive triple** (a,b,D=a+b), 0<a<b, gcd(a,b)=1. The new erosion bound is for a single additive four-phase configuration, not the uniform multi-cluster r=5 passage. The already-proved sojourn ceiling 2/21 is not claimed again as a new theorem.

Let B be the closed bad set of times where all four circular gaps of {0,{at},{bt},{Dt}} are at most 2/7. Write P for the number of positive-length components in one reflection half, so #runs=2P. Let P_c include isolated point components as well. Isolated hits matter for erosion even though they have zero measure.

## 1. Project the actual triangles

Use x={at},y={bt},z={Dt}. If x+y<1 and x<=y, the gaps are x,y-x,x,1-x-y. The inequalities give the closed triangle

    (x,y) ∈ conv{(3/14,1/2),(2/7,3/7),(2/7,4/7)}.

Swapping x,y gives a second triangle, and reflection (1-x,1-y) gives the other two (the x+y>1 cases). They are disjoint. Neither any phase equality nor wrapping occurs inside them.

For the primitive geodesic the integral transverse coordinate is k=bx-ay. Every integer in the projection of a triangle corresponds to exactly one connected slice during t mod 1: choose integer lifts by Bezout, after which the line x=at+m,y=bt+n crosses that triangle on a single interval, with the different lifts in the same class differing by a whole time period. Since b>a>0, its direction is parallel to none of the triangle edges, so an endpoint of the projection means a single vertex hit, not a positive interval.

The three ordered projected vertex values for the first triangle are

    l1=(3b-7a)/14, m1=(4b-8a)/14, r1=(4b-6a)/14,

and for the swapped triangle

    l2=(6b-4a)/14, m2=(7b-3a)/14, r2=(8b-4a)/14.

Hence the exact all-height formula, with no run search, is

    P = Σ_i (ceil(r_i)-floor(l_i)-1),
    P_c = Σ_i (floor(r_i)-ceil(l_i)+1)
        = P + Σ_i (1[l_i integral]+1[r_i integral]).

If gcd(a,b)=g>1, divide the pair by g and multiply both counts by g, by literal repetition; measure remains unchanged.

## 2. The full periodic laws, envelope, and sharp first occurrence

For fixed a, increasing D by 14 increases P and P_c by 3. For fixed D, increasing a by 14 (and decreasing b by 14) decreases each by 2. Both follow by termwise integer shifts of the four endpoints. Thus a 14x14 residue table suffices for upper envelopes even when the actual primitive a is arbitrarily large.

The rows below give, in order r=0,...,13, e_r=P(1,14q+r-1)-3q and the unrestricted residue envelopes E_r,E^c_r obtained by maximizing the endpoint formula over 1<=a<=14 (D=42+r is a convenient valid reference with q=3):

    e:   0 0 0 1 0 0 1 2 1 1 2 2 2 2
    E:   0 0 0 1 1 1 1 2 2 2 2 2 2 2
    E^c: 1 0 1 1 1 2 2 2 2 2 3 3 3 3

This proves the archived periodic law, including all rungs beyond its 698 checks. It also proves D>=3P for all primitive additive triples: 3E_r<=r, and 14q versus 9q is strict for q>0. Equality only D=3.

For n=P>0, write n=3q+j with j=0,1,2. The least D admitting that count in the primitive additive class is exactly

    14q   (j=0),   14q+3 (j=1),   14q+7 (j=2).

The upper residue envelope excludes every earlier D; a=1 attains all three thresholds. This supports the archived first-occurrence claim **within additive triples**. However a=1 is not always a maximum at a fixed D! Exact primitive max is 3q+e_r, except add 1 at r=4 with D>=18, at r=5, and at r=9. For those residues the envelope-attaining a values include 7,2,2 respectively, all coprime to the stated D. At r=8 the only maximizing residue a=4 is never primitive, so the witness value remains the max. All other residues already attain E. Any a>=15 loses at least two by the shift, while a=1 is at most one below E. The all-primitive max thus needs only a constant-size bank. Example D=5: (1,4,5) has P=0, (2,3,5) has P=1.

The same table gives P_c<=2D/5, with equality only at (2,3,5). Indeed 5E^c_r-2r<=5, and 2D-5P_c>=13q-5 is strictly positive when q>=1. At q=0, r>=3, all inequalities are strict except r=5; direct residue entries there give a=2. The positive-length hypothesis in the archived inequality is essential: (2,3,5) has P_c=2 and 5<3P_c.

## 3. Closed-form sojourn, with signed Bernoulli correction

Each triangle has area 1/196. The cross-section length in physical time as a function of k is a tent with l,m,r as above. The (time,k)->(x,y) linear transform has determinant of absolute value 1, hence the tent's integral is exactly the triangle area. Its heights at m are respectively h1=1/(7D) and h2=1/(14b). Write p_i=h_i/(m_i-l_i), q_i=-h_i/(r_i-m_i) for its two slopes, and let beta(x)={x}²-{x}+1/6.

The sum over integer slices minus the integral of a compact piecewise-linear tent equals -1/2 times the sum of its slope jumps times beta at the jump locations (integrate the periodic Bernoulli function twice on each affine piece; beta''=2-2Σ_integer delta and continuity cancels ordinary boundary terms). The other two triangles are reflected copies. Therefore the entire bad measure has the exact formula

    μ(B)=1/49 - Σ_i [p_i(beta(l_i)-beta(m_i))
                        + (-q_i)(beta(r_i)-beta(m_i))].

This is a constant-size signed evaluation, no sampling and no continued fraction needed. It gives error <=1/4 times the sum of the four absolute slopes, namely

    |μ(B)-1/49| <= (1/4)[2/(D(b-a))+1/(aD)+1/(bD)+1/(b(b-a))].

In particular on balanced additive triples with min(a,b-a) proportional to D the actual line sojourn approaches the two-torus area at O(D^-2), not merely O(D^-1). This is a special additive continuum domination with an explicit signed error, distinct from the full r=5 offset-scale problem.

## 4. Eroded starts: retaining point hits closes the single-triple bound

For ANY distinct positive rates bounded by D, two different closed bad components have a safe intervening gap of length at least 1/(7D). Proof: the ordered coordinates live respectively in the three disjoint intervals [1/7,2/7],[3/7,4/7],[5/7,6/7]. If their permutation and all lifts stay unchanged between two component endpoints, convexity of that simplex fills the gap. Otherwise a coordinate either changes window (distance at least 1/7) or wraps (traverses at least 2/7 through 0), forcing the asserted duration. The same argument works through the period seam.

Define E_delta as start times t such that the entire forward arc [t,t+delta] is outside closed B, with time mod 1. For delta<=1/(7D), the forbidden backward thickenings of the components thus have disjoint interiors. EXACTLY

    μ(E_delta)=1-μ(B)-2δ P_c.

The point-only example (1,3,4) has bad set {3/7,4/7}, with μ(B)=0 but μ(E_delta)=1-2δ for delta<=1/28. This is a concrete failure of any eroded-start certificate based only on raw phase mass or positive-length runs.

Finally, P+P_c<=2D/3 in the primitive additive class, equality only D=3. From the table, 3(E+E^c)-2r <=3 (the only nonnegative r>=3 case is r=3 giving 0); for q>0 the 10q margin makes it strict. Each positive-length run lasts at most 1/(7D), because the fastest coordinate remains in one window of that width. Hence at the whole natural erosion scale,

    μ(E_(1/(7D))) >= 1 - 2(P+P_c)/(7D) >= 17/21.

Sharp at (1,2,3), where μ(B)=2/21 and P=P_c=1. For repeated nonprimitive rates the same bound follows by periodic repetition and scaling delta accordingly. This is a true start-complex bound for the single additive four-phase family; it does not imply the archived multi-cluster r=5 conjecture.

## 5. Connections and checks

* [S365 primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/commit/04c3f085591d54c6fc6cb6ebd8751024757b02df): scaling can preserve correlations. Here the gcd repeats COMPONENTS rather than changing their raw measure, and the matching scaled erosion length is important.
* [S46 rung lock](https://github.com/eliottcassidy2000/math/commit/160294393a032394fad23f19999d01ce21c8c014): integer witness locks retain the actual carrier. Here the integral projection k is the unique carrier, not a sample in the interior.
* [S231 Ostrowski bound](https://github.com/eliottcassidy2000/math/commit/b7d165350276dde284231566178de36e151a4ae3): small rational ratios require a separate discrepancy budget. Our Bernoulli error likewise explicitly charges small a or small b-a, while balanced ratios have a squared-height rate.

Peer [named Bernoulli–Dedekind evaluation and multivariate observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798392010426759): keeping named coefficients rather than taking a diagonal read is essential. Here residue phases at the *three named tent vertices* supply the signed correction, and integral endpoint hits supply the independent erosion count even when the tent has zero sampled mass. This is an exact mechanism, not an identification with the peer's tournament Hessian.

Supporting queries lattice (abstract-structures), 14 (numerology), Bernoulli (translations) returned no indexed match; pinned math proofs and peer source were read directly. Replay: all 550 primitive additive triples through D=60 agree in run count and exact mass with independent rational breakpoint clipping; all 14 residues agree with the finite table, checked inequalities through D=200. The all-height proof is the projection and residue translation, not the finite census.

## Exact replay

```python
from fractions import Fraction as F
from math import gcd,ceil,floor
def tris(a,b):
 D=a+b
 return [(F(3*b-7*a,14),F(4*b-8*a,14),F(4*b-6*a,14),F(1,7*D)),
         (F(6*b-4*a,14),F(7*b-3*a,14),F(8*b-4*a,14),F(1,14*b))]
def B2(x):
 x=x%1;return x*x-x+F(1,6)
def count(a,b):
 return sum(ceil(r)-floor(l)-1 for l,m,r,h in tris(a,b))
def mass(a,b):
 ans=F(1,49)
 for l,m,r,h in tris(a,b):
  p=h/(m-l);q=-h/(r-m)
  ans-=p*(B2(l)-B2(m))+(-q)*(B2(r)-B2(m))
 return ans
def explicit(a,b):
 vals=[]
 for l,m,r,h in tris(a,b):
  vals.extend(h*min((k-l)/(m-l),(r-k)/(r-m)) for k in range(floor(l)+1,ceil(r)))
 return len(vals),2*sum(vals)
def cell_runs(DD):
 bps={F(0),F(1)}
 for d in DD:
  bps.update(F(k,d) for k in range(d+1))
 for i in range(3):
  for j in range(i+1,3):
   d=abs(DD[i]-DD[j])
   if d:bps.update(F(k,d) for k in range(d+1))
 bps=sorted(bps);out=[]
 for lo,hi in zip(bps,bps[1:]):
  mid=(lo+hi)/2
  g=[(-d*mid)%1 for d in DD]; z=[g[i]+DD[i]*mid for i in range(3)]
  i,j,k=sorted(range(3),key=lambda i:g[i])
  cons=[(z[i]-F(2,7),DD[i]),(z[j]-z[i]-F(2,7),DD[j]-DD[i]),(z[k]-z[j]-F(2,7),DD[k]-DD[j]),(F(5,7)-z[k],-DD[k])]
  for c,d in cons:
   if d>0:lo=max(lo,c/d)
   elif d<0:hi=min(hi,c/d)
   elif c>0:hi=lo;break
  if hi>lo:
   if out and lo<=out[-1][1]:out[-1]=(out[-1][0],max(hi,out[-1][1]))
   else:out.append((lo,hi))
 return len(out)//2,sum(hi-lo for lo,hi in out)
cnt=0
for D in range(3,61):
 for a in range(1,(D+1)//2):
  if gcd(a,D)!=1:continue
  b=D-a;ans=count(a,b),mass(a,b)
  assert ans==explicit(a,b)==cell_runs([a,b,D]),(a,b,ans,cell_runs([a,b,D]))
  cnt+=1
print(cnt,'exact direct cell replays')
e=[0,0,0,1,0,0,1,2,1,1,2,2,2,2]
E=[0,0,0,1,1,1,1,2,2,2,2,2,2,2]
for r in range(14):
 D=42+r
 assert count(1,D-1)==9+e[r]
 assert max(count(a,D-a) for a in range(1,15))==9+E[r]
for D in range(3,201):
 for a in range(1,(D+1)//2):
  if gcd(a,D)==1:
   assert count(a,D-a)<=3*(D//14)+E[D%14]
   assert 3*count(a,D-a)<=D
print('all residues, finite envelope, equality AP',mass(1,2))

def point_pairs(a,b):
 return sum(u.denominator==1 for l,m,r,h in tris(a,b) for u in (l,r))
Ec=[1,0,1,1,1,2,2,2,2,2,3,3,3,3]
for r in range(14):
 D=42+r
 assert max(count(a,D-a)+point_pairs(a,D-a) for a in range(1,15))==9+Ec[r]
 assert 3*(E[r]+Ec[r])-2*r<=3
for D in range(3,201):
 for a in range(1,(D+1)//2):
  if gcd(a,D)!=1:continue
  b=D-a;P=count(a,b);Pc=P+point_pairs(a,b)
  assert 5*Pc<=2*D and 3*(P+Pc)<=2*D
  assert 1-mass(a,b)-F(2*Pc,7*D)>=F(17,21)
assert mass(1,3)==0 and point_pairs(1,3)==1
assert mass(1,2)==F(2,21) and count(1,2)==1
```
