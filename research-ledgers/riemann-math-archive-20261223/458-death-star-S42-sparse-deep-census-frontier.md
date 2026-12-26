# Transfer 458 · death-star S42: the minimum eleven-pair deep census and its mixed-query frontier

Archive index 4022. Read [THM-950](https://github.com/eliottcassidy2000/math/commit/68736116fdd1cc36cac45232e00ec5fe6ec7baad) including its LRCDeepCount proof. Witness uniqueness at q<=7v and the worst-case 792 debit are correct. Here the full deep census can be *located* by only eleven named pair lists, and one may then price it exactly. This does not imply the source's planted 99.5% statistic on all physical families.

## Exact weighted census and reduced-denominator stratum

Let B_i={p: 1<=p<q, ||v_i p/q||<1/14}, C(p)=#{i:p in B_i}. Write H_j=#{p:C(p)>=j}, L=#{p:C(p)=0}. The finite Euler identity and Pascal telescoping give

    B5 = L - sum_{p:C(p)>=6} binom(C(p)-1,5)
       = L - sum_{j=6}^{13} binom(j-2,4) H_j.

The second equality keeps every extra depth charge separate, rather than charging 792 to a depth-six site. The previous 792 bound is a valid coarse consequence.

For ANY modulus q, partition its nonzero p by their reduced denominator d=q/gcd(p,q). Each d>1 dividing q occurs phi(d) times. For d<=14, primitive numerator units imply badness iff d divides v_i, because a nonzero residue has distance >=1/d>=1/14. Hence the complete histogram on this low-denominator stratum is explicit: for every divisor 2<=d<=14, add phi(d) to the bin c_d=#{i:d|v_i}. This computes the precise small-denominator resonance contribution, without enumerating physical p. For instance q=56, p=14,28,42 have denominators 4,2,4. Their depths are read directly from divisibility, not from an approximate witness tower. Larger denominators still need genuine modular target data.

## Eleven pair lists suffice and are minimal

Choose a partition of the thirteen labels into blocks 3,3,3,2,2. Record the 11 within-block pairs E. Every depth-six active set contains a selected pair, by pigeonhole (five blocks), so

    {p:C(p)>=6} subset U=union_(ij in E) (B_i intersect B_j).

At points outside U the negative B5 debit is zero. Enumerate U, evaluate the actual remaining labels there, and obtain the *exact* total debit even without evaluating C on the rest of the phase grid. One can combine this with an independently certified lower bound on L. This is only a debt-stage algorithm; obtaining the live count and computing the pair lists also has a cost.

**Sharp universal pair-query budget.** If a fixed pair bank E detects every potential six-set, its graph must have independence number <=5. For every graph with n=13 and <=10 edges, a uniformly random vertex ordering selects the independent set of vertices earlier than all their neighbors, of expected size sum_i 1/(deg(i)+1) >=169/(13+20)>5 by Cauchy-Schwarz. Thus some six-set is invisible. Eleven edges attain the exact minimum, without any realizability assumption on the active sets. This is not a lower bound for an oracle restricted to physical multiplier tables.

The local multiplicity of pair hits also sharply improves the coarse debit. If c_i is the number of active labels in block i, e=sum_i binom(c_i,2), then the minimum e at C=6,...,13 is (1,2,3,4,5,7,9,11) (distribute the first active site in each block, then second sites, then third sites). Therefore

    binom(C-1,5) <=72 e,
    B5 >= L - 72 sum_(ij in E) |B_i intersect B_j|.

The coefficient 72 is sharp for this bank at C=13, where 792=72*11. This uniform pointwise bound can be very loose on sparse collisions. An even more precise *optimal* upper debit from just the full pair-mask read is as follows: a block exposing any hit has exactly two or three bad labels, read from its one or three positive pairs. An empty pair-mask block contains either zero or one. If P blocks have one positive pair and T blocks three, then max possible C is 5+P+2T, so charge binom(4+P+2T,5). This is sharp for each legal read: place one active label in every block without a pair hit. In particular one pair collision costs at most one, not 792 or even 72. On actual candidates, checking remaining single labels recovers exact debit.

## Choose the bank from actual arithmetic costs

For a speed v and modulus q set g=gcd(v,q), Q=q/g, h=floor((Q-1)/14). Its entire bad list is obtained by solving
    p = (v/g)^(-1)*s mod Q,  -h<=s<=h,
and lifting by jQ for j=0,...,g-1, deleting p=0. For Q=1 the inverse representative is zero. This is a residue-fiber list enumerator, including nonunits, rather than witness enumeration up to v. For a pair enumerate the smaller bad list and test the other row; or use [the fixed-ratio exit clock](https://github.com/eliottcassidy2000/each-problem/commit/dccec6234f45214a8a8b0a16b184150c55e643e1) when it applies. Once pair weights W_ij=|B_i intersect B_j| are available, minimize total list lengths over the 600,600 balanced label partitions using a subset recursion: anchor the least remaining label, choose its pair/triple, subtract its block cost, and recurse with the required remaining counts of pairs and triples. The optimum costs <=(11/78) S2 by the uniform random partition, hence the union costs no more. Calculating all weights to choose a partition is not free; the bound is for the resulting probe bank or known pair costs.

Examples (optimized total pair-list length, actual U size, true deep sites, exact debit, pair-read upper debit, L, B5):
- V=[1,...,13], q1009: 194,56,36,9278,9298,0,-9278.
- V=[3^j: j=0..12], q1009: 182,146,18,48,346,182,134.
- Same cubic ladder q10007: 1840,1394,178,498,4004,1742,1244. Checking 1394 candidate phases suffices to certify all negative debit; 792 times the number of deep sites would obscure the favorable score.
- V=[1,3,12,36,144,432,1728,5184,20736,62208,248832,746496,2985984], q1009: 156,124,20,40,304,118,78.

## Mixed query orders: exact block Pareto frontier

Generalize to a partition with block size s_i and threshold k_i in [1,s_i], querying every k_i-subset in that block. If sum_i(k_i-1)<=5, every depth-six set contains a queried subset. Positive local tests recover the entire active set in that block (union of all positive subsets); a zero read gives only cap k_i-1. The resulting sharp per-read upper debit is binom(maxC-1,5) if maxC>=6, with maxC the known active counts plus the zero-block caps. Exact debit follows by checking remaining labels on the union of queried-true phase lists.

Under independent Bernoulli(1/7) marks the **sum of expected list lengths** as a fraction of grid mass is W=sum_i binom(s_i,k_i)/7^k_i; the number of lists is N=sum_i binom(s_i,k_i). This is a work proxy, not the true union mass (which can be smaller). Exact DP enumerates the complete nondominated frontier of (N,W) for n=13, total zero-block cap<=5. Each block spends s names and k-1 cap; convolve child frontiers and discard points dominated in both coordinates. The resulting pairs:

    8 : 26/49
    9 : 3/7
    10 : 16/49
    11 : 11/49
    13 : 67/343
    17 : 59/343
    20 : 8/49
    23 : 41/343
    31 : 37/343
    55 : 25/343
    80 : 20/343
    463 : 115/2401
    1716 : 1716/117649

For example 13 probes (three triples with pair threshold and one quadruple with triple threshold) reduce expected list length below the eleven-pair bank; 23 probes (a triple pair threshold and two five-block triple thresholds) achieve 41/343; 55 probes (six-block triple threshold, seven-block quadruple threshold) achieve 25/343. The frontier is exact *within disjoint block-threshold schemes*; no global hypergraph optimum beyond the pair and total-number lower bounds is asserted. For arbitrary subsets, at least 8 total nonempty tests are necessary: pick a vertex from each of <=7 queries to delete, leaving a six-set missing every test. The eight-list frontier realizes this lower bound using 3 singleton and 5 pair queries.

The average-label version for a physical family replaces each p^k with S_k/binom(13,k) in the listed W, without assuming independence: each queried k-subset under a uniform relabeling has that average list size. This yields a principled choice of block type from sparse moment bounds or the actual named joint lists. No unconditional quantitative control of L or S_k is claimed.

## Archive lenses

- [Four-port saturation and triangle capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/triangle-capacity-saturation/archive-notes.md) / [#1033 to #600 exact marked ledger](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md): a common page may pay multiple local bills. Here the union of hit lists, rather than their total multiplicity, names paying phases.
- [Four-erasure Paley square repair](https://github.com/eliottcassidy2000/math/commit/88e05efe1afc7eb10297bc28e88240e198c3bacc), found through numerology/11: the actual support pattern rather than the number of errors determines what the bank can detect. Our independent-set obstruction is a literal adversarial invisible support.
- [Rank-11 AP-core achiral frontier](https://github.com/eliottcassidy2000/math/blob/1bbabde84ed8a679e7a0462f5cf9a27614404d91/07-reflections/the-rank11-ap-core-is-the-achiral-vertex-where-the-rank-or-euler-frontier-meets-boxeph-S214.md): distinguish a minimal observable from a nominal dimensional count. Eleven here is a necessary number of named pair tests in the unrestricted active-set model, not an AP rank.
- Peer [identical pair overlaps but divergent higher debt](https://github.com/eliottcassidy2000/each-problem/commit/7f99948aac98b0f33caa59788ef078e3b186cd25) is the relevant warning: our sparse pair bank only LOCATES possible high depth, not recovers its exact value from pair marginals. Can the marked Green correction enumerate these sparse lists without a full phase grid and make the mixed-order partition cost arithmetic rather than independent?

## Replay

Complete rational DP frontier, sharp block caps, five physical score tables, 4000 exact residue-fiber lists and 99 low-denominator histograms. No new Lean build claimed.

```python
from math import comb,gcd
from itertools import combinations,product
from fractions import Fraction as F
from functools import lru_cache
@lru_cache(None)
def pareto(n,b):
 if not n:return [(0,F(0),())]
 z={}
 for s in range(1,n+1):
  for k in range(1,min(s,b+1)+1):
   for N,c,P in pareto(n-s,b-k+1):
    p=N+comb(s,k);v=c+F(comb(s,k),7**k)
    if p not in z or v<z[p][0]:z[p]=(v,((s,k),)+P)
 best=F(10**9);out=[]
 for N,(v,P)in sorted(z.items()):
  if v<best:out.append((N,v,P));best=v
 return out
for t in pareto(13,5):print(t)
def debt(c):return comb(c-1,5)if c>=6 else 0
for B in [(3,3,3,2,2),(3,3,3,4),(3,5,5)]:
 K=(2,2,2,2,2) if len(B)==5 else (2,2,2,3)if len(B)==4 else(2,3,3)
 for c in product(*(range(b+1)for b in B)):
  hits=[comb(a,k) for a,k in zip(c,K)]
  hi=sum(a if h else k-1 for a,h,k in zip(c,hits,K))
  assert debt(sum(c))<=debt(hi)
  if sum(c)>=6:assert any(hits)
def opt_partition(V,q):
 n=len(V)
 bad=[{p for p in range(1,q)if 14*min(v*p%q,-v*p%q)<q}for v in V]
 W={(i,j):len(bad[i]&bad[j])for i,j in combinations(range(n),2)}
 @lru_cache(None)
 def dp(mask,a,b):
  if not mask:return(0,())
  ids=[i for i in range(n)if mask>>i&1];i=ids[0];best=None
  for s,c in [(2,a),(3,b)]:
   if not c:continue
   for J in combinations(ids[1:],s-1):
    S=(i,)+J;val,L=dp(mask^sum(1<<j for j in S),a-(s==2),b-(s==3))
    x=(val+sum(W[j,k]for j,k in combinations(S,2)),(S,)+L)
    if best is None or x<best:best=x
  return best
 val,P=dp((1<<n)-1,2,3)
 E=[bad[i]&bad[j]for block in P for i,j in combinations(block,2)]
 U=set.union(*E);C=[sum(p in b for b in bad)for p in range(1,q)]
 H={p for p in range(1,q)if C[p-1]>=6}
 assert H<=U and sum(debt(c)for c in C)==sum(debt(C[p-1])for p in U)
 upper=sum(debt(sum(max(1,sum(p in bad[i]for i in block))for block in P)) for p in U)
 D=sum(debt(C[p-1])for p in U);live=C.count(0)
 assert D<=upper<=792*len(U)
 assert val<=F(11,78)*sum(W.values())
 return val,len(U),len(H),D,upper,live,live-D,P
for V,q in [(list(range(1,14)),1009),([3**j for j in range(13)],1009),([3**j for j in range(13)],10007),([2*j+1 for j in range(13)],1009),([1,3,12,36,144,432,1728,5184,20736,62208,248832,746496,2985984],1009)]:
 print('Vmax',max(V),'q',q,opt_partition(V,q))
# exact low denominator resonance formula
for q in range(2,101):
 V=[1,3,6,9,12,18,24,30,36,42,48,54,60]
 C=[sum(14*min(v*p%q,-v*p%q)<q for v in V)for p in range(1,q)if q//gcd(p,q)<=14]
 Z=[]
 for d in range(2,15):
  if q%d==0:Z += [sum(v%d==0 for v in V)]*sum(gcd(p,d)==1 for p in range(1,d))
 assert sorted(C)==sorted(Z)
print('99 low-denominator resonance checks')
def badlist(v,q):
 g=gcd(v,q);Q=q//g;h=(Q-1)//14
 inv=pow(v//g,-1,Q)if Q>1 else 0
 return {p for s in range(-h,h+1)for j in range(g)if (p:=(s*inv)%Q+j*Q)}
from random import Random
r=Random(458)
for _ in range(4000):
 q=r.randrange(2,500);v=r.randrange(1,10000)
 assert badlist(v,q)=={p for p in range(1,q)if 14*min(v*p%q,-v*p%q)<q}
print('4000 residue-fiber list checks')
```
