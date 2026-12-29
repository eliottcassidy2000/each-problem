# Rooted Hamilton Walsh degree five is the signed shore-triangle imbalance

Corpus reading pass 123, actual lines 31366–31834 (the pentagon/pentagram 32×32 board, Petersen two rails, exact ternary 7,21,63 ladder, dyadic Hamilton pairs, reciprocal Fermat clocks, and circle reset). The mathematical continuation of the four-site contact compiler and [Cauchy's Hamilton-start entropy](https://github.com/eliottcassidy2000/each-problem/commit/e47e2a2690464d67f3bb4572d978b92f35b7a8c2) is a *signed* K4-minus-edge tensor, not a numeric coincidence between 32 and 5.

## Theorem

For a regular tournament of odd order n≥7, let S be its skew sign matrix (Sij=+1 for i→j), v a marked root, and

    U_v(t) = 1/(n-1)! sum_{π starts at v} prod_{j=1}^{n-1}(1+t S_{π_j,π_{j+1}}).

Let c_+(v), c_-(v) count directed triangles entirely in its out- and in-neighborhoods. The exact first six coefficients are

    U_v(t)=1+t²+(n−5)/(2(n−2)) t⁴
            +32(c_+(v)−c_-(v))/(n−1)_5 t⁵+O(t⁶).

Here (x)_k is the falling factorial, and O(t⁶) is at t=0 only. Thus every positive degree below five is independent of the marked root and of the regular board. Degree five can vary already at n=7. Its mean over all roots is zero (also follows by reversing the whole unrooted path). At t=1, U_v is normalized Hamilton-start count, but this finite-degree statement alone gives no entropy limit at t=1 on the regular ensemble.

## Exact finite symbolic proof

For any rooted disjoint path forest F, use I(F) for the sum over injective labels with root fixed at v of the product of its edge signs, oriented along each path. In the polynomial expansion the first path block is rooted and all other nontrivial blocks have even lengths by reversal. The root block may have length 0, i.e. the root is isolated. If total selected edges is k, divide the unnormalized coefficient by (n−k−1)!; the remaining expression is

    sum_{a + sum l_i = k; l_i positive even, sorted} I(a; l_1,...,l_r)/prod_h m_h!,

where m_h is multiplicity of length h. Proof: permute the remaining path blocks and singleton blocks; order and labeling of the singletons cancel their factorial. Infeasible forests contribute zero by injectivity. It suffices for k=1,...,5 to use, with root length before semicolon,

    1: (1;)
    2: (2;), (0;2)
    3: (3;), (1;2)
    4: (4;), (2;2), (0;4), (0;2,2)/2
    5: (5;), (3;2), (1;4), (1;2,2)/2.

Expand each I(F) by partition lattice Möbius inversion, coefficient ∏_{B}(-1)^{|B|-1}(|B|-1)! for a partition. Its term is unrestricted homomorphism sum after identifying each block, with root block fixed. A loop means zero; a nonroot degree-one vertex means zero by S1=0. Orient each unordered edge increasingly, tracking the skew sign. Reduce an odd power of Sij to Sij, an even positive power to 1−1[i=j]. Merge indices for the delta term, again deleting loops and nonroot leaves. Isolated nonroot vertices contribute n. Canonicalize the remaining multigraph up to permutations fixing the root; an orientation-reversing automorphism forces cancellation. This is a finite symbolic expansion independent of n; the surviving ledger is below. H(E) denotes unrestricted sign product with root 0 fixed, all other indices summed; repeated edges are written twice.

    k=1: 0
    k=2: n²−3n+2
    k=3: 0
    k=4: n⁴/2−13n³/2+57n²/2−97n/2+26
          −4 H(01,01)+H(12,12)
    k=5: −H(01,02,03,12,13)−4 H(01,12,12).

For reproduction the exact enumeration algorithm is:

```text
for k = 1..5:
  ledger = empty rational map
  for (a; lengths) in the displayed forest list:
    w = 1/product factorial(multiplicities)
    form separate directed chains, vertices consecutively labeled, root=0
    for partition P of all vertices (restricted growth strings starting 0):
      E = quotient edges, wP = w*product((-1)^(size-1)*factorial(size-1))
      reject loops or nonroot degree-one vertices
      canonicalize under all permutations fixing root, recording skew sign
      if both signs realize the same minimum edge list: discard
      add signed wP to that list
  for (E,w) in ledger:
    split edge multiplicities into odd and positive-even
    keep one sign edge per odd multiplicity
    for every subset D of even edges:
      identify endpoints of D with union-find (factor (-1)^|D|)
      discard all other even edges
      reject sign loops and nonroot degree-one vertices
      remove isolated nonroots, recording n for each
      canonicalize remaining signed multigraph as above
      accumulate rational coefficient keyed by (isolated count, edge list)
```

For k=4 use H(01,01)=n−1 and H(12,12)=n(n−1): the result factors as (n−1)(n−3)(n−4)(n−5)/2. For k=5 the repeated-edge term is (n−1) times the zero row sum. The other is

    X_v = sum_a S_va [(S²)_va]².

Indeed summing b,c separately in the five-edge tensor gives the squared inner sum. Its distinct b,c contribution groups by unordered triples a,b,c, with weight 2 S_va S_vb S_vc times (+1 for transitive triple or −3 for cyclic triple). Repeated b=c gives (n−2) sum_a S_va=0. Balanced root signs make the sum of S_va S_vb S_vc over all triples zero, by the coefficient of z³ in (1−z²)^((n−1)/2). So X_v=−8 times the sum of sign products over cyclic triples outside v.

Write c_j for cyclic triples outside v with exactly j out-neighbors. The number of cyclic triangles containing each vertex in a regular tournament is m(m+1)/2 for m=(n−1)/2: the m out-neighbors have each outdegree m, with binom(m,2) edges internal and none going back to v. Therefore summing cyclic incidences over the two shores gives equal totals, and triangles using v contribute one site to each. This proves 3(c_3−c_0)+(c_2−c_1)=0. The sign-weighted sum c_3−c_2+c_1−c_0=4(c_3−c_0). Hence X_v=−32(c_+−c_-). This proves the stated coefficients.

## Finite checks and first witness

Exact subset DP on 20 seeded regular boards (generated by 200 directed-triangle flips of interval tournament) at each n=7,9,11 checked all six coefficients at every root: 3,240 integer comparisons. The DP starts at singleton v with polynomial 1; append i to any allowed subset path ending j and multiply by 1+tSji, retaining terms through degree five. The first explicit seven-site witness has S=

```json
[[0,1,-1,-1,-1,1,1],[-1,0,-1,1,1,1,-1],[1,1,0,-1,1,-1,-1],[1,-1,1,0,1,-1,-1],[1,-1,-1,-1,0,1,1],[-1,-1,1,1,-1,0,1],[-1,1,1,1,-1,-1,0]]
```

At root 0 c_0,c_1,c_2,c_3 = 0,5,2,1; unnormalized coefficients [720,0,720,0,144,32], so degree five=32/720=2/45, nonzero. The average over roots vanishes, so some other marked root must differ.

## Historical lenses and next problem

- [Triangular contact measurements and Moore transition](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-figurate-operations-and-moore-transition.md): keeps named cross coordinates before aggregation. Here a signed five-edge four-site tensor is the first new root observer.
- [Mixed triangle rook grid cycle rank](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/weil-crypto143-mixed-triangle-rook-grid-cycle-rank.md): replaces homogeneous triangles by a mixed tetrahedron boundary; our incidence equality is a different exact reduction from mixed to pure-shore triangles.
- [Triangle return chain contact four](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/triangle-return-chain-contact-four-and-interval-packs.md): a literal K4-minus-edge contact pattern occurs on a seam, as here in the five-edge rooted contraction (different graph meanings).
- [Peer entropy proof](https://github.com/eliottcassidy2000/each-problem/commit/e47e2a2690464d67f3bb4572d978b92f35b7a8c2): the unconditioned score mode is absent in the regular class, and now the next signed tetrahedron mode is explicit. Determine its joint fluctuations in random regular tournaments and control the higher-degree remainder at t=1. Neither conclusion follows from this expansion. No unrestricted Chan–Pak or Fermat-prime result follows from the corpus's numerical echoes.
