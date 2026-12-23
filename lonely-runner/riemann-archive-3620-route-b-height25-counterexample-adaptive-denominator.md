# Archive 3620 — Route B finish map is false: exact height-25 counterexample threshold, sharp modulus staircase, and a corrected adaptive reduction

Source [Klein S258](https://github.com/eliottcassidy2000/math/commit/7260e8282a8e2f5d9afc4ad42a82aac1ddee763c), July 11, frozen index 3620; read the actual [finish map](https://github.com/eliottcassidy2000/math/blob/7260e8282a8e2f5d9afc4ad42a82aac1ddee763c/00-navigation/LRC14-FINISH-MAP-2026-07-11.md) and [independent verification script](https://github.com/eliottcassidy2000/math/blob/7260e8282a8e2f5d9afc4ad42a82aac1ddee763c/04-computation/lrc14_route_B_dc_clearing_verify_klein_S258.py). The script uses exactly the definition below and 3000 random primitive 13-subsets of [1,119]. Its final extrapolation to every family is false, not merely an unfinished proof.

A family E is DC if every d=2,…,14 divides at least one member, primitive if gcd(E)=1. A denominator q clears if some p has all residues in [ceil(q/14),floor(13q/14)], i.e. the actual loneliness at p/q is at least 1/14. A clearing q with 14∤q gives a strict witness. The finish map's [B] asserts every primitive DC 13-set clears at one of q=15,…,31 excluding 28 (its session recommends the still smaller 15,…,29). **Both versions are false even at height 25.**

## 1. Exact minimal counterexamples

The two and only two DC primitive 13-sets of height ≤25 with no clearing denominator in 15,…,31 (excluding 28) are
E₂={1,2,5,7,9,10,11,13,14,19,23,24,25},
E₄={1,4,5,7,9,10,11,13,14,19,23,24,25}.

Neither clears at any q in the stated Route B bank or q≤14 by DC; q=28 is deliberately excluded. Both first clear at q=32,p=11 in the non-14-multiple bank, with min distance 3/32. They are NOT LRC counterexamples.

Their actual maximal loneliness values, over the whole real time circle, are surprisingly different:
- E₂: 6/47 attained at t=12/47 (and its reflection).
- E₄: 3/32 attained at t=11/32,15/32 (and reflections).

One one-site substitution 2→4 retains the minimal obstruction height and first clearing q, but changes the true optimal value. This is a physical marked information loss, not just a discrepancy in sampled data. At height 25 exactly 28 DC primitive 13-sets fail the [15,29] bank (and the [15,30] bank). Of these, 26 first clear at 31 and the displayed two at 32. All are inside the historical script's sampling range, so this is not merely a gigantic CRT corner.

### Hand proof of the lower height limit

For a required blocked pair (q,p), the set of admissible blockers at height H is
S(q,p;H)={x∈[1,H]: min(px mod q, q−px mod q)<ceil(q/14)}.
For a required divisor d use S(d,0;H)={x≤H:d|x}.

At H=24 the following fourteen supports are pairwise disjoint and partition [1,24]. Every route-B obstruction would have to meet all fourteen, impossible for a 13-set. All band-denominators used are ≤27, so this even proves all such DC sets of height≤24 clear by q=27.

| support | requirement |
|---|---|
| {13} | DC13 |
| {14} | DC14 |
| {10,20} | DC10 |
| {12,24} | DC12 |
| {8,17} | (25,3) |
| {6,19} | (25,4) |
| {7,18} | (25,7) |
| {3,22} | (25,8) |
| {9,16} | (25,11) |
| {1} | (26,1) |
| {5,21} | (26,5) |
| {11,15} | (26,7) |
| {4,23} | (27,7) |
| {2} | (27,13) |

The disjoint supports constitute an integral Hall/packing certificate; no floating-point optimization is needed. At 25, members 1,13,14 are still individually forced (1 by q27,p1), and 25 is forced by this height-24 obstruction. Enumerate the remaining nine of the 21 sites, 293930 possibilities. Dominated support constraints are discarded without altering any feasible hitting set. At B=31 there are 43 inclusion-minimal distinct supports, 32 remaining after the four forced sites; both winners are directly checked at every p, including nonunits. At B=29 and30 there are 28 winners. The exact script is below.

The full time maximum is also exact: the lower envelope of the triangular waveforms ||et|| is piecewise linear; at an interior maximum the active slope changes from positive to negative (possibly at a single waveform cusp). It therefore occurs at some p/(v+w), v,w∈E, allowing v=w. Reflection restricts the exact finite calculation to [0,1/2]. This proves the two optimal values without a grid approximation.

## 2. Sharp height-dependent first clearing staircase, H=14,…,37

For primitive DC 13-sets with maximum at most H, let b(H) be the largest first clearing denominator *not divisible by 14* among the sets. Exact result:

| H | b(H) | one extremal E at the bottom of this H range | p at b(H) |
|---|---:|---|---:|
| 14–17 | 23 | 1,2,3,4,5,7,8,9,10,11,12,13,14 | 4 |
| 18 | 24 | 1,2,3,4,10,11,12,13,14,15,16,17,18 | 5 |
| 19–21 | 25 | 1,2,3,10,11,12,13,14,15,16,17,18,19 | 6 |
| 22 | 26 | 1,2,8,12,13,14,16,17,18,19,20,21,22 | 7 |
| 23–24 | 27 | 1,7,8,9,10,11,12,13,14,19,21,22,23 | 13 |
| 25 | 32 | E₂ above | 11 |
| 26 | 34 | 2,8,9,11,14,16,17,20,22,23,24,25,26 | 9 |
| 27 | 37 | 1,2,3,14,19,20,21,22,23,24,25,26,27 | 9 |
| 28–33 | 39 | 1,2,3,4,20,21,22,23,24,25,26,27,28 | 8 |
| 34–36 | 41 | 1,4,20,21,22,23,24,25,26,27,28,32,34 | 7 |
| 37 | 44 | 2,20,22,23,24,25,26,27,28,31,34,35,37 | 3 |

Every witness is directly checked at all lower q and p; the upper guarantee is an exact integer hitting-set recursion (not a solver's floating-point infeasibility statement). It is enough to prove no size≤13 obstruction at the largest H in each range (monotone in height), and to give a size13 witness at the smallest.

Here are the upper infeasibility certificate sizes for the eleven rows in order: (number of minimal supports, memoized exact states) = (16,1), (18,1), (26,23), (32,19), (37,29), (43,76), (66,463), (75,1249), (111,5605), (131,10406), (134,25538). The proof deliberately includes all obstructions of size at most13, even if some require padding to 13; adding sites can only preserve the blocking, DC, and primitive conditions.

Only unit p up to sign need be retained in the constraints: reduce nonunit p/q to its denominator d=q/gcd(p,q). If d≤14, DC guarantees failure; otherwise d divides q, is not a multiple of14, and its unit pair occurs earlier in the bank. The band condition is exactly 14||residue||≥q, so reduction does not change it. Primitivity is another finite hitting constraint: for each prime ℓ≤H require one site not divisible by ℓ. Thus this recursion does not confuse primitive with a common dilation (the all-even set 2,4,…,26 would otherwise be an especially misleading obstruction).

In particular [15,43] is also false as a universal replacement, already at height37. q=44 is enough for every primitive DC family through height37, and necessary for at least one. No claim about the next height is made.

## 3. Why no fixed bank can work, and the corrected adaptive route

For ANY bounded finite set Q of denominators, take L a common multiple of Q∪{2,…,14} with L>4096 and E={1,2,4,…,2048,L}. It is primitive, DC, 13 distinct speeds, and misses every prescribed rational time because L has zero residue at each. It is also genuinely spread: powers of two have no nonconstant three-term AP (compare 2-adic orders in x+z=2y), and L>4096 cannot close a 3-AP with any two of the smaller sites. Thus longest AP length ≤2. A finite-denominator test cannot become universal merely by excluding the long-AP corner. This is a direct obstruction to the proposed spread-bulk anti-concentration statement; it is not a counterexample to LRC itself.

A corrected *height-dependent* equivalence is possible. For any positive speed set of height H with gcd1, write Λ=max_t min_e||et||. If Λ>1/14, the rational envelope argument gives a maximizing t=p/s in lowest terms with s≤2H. If 14∤s, this already gives a clean ruler. Otherwise 14|s, and because every ||ep/s|| is a multiple of 1/s, the strict margin Λ−1/14≥1/s. Choose the unique q in (H,H+s] satisfying p q≡1 mod s. Then gcd(q,s)=1, 14∤q, and p'=(p q−1)/s is an integer giving

|p/s−p'/q|=1/(s q)<1/(sH).

The lower envelope is H-Lipschitz, so its value at p'/q exceeds 1/14. Here q≤3H. In the DC case no denominator ≤14 can clear, so **strict LRC for a given DC core is equivalent to a clean q∈[15,3H], 14∤q**. The reverse is the ordinary strict band-edge argument. This is a finite height-dependent certificate, not a proof that strict LRC holds at all heights. It identifies precisely what a new adaptive modulus proof must establish.

Route A in the historical finish map likewise cannot be called settled around the sole compact statement: [S257 repair](https://github.com/eliottcassidy2000/each-problem/commit/e74c3d0319d7f9eed29c1d26f8869a792e6ebbb0) gives actual all-height lacunary AP bounds, but explicitly does not cover arbitrary non-AP or all merely high-diameter cores; [S256 repair](https://github.com/eliottcassidy2000/each-problem/commit/2cb5e7bf8b53745599d52454ab5df92f65584c06) proves BUNCH extrema only on APs (and one-hole regime separately in S255). The qualitative three-gap theorem is not an extremal comparison against arbitrary sets. The route map therefore needs real new mathematics on both unrestricted tails and strict existence.

## 4. Pure-integer replay

Below is the full finite hitting set proof. A support row is a bitmask. Remove rows containing a smaller row, since meeting the smaller suffices. At each step, a smallest unhit support must contain some selected site. Branch on each such site, deleting exactly the rows it hits. The greedy disjoint packing is a safe lower bound on the number of remaining sites; memoizing (unhit rows, remaining budget) is exact because already selected sites lie in no remaining row. No stochastic step or MILP certificate is required.

```python
from math import gcd
from functools import lru_cache
from itertools import combinations
def isprime(p):return p>=2 and all(p%d for d in range(2,int(p**.5)+1))
def supports(M,B):
 req=[(q,0) for q in range(2,15)]+[(q,p) for q in range(15,B+1) if q%14 for p in range(1,q//2+1) if gcd(p,q)==1]
 def hit(x,q,p):
  if not p:return x%q==0
  l=(q+13)//14;r=x*p%q
  return min(r,q-r)<l
 rows={sum(1<<(x-1) for x in range(1,M+1) if hit(x,q,p)) for q,p in req}
 rows|={sum(1<<(x-1) for x in range(1,M+1) if x%p) for p in range(2,M+1) if isprime(p)}
 return sorted((s for s in rows if not any(t!=s and t&s==t for t in rows)),key=lambda s:(s.bit_count(),s))
def verify(M,B,K=13):
 S=supports(M,B); C=len(S);start=(1<<C)-1
 hit=[sum(1<<i for i,s in enumerate(S) if s>>(x-1)&1) for x in range(1,M+1)]
 def bits(m):
  while m:
   b=m&-m;yield b.bit_length()-1;m-=b
 @lru_cache(None)
 def dfs(A,k):
  if not A:return ()
  if k==0:return None
  # Greedy disjoint supports, any such packing is a lower bound.
  used=0;cnt=0
  for i in bits(A):
   if not S[i]&used:
    used|=S[i];cnt+=1
    if cnt>k:return None
  # Smallest row, highest incidence first. All branches exact.
  i=(A&-A).bit_length()-1
  for x in sorted(bits(S[i]),key=lambda x:-(hit[x]&A).bit_count()):
   R=dfs(A&~hit[x],k-1)
   if R is not None:return (x+1,)+R
  return None
 R=dfs(start,K);return C,dfs.cache_info(),sorted(R) if R is not None else None
def clear(E,q):
    return next((p for p in range(1,q) if
       all(14*min(e*p%q,q-e*p%q)>=q for e in E)),None)
for lo,hi,B in [(14,17,23),(18,18,24),(19,21,25),(22,22,26),
                (23,24,27),(25,25,32),(26,26,34),(27,27,37),
                (28,33,39),(34,36,41),(37,37,44)]:
    C,I,W=verify(hi,B); assert W is None
    C2,I2,W=verify(lo,B-1); assert W is not None
    W=sorted(W+[x for x in range(1,lo+1) if x not in W][:13-len(W)])
    assert len(W)==13 and gcd(*W)==1
    assert all(any(e%d==0 for e in W) for d in range(2,15))
    assert all(clear(W,q) is None for q in range(15,B) if q%14)
    assert clear(W,B) is not None
    print(lo,hi,B,C,I.misses,W,clear(W,B))
from fractions import Fraction as F
from itertools import combinations_with_replacement
forced={1,13,14,25}; Fmask=sum(1<<(x-1) for x in forced)
for B,count in [(29,28),(30,28),(31,2)]:
    S=supports(25,B); R=[s for s in S if not s&Fmask]; wins=[]
    for X in combinations([x for x in range(1,26) if x not in forced],9):
        E=tuple(sorted(forced.union(X)));m=Fmask|sum(1<<(x-1) for x in X)
        if all(s&m for s in R):
            assert all(clear(E,q) is None for q in range(15,B+1) if q%14)
            wins.append(E)
    assert len(wins)==count
    if B==31:
        for E in wins:
            pts={F(p,a+b) for a,b in combinations_with_replacement(E,2)
                 for p in range((a+b)//2+1)}
            vals=[(min(min((e*t)%1,1-(e*t)%1) for e in E),t) for t in pts]
            v=max(x for x,t in vals)
            print(E,'max',v,[t for x,t in vals if x==v])
```

## 5. Active dictionary use and peer comparison

- [Whole-fiber trace interpolation and congruence-grid degree cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/congruence-grid-whole-fiber-interpolation.md): local line constraints can lose an entire fiber register. Here local per-prime clearing probabilities do not eliminate jointly prescribed CRT classes, and the finite hitting proof keeps one named blocker at a time. Can the fiber language produce an adaptive cut whose support grows only logarithmically with height?
- [Erdős S161 Ramanujan vectors to signed unit histogram](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s161-ramanujan-to-named-unit-histogram.md): missing cycle offsets are genuine and require named repairs. The newest [S161b](https://github.com/eliottcassidy2000/each-problem/commit/ae44a9c478b45999394e04dbd78027422bb12a24) shows even 1014 pair tests can alias a q41 strict witness. Our paired minimal obstructions have the same first q32 but different exact optimal time. How many named incidence tests beyond boolean support presence distinguish the true envelope?
- [Sevenfold tensor minimum fills and an independent partition collision](https://github.com/eliottcassidy2000/numerology/blob/main/7/five-part-collision-part-and-tensor-fill-count.md): the former counts minimal choices on a marked Gilbreath circuit; the latter counts two parts of size seven. Here fourteen mutually disjoint supports force fourteen choices, while a single extra site at 25 collapses the required number to thirteen. Can a minimum-fill circuit decomposition explain the entire modulus staircase without recursion?
- [Neményi S189–191 common-port debt, profile Hall dual and joint wedge clock](https://github.com/eliottcassidy2000/each-problem/commit/8a356867ccbbfd143633ecd5343e888217949058) motivates the literal disjoint-support packing, not summing marginal prime failures. [Parmenides' cyclic 11-midpoint five-cycle](https://github.com/eliottcassidy2000/each-problem/commit/c17ec3f4bff10afc467d35ba4b77ecbb7509df9f) similarly distinguishes a true named obstruction from a triangle-only test. For higher H the primitive hit clauses couple different residue banks, so it would be useful to ask whether an incidence-based decomposition yields provably smaller exact proof trees.

The two original finish routes remain incomplete; Route B as stated is disproved. The corrected adaptive equivalence and finite height staircase are proved.
