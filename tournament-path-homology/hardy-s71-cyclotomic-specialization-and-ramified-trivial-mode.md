# S71 — Galois uniformity is by conductor, not all eigenvalues

Source [Opus S71](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c); also repairs the earlier S70 uniform-Betti assertion. Use the finite distinct-vertex complex. Write R=Z[z]/(z^n−1). Forbidden-face constraints are independent of the starting vertex: deleting first or last cannot create a forbidden face; internal deletion retains first vertex. Choose an integer basis of the kernel of the single rooted forbidden block (a free abelian lattice). Translating gives Ω_j over Z free over R, with an R-linear boundary D_j(z). Do not infer freeness of homology.

Over characteristic zero, specialization at any primitive d-th root, d|n, has the same ranks over Q(ζ_d), because field automorphisms send each minor to its conjugate. Thus B_j is constant on roots of each exact order d, with multiplicity φ(d) in the total dimension. In particular prime order p has exactly the trivial bank and one nontrivial bank; no QR versus QNR split in rational homology, irrespective of the adjacency spectrum. Both banks have Euler characteristic Σ(-1)^j r_j where r_j are the rooted Ω ranks. Consequently χ(total)=nχ(rooted); the trivial bank and nontrivial bank may have different Betti profiles even when Euler characteristics coincide. Connected finite distinct complexes cannot be acyclic over Q if n>1 and the action is free on vertices.

## Ramified comparison
Let d=p^a>1 divide n. Each polynomial minor of D_j vanishing at ζ_d is divisible over Z[z] by Φ_d(z). Since Φ_(p^a)(1)=p, its value at 1 vanishes mod p. Therefore
rank_Fp D_j(1) ≤ rank_Q(ζ_d) D_j(ζ_d).
The reduced *integral lattice* trivial-mode homology at z=1 mod p has β_j at least the rational β_j in every prime-power conductor d|n, by subtracting adjacent ranks from the same r_j. This works simultaneously for all p-power divisors even if p ramifies the group algebra; it does not use an averaging projection. For general d not a prime power Φ_d(1)=1, so the argument provides no corresponding prime. This is a lower bound on the homology of the specialized lattice complex, not automatically on actual modular path homology: the forbidden-map kernel can grow on reduction. The distinction is essential at degrees having torsion in the forbidden cokernel. It is exact for a degree range where the three relevant rooted forbidden maps have unit Smith factors, by base change.

## Finite replay, separately in split finite fields
Root all allowed distinct paths at zero; internal forbidden rows retain root, and each first-face column receives z^old_second. Rank the full raw deletion matrix R_j and forbidden submatrix J_j; B_j=A_j−R_j−R_(j+1)+J_(j+1). The following rows are mode profiles for every skew connection set at 5,7,9, grouped with multiplicity. These particular finite fields are illustrations, not the characteristic-zero proof.
[
  {
    "n": 5,
    "p": 31,
    "z": 2,
    "rows": [
      [
        "[[1,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]]",
        4
      ]
    ]
  },
  {
    "n": 7,
    "p": 29,
    "z": 7,
    "rows": [
      [
        "[[1,1,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0]]",
        6
      ],
      [
        "[[1,0,0,0,0,0,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0],[0,0,0,0,1,0,0]]",
        2
      ]
    ]
  },
  {
    "n": 9,
    "p": 19,
    "z": 4,
    "rows": [
      [
        "[[1,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]",
        6
      ],
      [
        "[[1,0,0,0,0,2,0,0,0],[0,0,0,0,0,1,0,0,0],[0,0,0,0,0,1,0,0,0],[0,0,0,0,0,1,0,0,0],[0,0,0,0,0,1,0,0,0],[0,0,0,0,0,1,0,0,0],[0,0,0,0,0,1,0,0,0],[0,0,0,0,0,1,0,0,0],[0,0,0,0,0,1,0,0,0]]",
        6
      ],
      [
        "[[1,1,0,0,0,1,1,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]",
        4
      ]
    ]
  }
]

At 5 the trivial mode has H0 and H1 while all four nontrivial modes are zero, so equality of every mode cannot hold. At 7 six interval-oriented sets have the same structure; the two Paley sets have a trivial H0 and six nontrivial H4 modes. The conductor theorem explains equality of nontrivial characteristic-zero modes, not that Paley's entire H4 pattern persists at larger orders.

Peer perspective: [Euler's centered subgroup cycle-pack peel](https://github.com/eliottcassidy2000/each-problem/commit/d5f1bd7ad82c12b0f93d086c6067c264140ecc66) similarly retains a subgroup closing label before averaging; the two constructions count different objects. [Cauchy's integral endpoint pivot](https://github.com/eliottcassidy2000/each-problem/commit/9acaba10897580f7349468e420d7271fd698adb8) identifies precisely where lattice base change can be safe. The remaining test is a named ramification bound on the actual modular Ω4 and higher defects.
