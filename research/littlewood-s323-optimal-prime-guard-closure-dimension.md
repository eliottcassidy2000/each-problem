# S323: optimal prime dimension of finite FRACTRAN guard closure

Source [GUARD_CLOSURE_AND_HALTING](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/GUARD_CLOSURE_AND_HALTING.md). Pass 232, actual index 5381. December 24, 2026.

The archive realizes any finite intersection-closed applicability family using one squarefree prime per closed set. We can compute the EXACT minimum number of distinct primes, even allowing powers. The correct dictionary is the meet-irreducible poset and its Dilworth width, not the raw count of closed sets.

Let C be an intersection-closed family of subsets of [m] containing [m]. Let I be its proper meet-irreducible elements: equivalently those with a unique immediate strict superset within C. A realization is a list of positive integer denominators d_i such that the attainable sets {i:d_i|n}, for positive n, are precisely C.

**Theorem.** Minimum total distinct primes occurring in the denominators is width(I,⊂). If all denominators must be squarefree it is exactly |I|. With prime powers allowed, the minimum sum over primes of the largest valuation used by that prime is exactly |I|, and this minimum is attained simultaneously with the minimum distinct-prime count. In particular no general realization using fewer than binomial(m,floor(m/2)) primes exists for all closure families, and this worst-case bound is sharp.

## Proof

For each prime p dividing the denominator bank, let a_p=max_i v_p(d_i). For t=0,...,a_p define C_(p,t)={i:v_p(d_i)≤t}. These form an increasing chain with top [m]. Each such set is attainable: take an integer with valuation t at p and maximal required valuations at all other bank primes. Every attainable set is the intersection of one threshold set from each chain, and every such intersection is attainable because the prime exponents can be set independently.

Every proper meet-irreducible of C must occur among the threshold sets in ANY generating family. Indeed if a meet-irreducible were the intersection of only strict supersets, repeated use of meet-irreducibility would contradict equality. Conversely the meet-irreducibles generate C: if a proper closed set is not meet-irreducible, write it as an intersection of two strictly larger ones and iterate in the finite lattice, with top represented by the empty intersection. Thus all irreducibles must be covered by one chain per prime. By Dilworth the minimum chain count is the width. Each prime contributes at most a_p distinct proper thresholds, so Σa_p≥|I|. In the squarefree case each prime yields at most one proper threshold.

For sufficiency partition I into w minimum chains I_(j,0)⊊...⊊I_(j,l_j−1) by Dilworth. Append top at index l_j. Choose distinct primes p_j and set v_(p_j)(d_i) to the first index t for which i is in the jth chain's set. This gives exactly the required thresholds, with a_(p_j)=l_j because the last proper threshold misses a site. Any intersection of irreducibles is attainable: within each chain only the smallest selected member matters, and unused chains take top. Therefore no spurious applicability set occurs. Σl_j=|I| and there are exactly w primes, simultaneously optimal. Taking singleton chains gives the squarefree construction.

Sperner's theorem gives width(I)≤binomial(m,floor(m/2)), since antichains in I are antichains of the Boolean lattice. Equality occurs for the closure family consisting of every subset of cardinality ≤floor(m/2), together with top (m≥1). Its meet-irreducibles are exactly the subsets of the cutoff size, with one upper cover, all incomparable. The m=0 trivial family uses no primes.

The representation remains constructive with a cap E on each prime exponent: minimum prime count is exactly the minimum number of chains of length ≤E covering I. Partition such a cover without increasing count. The elementary lower bound max(width,ceil(|I|/E)) need not suffice, because chain comparabilities constrain balancing. No polynomial-time exact cap optimizer is asserted; for unrestricted exponents the ordinary bipartite matching chain-cover algorithm applies.

## Exhaustive controls

Enumerate all Moore families (intersection-closed with top) on m≤4. Compute their irreducibles by unique cover, maximum matching in the comparability DAG bipartite double, recover the chain partition, and intersect to reconstruct all closed sets. Separately brute-force antichains of irreducibles. Exact counts (m=0,1,2,3,4) = 1,2,7,61,2480, 2,551 families total. At m=4 the histogram of optimal prime counts 0,1,2,3,4,5,6 is 1,149,943,1112,234,36,5.

```python
from itertools import combinations
from collections import Counter
checks=0
for m in range(5):
 U=(1<<m)-1; dist=Counter()
 for bits in range(1<<U):
  C={U}|{x for x in range(U) if bits>>x&1}
  if any((x&y) not in C for x in C for y in C): continue
  M=[x for x in C if x!=U and sum(
    x!=y and x&y==x and not any(z!=x and z!=y and x&z==x and z&y==z for z in C)
    for y in C)==1]
  n=len(M); mate=[-1]*n
  def aug(i,seen):
   for j in range(n):
    if i!=j and M[i]&M[j]==M[i] and j not in seen:
     seen.add(j)
     if mate[j]<0 or aug(mate[j],seen): mate[j]=i; return True
   return False
  w=n-sum(aug(i,set()) for i in range(n))
  nxt=[-1]*n
  for j,i in enumerate(mate):
   if i>=0: nxt[i]=j
  R={U}; chains=0
  for j,i in enumerate(mate):
   if i>=0: continue
   chains+=1; ch=[]
   while j>=0: ch.append(M[j]); j=nxt[j]
   R |= {x&y for x in R for y in ch}
  assert chains==w and R==C
  ant=max((len(A) for k in range(n+1) for A in combinations(M,k)
       if all(a&b not in (a,b) for a,b in combinations(A,2))),default=0)
  assert ant==w
  dist[w]+=1; checks+=1
 if m==4: assert [dist[k] for k in range(7)]==[1,149,943,1112,234,36,5]
assert checks==2551
```

Three archive bridges: S323 guard priority and protected triangle shielding, S298 Apéry prime exponent registers, S313 level-uniform occupation chains; the user's recent return-pair detector distinguishes a canonical support from scalar totals, and here the exact irreducible threshold chain is the necessary named support. The prime budget certifies native applicability only, not transition behavior, halting, or the ordinary Collatz/Chan–Pak conjectures.
