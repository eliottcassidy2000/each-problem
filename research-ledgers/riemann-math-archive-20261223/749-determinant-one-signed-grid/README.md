# Transfer 749 — the determinant-one active-pair frontier is only seven denominators, with a sharp signed grid and CRT obstruction

Source [opus S390 / THM-1205](https://github.com/eliottcassidy2000/math/commit/c55e72f02ff3802aaad88f953610313ebe8cdf3e) accepts the reversed tent-area correction and asks whether a global maximum with active determinant D=1 could occur at a sum of speeds >14. The ratio identity alone is only a restatement. The new observation is that a global maximum of reciprocal height forces **both signs on every primitive grid numerator**, not merely one active pair. This compresses the determinant-one search independently of the maximum speed.

Write g(V,t)=min_{v∈V}||vt|| and M=max_t g. Speeds are distinct positive integers, n in number. At an ordinary straddling pair with opposite slopes i,j, g=D/(i+j), D=i a_j−j a_i. If D=1 then gcd(i,j)=1, the peak time is p/q with q=i+j and gcd(p,q)=1 (since t=(a_i+a_j)/(i+j), and a common divisor would divide D). Thus M=1/q, and in particular no v is divisible by q. We only use q>2, as is the case for a potential counterexample.

## 1. Signed stationary grid theorem

Suppose M=1/q and q∤v for every v∈V. At every primitive grid point t=p/q, all distances are at least 1/q, so g=1/q. Since it is a global maximum it must have an active runner with positive slope and another with negative slope. Indeed all active runners are strictly away from their own maxima at 1/2, and if their slopes were all positive (negative) the lower envelope would increase to the right (left); nonactive runners have a positive gap. The two signed contacts must satisfy vp≡+1 and wp≡−1 mod q. As p ranges over units, this proves

    EVERY unit residue modulo q occurs among the speeds (not just up to sign).

Conversely the full unit residue bank guarantees all primitive q-grid points are strict local maxima at height 1/q, whenever no speed is zero modulo q. It does **not** certify beyond that grid.

If q is composite, for each prime p|q the proper divisor q/p must divide some speed. Otherwise time 1/(q/p) would have gap ≥p/q>1/q. No such speed is a unit mod q; and a single speed cannot serve two different prime labels, since lcm(q/p,q/r)=q and multiples of q are excluded. Hence

    n ≥ φ(q)+ω(q) for composite q;  n ≥ q−1 for prime q.

This is a sharp necessary and sufficient *residue-bank* condition: the full unit set and one residue q/p for each prime p|q make every nonprimitive q-grid point zero and every primitive q-grid point a strict local maximum at height 1/q. For a prime q there are no nonzero nonprimitive numerators, so no additional blocker is required. Extra speeds can be chosen with any nonzero residues. The bank can be made primitive and distinct while including the actual active pair (1,q−1).

## 2. Only seven sums survive for 13 runners

For n=13 and q≥15, prime q is impossible because q−1>13. For composite q, φ(q)+ω(q)≤13. To bound the enumeration rigorously, φ(q)≥sqrt(q/2): the factor p^(e−2)(p−1)² of φ(q)²/q is at least one at every prime except p=2,e=1 where it is 1/2. Thus q≤2n²=338. Exact divisor enumeration leaves just

    q = 15, 16, 18, 20, 22, 24, 30.

Therefore any genuine determinant-one active-pair failure of LRC(14) must have M in {1/15,1/16,1/18,1/20,1/22,1/24,1/30}, with integer maximum speed unrestricted. In particular the original question about all coprime pairs with sum ≥15 has an absolute maximum sum of 30 in this determinant-one stratum. This is a substantial finite denominator reduction, not a proof that these seven values cannot arise globally.

We further count the possible stationary residue **multisets** of 13 labels for these q. Let U=φ(q), let G_p be the p−1 nonzero multiples of q/p (distinct across p), choose one mandatory occurrence of every unit, and require each G_p nonempty. For composite q the exact number is

    [z^(13−U)] (1−z)^−(q−1−Σ(p−1)) ∏_(p|q)[(1−z)^−(p−1)−1].

No quotient by reflection or primitive unit relabeling is taken. The values are:

|q|φ(q)|ω(q)|minimum labels|13-label residue multisets|
|--:|--:|--:|--:|--:|
|15|8|2|10|2990|
|16|8|1|9|3060|
|18|6|2|8|35853|
|20|8|2|10|4255|
|22|10|2|12|165|
|24|8|2|10|4324|
|30|8|3|11|3030|

Only q-grid conditions are encoded. The residue census is not a bound on integer lifts or a proof of the global maxima.

## 3. The obstruction to a quick finite-denominator proof

No finite bank of denominators avoiding strict multiples of q can rule out the entire stationary residue stratum. This is an exact positive CRT realization, not an inference from a sparsity heuristic.

For composite q above, start with all unit residues as actual positive speeds in [1,q−1]. In particular the active pair 1,q−1 already exists. Let B be any finite denominator bank and assign each r∈B with q∤r to a prime p|q for which v_p(r)<v_p(q). For each p put L_p=lcm of all denominators assigned to it. Then gcd(L_p,q) divides q/p by construction. Choose a speed w_p satisfying

    w_p≡q/p (mod q),  w_p≡0 (mod L_p).

CRT guarantees the simultaneous residues and permits choosing w_p arbitrarily large and distinct from other speeds. Add arbitrary distinct positive extra speeds with residue 1 mod q until n labels exist. This V is primitive (contains speed 1), satisfies the full signed stationary q-grid condition, and g(V,p'/r)=0 at EVERY numerator on every r∈B with q∤r. At 1/q the pair (1,q−1) is exactly active with determinant 1 (both active values have distance 1/q, their slopes straddle). Moreover all primitive points on the q-grid are strict local maxima of that height, not yet global maxima. Therefore no finite bank excluding strict multiples of q can detect the improvement of the global gap over 1/q for all stationary lifts. For any q in the seven-list this covers in particular **all grids through 2q−1**. It also covers arbitrarily high banks with the specified exclusions.

The old [two-absorber theorem 744](https://github.com/eliottcassidy2000/each-problem/commit/759a3523750b094277575e910ddd0440d82f2f46) split the zero channel by least nondivisors. Here the absorber for a denominator is instead chosen by its missing prime valuation *relative to q*, preserving the full signed marker at q. The next proof must interrogate strict multiples q,2q,3q,... or non-grid/height reasoning. We do not claim the constructed V globally has M=1/q.

## 4. General active numerator d: exact signed contact inequality

More generally suppose g=d/q=M at a reduced maximizer p/q, 1≤d<q/2. Every primitive numerator with no runner having residue distance <d must have both signed equality contacts ±d. For each speed, charge 1 at every strict-hitter grid numerator and 1/2 at every signed equality contact. At every unit numerator the total charge is ≥1. Let n_h count speeds with gcd(v,q)=h. Zero residue is excluded because the given maximum has positive height. An individual speed of gcd h reaches every residue with gcd h exactly φ(q)/φ(q/h) times under unit multiplication. Thus summing the charges gives the exact necessary inequality

    Σ_(h|q,h<q) n_h [2·#{1≤k<d : gcd(k,q)=h} + 1[gcd(d,q)=h]] / φ(q/h) ≥1.

In addition each denominator r<q/d must itself divide some speed (otherwise g(1/r)≥1/r>M). For d=1 the inequality recovers the full-unit label budget. For prime q it simplifies to q−1≤n(2d−1), strengthening the naive cover bound q−1≤2nd. For general fixed d, using φ(q/h)≥sqrt(q/(2h)), h≤d in nonzero terms, gives q≤8n²d² (use numerator ≤2d/h). This is another finite denominator reduction for each fixed numerator, not uniform in d. Note d is the reduced clearance numerator at time p/q; the original straddling determinant D can be a multiple of d if i+j is a multiple of q.

## 5. Exact replay and three archive lenses

170,984 direct Fraction grid checks on the CRT constructions, including all primitive grid stationary signs, all lower denominators, and arbitrarily selected nonmultiples through 200. Height of some samples exceeds 10^87; the exact construction rather than height scan is the point.

- [Single-root hypergraph tomography](https://github.com/eliottcassidy2000/math/commit/6c3faea0f6f3edace43a172c8772164852b04578) requires the named primitive numerator rather than magnitude. Here each primitive numerator forces two opposite signs, not just a folded residue.
- [Stationary isotropic-grid overlap fibers](https://github.com/eliottcassidy2000/math/commit/4c0dc83929ef548a87dd9894cee2fdafed6c30ca) distinguishes physical intersection from matching scalar prefixes. The stationary grid here is an exact equality pattern but does not assert continuous global optimality.
- [Short reset blocks for Hamilton residues](https://github.com/eliottcassidy2000/math/commit/e8765503d978a8cdc68333b9030e7f09806aa7f2) bypass multiplicative-order costs by a named residue reset; here CRT chooses a prime deficit for each denominator, rather than a single common blocker that would erase the active pair.

Supporting [abstract-structures active subcube budget](https://github.com/eliottcassidy2000/abstract-structures/commit/29f54244a86d5f33c2dd188b756e418d62671537) separates a named contact from mere parity, [translations Farey tents](https://github.com/eliottcassidy2000/translations/commit/b43598fea0d4de2b3c98140a248fc2d97ab752f1) keep the signed sides of the unimodular pair, and [numerology's distinct totient/divisor occurrence](https://github.com/eliottcassidy2000/numerology/commit/337bc810b0a104cfe6277979dfd93d44d55d4d63) separates two different uses of divisibility. The peer's [all-order physical support law](https://github.com/eliottcassidy2000/each-problem/commit/7905253e2c8490d93c99c04a0a762577ec9f1727) similarly retains actual named labels instead of independence heuristics. The stationary constraints are an exact arithmetic reduction, not an all-depth LRC proof.

```python
from math import gcd,lcm,comb,isqrt
from itertools import combinations
from fractions import Fraction as F
from sympy import factorint,totient
from sympy.ntheory.modular import solve_congruence
n=13
def count(q):
 ps=list(factorint(q));phi=int(totient(q));K=n-phi
 if K<0:return 0
 groups=[int(p)-1 for p in ps] if len(ps)>1 or not __import__('sympy').isprime(q) else []
 # all units present; distinguish required nonunit groups for composite q
 if not groups:return comb(K+q-2,q-2)
 total=0
 for r in range(len(groups)+1):
  for S in combinations(groups,r):
   slots=q-1-sum(S)
   total+=(-1)**r*comb(K+slots-1,slots-1)
 return total
Q=[q for q in range(15,2*n*n+1) if int(totient(q))+(len(factorint(q)) if not __import__('sympy').isprime(q) else 0)<=n]
assert Q==[15,16,18,20,22,24,30]
print('candidate q and signed multisets',[(q,count(q)) for q in Q])
def norm(v,t):r=(v*t)%1;return min(r,1-r)
def make(q,H):
 ps=list(map(int,factorint(q)));mods={p:1 for p in ps}
 for r in range(2,H+1):
  if r%q:
   for p in ps:
    if r%p**factorint(q)[p]:
     mods[p]=lcm(mods[p],r);break
 V=[a for a in range(1,q) if gcd(a,q)==1]
 for p in ps:
  x,L=map(int,solve_congruence((0,mods[p]),(q//p,q)))
  while x<=q or x in V:x+=L
  V.append(x)
 while len(V)<n:
  x=1+q
  while x in V:x+=q
  V.append(x)
 return sorted(V)
tests=0
for q in Q:
 for H in (2*q-1,100,200):
  V=make(q,H);assert len(V)==13 and gcd(*V)==1
  for r in range(2,H+1):
   if r%q:assert any(v%r==0 for v in V)
   if r%q==0 and r!=q:continue
   for p in range(1,r):
    t=F(p,r);g=min(norm(v,t) for v in V)
    assert g<=F(1,q)
    if r==q and gcd(p,q)==1:
     assert g==F(1,q)
     e=F(1,100*q*max(V))
     assert min(norm(v,t-e) for v in V)<g and min(norm(v,t+e) for v in V)<g
    tests+=1
 print(q, 'sample height digits',len(str(max(V))))
print('grid checks',tests)
```
