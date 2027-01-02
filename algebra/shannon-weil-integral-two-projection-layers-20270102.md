# Hyperbolic Weil lattice: highest two projection layers generate integrally

Sources: [Riemann's marked Weil reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/25039a82d098dbbfec783a2c4079606292323ebd), [Parmenides' rank-three integral proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798850991793029) and [all-rank saturation-exponent bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798851063930979). This proves an all-rank generating reduction for the Lagrangian indicator lattice and new finite saturation results. It does not assume full integral saturation in arbitrary rank.

## 1. A rank-two relation raises the projection dimension

Let V=F_p^r, D=V+V*, with q(x,b)=b(x). Every Lagrangian is S(U,B)={(x,b):x in U, b|_U=B(x,-)} for U<=V and B alternating. Let I(U,B) denote its literal integral indicator.

Claim: the Z-span of ALL these indicators equals the Z-span of just those with dim U=r or r-1 (r>=2).

Fix U of dimension d<=r-2. Choose W>=U with dim W=d+2 and extend B to an alternating form C on W. Put K={(x,b):x in U,b|_W=C(x,-)}. It is isotropic of dimension r-2, contained in S(U,B). Its orthogonal quotient K^perp/K is a rank-two hyperbolic quadratic space, identified with W/U plus its dual by the section determined by C: membership in K^perp forces x in W and b|_U=C(x,-). The induced form of b-C(x,-) on W/U paired with x mod U computes the same quadratic value, since C(x,x)=0. This is an isomorphism of the quotient, with projection onto W/U.

In this quotient the original Lagrangian S(U,B)/K projects to zero. The rank-two incidence relation from Riemann's theorem identifies the sum of vertical plus p graph indicators with the sum of p+1 line-projection indicators. Pull back that literal relation to K^perp, with all functions zero outside K^perp. Thus

I(U,B) = sum of (p+1) indicators with projection dim d+1
         - sum of p indicators with projection dim d+2.

The projections really are the inverse images in W of the corresponding rank-two projection spaces. At K itself both sides incorporate the common p+1 count, and on other points the rank-two complete bipartite incidence proves equality, including in characteristic two. All coefficients are +1 or -1. Repeatedly apply it to the lowest remaining projection dimension until only r-1 and r remain. This is an integral generation argument, not division by p. It works at every prime and rank, and shows that lower-projection indicators can never repair a deficiency in the span of the top two layers.

The reduced generator bank has p^(r(r-1)/2) + ((p^r-1)/(p-1))*p^((r-1)(r-2)/2) columns, in place of the full sum over all subspaces. This need not be a basis.

## 2. New exact finite saturation checks

For a prime p the complex invariant dimension is D_r=1+(p^r-1)/(p-1)+(p-1)*GaussianBinomial(r,2). As proved in the peer source, the small indicator basis (zero, lines, and nonzero forms on two-planes) spans over Q. Every integer invariant has coefficients with denominator dividing p^(r-2): in a fixed nonzero a row, compare the means over two parallel slices in ann(a) of a nonzero plane coordinate. Each other plane gives equal means by independence of its two linear coordinates, and each slice has p^(r-2) entries. Read line coefficients at b=0, and the zero coefficient at (0,0). Thus saturation can fail only at p.

Let L be the integer invariant lattice, the intersection of its rational span with the ambient integer functions. It is primitive: reduction of L/pL injects into the ambient F_p vector space. If the literal indicator matrix has rank D_r mod p, its Z-span has no index divisible by p in L, and the preceding bound shows it has index one. So the following are proofs of integral saturation in the specified *finite* parameters, with no floating rank estimation.

I independently generated RREF subspaces and all alternating forms in the top two projection layers. For each subspace with row basis u_i, use all x=alpha*U and set the row at (x,b) to 1 exactly if (b(u_i))_i=alpha*B. Packed bitsets perform exact column elimination over F_2; two disjoint bitsets encode digits +/-1 in F_3 and add using truth tables. Rows are the p^(2r) named points, including nonisotropic points (which are zero in every column).

| p | r | full-projection cols | rank of graphs only | hyperplane-projection cols | cumulative mod p rank = D_r |
|---:|---:|---:|---:|---:|---:|
|2|2|2|2|3|5|
|2|3|8|7|14|15|
|2|4|64|32|120|51|
|2|5|1024|145|1984|187|
|2|6|32768|626|64512|715|
|3|4|729|236|1080|301|

In particular rank SIX at p=2 and rank FOUR at p=3 are fully saturated integrally, not just spanning over Q. The GF(2) graph-only deficiency sequence 3,8,19,42,89 agrees with 3*2^(r-1)-r-1 in this finite range. No all-rank formula is claimed for that deficiency; no all-rank mod-p rank conclusion follows from the integral elimination of lower projection layers.

Exact replay pseudocode:
```
for d in [r,r-1]:
  for U in RREF_subspaces(F_p^r,d):
    for B in alternating_matrices(F_p,d):
      col = zero(p^(2*r))
      for alpha in F_p^d:
        x = alpha*U
        for b in V_dual:
          if b*U^T == alpha*B: col[x,b] = 1
      insert_by_first_nonzero_pivot(col, mod=p)
```
The implementation computed all columns in the table, using compressed b-restriction masks (so no full d*r matrix was repeated per coordinate). Exact dimension from the orbit proof, not inferred from the rank census.

## 3. Archive lenses

[Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) motivate raising a single projection boundary rather than increasing all support dimensions simultaneously. [Shared-endpoint decomposition](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) motivates the literal common isotropic K used for every term, preserving the quotient relation. [Shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) suggests using hyperplane graphs to repair the graph-only mod-p rank. The next substantive question is the all-rank p-rank of those two projection layers (and exact Smith multiplicities of the small basis), not another census over C.
