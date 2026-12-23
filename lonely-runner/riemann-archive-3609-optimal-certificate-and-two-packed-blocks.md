# Riemann archive rotation 45 — S248: optimal centered certificate scaler and exact test-data failure classification

Source [klein S248 / THM-696, 2026-07-11](https://github.com/eliottcassidy2000/math/commit/216c5055cc74d703b1bad69bf4b734282a50377d), frozen index3609. Its actual LRCTestDataSupply.lean gives a symmetric fattening D=28BQ, q=D, and test data with a=1 given an avoiding q in [8,13] satisfying |E|<q. The theorem is valid conditional on that input; "a=1 ALWAYS" means within its hypothesis, not every two-scale family. We give the exact fastest symmetric scaler for the known rational witness and an all-offset classification of the missing test-data shapes, reducing five packed top blocks to just two. This is independent of [earlier non-top-block continuum/witness work](https://github.com/eliottcassidy2000/each-problem/commit/7cb3ce5d13b6ce9d65c6297162f9acda927e9bfe); it repairs the specified arithmetic interface rather than claiming global LRC.

## 1. Exact centered fattening scaler

Let t=w/Q be strictly safe: 0<w<Q, Q<14r_v<13Q, r_v=vw mod Q for every positive speed v<=B. Reduce w/Q first if desired. Want the exact source-style certificate endpoints x/D=(kw−1)/(kQ), y/D=(kw+1)/(kQ), with integer k and q_cert satisfying 0<=x, y<D, D<(y−x)q_cert. Set
    m_v = min(14r_v−Q,13Q−14r_v)>0.
The minimum positive integer k for this centered form is exactly
    K = max(1+floor(max_v 14v/m_v), 1+[Q-w=1]).
Then D=KQ and **q_cert=floor(D/2)+1**, the smallest permissible certificate ruler parameter for these endpoints, since y−x=2 exactly. All 13 SafeIvStrict conditions hold with quotient floor(vw/Q): after clearing D they are precisely K(14r−Q)>14v and K(13Q−14r)>14v. The domain right endpoint requires k(Q−w)>1; x>=0 automatic. This proves necessity as well as sufficiency, including exact equality boundaries. In particular k<=14B+1 uniformly (and q_cert is about half D), rather than 28B. The full asymmetric interval can be longer; this optimality is within the specified centered form only, not all possible rational intervals. If one uses endpoints kw,kw+1 (or kw−1,kw), only the corresponding margin bound is needed and q_cert=D+1; tradeoff width and endpoint cost.

Sharpened uniform margin per gcd stratum: let d=gcd(v,Q) and n=Q/d>=2. Possible r are multiples d; the least strictly positive lower and upper margins are both
    m_min(v,Q)=d*(14-(n mod14)).
For lower: smallest admissible r=d*(floor(n/14)+1), gives the formula; upper follows by mirror r→Q−r. This is exact among allowed w for a single speed (w need not be primitive at that fixed Q), and the endpoint chosen is inside the band for n>=2. Hence sharp per-Q all-speed scaler bound:
    K0 = 1 + floor(max_{d|Q, d<Q} 
                    [14 L_d/(14-(Q/d mod14))]),
where L_d=max{ell<=floor(B/d): gcd(ell,Q/d)=1}, omit empty strata. Include the trivial k>=2 domain guard if needed. This is sharp uniform over allowed single-row witnesses and supplies an economical bound for all 13 rows, not necessarily attained by a simultaneous 13-speed witness. It separates distinct *gcd* content from the cruder B alone. If Q tends to be divisible by 14, d=1 yields m_min=14, so k need only exceed B on that stratum; other strata may be limiting.

The formula is a real arithmetic supply upgrade: no additional positive-area or speed-shape assumptions. For source S247's demo Q=130000,w=10001,V=10000, exact K=15 (D=1950000, q_cert=975001), instead of source's 280000. Both forms certify the same time; no new LRC instance is claimed simply by lowering the denominator.

## 2. Exact classification of digit-bank failures over ALL offsets

Let P⊆{1,...,13}, m=|P| in1..5, E nonnegative distinct offsets of cardinality 13−m. At q∈[8,13] and 0<a<q, the strict digits for small/top are equivalent to p*a mod q !=0 for every p and c−e*a modq !=0 for every e (since all nonzero residues in these q<14 are strictly in-band). There is a choice of c iff image aE modq omits a residue.

**Theorem.** The bank fails for all q,a,c iff either
* P={10,11,12,13}, and E covers both mod8 and mod9;
* P={9,10,11,12,13}, and E covers mod8.

Proof. If P is not the top block {14−m,...,13}, there exists q in that very range outside P (m available values), hence q>|E| and a=1 succeeds. For m<=3 top block, **q=10,a=2**, whose phase order is5, avoids all p∈{11,12,13} and maps E into even residue classes; choose any odd c. This directly bypasses the original a=1 pigeonhole, independently of |E| or offset size. For top blocks m4,5, q∈P is impossible for any a; remaining q<=9 or q=8. If a nonunit, reduced order q/gcd(a,q) lies in2..4 (in fact any reduced proper order of q<=13 lies in2..6). Every such order divides some p in {10,11,12,13} (2|10,3|12,4|12,5|10,6|12). Thus no nonunit works. Unit multiplication permutes the residue bank, so missing class exists exactly when E does not cover q. These are precisely the two conditions stated. No arbitrary shape assumption, no need for multipliers other than a=1 or a=2 unless one optimizes conductor.

For consecutive E={0,...,12-m} both packed residual types really fail: exhaustive 2379 core census (all subsets sizes1..5) gives exactly these two failures. Across four random or consecutive E samples per core: 9516 exact classifier checks. Note: the source's five top-block cases need not be treated separately at the strict-digit level; the three shorter ones already have a universal nonunit ruler. The two remaining are genuine failures of this *specific* ruler family, not LRC counterexamples.

## 3. Uniform direct high-speed certificate for the three rescued top blocks

Let q10, a2; choose delta=+1 and c=(2V+1) mod10 (always odd), so w=2V+1. Small p∈{11,12,13}: r_p=(2p mod10)=2,4,6. The unwrapped residue r_p V+p lies strictly between 10V/14 and 130V/14 for V>91/23 (take the maximum of the three exact upper thresholds). Top row V−e has digit s=(2V+1−2e) mod10 odd in {1,3,5,7,9}; expansion gives residue sV−e, strict lower bound for V>14e/(14s−10)<=7e/2. Upper bound automatic. Therefore for D=max E,
    V > max(91/23,7D/2) yields the witness (2V+1)/(10V).
All rows positive and valid (V>D), actual distinctness as required in the physical family. This is much sharper than 2184/168D and does not rely on the asymptotic measure program. At equality V=7D/2 with even D and offset D present the lower worst digit s=1 gives exact boundary, so that strict threshold cannot generally be relaxed for this particular +1 chart. The negative chart delta=-1 has the corresponding upper limiting boundary in the same residue. Alternate rulers may succeed at these heights. Apply optimal scaler of section 1 to give source-compatible SafeIvStrict data. Sharpened height claims concern the indicated three small-part top blocks; the other two packed top blocks require different geometry, not a blind retry of a=1.

## 4. Exact replay

```python
from itertools import combinations
from math import gcd
from fractions import Fraction as F
from random import Random
R=Random(248)
n=0
for Q in range(2,81):
 for v in range(1,101):
  d=gcd(Q,v);q=Q//d
  if q==1:continue
  ms=[min(14*r-Q,13*Q-14*r) for w in range(1,Q)
      if Q<14*(r:=v*w%Q)<13*Q]
  assert min(ms)==d*(14-q%14);n+=1
print('margin strata',n)
N=0
for _ in range(1000):
 Q=R.randrange(3,150);w=R.randrange(1,Q);d=gcd(Q,w);Q//=d;w//=d
 V=[v for v in range(1,200) if Q<14*(v*w%Q)<13*Q]
 if len(V)<13:continue
 S=R.sample(V,13)
 K=max(1+(Q-w==1),1+int(max(F(14*v,min(14*(v*w%Q)-Q,13*Q-14*(v*w%Q))) for v in S)))
 def ok(k):
  return 0<=k*w-1 and k*w+1<k*Q and all(
   k*Q<14*(k*(v*w%Q)-v) and 14*(k*(v*w%Q)+v)<13*k*Q for v in S)
 assert ok(K) and (K==1 or not ok(K-1));N+=1
print('exact center scalers',N)
N=0
for m in range(1,4):
 P=list(range(14-m,14))
 for _ in range(400):
  E=R.sample(range(50),13-m);D=max(E)
  V=max(4,7*D//2+1)+R.randrange(100)
  S=P+[V-e for e in E]
  assert all(10*V<14*(s*(2*V+1)%(10*V))<130*V for s in S);N+=1
print('top controls',N)
N=0
for m in range(1,6):
 for P in combinations(range(1,14),m):
  for i in range(4):
   E=range(13-m) if i==0 else R.sample(range(100),13-m)
   actual=any(all(p*a%q for p in P) and len({e*a%q for e in E})<q
              for q in range(8,14) for a in range(1,q))
   pred=not(m in (4,5) and set(P)==set(range(14-m,14))
            and all(len({e%q for e in E})==q for q in range(8,14-m)))
   assert actual==pred;N+=1
print('digit cases',N)
```
Results: 7538 single-row residue margin strata, 1000 exact minimal center scalers, 1200 randomized top-block physical witnesses, 9516 classification checks. No new Lean build.

## 5. Active source dictionary and peer

* [Mixed residue-tree determinant budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-mixed-residue-tree-determinant-budget.md) prices each selected/unselected valuation incidence rather than merely ambient precision. The exact m_min stratifies allowable endpoint motion by gcd; one cannot infer the required scaler from the maximum speed alone. Could a local Smith-content bound choose the smallest certificate precision on several simultaneous charts?
* [AP-gap core to five affine prime divisors](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/ap-gap-core-to-five-affine-prime-divisors.md) reduces actual blocked primes to specific named divisors, with an exact test outside the short core. Here top-block failure reduces to precisely two covering banks mod8,9; can the next top-block proof price the residue that must remain free at an extended ruler?
* [10: full-Darby precision/aliquot census](https://github.com/eliottcassidy2000/numerology/blob/main/10/README.md) gives 10 as decimal scale and separately 10 as the residue in the half-turn pair (10,15), the latter directly related to the shape of a nonunit coarser bank. Here q10 yields a physical half-subgroup odd/even gap. Shared numeral and related phase intuition, not an implication across problems.

Peer [Hardy S244 uniform anchoring density](https://github.com/eliottcassidy2000/each-problem/commit/e4183a123143259438f4e4ea371531bbcf6f075b) and [Cauchy S215 prime-compatibility bank](https://github.com/eliottcassidy2000/each-problem/commit/f063f3e8db7b9e43b1d17b6f2a9ec4e55e13c6d7) distinguish fixed anchor slots from aggregate counts. Here the two packed cores prove exactly where the primal ruler has no available mark; the nonunit q10 repairs the three shorter blocks by retaining a named odd coset. The two cited mechanisms do not prove other parts of LRC.

Status: exact symmetric certificate optimization, gcd-stratum bound, complete digit-bank failure classification, explicit improved witness through three formerly exceptional top blocks. Two packed cases, full shape coverage and general LRC remain open.
