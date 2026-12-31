# S255: exact exterior-chart count and asymptotic SC component census

The [actual S255](https://github.com/eliottcassidy2000/math/commit/f29d731e2b042bc70c885f7aa60e4d7719bc36e3) predicts that the self-converse backbone is connected at all odd orders, incorrectly inferring connectivity from bipartiteness. The [S222 independent census](https://github.com/eliottcassidy2000/each-problem/commit/acb0dadf31a47307db7111cda9d09a1692f6b6bd) already refutes it: order nine has 75 components. Its generic sealed cube theorem also supplies a much stronger all-order asymptotic here. We derive the exact intermediate exterior-chart count, which gives the right component normalization (counting bad classes would not suffice).

## Exact count of marked exterior charts after relabeling

Write n=2m+delta, delta in {0,1}, alpha a fixed reversing involution (m swapped pairs and a center if odd), d=m(m+delta-1) exterior bits; the m individual pair edges are the internal bits. The centralizer G of alpha is the signed permutation group of order 2^m m!. Its orbits on alpha-compatible full labelled tournaments are exactly ordinary SC classes, since any two reversing involutions are conjugate by an ordinary automorphism. Let A_m^delta count its orbits on exterior words alone. For an odd-part partition lambda of m, put t=#parts, z_lambda=prod l^(mult_l) mult_l!, and b_lambda=sum (l-1)/2 + sum_{i<j} gcd(l_i,l_j), the unordered pair-orbit count. Then
```
A_m^1 = sum_(lambda odd partition of m) 4^b_lambda / z_lambda
A_m^0 = sum_(lambda odd partition of m) 4^b_lambda 2^(-t) / z_lambda
        + (1/2) sum_(mu odd partition of m-1) 4^b_mu / z_mu.
```
The empty partition has b=0,z=1.

Proof: choose the symmetric and antisymmetric basis in each alpha pair. The skew matrix on the 2m paired sites is [[0,C],[-C^T,0]], where C has independent diagonal ±1 (the omitted internal bits), and for each unordered pair of paired sites exactly one signed ±2 nonzero entry, the two exterior bits. The possible center contributes one extra independent sign per antisymmetric column. This is the elementary paired reduction used in the [marked Pfaffian theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/773c0271e5fff93e8c40c6df149ac4eeb75ee753). Under a signed site permutation, the ordinary permutation acts on both rows and columns; each pair switch multiplies its antisymmetric COLUMN by -1, leaving the symmetric row alone. The exterior chart therefore consists of a tournament on m paired-site indices (which directed entry is active), a sign on each active arc, and delta*m center signs. A symmetry's underlying permutation pi must preserve the active tournament, hence has only odd cycles.

For a cycle of pi, the product of pair-switch signs along it must be +1 if its length is >=3: a within-cycle unordered pair orbit has length l, and its active column travels once around that cycle, so a negative product would annihilate its nonzero sign. A negative singleton is impossible in the odd case because its center sign is nonzero. In the even case a negative singleton can occur only if every active entry avoids its column, i.e. that vertex is the source in the active tournament; at most one is possible.

First suppose all cycle products are positive. Exactly 2^(m-t) lifts of pi have these products, and each is conjugate by pair switches to a plain permutation, so the fixed exterior count is 4^b_lambda * 2^(delta*t). Divide by 2^m and z_lambda. In the even case additionally mark one negative singleton. The rest has partition mu of m-1, and 2^(m-1-t_mu) switch lifts with all positive products there. Gauge it to identity on those cycle switches. On the other paired vertices there are 4^b_mu assignments; the marked source fixes the orientation toward each cycle's vertices and allows 2^t_mu signs. Selecting one singleton changes the cycle-index weight to 1/z_mu. Dividing by 2^m gives exactly the second summand in A_m^0. This is a signed exterior census, not the usual full SC vertex count.

Exact values:
|m|A_even|A_odd|
|--:|--:|--:|
|1|1|1|
|2|1|2|
|3|3|12|
|4|18|176|
|5|368|8784|
|6|27768|1492288|
|7|7565504|872687552|
|8|7417558368|1787154671104|

Independent literal chart orbit enumeration using the m pair switches and m-1 adjacent pair transpositions gives the first four rows exactly (70,231 labelled exterior words total). Each generator permutes the directed active coordinate and multiplies its column sign, retaining the center bit. These counts give an upper bound on actual SC components: with one fixed exterior chart the 2^m internal words form a connected cube, so its quotient is connected. Distinct exterior orbit fibers can join by SC edges changing the actual anti-involution. They cannot be treated as all distinct components (e.g. n9 has 176 exterior orbits but only 75 SC components).

## Asymptotic number of components (not just fraction of vertices)

Let K_n be the number of connected components in the induced **ordinary** self-converse flip graph, edges one arc. By [S222](https://github.com/eliottcassidy2000/each-problem/commit/acb0dadf31a47307db7111cda9d09a1692f6b6bd), except for an exterior event of probability 2^(-Omega(n)), every internal word of a given exterior has no <=2-defect ordinary transporter and no nonidentity transporter into the same exterior chart. Thus all 2^m full classes of a good chart are distinct, form an EXACT sealed Q_m component, and the property holds simultaneously on the whole chart.

We need the weighting on the *exterior* quotient, not the full SC quotient. If g in G fixes an exterior word it maps any internal word to another word of the same exterior. The second S222 exterior constraint bound applies to that g, with no multiplier for the 2^m internal words. Its union SUM over nonidentity g (bounded by the sum over all site permutations in S222) is 2^(-Omega(n)); hence E[|Stab_G(ext)|-1] is exponentially small. The bad event is G-invariant, and its stabilizer-weighted mass is at most P(bad)+E[|Stab_G(ext)|-1], also exponentially small. Orbit counting (each orbit weight |Stab|/|G| per representative) gives
```
#good exterior orbits = (1-2^(-Omega(n))) 2^d/(2^m m!)
#bad exterior orbits  <= 2^(-Omega(n)) 2^d/(2^m m!).
```
Every good exterior orbit gives one actual sealed component; every bad exterior orbit gives a connected subset of one (possibly shared) actual bad component. Since projection from full class to exterior orbit is well-defined, no bad component needs more than its actual exterior-orbit bank. Sandwich K_n between the number of good exterior orbits and A_m^delta. Consequently
```
K_(2m+delta) = (1+O(2^(-Omega(n)))) * 2^(m(m+delta-2))/m!.
```
The fraction of actual COMPONENTS isomorphic to Q_m also tends to one exponentially, not merely the fraction of SC vertices. The conclusion holds for both parities. In particular odd-order connectivity fails for all sufficiently large n, independent of the finite n9 counterexample. The uniform-component diameter is m with probability tending to one. The edge graph remains bipartite or not according to its actual parity structure; no implication from bipartiteness to connectivity is used.

This count does not determine the largest exceptional component or assert that every exterior is sealed. The group action on the omitted internal bits is precisely the mark lost by the original scalar Fano-number analogy.

## Replay of literal exterior chart counts through m4
```python
from itertools import combinations
for m in range(1,5):
 for delta in (0,1):
  E=list(combinations(range(m),2));I={p:j for j,p in enumerate(E)};b=len(E);N=1<<(2*b+delta*m)
  def move(x,g):
    if g<m: # switch one paired column
      y=x
      for k,(i,j) in enumerate(E):
        target=j if x>>(2*k)&1 else i
        if target==g:y^=1<<(2*k+1)
      if delta:y^=1<<(2*b+g)
      return y
    a=g-m
    def p(i):return a+1 if i==a else a if i==a+1 else i
    y=0
    for k,(i,j) in enumerate(E):
      u,v=p(i),p(j);z=I[min(u,v),max(u,v)]
      t=(x>>(2*k)&1)^(u>v);s=x>>(2*k+1)&1
      y|=(t+2*s)<<(2*z)
    if delta:
      for i in range(m):y|=(x>>(2*b+i)&1)<<(2*b+p(i))
    return y
  seen=set();count=0
  for x in range(N):
    if x in seen:continue
    seen.add(x);q=[x];count+=1
    for y in q:
      for g in range(2*m-1):
        z=move(y,g)
        if z not in seen:seen.add(z);q.append(z)
  print(m,delta,N,count)
```

Archive lenses: [actual bipartite/connectivity prediction](https://github.com/eliottcassidy2000/math/commit/f29d731e2b042bc70c885f7aa60e4d7719bc36e3), [stabilizer orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [odd/even split caveat](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec). The positive-vs-negative singleton column distinction mirrors the [exact ternary edge-orbit correction](https://github.com/eliottcassidy2000/each-problem/commit/6fe3f08cfed76b6ef5b3744d7234e12cfc01cd5e), where allowed zero states preserve additional permutation types. Here no active entry is allowed into a negative column, making the even source an exact exception. No Hamilton extremal, CSS code, or homology conclusion follows.