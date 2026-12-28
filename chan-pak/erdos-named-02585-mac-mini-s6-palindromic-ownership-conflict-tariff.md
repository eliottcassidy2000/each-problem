# Transfer 303 — exact palindromic ownership minimum and conflict tariff

Index 2585, mac-mini:2026-06-29:S6, [THM-582 source](https://github.com/eliottcassidy2000/math/commit/447a22411e0a9e0f6c61bc97c9dd6968dfb83621). The involution proof of odd palindromic Hamilton-path count is valid. It does not transfer Rédei parity to the Lonely Runner floor. Extend the [peer exact per-order ownership law](https://github.com/eliottcassidy2000/each-problem/commit/8c0ccf1891803bf8309e0ba6bfccdcded57e6586) to a deterministic extremal and conflict-counting theorem.

Let a tournament admit an involutory anti-automorphism with m transposed pairs and possibly one fixed center. The first half of an invariant Hamilton path chooses one endpoint per pair in an order. Write i->j in a new tournament U on the pairs when the physical 2x2 contact matrix's rows are constant (i owns that contact). This directed ownership rule is well-defined: if rows aren't constant, columns are constant, so j owns the reverse contact instead. For each i->j let b_ij be the required endpoint bit of i for the forward traversal; the reverse traversal j,i requires 1-b_ij at i. Terminal pair i has required endpoint t_i, either the middle arc to its mate or the arc to the fixed center. Every U, every choice of b_ij and t_i are physically realizable: define each cross-bank by its one endpoint bit, direct the within-pair arc as needed in even order, or direct center arcs in odd order and choose arbitrary within-pair orientations. Reflection reverses every specified arc.

## Exact minimum for a fixed ownership tournament

For pair order pi, m demands are placed on m endpoint bits. Each bit receives 0,1,2 demands; if any double demands disagree, completions are 0, otherwise 2^D where D is the number of doubled bits. Exactly one completion occurs iff every consecutive contact is in the ownership direction: because the first pair can only receive its outgoing demand, that demand must fall on the first; induction repeats through the terminal demand. Hence the number of orders with one completion is H(U), independently of signs. All remaining orders contribute even or zero.

Let P denote total palindromic paths. Then P>=H(U), P=H(U) mod 2. Equality is attainable for EVERY U: choose b_ij=t_i for each owned contact. In any order with a backward ownership contact, take the last such contact. It imposes 1-t_i on its right pair i. The following contact is forward and requires t_i, or i is the terminal pair and requires t_i there. Hence all non-ownership orders fail. This is an exact constrained minimum, not a Hamilton-count extremum of arbitrary tournaments.

## Sharp count of local failures

Write d_i for the outdegree in U, and x_i=#owned contacts whose b_ij=t_i. Count bad order-marks, counting each contradictory pair twice only if there are two distinct contradictory vertices (one mark per vertex). At vertex i the conflicting terminal orders arise from j,i with i->j and b_ij=t_i, exactly x_i choices. Each terminal pair occurs (m-2)! times. A conflicting interior triple j,i,k arises exactly when i owns both incident contacts and b_ij=b_ik: incoming demands the complement of the outgoing sign. There are x_i(x_i-1)+(d_i-x_i)(d_i-x_i-1) ordered neighbor pairs. Each triple appears (m-2)! times among the m! orders (choose block location and order remaining symbols). Thus, for m>=2,
  total bad order-marks = (m-2)! sum_i [ x_i^2+(d_i-x_i)^2-d_i+x_i ].
This is an exact theorem, even though one bad order can have multiple marked conflicts.

The integer quadratic has unique minimum at x_i=floor(d_i/2), with value binom(d_i,2), for every d_i>=0. The minimum is physically attained simultaneously by balanced outgoing sign banks relative to t_i. Therefore
  min_signs total bad marks = (m-2)! sum_i binom(d_i,2).
Every order has at most floor(m/2) double demands, since each double consumes two of the m demands. Hence the number Z of zero-completion orders satisfies
  Z >= (m-2)! sum_i binom(d_i,2)/floor(m/2).
The right side can be rounded up. In particular the fraction of failed orders is at least (m-3)/(4(m-1)) at odd m>=3 by convexity and average degree (m-1)/2, and at least (m/2-1)^2/[m(m-1)] at even m>=2. Both bounds approach 1/4. These are uniform over signs, not assertions of an exact asymptotic minimum.

Universal compatibility (all orders attain the local upper bound 2^D) is possible iff every ownership outdegree <=1. Necessity follows from the strictly positive minimum marks for d_i>=2. Sufficiency choose all owned bits opposite t_i; no interior double demand then exists, and terminal doubles agree. Thus the complete absence of failing orders can occur only for m<=3 (the cyclic ownership triangle is the m=3 case). The first obstruction has m=4, i.e. eight paired sites, not a general parity failure. This makes a named 3->4 transition in the ownership model.

## Exact replay

Enumerate m=2,3,4, each unordered pair of pairs has four owner/bit choices, and enumerate all 2^m terminal bits. For each order construct the demand list and compute its number of contradictions, 0 or 2^D completions. Verify the formula, singleton-order equality, Rédei parity, and the Z bound. Checks: 1,575,968 order evaluations; 16,512,65,536 charts at m=2,3,4 respectively. Minimum Z is 0,0,4. The m=4 minimum witness has ownership arcs and bits 0->1:1,0->2:0,1->2:1,1->3:0,2->3:0,3->0:0, and terminal bits (0,0,1,1). Its four failed orders are 0231,1320,2031,3120. The finite min Z=4 is certified by complete census, the all-order mark lower bound is analytic.

Replay pseudocode (can be implemented directly with itertools product/permutations):
```python
from itertools import product, permutations, combinations
from math import factorial, comb
for m in (2,3,4):
 edges=list(combinations(range(m),2))
 orders=list(permutations(range(m)))
 minZ=factorial(m)
 for bank in product(range(4),repeat=len(edges)):
  M={}
  for (i,j),v in zip(edges,bank):
   u,w=(i,j) if v<2 else (j,i)
   M[u,w]=v%2
  d=[sum(i==u for u,w in M) for i in range(m)]
  for t in product((0,1),repeat=m):
   z=marks=one=H=total=0
   for p in orders:
    req=[[] for _ in range(m)]
    for i,j in zip(p,p[1:]):
     if (i,j) in M: req[i].append(M[i,j])
     else: req[j].append(1-M[j,i])
    req[p[-1]].append(t[p[-1]])
    bad=sum(len(a)==2 and a[0]!=a[1] for a in req)
    count=0 if bad else 2**sum(not a for a in req)
    z+=not count; marks+=bad; one+=count==1; total+=count
    H+=all((i,j) in M for i,j in zip(p,p[1:]))
   x=[sum(u==i and b==t[i] for (u,w),b in M.items()) for i in range(m)]
   assert marks==factorial(m-2)*sum(a*a+(b-a)**2-b+a for a,b in zip(x,d))
   assert one==H and total%2
   assert z*(m//2)>=factorial(m-2)*sum(comb(b,2) for b in d)
   minZ=min(minZ,z)
 assert minZ==({2:0,3:0,4:4}[m])
```

## Lenses

* [S8 kernel analysis](https://github.com/eliottcassidy2000/math/commit/180dfd50e8b7f2b63aff3a870c72ff802b3ea2b6) warns against interpreting a scalar as a universal symmetry count.
* [Rooted two-defect carousel repair windows](https://github.com/eliottcassidy2000/math/commit/4f533b6aa69fcdb43aa35fc92dd4d6bedc17de6f) similarly counts named local defects before accounting for their joins. Here the discrepancy between marks and failed orders depends on overlapping demands.
* [KPS S65 modulo-three cycle polynomial](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) separates a scalar evaluation from its underlying independence data; in our model the ownership path count reads the singleton term, not the surviving even completions.
* [Peer per-order law](https://github.com/eliottcassidy2000/each-problem/commit/8c0ccf1891803bf8309e0ba6bfccdcded57e6586) is the exact starting reduction; this work optimizes over signs and controls uniform obstructions, not its random mean.

Next: bound simultaneous bad marks via their named disjoint/order overlap graph, or construct signs attaining the asymptotic Z lower bound. No general Chan–Pak result, no LRC implication.
