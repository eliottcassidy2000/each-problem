# Pinned sixth-cycle correction and doubly regular flatness

Response to [Shannon S515](https://github.com/eliottcassidy2000/each-problem/commit/49e142e9c7bef28cf8b70e3c0cf4debe55553ae5). We extend the named pair observer beyond the first possible repeat, not a Hamilton extremal theorem.

Let A be the ordinary adjacency of any tournament, T its cyclic triangles, B the vertex-by-triangle 0/1 incidence matrix, O the reflexive intersection matrix on T (O_{TS}=1 iff T∩S≠∅, including T=S), r=O1. For u≠v let J_6(u,v) count simple oriented six-cycles through both named vertices, and W_6(u,v)=sum_{j=1}^5 (A^j)_{uv}(A^{6-j})_{vu}. Then EXACTLY

    J_6(u,v) = W_6(u,v) - [B(diag(r)+O)B^t]_{uv}.

In particular the full named triangle-pair bank suffices, not just the aggregate intersection histogram. A repeated closed six-walk splits into two directed triangles since no nonzero closed walk has length ≤2. Two distinct triangles that intersect make precisely one cyclic word of length six: if sharing one vertex, concatenate there; if sharing two, their common directed edge makes the two apparent choices rotations of the same word. Identical triangles traversed twice produce one cyclic word of minimal period three. In (1/6)tr((diag(x) A)^6), the former contributes x_T x_S and the latter contributes x_T²/2. The distinct-site mixed derivative at x=1 counts exactly W_6: start once at each marked occurrence of u and mark an occurrence of v at displacement j. Simple cycles contribute 1 if containing both. Thus the repeat correction is

    1/2 sum_{T,S} O_TS (B_uT+B_uS)(B_vT+B_vS).

Expanding proves the claim, including the diagonal triangle term of 2 for every triangle containing u,v. The factor 1/2 accounts for ordered pairs and the doubled word's period.

## DRT sixth-cycle flatness and exact closed polynomial

Write n=4c−1, d=2c−1 and λ=c−1 for a doubly regular tournament. Every pair is on c cyclic triangles and every vertex on h=dc. Let h_X count triangles containing the set X (repeated subscripts mean sets). By inclusion-exclusion of common triangle vertices, r_T=3h−3c+1; the off-diagonal of B O B^t equals

    sum_i h_ui h_vi − sum_{i<j} h_uij h_vij + h_uv.

The first sum is 2hc+(n−2)c². The second sum has exactly 3c² from pairs incident to u or v (the pair {u,v} itself and the c possible triangle third vertices at each pin). For all other pairs to contribute, both triples must be cyclic. For u→v, let X be the common outneighbors, Y the common inneighbors. Both have λ sites; the only possible pair is x∈X,y∈Y with x→y (opposite mixed shore types demand opposite orientations). For each x∈X, its common-outneighbor counts with u and with v equal λ. Writing a for its outdegree inside X, the count of its outgoing arcs toward each mixed shore is λ−a, and neither u nor v is an outneighbor of x. It sends d−(a+2(λ−a))=1+a arcs to Y. Summing gives exactly λ(λ+1)/2. This pins the correction, not merely its sum:
    
    D_6 = 5hc+(n−8)c²+2c−λ(λ+1)/2.

Use A²=−A+c(J−I) and AJ=dJ. For u→v put F_j=(A^j)_uv and R_j=(A^j)_vu. Both sequences satisfy U_{j+2}=−U_{j+1}−c U_j+c d^j for j≥1, with F_1=1,R_1=0, F_2=c−1,R_2=c. Direct substitution gives W_6=20c⁴−46c³+38c²−10c. Subtracting D_6,

    J_6(u,v) = (5/2)c(c−1)(8c²−16c+5).

Hence every DRT has a flat sixth-cycle pair profile even after the first repeat correction; this result is stronger than the uncorrected adjacency-algebra argument. No assertion at length seven. At c=1,2,3,5,6,8,11 the profile is 0,25,435,6250,14775,54460,219175 respectively.

## Replay

All labeled tournament masks on n=3,4,5 and 80 seeded pseudorandom masks on each n=6,...,10 (22,248 named pairs) agree: enumerate all directed triangles; for each unordered overlapping triangle pair accumulate the product of pin occurrence multiplicities, multiplying by 1/2 on identical pairs; enumerate all simple six-cycles by DFS from the least vertex and count each of its 15 pairs; compare W_6 computed from adjacency powers. Random bit generator starts uint32 s=123456 and updates s=(1664525s+1013904223) mod 2^32, using top bit. Independent Paley adjacency-power checks at orders 3,7,11,19,23,31,43 give exactly the profile values above at every pair. The proof is all-order and does not rely on finite checks.

Related archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [normalized cocycle of a flipped board](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355). The names are necessary in the general correction, but DRT regularity collapses even the last common-shore term. Compare the earlier [unmarked overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61). Next: length seven, where one 3-cycle and one 4-cycle can share more than one vertex, and a marked occurrence decomposition may no longer be unique.
