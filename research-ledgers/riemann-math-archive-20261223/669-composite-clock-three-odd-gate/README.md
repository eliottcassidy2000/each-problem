# Rotation 669 — composite-clock fibers and the three-odd D=3 gate

Source: [boxeph S129](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1886-L1892), and the actual [ledger bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCMod19LedgerBridge.lean). S129 explicitly repairs the vacuous universal-integer closeness hypothesis to an existential one, then registers mod-19 antipodal spread as a necessary condition. We read the corrected source; we do not claim a new Lean elaboration. Here the condition is explicitly finite, on a nonempty named set of positive integer speeds.

## 1. General composite antipodal bridge (exact)

Write M(V)=max_t min_{v in V} ||vt||. For denominator q>2, take only primitive times j/q, j in U(q), and quotient by reflection ±. A speed v has gcd g=(q,v), d=q/g. If d=1, it blocks all primitive times. Otherwise its exact number of blocked *folded* times at threshold h (strict closeness <h) is

    phi(q)/(2 phi(d)) * #{r in U(d): min(r,d-r)< h*d}.

Indeed reduction U(q)→U(d) is onto with fibers phi(q)/phi(d) (CRT on prime powers); multiplication by v/g is a permutation of U(d). The time involution has no fixed point for q>2, and the blocked set is invariant. Using the **signed** count inside the formula is important at d=2, where the target reflection has a fixed point. This proves the count, not merely a union bound. If M<h, the actual blocked subsets must cover all phi(q)/2 primitive folded times.

In particular when qh<=2, a nonzero blocked residue at a primitive time must be ±1 (or none if qh<=1). So either some speed is a multiple of q or every folded unit class is represented by a speed. For even q those speeds are necessarily odd. This composite lemma includes the source's prime lemma and does not require primality.

## 2. All-height necessary divisibility in the three-odd stratum

Suppose twelve distinct speeds consist of exactly three odds and nine evens and M<2/25. The clocks 16,20,22,24 have phi(q)/2=4,4,5,4, respectively, and qh<2. Therefore there is a multiple of **each** of 16,20,22,24 among the nine evens. These four obligations are not four distinct owners: e.g. 48 covers 16 and 24.

Suppose in addition that no speed is divisible by 25. At 25 there must be all ten folded unit classes, so at most two speeds are multiples of 5. At least one exists (the multiple of 20 just proved). We now show there is exactly one, and it is divisible by 20.

If there were two nonunits, the remaining ten units occupy each folded class once. Index the inverse classes by 2^i modulo 25 up to sign, i modulo 10; direct multiplication gives order ten and [3]=[2]^(-3). At primitive times on clock 50 the admissible residues are 1,2,3 up to sign. A unit odd in inverse class i covers time classes i,i-3, and an even covers class i+1. More precisely for time class i the OR test is O_i or O_(i+3) or E_(i-1): a residue ±3 requires the inverse class 2^(i+3), and ±2 requires inverse class 2^(i-1). Nonunits cannot cover these times since 50 is not divisible by any admissible nonzero residue multiple of 5, and zero would require a multiple of 25. Each odd class j therefore requires an odd at j+1 or j+4, from the time j+1 no longer covered by its even owner. There is at least one and at most three unit odd classes. A finite nonempty set with this successor property contains a directed cycle, but a cycle of length <=3 cannot have increments 1 or 4 adding to a multiple of 10 (lengths 1,2,3 yield {1,4}, {2,5,8}, {3,6,9,12}). Contradiction.

Consequently exactly one speed is a multiple of 5 and it is an even multiple of 20. All three odds are units mod25. Eleven unit speeds occupy ten folded shells: one repeated and all others single. The same short-cycle contradiction if the repeated shell has equal parity forces it to be a mixed double. At 23, if no speed is divisible by 23, all twelve are units in eleven folded shells. [2] has order eleven in the folded group and again [3]=[2]^(-3); the same possible path increments have no cycle of length <=3 modulo eleven. Thus the repeated shell is mixed there also. These statements sharpen the existential clock bridge by **naming the compulsory owner** of the 5-adic defect. They do not require a height cutoff.

Further suppose a named odd pair u+v=38 with gcd(u,38)=1 is physically active at t=a/38 with a*u=3 mod38 (reflection chooses this sign), i.e. min_{x in V} ||a*x/38||=3/38. By the unique multiple of 5 and no multiples of 23, unordered smaller binder u belongs to {1,7,9,11,17}. Clock 18 forces a speed divisible by 18 except possibly u=7: with only three odds, all must be unit and occupy the three different folded classes if the clock has no zero owner; u=1 gives both at folded class 1, u=9/11/17 gives a nonunit. Clock 14 similarly forces a multiple of 14 if u=7 or 17, since one binder is divisible by 7. These are congruence necessities, not height cutoffs.

## 3. Finite exclusion to height 192, using only denominators <=64

Under the hypotheses in section 2 including no multiples of 23 or 25 and the physical active odd pair, **M>=2/25 whenever max V<=192**. This is stronger than merely excluding a grid-local maximum at 3/38. The replay below does not depend on the parity-shell deductions in section 2: it independently enumerates every binder u=1,3,...,17 allowed by no multiples of 23/25, every possible third odd w, and the pool of even speeds satisfying the known physical contact. The contact test is integer 3<=a*x mod38<=35. Every primitive time j/d, 2<=d<=64, must have some speed with 25 min(j*x mod d,-j*x mod d)<2d if M<2/25. A clock already covered by a named odd is removed, and every remaining clock becomes a bitset clause of candidate even speeds. Clauses that are supersets of others are redundant. The recursive enumeration branches uniquely on the first chosen owner of the least remaining clause, subtracting earlier candidates; pairwise disjoint available clauses give a rigorous lower bound on remaining owners. Once all clauses are hit, all ways to fill the remaining slots are enumerated. There is no reliance on floating-point arithmetic or on sampling.

