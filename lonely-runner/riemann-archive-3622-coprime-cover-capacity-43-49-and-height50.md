# Archive 3622 — actual coprime reductions, sharp blocker capacities and the 43 versus 49 triple-tiling transition

Source [Klein S260, July 11](https://github.com/eliottcassidy2000/math/commit/ab5cfba08650ebe245fecb91651a8b612bcd491f), frozen index 3622. The historical external-input assessment mixes true literature bounds with a false assertion that all primitive DC families are spread and outside those bounds. It also recommends shrinking every composite ruler to roughly three active runners. This pass reads the underlying papers, gives the sharp local reduction (with exact capacities), and produces an independently reproducible bounded-height strict classification. The unrestricted 13-speed LRC remains open.

## 1. Literature scope, with exact finite corrections

- [Tao, Some remarks on the lonely runner conjecture, Proposition 1.5 and §5](https://arxiv.org/pdf/1701.02048): the max-speed hypothesis ≤1.2n gives 1/(n+1). For n=13 this applies at height15. His proof obtains compulsory missing-divisor and perturbed-rational constraints, not a theorem that one fixed small ruler window covers arbitrary heights.
- [Pandey, On the lonely runner conjecture, Theorems 3.1–3.3](https://mbpapers.math.cas.cz/full/135/1/mb135_1_6.pdf): sparse sumset constraints give an affine progression and a centered-time witness. For n=13 and H≤23 with min speed≥2 one needs no inverse additive theorem: t=1/(min E+H) gives min distance ≥min E/(min E+H)>1/14. Any 13 distinct positive integers ≤23 have sumset size≤45; the actual small-doubling condition in Theorem 3.2 is |E+E|<36, so do not replace its hypotheses casually. The survey's bounded-height corollary is a separate description.
- [Bohman–Peng, Coprime Mappings and Lonely Runners, Theorem 1.3 and §3](https://arxiv.org/pdf/2109.09860): the large-n bound near 2n is asymptotic. Their genuine mechanism selects a coprime pair of **missing** integers s,t with sum q>max E and q≤2n; inverse of s modulo q then excludes the whole danger of residues 0,±1. Their blockwise Hall proof supplies that pair, not independent local residue densities. The §3 construction inspires the exact finite-cover optimization below.
- [Malikiosis–Santos–Schymura, Linearly-exponential checking, Theorem A](https://arxiv.org/pdf/2411.06903): with the lower runner case assumed, the lattice-point sum of subset gcds of a primitive velocity vector gives a conditional finite reduction at threshold binom(n+1,2)^(n−1). At n=13 the threshold is 91^12; replacing the full gcd sum by sum of speeds loses information, and applying it here without the lower-case hypothesis would be incorrect.

A counterexample to the historical DC-spread assertion is {2,3,…,14}; primitive, DC, height14, min2, and t=1/16 secures distance ≥1/8. Exact counts of primitive DC 13-sets at height≤14,15,23 are 7,28,53834 respectively. Among the 53834, precisely 31471 have min≥2, so the simple centered-time witness covers those; the 28 through15 are within Tao's condition. (For H≤23 a 13-set cannot be nonprimitive; there are fewer than13 multiples of any common divisor≥2.) The older external assessment that *none* is covered is false. Also if a primitive DC set has difference-gcd d=gcd(e-e₀)>1, then gcd(e₀,d)=1, and DC implies d coprime to every integer 2,…,14. In particular d≥17. The direct congruence witness at denominator d gives Λ≥floor(d/2)/d≥8/17. One does not need a progression covering theorem for this all-height affine class.

## 2. Exact scope of the auto-safe lemma

At denominator q, test **unit** numerators. Put m=floor((q−1)/14). For a speed e not divisible by q, it is automatically safe at every unit numerator iff gcd(e,q)>m.

Proof: a nonzero residue of e·u with u unit is a multiple of g=gcd(e,q), and every such residue has folded distance≥g. Conversely if g≤m, reduction of units modulo q/g is surjective, so choose a unit u with (e/g)u≡1 mod(q/g). Its folded residue is exactly g, unsafe. A speed divisible by q blocks every numerator.

For 15≤q≤28, m=1, so in that band only the coprime runners matter after removing the q-multiple case. But the general extrapolation to larger composite q is false: at q30, e=2, u=1, distance 2/30<1/14 even though e is noncoprime. The corrected cylinder theorem in [S259](https://github.com/eliottcassidy2000/each-problem/commit/b96c83f8a498836ea283dac09105c2b91d5354f4) handles all gcd strata. A useful cost for a single speed with g and d=q/g>1 is exactly 2·#{1≤j≤floor((d−1)/14):gcd(j,d)=1}/φ(d) of the unit numerator population; this follows from lifting those unit residues, not approximating them.

## 3. Sharp minimum number of effective blockers at each small denominator

Define β(q) to be the minimum number of speed classes (no class 0 mod q) needed to block EVERY unit numerator. This is a *local* cover capacity; physical positive speed sets may realize residue classes by lifting, but no claim of simultaneous global optimality is made. In particular if E has no q-multiple and fewer than β(q) non-auto-safe runners (or effective distinct classes), q necessarily clears.

There are clean formulas through the first two danger layers:
- m=1: β(q)=φ(q)/2, all folded unit classes individually required.
- m=2, q odd: set G=U(q)/{±1}, d=order of 2 in G. Nonunit e are auto-safe and the inverse danger tiles are precisely edges of the multiplication-by-2 cycles of length d. Thus β(q)=(|G|/d)ceil(d/2), by the elementary minimum edge cover of a cycle. E.g. q31 has three length-five cycles and needs nine, not the naive eight; q33 has two length-five cycles and needs six.
- m=2, q even: gcd1 speeds each block one folded numerator; gcd2 speeds block an entire fiber of U(q)/±→U(q/2)/±. All higher nonzero gcds are auto-safe. Each fiber has size φ(q)/φ(q/2), and every fiber can be realized individually by an actual gcd2 residue. Thus β(q)=φ(q/2)/2. The capacity halves when 4|q, not for q≡2 mod4.

The formulas follow for the stated m ranges, with the harmless caveat that tiny q where q/2=2 is outside m2. They do not suppose q prime. For the third danger layer, the compatible-cover problem can be solved exactly via a small integer recursion: summarize each speed by its blocked bitmask on the folded unit numerators, remove strictly dominated masks, choose any uncovered numerator with fewest candidate masks, branch on its owner, and memoize uncovered masks. Each move removes the chosen bit, so induction proves exact cardinality. Distinct classes with identical masks need only one representative for optimization, not for counting all minimizers.

Complete exact table q15…55 (q28 and42 included for the local nonstrict notion):

| q range | successive β(q) |
|---|---|
| 15–21 | 4,4,8,3,9,4,6 |
| 22–28 | 5,11,4,10,6,9,6 |
| 29–35 | 7,4,9,4,6,8,6 |
| 36–42 | 3,9,9,6,4,10,6 |
| 43–49 | 9,5,4,6,9,4,7 |
| 50–55 | 5,8,6,11,3,8 |

This puts the historical “three runners” assertion in context: three is exactly the threshold at q18,36,54, but q23 needs eleven, q43 nine, and q53 eleven without any speed multiple. Small unit-bank budgets are sharp conditional reductions, not uniform guarantees across DC sets. A global cover at one modulus can involve highly correlated blocker addresses.

## 4. The 43 vs 49 third-layer transition (hand proof and exact orbit census)

For prime43, folded unit group has order21; base generator3 sends the danger set {1,2,3} to additive exponents {0,6,1}. Inversion changes this to a reflected triple, which does not change minimum covering cardinality. To cover Z21 with translates of D={0,1,6} requires **nine**, not the volume lower bound seven and not eight. Here is a short proof against eight (which also excludes seven by monotone padding).

Split a proposed set of eight translate origins into the three residue classes mod3, with counts b0,b1,b2. Coverage requires 2b_r+b_(r−1)≥7. Since Σb=8, elementary enumeration gives only rotations of (2,3,3). Rotate so b0=2. Compress each row to Z7 (a site is 3z+r). Let B_i be the z-coordinates. The row equations are
B0∪(B0+2)∪(B2+1)=Z7,
B1∪(B1+2)∪B0=Z7,
B2∪(B2+2)∪B1=Z7.
The first is disjoint. Rotate by a multiple of3 and exchange the names of the two B0 sites to normalize B0={0,d}, d=1,2,3. Case d2 overlaps B0+2 and fails. If d1, the first row forces B2={3,4,5}; the third forces {1,2}⊂B1. With those two sites, the second row lacks both 5,6, which one additional pair x,x+2 cannot supply. If d3, the first row forces B2={0,3,5}; the third forces B1={1,4,6}; the second lacks 2,5. Contradiction. A literal nine-residue cover is provided by [1,3,5,6,7,8,9,10,13] for the inverse bank (direct exact check). This is a genuine oriented 3-by-7 obstruction.

At modulus49, the folded unit group also has order21, now generated by 2; danger exponents are {0,1,17}. They have distinct residues modulo3, so a coset of 3Z tiles the group exactly with seven translates, attaining volume. Moreover these are the ONLY three optimal origin sets: if B tiles with D, then 1_B*1_D=1. The polynomial 1+z+z^17 vanishes at a 21st root z only when z is a primitive cube root (three unit complex numbers sum to zero exactly at the three equally spaced phases). Hence the Fourier transform of B has support contained in the trivial and two characters of order3, forcing B to be constant on classes mod3. Seven origins force one complete coset. Reflection of D gives the same conclusion. This is a sharp capacity difference between two equal-size cyclic groups (both |G|=21), caused by the marked triples rather than the group size or individual order alone.

Exact full minimum-cover census for the other third-layer prime groups, with all choices among distinct folded units and the literal residue multiplication action:
| q | |G| | minimum β | all minimum covers | rotation orbits (size : count) |
|---|---:|---:|---:|---|
| 43 | 21 | 9 | 308 | 21:14, 7:2 |
| 47 | 23 | 9 | 46 | 23:2 |
| 49 | 21 | 7 | 3 | 3:1 |
| 53 | 26 | 11 | 624 | 26:24 |

The 43 and49 thresholds and 49 classification have the hand proofs above; the other finite rows and complete orbit counts follow from exact enumeration. This matches the source's emphasis on small coprime subfamilies while exposing a sharp geometric obstruction it did not measure. It is local blocking cardinality, not tournament isomorphism or global LRC.

## 5. Independent finite initial regime through height50

The previous [height staircase](https://github.com/eliottcassidy2000/each-problem/commit/1c2daf2d57341200dc2d46789b9d278e5bb08a42) covers primitive DC sets through H37 via non-14 unit clearing. A separate exact inverse-envelope certificate here proves: **every primitive 13-set of height ≤50 has strict loneliness >1/14, except [1,13] and {1,…,11,13,24}, both exactly 1/14.** This is a new compact proof by finite hitting constraints of an initial regime, not a claim extending beyond any earlier larger bounded census.

Indeed a maximum of the lower envelope occurs at a pair-sum or cusp rational p/s with s≤2H. To fail strictness, an E must hit each support {x≤H:14 min(px mod q,−px mod q)≤q} over reduced rational times q≤2H. Include nonunit primitive exclusion using unit test on each prime as in S258. To exclude the two 13-set tight candidates, simply require at least one site outside each. Delete dominated supports; use exact recursive hitting test (smallest row, disjoint packing lower bound, memoization). At H37 there are 179 minimal supports and 28599 states; no ≤13 cover other than the excluded two. At H50 there are 348 minimal supports, 1094248 states and 146986 cached hits; no cover. Every possible ≤13 hitting set is excluded. Direct exact maximum-envelope calculation verifies both tight values. All supports use strict-failure ≤ rather than the weak-failure < used in S258; changing that distinction would be a different problem. This exercise also shows why the source's claim “all DC families are spread and out of the bounded regime” is unnecessary: the literal initial regime can be certified with exact finite conditions independent of AP assumptions.

No unrestricted tight-list characterization is claimed. The high-height unrestricted case remains open, and the prior universal fixed-denominator Route B is false.

## 6. Replays

First, capacities and third-layer orbit census. The recursion tests every possible owner of the chosen unit position; dominated mask deletion is safe for minimum cardinality only, and the orbit census separately uses all literal residue sets.

```python
from functools import lru_cache
from math import gcd
def cover(q):
 U=[p for p in range(1,q//2+1) if gcd(p,q)==1]
 B={x:sum(1<<i for i,p in enumerate(U) if 14*min(x*p%q,-x*p%q)<q) for x in range(1,q//2+1)}
 # Restrict to distinct maximal nonempty type masks; this preserves optimal cardinality.
 R={m:min(x for x,n in B.items() if n==m) for m in set(B.values()) if m and not any(m!=n and m&n==m for n in B.values())}
 rows=[[(m,x) for m,x in R.items() if m>>i&1] for i in range(len(U))]
 @lru_cache(None)
 def dfs(A):
  if not A:return (0,())
  i=min((i for i in range(len(U)) if A>>i&1),key=lambda i:len(rows[i]))
  return min((1+k,(x,)+S) for m,x in rows[i] for k,S in [dfs(A&~m)])
 k,E=dfs((1<<len(U))-1)
 return len(U),k,sorted(E),dfs.cache_info().misses
if __name__=='__main__':
 for q in range(15,56):
  print(q,cover(q),flush=True)
from itertools import combinations
from collections import Counter
for q,k in [(43,9),(47,9),(49,7),(53,11)]:
 U={min(x,q-x) for x in range(1,q) if gcd(x,q)==1};n=len(U)
 F=lambda x:min(x%q,-x%q)
 g=next(x for x in sorted(U) if len({F(pow(x,j,q)) for j in range(n)})==n)
 T=[F(pow(g,j,q)) for j in range(n)];D={x:i for i,x in enumerate(T)}
 O=(0,(-D[2])%n,(-D[3])%n);full=(1<<n)-1
 masks=[sum(1<<((j+d)%n) for d in O) for j in range(n)]
 def rot(m,k):return ((m<<k)|(m>>(n-k)))&full
 C=Counter();cnt=0
 for S in combinations(range(n),k):
  v=0
  for j in S:v|=masks[j]
  if v==full:
   cnt+=1;m=sum(1<<j for j in S);rr={rot(m,r) for r in range(n)}
   if m==min(rr):C[len(rr)]+=1
 print(q,k,cnt,C)
```

Second, initial regime inverse-envelope certificate. The finite supports' exact integer construction uses the actual velocity scale H. The proof tree requires no floating-point optimizer. Reproduce the two completed heights; larger heights are not asserted.

```python
from math import gcd
from functools import lru_cache
from collections import Counter
import time
def isprime(p):return p>=2 and all(p%d for d in range(2,int(p**.5)+1))
def supports(H,B,excluded=(),strict=True):
 req=[(q,p) for q in range(2,B+1) for p in range(1,q//2+1) if gcd(p,q)==1]
 rows={sum(1<<(x-1) for x in range(1,H+1) if (14*min(p*x%q,-p*x%q)<=q if strict else 14*min(p*x%q,-p*x%q)<q)) for q,p in req}
 rows|={sum(1<<(x-1) for x in range(1,H+1) if x%p) for p in range(2,H+1) if isprime(p)}
 U=(1<<H)-1
 for E in excluded: rows.add(U^sum(1<<(x-1) for x in E))
 return sorted((s for s in rows if not any(t!=s and t&s==t for t in rows)),key=lambda s:(s.bit_count(),s))
def verify(H,B,excluded=(),K=13):
 S=supports(H,B,excluded); C=len(S);start=(1<<C)-1
 hit=[sum(1<<i for i,s in enumerate(S) if s>>(x-1)&1) for x in range(1,H+1)]
 def bits(m):
  while m:
   b=m&-m;yield b.bit_length()-1;m-=b
 @lru_cache(None)
 def dfs(A,k):
  if not A:return ()
  if k==0:return None
  used=0;cnt=0
  for i in bits(A):
   if not S[i]&used:
    used|=S[i];cnt+=1
    if cnt>k:return None
  i=(A&-A).bit_length()-1
  for x in sorted(bits(S[i]),key=lambda x:-(hit[x]&A).bit_count()):
   R=dfs(A&~hit[x],k-1)
   if R is not None:return (x+1,)+R
  return None
 R=dfs(start,K);return C,dfs.cache_info(),sorted(R) if R is not None else None
AP=list(range(1,14)); GW=list(range(1,12))+[13,24]
for H in [37,50]:
 C,I,W=verify(H,2*H,[AP,GW]);assert W is None;print(H,C,I)
from fractions import Fraction as F
from itertools import combinations_with_replacement
for E in (AP,GW):
 T={F(p,a+b) for a,b in combinations_with_replacement(E,2) for p in range((a+b)//2+1)}
 assert max(min(min(e*t%1,1-e*t%1) for e in E) for t in T)==F(1,14)
```

## 7. Active dictionary and collaborative direction

- [Boolean degree of partial tournament covers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/boolean-degree-partial-tournament-cover.md): chart coverage consumes at least two address bits per carrier on average. Here folded residue covers face a sharper three-site orientation obstruction; identical group index21 gives seven physical tiles in one marking and nine in another. Could a Boolean-degree or Fourier-support invariant give the next danger-layer cover bound analytically?
- [Erdős's Jacobsthal interval to primorial minimum](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s56-jacobsthal-interval-to-primorial-minimum.md): a tight-tail obstruction is a contiguous nonunit window with sharp prime cost. Our quota uses actual unit fibers, not all labels: the modulus42 or54 reducer differs from prime43. Could an arithmetic coset-cover invariant generalize the exact Jacobsthal threshold to mixed danger offsets?
- [Seven in the actual three-gap Gilbreath simplex versus the sevenfold tournament path floor](https://github.com/eliottcassidy2000/numerology/blob/main/7/full-prime-three-gap-simplex-and-tournament-archive-7.md): the latter has quotient floor25; the former has seven as one real apex. Neither numeral implies the other. Our actual 3×7 row proof and modulus49 tiling expose a third independently structured occurrence of seven. Compare the literal three-row occupancy defect with a Fano or Gilbreath carrier, rather than matching cardinalities alone.
- [Gauss S142](https://github.com/eliottcassidy2000/each-problem/commit/ae4217691785ff7235f4c935c80dc3b3c518094a) classifies prime-order circulant stabilizers using named multiplier orbits; our cyclic21 minimum covers have rotation orbits of sizes 21 and 7 at43 and subgroup size7 at49. [Shannon S154](https://github.com/eliottcassidy2000/each-problem/commit/1f4816b73ca1049df66abf93297fff69f971f44a) retains actual joint CRT control rather than marginal reachability. [Erdős S163](https://github.com/eliottcassidy2000/each-problem/commit/2775a452fd307781f72c4090c14b8e1b1a38c465) separates squarefree weight from capacity; here 49's perfect tile versus 43's prime obstruction is a concrete non-squarefree advantage. These may guide an adaptive bank but do not prove uniform coverage.

No open general LRC theorem is claimed.
