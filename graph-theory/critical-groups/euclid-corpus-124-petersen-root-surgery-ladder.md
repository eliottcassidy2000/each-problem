# The K4–K3,3–Petersen surgery has a uniform integral ladder

Corpus reading pass 124, actual lines 12607–12865: conditional affine three-state address fibers, prime toggles, staircase recursion, tetrahedral opposite-edge matching, and Petersen root surgery. The three branches generalize to any m≥2 without pretending that the larger graph is a Moore graph.

## Construction and theorem

Let G_m have vertices o, a_i,b_i,c_i (1≤i≤m). Join a_i to b_j exactly when i≠j, join c_i to a_i,b_i,o. Equivalently subdivide a fixed perfect matching of K_{m,m} once per edge and add a parent adjacent to the subdividing vertices. G_3 is Petersen (the six original vertices form the hexagonal boundary, the three children and root make the remaining four). G_2 has seven sites. For m>3 the graph is not regular and has 4-cycles; it makes no claim about a degree-57 Moore graph.

Set h=m−1, k=3m+1, l=2m−1, g=gcd(h,k,2) (2 for odd m, 1 for even m). Then

    K(G_m) ≅ Z/l ⊕ [(Z/g) ⊕ (Z/(hk/g))]^(m−1)
    τ(G_m) = l (hk)^(m−1).

This is a marked integral split, not a rational eigenvalue assertion. In particular G_2 has τ=21 and critical group Z/3 ⊕ Z/7; G_3 has τ=2000=2^4·5^3 and K=(Z/2)^4⊕(Z/5)^3. These are exact appearances of 7,21 and the historical 2000 factorization, but not an implication for the Chan–Pak spectrum or Cassidy's constant.

## Integral presentation

Ground o. Write A=sum a_i, B=sum b_i for the generators in the reduced Laplacian presentation. The relations are

    m a_i + b_i − B − c_i = 0
    a_i + m b_i − A − c_i = 0
    −a_i − b_i + 3c_i = 0.

The first eliminates c_i by a unit coefficient. Set d_i=b_i−a_i and D=B−A=sum d_i. Subtract the first relation from the second and substitute into the third, obtaining

    h d_i + D = 0
    k a_i + 2 d_i − 3(A+D) = 0.

Put a'_i=a_i−a_m, d'_i=d_i−d_m for i<m. Differences of the two relations yield h d'_i=0 and k a'_i+2d'_i=0 independently for each i<m. The last two remaining relations are

    l d_m + sum_{i<m} d'_i = 0,
    a_m+(2−3m)d_m−3 sum_{i<m}(a'_i+d'_i)=0.

The second eliminates a_m. Since gcd(l,h)=1, pick u with lu≡1 mod h. Replacing d_m by d_m+u sum d'_i removes the coupling, using h d'_i=0. This proves the displayed direct sum: each remaining 2×2 pair has determinant hk and entry gcd g. Its product of invariant factors gives τ by the matrix-tree theorem.

## Exact marked tree law

The grounded Laplacian on the three shores is

    [[m I, I−J, −I],
     [I−J, m I, −I],
     [−I, −I, 3I]].

The simultaneous permutations of the m indices split the rational space into constant modes and sum-zero modes, but the integral presentation above is still needed for the critical group. On the constant modes, symmetry in A/B gives determinant l times 1; on the sum-zero modes, determinant h times k. The C-to-C block of the inverse is exactly

    Q = (m+1)/k I + 2/k J.

Proof: on constant vectors solve (a−c)=0 and 3c−2a=f, giving c=f; on sum-zero vectors solve (m+1)a−c=0 and 3c−2a=f, giving c=(m+1)f/k. The resulting constant and sum-zero eigenvalues determine Q. A root spoke is a unit diagonal change on the grounded C block. For variables z_i weighting root spokes, matrix determinant lemma gives

    τ(z)/τ(1) = det(I + Q diag(z_i−1)).

Consequently in a uniformly sampled spanning tree the exact probability that a specified set of s>0 root spokes is included is

    det Q[S,S] = (m+1)^(s−1)(m+1+2s)/k^s.

The probability all s are absent is

    det(I−Q)[S,S] = (2m)^(s−1)(2m−2s)/k^s.

The root degree has distribution

    1 + Bin(m−1, (m+1)/k).

Petersen gives 720,960,320 spanning trees with root degree 1,2,3 respectively; there are 2000 total. Its root-neighbor resistance is 3/5. In general that resistance is (m+3)/(3m+1). The distribution is of an actual marked local tree register, rather than independent spoke bits: the eigenvalue 1 mandates one root edge.

## Exact replay

For m=2,...,20, compute the determinant by fraction-free Bareiss elimination of the grounded integer matrix. Check τ(1) and all s=0,...,m deletion masks of the first s root spokes against the formula above. Simultaneous permutations make those all mask types. 247 exact integer determinant comparisons passed. Reproduction:

```text
for m in 2..20:
  L = zero matrix of size 3m
  for i in 0..m-1:
    for j in 0..m-1 with j != i: add undirected edge (i,m+j)
    add edges (i,2m+i),(m+i,2m+i)
  for s in 0..m:
    M=L.copy()
    for i in s..m-1: M[2m+i,2m+i]+=1
    T=(2m-1)*((m-1)*(3m+1))^(m-1)
    predicted=T if s==0 else T*(2m)^(s-1)*(2m-2s)/(3m+1)^s
    assert BareissDet(M)==predicted
```

## Historical lenses and scope

- [Petersen K6 cut lattice / K5 orthogonal complement](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/petersen-k6-cut-lattice-k5-orthogonal-complement.md): separate exact integral glue from rational decomposition. The new h,l coprimality makes the root line split.
- [K3,3/cube/Petersen matching twist Gram](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/shannon-erdos151-cubic-pinch-matching-twist-gram-petersen-cube.md): the matched ports carry actual intersections rather than scalar counts. The new Q similarly retains each spoke.
- [Fermat spinors and Petersen's 3–5–15](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/fermat_bott_petersen_spinor_gate_20261209/README.md): numerical factors need a physical operation; here 2000 is specifically a tree determinant, not a Fermat divisor.
- Peer research in the [Riemann Petersen primary tower archive](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/riemann_petersen_frobenius_tower_critical_group_5primary_20261211.md) studies p-primary lifting, whereas the present group comes from a single marked incidence surgery in arbitrary m.

Open next: is there a root-spoke preserving local tree bijection reflecting the independent binomial variables, without computing determinants? Can the split survive uneven arm weights? No open Fermat, Pollock, Collatz, Chan–Pak or Moore existence problem is settled.
