# Transfer 416 / 5047 — Boxeph S66: folded coincidence law and central-variance counterexamples

Source [actual LEM-038, computations and S66 closeout](https://github.com/eliottcassidy2000/math/commit/31b731b57e0956b5ce3693a7d7b9f284ad6f4760). The pure-sine law, fixed-point-free reflection pairing and owner imbalance collapse are correct. The archived "tamer" conclusion is explicitly a three-cluster measurement; it cannot be promoted to a universal variance inequality. We resolve the requested N(h) pairing analysis and exhibit strict reversals even after fixing the number of endpoints.

## 1. Exact folded-bucket law for every divisor

For the central section s=3 let P=7 lcm(E); there are M signed endpoints at positions p modulo P with unique smallest-owner attribution. Each endpoint (p,epsilon,e) pairs with (-p,-epsilon,e); choose one representative p from each pair, say 0<p<P/2. For a divisor q of P (the source's q=P/h), fold its residue u=p mod q by reflection.

If u=0 or 2u=q, the whole pair vanishes on reduction modulo q. Otherwise assign it to bucket r=min(u,q-u) strictly between 0 and q/2, with sign t=epsilon if u=r and -epsilon otherwise. Let c_r be the sum of its folded signs. Let L_q count the collapsed pairs, and let U_q sum t_i t_j over unordered distinct surviving pairs in the same folded bucket. Then exactly

    N(q)=sum_(u mod q) (sum_(p≡u) epsilon)^2
        =2 sum_r c_r²
        =M-2 L_q + 4 U_q.

In particular N(q)=M iff 2U_q=L_q, rather than automatically. N(q)≡M-2L_q mod4 and since M≡0 mod4, the additional mod-4 bit is precisely the parity of the collapsed pairs. Vanishing requires every signed folded bucket to balance, not merely pairwise reflection. For each owner, the same formula holds with its own endpoint count. Cross-owner signed coincidences are

    N_cross(q)=4 sum_r sum_(unordered i<j in bucket r, owners different) t_i t_j,

hence divisible by 4 even if the whole N(q) is only divisible by 2. The proof is simply that the residues r and -r carry signed sums c_r and -c_r; expand the squares and subtract the same-owner contributions. This describes the exact cancellation and amplification mechanism behind the archived N(h) observation.

When M=4 the two representatives necessarily have opposite boundary signs (one interval in the first half; the reflected interval supplies the other). Write them (a,+1),(b,-1). The complete law reduces to

    N(q)=4-2[2a≡0]-2[2b≡0]-4[a≡b]+4[a≡-b]     (moduli q).

Its possible values are 0,2,4,8; if one pair collapses but the other does not, N=2. If neither collapses, their folded signs cancel or reinforce as indicated. This is also the exact signed read for minimal interval pairs, not just a congruence.

Physical example E={1,2,3,4,5,6,9}, P=1260, s=3 endpoints (260,+,9),(270,-,2),(990,+,2),(1000,-,9). At q=3 N=2; the 36 divisor counts are 18 of N=4, 12 of N=2 and 6 of N=0. Even excluding q=1,P, cancellation is not a mod-4 theorem. Stronger example E={1,2,3,4,5,7,12}, P=2940, s=3 endpoints (1190,+,12),(1260,-,1),(1680,+,1),(1750,-,12). Across 36 divisors, counts N=0,2,4,8 are 12,12,8,4. For q=49,98,245,490, N=8> M=4. So amplification occurs and equality is a minority even here.

## 2. Exact variance, nonzero central mean, and the wrong direction at equal M

Define cross frame C_s(w)=sum_(n=1)^(P-1) pi²/(P² sin²(pi n/P)) times the ordered cross-owner Fourier term at nw. Then with B2(x)=x²-x+1/6 and unit w modulo P,

    C_s(w)/pi² = 2 sum_(p,p', distinct owners) epsilon epsilon'
                    [B2({w(p-p')/P}) - 1/(6P²)].

For completeness the discrete Fourier identity follows by taking the second difference of the finite cosine sum: it equals 4/P² away from residue zero and -4(P-1)/P² at zero, with zero average. Twice the stated periodic Bernoulli difference satisfies these same two conditions; the difference is a constant of mean zero.

Let d run over signed cross-owner difference residues, with integer signed multiplicities c_d. Put A(w)=sum_d c_d r_d(r_d-P), r_d=w d mod P, and let v=phi(P), S=sum_w A(w), SS=sum_w A(w)². Then the normalized mean is 2S/(vP²)+(P²-1)sum_d c_d/(3P²) and the variance divided by pi⁴ is

    4(v SS-S²)/(v² P⁴).

No trigonometric approximations are needed. The central reflection forces the sigma term to vanish but does not force this mean or variance to vanish.

Counterexample with identical endpoint count M=12:
E={2,3,4,6,7,11,12}, P=6468. At s=0 the normalized variance is 77274409306/40357724715; at s=3 it is 3248703284/274542345. Their ratio is exactly 238779691374/38637204653 > 6. The central normalized mean is 58/231 (not zero). Thus a comparison at fixed endpoint count, even though every central owner sigma is zero, can have the opposite direction. A smaller counterexample P=840,E={1,2,3,4,6,8,10}, with M falling 10→8, still gives normalized variance 1094711237/277830000→395348/99225, a strict increase.

In the precisely restricted finite bank of all seven-subsets of [1,12], P≤10000, both R0 and R3 nonempty, 342 cases:
- 96 have larger central raw cross variance;
- 297 have larger central variance per endpoint-count squared;
- 20 have matched endpoint counts, 17 of those have larger central variance;
- maximum nonzero raw ratio in this bank is 1699218860325/47481345616 (>35.7), E={1,2,3,6,7,8,10}.

These are exact census counts only, not universal frequencies. The decisive universal inequality is disproved by the single exact examples. The new folded bookkeeping explains why no naive monotonicity follows from reflection alone.

## 3. Reproducible exact integer replay

Python plus NumPy int64 for finite vector sums (all products comfortably within signed 64-bit at these bounds; final sums and squares use Python integers). Midpoints of successive breakpoints are used on both sides, with smallest owner attribution. 15,510 divisor parity checks; two direct csc numerical spot checks also agreed with the exact formula to 1e-8. No new Lean run.

```python
from math import gcd,lcm
from itertools import combinations
from collections import Counter
from fractions import Fraction as F
import numpy as np
def ep(E,s):
 P=7*lcm(*E);events={}
 for e in E:
  D=P//(7*e)
  for j in range(7*e):events.setdefault(j*D,[]).append(e)
 points=sorted(events)
 def occ(t2):return {e*t2*7//(2*P)%7 for e in E}
 target=set(range(7))-{s};out=[]
 for j,x in enumerate(points):
  a=points[j-1] if j else points[-1]-P
  b=points[j+1] if j+1<len(points) else P
  L=occ(a+x)==target;R=occ(x+b)==target
  if L!=R:out.append((x,int(R)-int(L),min(events[x])))
 return P,out
def stats(P,pts):
 cnt=Counter()
 for a,x,e in pts:
  for b,y,f in pts:
   if e!=f:cnt[(a-b)%P]+=x*y
 cnt={d:c for d,c in cnt.items() if c}
 w=np.array([i for i in range(1,P) if gcd(i,P)==1],dtype=np.int64)
 A=np.zeros_like(w)
 for d,c in cnt.items():
  r=w*d%P;A+=c*r*(r-P)
 v=len(w);S=sum(map(int,A));SS=sum(int(x)**2 for x in A)
 return (F(4*(v*SS-S*S),v*v*P**4),
         F(2*S,v*P**2)+F((P*P-1)*sum(cnt.values()),3*P*P))
def N(P,pts,q):
 C=Counter()
 for p,s,e in pts:C[p%q]+=s
 return sum(v*v for v in C.values())
for E,want in [
 ((1,2,3,4,5,6,9),{0:6,2:12,4:18}),
 ((1,2,3,4,5,7,12),{0:12,2:12,4:8,8:4})]:
 P,b=ep(E,3)
 assert Counter(N(P,b,q) for q in range(1,P+1) if P%q==0)==want
n=bad=normbad=tieM=tieMbad=checks=0;maxratio=F(0)
for E in combinations(range(1,13),7):
 P=7*lcm(*E)
 if P>10000:continue
 _,a=ep(E,0);_,b=ep(E,3)
 if not a or not b:continue
 va,ma=stats(P,a);vb,mb=stats(P,b);n+=1
 bad+=vb>va;normbad+=vb/len(b)**2>va/len(a)**2
 if len(a)==len(b):tieM+=1;tieMbad+=vb>va
 if va:maxratio=max(maxratio,vb/va)
 for q in range(1,P+1):
  if P%q:continue
  L=sum(1 for x,s,e in b if 2*x<P and 2*x%q==0)
  assert N(P,b,q)%4==(len(b)-2*L)%4
  checks+=1
assert (n,bad,normbad,tieM,tieMbad,checks)==(342,96,297,20,17,15510)
assert maxratio==F(1699218860325,47481345616)
E=(2,3,4,6,7,11,12)
P,a=ep(E,0);_,b=ep(E,3)
assert len(a)==len(b)==12 and P==6468
assert stats(P,a)[0]==F(77274409306,40357724715)
assert stats(P,b)==(F(3248703284,274542345),F(58,231))
```

## 4. Fresh cross-archive connections

- [Signed Frobenius action and determinant sheet](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_tournament_dictionary_projective_frobenius_defect_20261211.md) and [abstract-structures signed-edge orbit defect](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/signed-edge-orbit-defect/archive-notes.md): the folded pair's surviving orientation sign is exactly the data one must retain after quotienting; a fixed-point collision destroys it.
- [Berggren natural boundary c²>4ab](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/pythagorean_counts_natural_boundary_20261019/TERNARY_COUNTS_NATURAL_BOUNDARY.md), from [numerology/4](https://github.com/eliottcassidy2000/numerology/blob/main/4/README.md): the same numeral is a positivity boundary there and a signed cross-entry divisor here; the next actual connection would be a quadratic-form comparison with named signs, not a shared coefficient.
- [Catalan cubic discriminant seam](https://github.com/eliottcassidy2000/math/blob/558c325777b211f788cbefd1b2c4817767862805/05-knowledge/results/littlewood_seam_64_tilings_catalan_cubic_paley_4_27_20261212.md): keep the primitive integral sheet rather than infer it from a scalar norm. The N(q)≡2 examples isolate a literal lost orbit.
- [Translations projective signed quadratic register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md): squaring a projective sign can retain a fixed-line count yet loses nonsplit orders. Here the sum-of-squares loses how different owners contribute to its signed buckets; this is a finite observation, not an RH result.
- Peer [tanh disjoint-pair digit](https://app.slack.com/archives/C0CR5PHT4LR/p1798249294075229) has the same distinction between a scalar total and an actual coincidence. The folded cross-pair law tracks named ownership; can an exact restriction on this cross-owner folded energy identify a class where the central variance is truly no larger?

Unrestricted LRC remains open; the central-section variance monotonicity question is settled negatively.
