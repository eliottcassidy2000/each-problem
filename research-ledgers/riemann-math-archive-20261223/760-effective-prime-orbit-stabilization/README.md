# Transfer 760 — effective stabilization of the prime-grid improper orbit bank

Source [opus S401 / THM-1288 / HYP-7930](https://github.com/eliottcassidy2000/math/commit/4ec09a3d29c12b2239a74ab5ce543b7bd133ee80). This session confirms the historical version distinction, pins the spectral accumulation result, and gives a new **effective bijection and exact orbit count**, not a proof of all lonely-runner cases.

## 1. The two versions of §7.1 are different statements

In [Sungkawichai–Trakulthongchai v1 §7](https://arxiv.org/html/2604.23906v1#S7), Conjecture 7.1 proposes a uniform denominator threshold over all non-tight coprime tuples. The archive counterexample is correct: V={d+1,...,d+k}, d>0, has gcd1 and a strict witness at 1/(2d+k+1), whose margin (d+1)/(2d+k+1)>1/(k+1) for k≥2. But its d-grid read is exactly the AP's, and if q=k+1 does not divide d no d-grid distance can equal 1/q. The AP never exceeds 1/q by the circular pigeonhole principle. Thus the old conjecture is false.

The present [v3 §7.1 Proposition 7.1](https://arxiv.org/html/2604.23906v3#S7.SS1) is a different statement about prime-modular equivalence classes, excluding classes with a tight representative. The translated cluster is precisely such a class at modulus d=p, so is **not** a counterexample to the new statement. Its forward proof uses the existence of a positive spectrum gap and a small equivalent row via pigeonhole. Below we make the threshold effective and show the exact bijection even if the k-speed case is not yet settled.

The original HYP-7930 citation is confirmed by [Giri–Kravitz v4, Theorem 1.4](https://arxiv.org/html/2304.01462v4#S1.SS5): their accumulation inclusions and multiset density statement, with D=1/2−M, place all accumulations of k-speed primitive rows at M≥1/k assuming the preceding LRC(k−1). Their theorem's direction is critical. Their §7 already gives computable volume bounds for strict counterexamples and tight rows, so the historical claim that the whole height issue was ineffective needs qualification. Transfer 758's projected-cube bound gives the clean explicit version for *any closed window* below 1/k:

    S=sum of positive primitive speeds;
    M ≥ 1/k − 1/(2 S^(1/(k−1))).

For M≤rho<1/k, S≤[1/(2(1/k−rho))]^(k−1). This implies finitely many primitive rows themselves, not merely finitely many spectral values. For k=13 and rho=3/41 it is the sum cap (533/4)^12. No claim that the finite list has already been exhausted. See [transfer 758](https://github.com/eliottcassidy2000/each-problem/commit/dcff0d0feacd50dd64d388240a44ba3cf96b46c3) for a self-contained derivation from the preceding-runner theorem.

## 2. Stabilization theorem, effective before knowing the next case

Fix k≥2, q=k+1. Assume LRC(k−1), in the convention of k−1 moving speeds relative to a stationary observer. Let

    L_k = {unordered primitive positive distinct k-sets V : M(V)≤1/q}.

This includes any hypothetical counterexamples as well as the tight sets. It is finite by the bound just recalled: sum(V)≤[kq/2]^(k−1).

For integer m>kq/2 define

    B_m = floor((k q m / (2m−kq))^(k−1)),
    E_m = max(m^k, floor(q B_m²/2), q).

For any prime p>E_m, the improper unit tuples (no witness in (1/p)Z) modulo common nonzero multiplier, arbitrary signs and permutation are **in bijection with L_k**. Every one of these classes has precisely (p−1)·2^(k−1)·k! ordered unit tuples. Consequently for all such p, the actual number of improper unit tuples is

    |L_k| · (p−1) · 2^(k−1) · k!.

The formula does not assume LRC(k); if it holds, L_k is exactly the tight primitive set. If not, the formula also retains every counterexample class. In particular the reverse implication in current Proposition 7.1 follows from the same effective threshold, without assuming classification of tight tuples. No small prime is asserted to have stabilized.

### Step A: normalize a modular class into a low-height primitive row

Represent the p points jv in the integer cube [0,p)^k. Cut each coordinate into m half-open equal intervals. As p>m^k, two distinct scalar multiples fall in the same box. Their difference gives a common nonzero multiplier modulo p with signed integer coordinates |w_i|<p/m. No coordinate is zero because each original coordinate is a unit. Replace by absolute values and remove their common gcd (which is <p and hence a unit modulo p). This is a positive primitive representative u of the same signed class, H=max(u)<p/m. At this stage repeated speeds are allowed.

Write f(t)=min_i ||u_i t||. It is H-Lipschitz. If the class is improper, f(a/p)<1/q for every integer a. A nearest p-grid point to a real maximizer is within 1/(2p), so

    M(u)<1/q+H/(2p)<1/q+1/(2m)<1/k.

Repeated speeds would reduce the problem to at most k−1 distinct moving speeds, giving M≥1/k. Thus the representative must be distinct. Apply the projected-cube bound from §1 to get S=sum(u)≤B_m.

### Step B: the second grid estimate is far stronger than the first

For any positive distinct row of k≥2 speeds with M<1/2, its maximum is attained where an increasing linear distance branch meets a decreasing one. Indeed the minimum of finitely many distance tents is piecewise affine with nonzero slopes; a positive maximum below 1/2 is not the apex of an active single tent. A crossing between branches of speeds u_i,u_j has

    t=(a+b)/(u_i+u_j),
    M=(u_i b−u_j a)/(u_i+u_j)

for integer offsets a,b with the increasing branch u_i t−a and decreasing branch b−u_j t. Thus the reduced denominator of M is at most u_i+u_j≤S. If M>1/q then M−1/q≥1/(qS).

Now H≤S≤B_m, so p>E_m implies H/(2p)<1/(qS). The nearest-grid estimate contradicts improperness for any M>1/q. Hence u∈L_k.

Conversely for V∈L_k, its entries are smaller than p, and M≤1/q. Since p>q, no grid distance (integer multiple of 1/p) equals 1/q. Therefore the residue class of V is improper. This proves surjectivity of the claimed map with no reliance on an ineffective gap constant.

### Step C: injectivity and exact stabilizer

For V,W∈L_k, both sums are ≤B_m. Suppose modular equivalence is realized by a common nonzero scalar and signed permutation. In literal coordinates write w'_i=±w_{sigma(i)}, with w'_i≡c v_i mod p. Every 2×2 cross minor w'_i v_j−w'_j v_i is divisible by p and has magnitude at most

    (w_{sigma(i)}+w_{sigma(j)})(v_i+v_j)≤B_m²<p.

It therefore vanishes over Z. The two real rows are proportional, with common sign. Primitivity forces absolute proportionality factor1 (clear denominators and use gcd1), proving equality of unordered positive sets.

Apply the same reasoning to a stabilizer of one set. There are only two action elements: identity, or scalar −1 combined with all individual signs −1. No nontrivial permutation is possible because entries are distinct. The group order (p−1)·2^k·k! divided by this two-element kernel yields the exact count.

This is a literal finite-orbit stabilization theorem, not a statement about density convergence or relative mass alone. In particular, the bad classes do not disappear at high primes, because the AP is always tight. If one can certify that the stabilized bad class count equals the number of primitive tight sets, the next LRC case follows. More operationally the theorem gives finite primitive lifts of every bad class, some of which would be genuine counterexamples if they existed.

## 3. Exact effective thresholds (large, not practical)

The first term m^k is increasing, B_m nonincreasing. Compare the last m with m^k≤floor(q B_m²/2) and its successor. This optimizes this particular bound, not the true stabilization threshold.

| k | m | B_m | p>E_m |
|---|---:|---:|---:|
| 2 | 7 | 5 | 49 |
| 3 | 21 | 70 | 9,800 |
| 10 | 1707 | 6184085830298683 | 210336046560755233338071453439689 |
| 11 | 2512 | 2046780068015504127 | 25135851880953310201385529899724192774 |
| 12 | 3581 | 828412513061313715936 | 4460737396677648242023264709636223252314624 |
| 13 | 4971 | 402516790814163592128861 | 1134138368211331923580134028303852332918204101247 |

The k=13 row uses only LRC(12), as established by the cited S–T theorem. It is a stabilization threshold, not an identification of the k=13 low sets. The bound is deliberately not presented as a competitive numerical implementation threshold; the finite bank clearly stabilizes far earlier in small examples. Exact scans below give the additional class at k=2,p=13, and at k=3 the last extra among tested primes p≤149 is p=43. This illustrates the distinction between the actual phenomenon and our conservative sufficient threshold.

The effective *normalized* upper bound on last bad denominator for an individual non-tight row is also immediate. If M≥1/q+delta then every integer denominator d>H/(2delta) contains a witness by nearest-grid Lipschitz. With only LRC(k−1), all non-tight rows satisfying M>1/q have a uniform positive delta: for any rho between floor and 1/k, either M≥rho or the primitive sum is bounded and the rational peak gap is at least 1/(q S). Thus uniform d/H exists; uniform d alone does not. The translating cluster above proves linear dependence on H cannot be replaced by o(H) uniformly.

## 4. Cross-archive analysis

Three archive lenses:
- [Thin-slack projective residue rigidity](https://github.com/eliottcassidy2000/math/commit/e4e8eaefd0a1718991871c694e286dea14da90ae): retaining which points meet the bad line improves a raw slack bound. Here the named 2×2 minors enforce actual equality rather than just equal aggregate spectral values.
- [Degree-57 Steiner residue equality face](https://github.com/eliottcassidy2000/math/commit/452edcb8b8973279fa3db3c5dbc16b3c986f6f8e): a named substructure splits the exterior into exact residual classes; similarly, modular orbit stabilizers fix the exact count of lifts. No existence claim for a 57-Moore graph results.
- [Quantized seven-tile wall and moment blindness](https://github.com/eliottcassidy2000/math/commit/42dc07e9b4e53eb3cdf3192f9b702845670c3500): points out the need to understand the improper sea itself. It cannot become empty while a tight AP exists; the right quantity is the number of non-tight classes after subtracting the tight orbit bank.

Supporting lookup: [abstract-structures modular free orbit norm](https://github.com/eliottcassidy2000/abstract-structures/commit/8bb60bdfc9e0856c75067bb8712762238a1da44c) separates orbit size from stabilizer and fixed-frame data; [numerology 169 two-sheet prime-power unit mask](https://github.com/eliottcassidy2000/numerology/commit/3efe5a407c0d62a4732161485dc5a1ac07c42057) explains why a prime-power nonunit sheet is not interchangeable with prime normalization; [translations projective Cayley orbit ledger](https://github.com/eliottcassidy2000/translations/commit/42b08ff60bc4071f2fec9d1df640f7ee7343b753) preserves the literal four-cycle labels across modular charts. The peer's [prime-fold midpoint critical cardinality](https://github.com/eliottcassidy2000/each-problem/commit/65cf09f68a127f27e78c127f69f798936b068de1) gives an exact small-prime lift criterion, complementary to our very-high-prime orbit theorem. These structural connections do not justify treating prime-power or composite normalization as identical.

## 5. Runnable exact replay

The following code verifies the numerical arithmetic, exhausts primitive low rows at k=2,3 using their small sum caps, and tests all folded prime-orbit classes at these two k for primes through149. It is not a computational test for k=13.

```python
from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from math import gcd,isqrt,factorial
from functools import reduce

def threshold(k):
 q=k+1
 def calc(m):
  B=F(k*q*m,2*m-k*q)**(k-1)
  B=B.numerator//B.denominator
  return max(m**k,q*B*B//2,q),B
 lo=k*q//2+1;hi=lo
 while hi**k<q*calc(hi)[1]**2//2:hi*=2
 while hi-lo>1:
  mid=(hi+lo)//2
  if mid**k>=q*calc(mid)[1]**2//2:hi=mid
  else:lo=mid
 m=min((lo,hi),key=lambda m:calc(m)[0])
 E,B=calc(m)
 return m,B,E

for k in range(2,14): print(k,*threshold(k))

def ml(v):
 H=max(v)
 best=F(0)
 for d in {2*u for u in v}|{u+w for u,w in combinations(v,2)}:
  for a in range(1,d//2+1):
   x=min(min(a*u%d,(-a*u)%d) for u in v)
   best=max(best,F(x,d))
 return best

for k in (2,3):
 B=(k*(k+1)//2)**(k-1)
 low=[]
 for v in combinations(range(1,B+1),k):
  if sum(v)>B or reduce(gcd,v)!=1:continue
  if ml(v)<=F(1,k+1):low.append(v)
 assert low==[tuple(range(1,k+1))]
 print('primitive low',k,'sum cap',B,low)

def canon(v,p):
 def fold(x):
  x%=p
  return min(x,p-x)
 return min(tuple(sorted(fold(a*pow(b,-1,p)) for a in v)) for b in set(v))

def improper(k,p):
 # Every orbit has a folded coordinate 1. Test all combinations containing 1.
 h=(p-1)//2; q=k+1
 good={u:sum(1<<(t-1) for t in range(1,h+1)
             if q*min(t*u%p,(-t*u)%p)>=p)
       for u in range(1,h+1)}
 bad=set()
 for tail in combinations_with_replacement(range(1,h+1),k-1):
  v=(1,)+tail; mask=good[1]
  for u in tail:mask &= good[u]
  if not mask:bad.add(canon(v,p))
 return bad

for k in (2,3):
 checks=0; exceptions=[]
 for p in range(k+2,150):
  if any(p%i==0 for i in range(2,isqrt(p)+1)):continue
  bad=improper(k,p)
  ap=canon(tuple(range(1,k+1)),p)
  if bad!={ap}:exceptions.append((p,len(bad)))
  if p>threshold(k)[2]:assert bad=={ap}
  checks+=1
 print('prime orbit checks',k,checks,'exceptions',exceptions)
```

Both low-set scans give just the AP. There are 33 prime bank checks for each k; all promised k=2 primes beyond49 have exactly one improper orbit. The k=3 tests are below the conservative threshold and show extra improper orbits at p=13,17,19,29,37,41,43 (no additional claims beyond the tested primes).
