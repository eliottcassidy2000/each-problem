# S265 transfer: runner-1 bias survives complete signed dissociation

Source [Opus S265](https://github.com/eliottcassidy2000/math/commit/727a3b63982c61301e546e7652a34de6f3f588e1), chronological index 3679. Proven unconditional family, exact measure correction, not a proof of unrestricted LRC(14).

S265's 500-case measure/equidistribution split is an empirical case skeleton. The suggested control of the runner-1 bias by consecutive-difference pairs cannot be a vanishing estimate, even if every signed subset relation is forbidden and all pairwise gaps grow without bound. Here is a positive construction which also gives a replacement all-order conditional measure law.

## Six separated carries

Let r=1/14, d=2r=1/7, Q=lcm(1,...,14)=360360. For h>=1, choose k_j in {2,3,4,5,6} and set the speed chart

    {1} U {g^j, k_j g^j+1 : 1<=j<=h}, g a positive multiple of Q.

h=6 is LRC(14). This is primitive and divisor complete since g itself is divisible by 2,...,14. Minimum rest speed and all pairwise gaps tend to infinity. For h=6 and g>=Q, every subset sum of all thirteen speeds is distinct: any nonzero signed relation, expanded as polynomial in g, has a nonzero leading coefficient at its largest represented power (cannot cancel ±1 with ±k_j). Lower coefficients have absolute value at most 7, the constant at most 7, so they are dominated by that leading power for g>8. A relation among no rest speeds would be ±1. Thus even the whole signed-unit-relation test fails to see the six relations k_j*g^j-(k_j*g^j+1)+1=0 of higher coefficients.

For t uniform in [0,1], write u_j={g^j t}. In the limit g→infinity, (t,u_1,...,u_h) has product Haar measure. In fact couple the first base-g digit of each with independent uniform continuous coordinates T,U_j in the same digit intervals. The h+1 digits are independent; the discrepancy in each coordinate is <=1/g. For the two phases u_j and k_j u_j+t, errors are <=1/g and <=(k_j+1)/g respectively. Indicator mismatch can only occur in boundary neighborhoods of total Haar length <=4/g and <=4(k_j+1)/g: all comparison phases are Haar-uniform unconditionally. Hence the all-rest-safe measure has error at most E/g, E=4 sum_j(k_j+2); intersection with D_1 has error at most (E+4)/g.

At fixed t let x=||t||. The probability that one independent pair U,kU+t is simultaneously safe is

    F_k(x) = 1−2d + max(0, min(d/k, ((k+1)r−x)/k)).

Indeed the two individual danger widths are d, and their intersection inside |U|<r is an interval overlap with |kU+t|<r; since k<=6, (k+1)r<=1/2, so wrap creates no additional mass except endpoints. Therefore

    mu = 2 integral_0^(1/2) product_j F_(k_j)(x) dx
    J = 2r product_j F_(k_j)(0)
    P(D_1 | all rest safe) = J/mu.

This holds for every mix of the five k values, a finite polynomial integral on a grid of cuts (k±1)r. For uniform k and h, put a=5/7,b=a+d/k; then

    mu = 2(k−1)r b^h + 2k(b^(h+1)−a^(h+1))/(h+1)
         + (1−2(k+1)r)a^h;
    J = 2r b^h.

## Sharp within this family

F_2(x)/F_2(0) <= F_k(x)/F_k(0) for every x in [0,1/2] and k in 2..6. Up to x=r all equal 1. On [r,2r], k>=3 remains 1. On [2r,3r], only k3 has begun its smaller normalized slope; k>=4 remains 1. Beyond 3r, the k2 ratio is 10/11, while every other ratio is at least a/(a+d/k)>10/11. This proves the maximum of J/mu over all mixed charts is attained by k_j=2.

The six-pair maximal conditional law is

    mu = 59375269/368947264 = .160931...
    J  = 1771561/52706752
    p  = 12400927/59375269 = .2088567716636366,
    p−1/7 = .06599962880649374.

For every finite g on the ray, the coupling gives

    p_g−1/7 >= (J−100/g)/(mu+96/g)−1/7
             >= 171275578876/2678986359273 > .06393.

This persists even when all 8192 subset sums are distinct. Both S265 tests happen to pass here; in particular safe mass stays above 1/7 and the conditional danger stays below 1. The obstruction is to inferring arbitrarily small bias from large gaps or absence of ±1 relations, *not* to the conjecture or to an additive bound that includes the true higher-coefficient resonance.

## Exact correction of the first measure gate

For any integer speed s>=2, write s=14q+z, 0<=z<14. Then

    |S_s intersect D_1|
      = (2/s)[q*(6/7)+clamp(z/14−1/14,0,6/7)].

Integrate the safe interval [r,1−r] over [0,s/14] and mirror. The archive value (s−1)/(7s) is a valid upper bound but equals the true mass only when 2<=s<14. For z>=1 its excess is 2q/(7s), and for z=0 its excess is (2q−1)/(7s). This strengthens the first gate for any chart containing a larger even or odd speed. Our example's safe mass exceeds the corrected measure bound, proving its positional lemma independently.

## Fresh dictionary sources

- [Overlapping physical digits without a perfect-cube radix](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/overlap-digits-without-perfect-cube-radix.md): Pollock blocks retain distinct physical digits rather than only count patterns; here the actual base-g digit cylinders provide the exact coupling and a finite error guarantee.
- [Uniform core kernel to marked frequency path](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s157-uniform-core-kernel-to-frequency-path.md): preserve slow-band separation and named frequency differences; the concealed frequency pair here is (k,-1), not the missing signed-unit edge.
- [Paired progression shift and six-step Collatz coverage](https://github.com/eliottcassidy2000/numerology/blob/main/6/paired-progression-shift-and-six-step-collatz-coverage.md): six independent pair gates versus six triadic endpoint steps is a numerical echo; the shared useful move is isolating named off-diagonal pair carries.
- Peer Abel's conditional power-ray ballot law uses an exact product over independent exponent probes; the above product is over conditioned base-g carries. Like the peer observation, the conditional product is justified before forgetting the sampled input. The underlying distributions are different.

## Replay

66 literal finite charts; 299 one-speed measure checks; 701 phase grid cuts and 5 profiles; 10 full distinct-subset-sum controls on the large arithmetic rays. Finite grid controls illustrate the analytic comparisons, not substitute for the proof.

```python
from fractions import Fraction as F
from itertools import product
from math import gcd,lcm
r=F(1,14);d=2*r;a=1-2*d;Q=lcm(*range(1,15))
def vals(h,k):
 b=a+d/k
 # plateau length 2(k-1)r; ramp total length 4r, slope -1/k
 mu=2*(k-1)*r*b**h+2*k*(b**(h+1)-a**(h+1))/(h+1)+(1-2*(k+1)*r)*a**h
 J=2*r*b**h
 return mu,J,J/mu
def gap(k,x):
 return a+max(F(0),min(d/k,((k+1)*r-x)/k))
def safe(V):
 I=[(F(0),F(1))]
 for v in V:
  J=[((j+r)/v,(j+1-r)/v) for j in range(v)]
  K=[];i=j=0
  while i<len(I) and j<len(J):
   p,q=I[i];x,y=J[j]
   if max(p,x)<min(q,y):K.append((max(p,x),min(q,y)))
   if q<y:i+=1
   elif q>y:j+=1
   else:i+=1;j+=1
  I=K
 return I
for h in range(1,7):
 for k in range(2,7):
  mu,J,p=vals(h,k)
  assert p>F(1,7)
  assert p<=vals(h,2)[2]
 print(h,vals(h,2))
x=F(0)
while x<=F(1,2):
 for k in range(2,7):assert gap(2,x)/gap(2,0)<=gap(k,x)/gap(k,0)
 x+=F(1,1400)
# exact inside-bad mass formula for one speed
for s in range(2,301):
 I=safe([s]);inside=sum(max(F(0),min(b,r)-a)+max(F(0),b-max(a,1-r)) for a,b in I)
 q,z=divmod(s,14)
 pred=F(2,s)*(q*(1-d)+max(F(0),min(1-d,F(z,14)-r)))
 assert inside==pred and inside<=F(s-1,7*s)
 assert (inside==F(s-1,7*s))==(s<14)
# finite actual intervals test coupling
N=0
for g in range(3,13):
 for h in range(1,4):
  for k in (2,3,6):
   if g<=k+1:continue
   V=[v for j in range(1,h+1) for v in (g**j,k*g**j+1)]
   I=safe(V);mu0=sum(b-a for a,b in I)
   J0=sum(max(F(0),min(b,r)-a)+max(F(0),b-max(a,1-r)) for a,b in I)
   mu,J,p=vals(h,k)
   assert abs(mu0-mu)<=F(4*(k+2)*h,g)
   assert abs(J0-J)<=F(4*(k+2)*h+4,g)
   N+=1
print('finite charts',N)
mu,J,p=vals(6,2)
print('six values',mu,J,p,'finite bias floor',(J-F(100,Q))/(mu+F(96,Q))-d)
for g in (Q,2*Q):
 for k in range(2,7):
  V=[1]+[v for j in range(1,7) for v in (g**j,k*g**j+1)]
  H={0}
  for v in V:
   assert not any(v+x in H for x in H)
   H |= {x+v for x in H}
  assert len(H)==8192
print('PASS')
```