Run results (height, third-odd candidates including those rejected by an empty clock, nonempty banks, search nodes, survivors):
64: 175, 35, 38, 0
96: 263, 53, 278, 0
128: 350, 64, 5325, 0
160: 451, 83, 33535, 0
192: 539, 101, 261795, 0.

All 46,800 direct signed primitive-grid fiber counts in section 1 passed as well. This only proves the stated bounded stratum, not the full twelve-speed uniqueness gap or unrestricted Lonely Runner.

## Cross-branch lenses
- [S31ao Fejer/de Moivre](https://github.com/eliottcassidy2000/math/commit/436833f862cd989db05764297a1d7d6a03492fe4): a Fourier kernel aggregates the cover; here its exact finite carrier is the primitive-time subset. A total overlap count cannot replace the actual subset union.
- [S566 Burnside swap override](https://github.com/eliottcassidy2000/math/commit/430e71f3f371a411573769a9d1914189cf04195c): changing the involution changes fixed points; d=2 is precisely why we count signed residues before folding at q, even when d has a fixed point.
- [S59f pico-window and composite binder gate](https://github.com/eliottcassidy2000/math/commit/9c06423dbac4c6839d60d6a5776fc02e9a50af0d): zero divisors can open a separate narrow window; here q=20 forces a specific zero owner and q=25 forbids a second 5-owner. The other bound is not transported.
- Active support layers: [marked local arithmetic A06](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) keeps costs at shared prime marks; [proper coset cover](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) likewise counts exact projection fibers, though its positive character coverage is a different structure; [first 42](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) retains phi and doubling clock separately (23's full order 11, 19's 18), no inference from the numerical echo alone.
- Peer [weighted carousel](https://github.com/eliottcassidy2000/each-problem/commit/2c1d92656c8d77222d20ab2270237d6869161479) asks whether positive averaging can kill a marked periodic assignment. Here a literal OR implication already excludes every cycle of length <=3 on both clock groups; restriction to a three-odd bank is essential. This provides no general averaging inequality for arbitrary phase assignments.

## Reproducible Python 3 code (grid replay)
```python
from math import gcd
from collections import Counter
from itertools import combinations
import sys
def run(H,Q=64):
  # strict M < 2/25 => every grid primitive j/d has min residue *25 <2d
  clocks=[(j,d) for d in range(2,Q+1) for j in range(1,d//2+1) if gcd(j,d)==1]
  hit=lambda v,j,d:25*min(j*v%d,-j*v%d)<2*d
  hist=Counter(); wins=[]
  for u in range(1,19,2):
    v=38-u
    if any(x%23==0 or x%25==0 for x in (u,v)):continue
    a=3*pow(u,-1,38)%38
    pool=[x for x in range(2,H+1,2) if x%23 and x%25 and 3<=a*x%38<=35]
    U=(1<<len(pool))-1
    for w in range(1,H+1,2):
      if w in (u,v) or w%23==0 or w%25==0 or not 3<=a*w%38<=35:continue
      hist['third']+=1
      C=[]
      for j,d in clocks:
        if any(hit(x,j,d) for x in (u,v,w)):continue
        b=sum(1<<i for i,x in enumerate(pool) if hit(x,j,d))
        if not b:break
        C.append(b)
      else:
        # remove dominated supersets
        C=sorted(set(C),key=int.bit_count)
        D=[]
        for b in C:
          if not any(b&c==c for c in D):D.append(b)
        hist['nonempty']+=1
        def dfs(A,C,r,S):
          hist['nodes']+=1
          if A.bit_count()<r:return
          if not C:
            for ix in combinations([i for i in range(len(pool)) if A>>i&1],r):
              V=tuple(sorted([u,v,w]+[pool[i] for i in range(len(pool)) if S>>i&1]+[pool[i] for i in ix]))
              assert len(V)==12 and all(any(hit(x,j,d) for x in V) for j,d in clocks)
              wins.append(V)
            return
          if not r:return
          R=sorted((b&A for b in C),key=int.bit_count)
          if not R[0]:return
          used=0;k=0
          for b in R:
            if not b&used:
              used|=b;k+=1
              if k>r:return
          b=R[0]
          while b:
            bit=b&-b;b^=bit;A^=bit
            dfs(A,[x for x in C if not x&bit],r-1,S|bit)
        dfs(U,D,9,0)
  print(H,Q,dict(hist),len(set(wins)),min(wins,key=max) if wins else None,flush=True)
  return wins
if __name__=='__main__':
  for H in map(int,sys.argv[1:]):run(H)

```

Run with arguments 64 96 128 160 192.

## Fiber replay
```python
from math import gcd
from fractions import Fraction
N=0
for q in range(3,81):
 U=[j for j in range(1,q) if gcd(j,q)==1]
 for v in range(1,201):
  g=gcd(v,q);d=q//g
  for h in (Fraction(2,25),Fraction(3,38),Fraction(2,q)):
   direct=sum(h.denominator*min(j*v%q,-j*v%q)<h.numerator*q for j in U)
   if d==1:formula=len(U)
   else:
    V=[r for r in range(1,d) if gcd(r,d)==1]
    formula=len(U)*sum(h.denominator*min(r,d-r)<h.numerator*d for r in V)//len(V)
   assert direct==formula
   N+=1
print('primitive-grid fiber counts',N)

```
