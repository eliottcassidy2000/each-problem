# S267 transfer: exact gcd-sensitive Gram, sharp rough-core row tariff, and the marginal-energy obstruction

Source [Opus S267](https://github.com/eliottcassidy2000/math/commit/7ea10b8c55ed0ef8d1b0ccff719b678adee12ffa), chronological index 3681. Proved all-height covariance correction and sharp row bound; no unrestricted LRC or core noncoverage theorem.

S267 proposes h sum eps_i² <36/49, then Cauchy-Schwarz, then the earlier S264 leading threshold. There are two distinct problems: the proposed Gram uses unreduced denominators, and the proposed energy threshold alone does not imply noncoverage. The first can be fixed exactly; the second needs a joint-law estimate.

## 1. Exact covariance from the reduced fraction

Write d=1/7, f_v(t)=1_{||vt||<1/14}−d. For v,w positive, g=gcd(v,w), a=v/g, b=w/g. Then

    G_vw = E f_v f_w
         = [B2({(a−b)/14})−B2({(a+b)/14})]/(ab),
    B2(x)=x²−x+1/6.

Indeed shared nonzero frequencies are lcm(v,w)*k, so the corresponding single-speed harmonics are b*k and a*k. Sum the sine products with the absolutely convergent cosine series for B2. This formula also gives diagonal 6/49. The source's use of v and w instead of reduced a and b cannot be invariant under common dilation.

For all rough core speeds (coprime to 30030), a,b are units mod14, so 49ab G_vw is read from the following 6-by-6 table in order (1,3,5,9,11,13):

    6   4   2   -2  -4   -6
    4  12   6   -6 -12   -4
    2   6  10  -10  -6   -2
   -2  -6 -10   10   6    2
   -4 -12  -6    6  12    4
   -6  -4  -2    2   4    6

It follows that |cov|<=12 gcd(v,w)^2/(49vw), not 1/(3vw) unless coprimality is genuinely imposed (the latter then weaker). For v=17,w=289, cov=4/833 >1/14739. Scaling the pair by any P-rough g preserves the covariance. Add Q,2Q,...,11Q (Q=360360) to obtain a primitive divisor-complete 13-speed chart with no speed1, exact rough core two. The archive's proposed near diagonal bound cannot become asymptotic merely by increasing the speeds.

## 2. Sharp absolute row-sum tariff for every possible physical core size

For h<=12 define R_h as the sum of the largest h−1 entries in the following multiset, each value appearing twice because both ratios b and 1/b can occur:

    4/833 (b17), 6/1421 (b29), 6/2009 (b41),
    6/2107 (b43), 4/1519 (b31), 2/931 (b19).

These dominate every other rough ratio needed for the 11 nearest alternatives. Proof: if a,b both exceed1 then they are distinct coprime rough integers >=17,19, hence |cov|<=12/(49*17*19)<2/931. If a=1 or b=1, the table bounds magnitude by 6/(49*max(a,b)); for max>=116 this is again <2/931. Exhaust the finitely many rough integers 2..115 with the exact table; first six values are as displayed. No unverified conclusion about arbitrary eigenvectors.

For every row in any h-core Gram, sum of absolute off-diagonals <=R_h. This is *sharp* for each h: select the required ratios, set v=lcm of denominators, take w=v times each ratio. All are positive distinct rough integers. Common dilation by17 removes speed1, while adding multiples Q,...,(13−h)Q gives an actual primitive divisor-complete chart. The absolute row tariff is not claimed to equal the spectral-radius extremum. Gershgorin gives lambda_max<=6/49+R_h, e.g.

    h=2:  R=4/833                 lambda bound .1272509004
    h=6:  R=20834/990437           lambda bound .1434841388
    h=12: R=133063642/3583542557   lambda bound .1595808512.

For arbitrary measured condition G of probability mu>0, put epsilon_v=E(f_v|G). The corrected Bessel estimate (centering the test function as well as the band) is

    epsilon^T Gram^+ epsilon <= (1−mu)/mu,
    sum epsilon_i² <= lambda_max (1−mu)/mu.

Proof: project (1_G−mu)/mu onto the span of the centered f_v. The projection norm squared equals the pseudoinverse form, and the original norm squared is (1−mu)/mu. This improves the archive's lambda/mu, but cannot by itself establish noncoverage.

A valid sufficient criterion for six or fewer marked cores uses the ACTUAL union-bound threshold:

    h/7 + sqrt((1−mu)/mu) * sqrt(1^T Gram 1) < 1.

Use signed sum, not sum of magnitudes, then Cauchy-Schwarz on the single vector sum f_v. Actual coverage needs the h-way law if this fails.

## 3. Even the desired energy threshold plus nearly diagonal Gram is not a standalone proof

Take six marked speeds H^j+1, j=1,...,6, H divisible by Q. This is a genuine bank of core speeds. Let G be the measurable condition "exactly one marked danger occurs". This G is NOT assumed to be realizable as the rest-safe intersection; it is a countermodel to an implication using only marginal energy and Gram.

Using independent base-H digit coupling as S265, the six phases (u_j+t) tend jointly to independent Haar variables (conditional on t, all u_j are independent). Each membership mismatch <=8/H, so every pattern event has error <=48/H. Hence

    mu(G) -> 6d(1−d)^5,
    P(D_i | G) -> 1/6, epsilon_i -> 1/42,
    6 sum epsilon_i² -> 1/49 <36/49,
    Gram -> (6/49) I.

For H>=Q, the coupling gives |epsilon_i−1/42| <= (56/H)/(6d(1−d)^5−48/H)<.0004, so the claimed energy criterion holds with huge margin. Yet the conditional union covers G *exactly*, by its definition. This cannot refute a statement with proven rest-safe structure, but it proves that near-orthogonality and a scalar energy threshold do not supply the missing implication. The S264/S265 joint-structure work remains necessary.

## Fresh dictionary draws

- [Gram versus skew flux](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gram-versus-skew-flux/README.md): a fixed symmetric Gram on balanced tournament cuts still loses marked skew flux. Here even nearly diagonal Gram does not recover the dangerous partition of a condition.
- [Joint-good overlap to shared-phase energy](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/joint-good-overlap-to-shared-phase-energy.md): retain the *actual* good-overlap and do not authorize a free phase in the original fixed-speed problem. The exactly-one condition above is explicitly a countermodel, not an actual extra runner family.
- [Six-dimensional golden icosahedral Gram ambient](https://github.com/eliottcassidy2000/numerology/blob/main/6/heraclitus-4f4f9b2f-icosahedral-gram-ambient.md): the complementary rank-three projectors give a different six-by-six Gram carrier; our residue table also has its paired signs. This is a structural echo rather than a claimed shared spectral theorem.
- Peer Abel's named anti-involution Hamilton second moment follows actual shared orbit bits, and Heraclitus's named primitive-cycle conflict repair changes an occupancy polynomial even when scalar counts tie. Those are the same reason to preserve the reduced pair and the actual joint occupancy, respectively.

## Exact replay

5,050 literal rational arc-pair checks, the 11 sharp physical row witnesses and finite residue search. The finite-coupling countermodel follows analytically from the displayed error.

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
d=F(1,7);r=d/2;P=30030;Q=lcm(*range(1,15))
def B2(x):
 x%=1
 return x*x-x+F(1,6)
def cov(v,w):
 g=gcd(v,w);a=v//g;b=w//g
 return (B2(F(a-b,14))-B2(F(a+b,14)))/(a*b)
def joint(v,w):
 I=[(max(F(0),(j-r)/v),min(F(1),(j+r)/v)) for j in range(v+1)]
 J=[(max(F(0),(j-r)/w),min(F(1),(j+r)/w)) for j in range(w+1)]
 s=F(0);i=j=0
 while i<len(I) and j<len(J):
  a,b=I[i];x,y=J[j]
  s+=max(F(0),min(b,y)-max(a,x))
  if b<y:i+=1
  elif b>y:j+=1
  else:i+=1;j+=1
 return s
N=0
for v in range(1,101):
 for w in range(v,101):
  assert cov(v,w)==joint(v,w)-d*d
  N+=1
print('pair checks',N)
# once b>=115 even 12/(49b)< candidate top11; more precise 6/(49b).
cand=sorted([(abs(cov(1,b)),b) for b in range(2,116) if gcd(b,P)==1],reverse=True)
print('top one-shore',cand[:10])
ordered=sorted([(z,F(b)) for z,b in cand]+[(z,F(1,b)) for z,b in cand],reverse=True)[:11]
assert ordered[-1][0]>F(12,49*17*19)
assert ordered[-1][0]>F(6,49*116)
for h in range(2,13):
 R=ordered[:h-1];V=lcm(*(u.denominator for z,u in R));W=[V]+[int(V*u) for z,u in R]
 assert all(gcd(w,P)==1 for w in W) and len(W)==len(set(W))
 val=sum(z for z,u in R)
 assert val==sum(abs(cov(V,w)) for w in W[1:])
 # replicate a physical 13-speed chart, add 13-h multiples of Q
 chart=W+[Q*i for i in range(1,14-h)]
 assert len(set(chart))==13 and gcd(*chart)==1
 assert all(any(v%i==0 for v in chart) for i in range(2,15))
 print(h,'sharp row sum',val,float(val),'Gershgorin',float(F(6,49)+val),'center',V)
print('cov failure g=17',cov(17,289),F(1,3*17*289))
```
