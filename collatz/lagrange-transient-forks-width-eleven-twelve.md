# The first inverse strip fork is transient: exact width-11 and width-12 dimensions

[The sharp fixed-length threshold](https://github.com/eliottcassidy2000/each-problem/commit/f53f56ac34c80d8220d8a4fd08f0e62f2e31e651) gives a physical pair of colliding words at width 11. **At widths 11 and 12 a fixed source and initial debt still admit at most one infinite ray.** A collision of finite words at a singleton debt phase cannot survive one further complete return on both arms.

Use E(z)=2z, O(z)=(2z−1)/3 when integral, with respective debt increments −4,+3. Translate the strip to [0,w]. The phase of debt is deterministic modulo 7. At w=11 the singleton phases are 5,6 and at w=12 only 6. From each such root every seven steps return there, with exactly four O letters. Write the endpoint (128z−C)/81. Its legality is the condition z=128^(−1)C mod 81 by reverse substitution. This is exact for positive integers too: an integral O from a positive input has input at least 2 and remains positive.

## One-block table

In order w,root, number of words λ, number of input residues N, and least number r of extra trits needed for infinite continuation to select the preceding block:

    11,5: 16,15,3   {2,10,13,17,20,22,26,37,40,44,53,56,71,74,76}
    11,6: 16,14,4   {2,8,10,13,17,20,22,28,37,40,56,71,74,76}
    12,6: 21,17,4   {2,8,10,13,17,20,22,26,28,37,40,44,53,56,71,74,76}

Every repeated input residue has two words whose C's differ by exactly 81. Thus for that common input their outputs are consecutive. No table contains two cyclically consecutive residues. At most one output can even start another full block. The same finite check from any strip position to its next occurrence of the chosen singleton phase (1 to 7 steps) gives at most two possibilities at one input, again consecutive when doubled. This proves uniqueness of infinite paths by comparing the first differing packet. It neither asserts existence on integer starts nor excludes actual finite forks.

More precisely, project the table onto mod 3^r. The first r where the projection is disjoint from its translate by 1 is 3,4,4 respectively. Reading the initial four trits determines the candidate block bank. The next r trits determine its output modulo 3^r for each candidate and hence which one can continue, when continuation is promised. This is sharp on ternary infinite addresses: at smaller precision two consecutive projected residues lift to two (possibly different) infinite addresses, since each legal block can be continued by a prescribed infinite suffix, taking nested cylinders. Pull them back through the two colliding blocks in the order matching the unit difference. The two initial addresses then agree through four plus that smaller number of trits, while requiring different blocks.

## All lengths

Let N_k count the distinct root residues modulo 81^k admitting k returns. For k≥2, conditional on the first block the input cylinder maps bijectively to the whole ternary ring with k−1 return digits remaining. Different first blocks now have disjoint surviving input cylinders by the no-consecutive test. Thus

    N_k = N λ^(k−1),    density = N λ^(k−1)/81^k,   k≥1.

Only the final block can be ambiguous; exactly (λ−N)λ^(k−1) input cells have multiplicity two. On infinite addresses the coding by the full λ-letter shift is bijective, with one extra block of decoding delay sufficient. Each k-return cylinder therefore has mass ≤2 λ^(−k) under the pushforward of the uniform coding measure. Counting the cells gives the matching upper bound and the cylinder estimate gives the lower bound. The 3-adic Hausdorff dimensions of the infinite-source sets are **ln(16)/ln(81)** at width 11 and **ln(21)/ln(81)** at width 12. Starting at a different debt position only takes a finite nonempty union of scaled copies of the appropriate set by the first partial packet.

## Finite replay

```python
from itertools import product
from collections import defaultdict
for w,root in [(11,5),(11,6),(12,6)]:
 for x in range(w+1):
  h=next(t for t in range(1,8) if (x+3*t-root)%7==0)
  A=defaultdict(list)
  for p in product('EO',repeat=h):
   s=x;C=q=0
   for c in p:
    C=2*C+(c=='O')*3**q
    q+=c=='O'
    s+=3 if c=='O' else -4
    if not 0<=s<=w:break
   else:
    assert s==root and q==(root-x+4*h)//7
    A[C*pow(2**h,-1,3**q)%3**q].append(C)
  q=(root-x+4*h)//7
  assert all(len(z)==1 or (len(z)==2 and max(z)-min(z)==3**q) for z in A.values())
  if x==root:
   R=sorted(A);print(w,root,R,sum(map(len,A.values())))
   for j in range(1,5):
    r={z%3**j for z in R}
    if all((z+1)%3**j not in r for z in r):
     print('first separating lookahead',j);break
   else:raise ValueError
```
