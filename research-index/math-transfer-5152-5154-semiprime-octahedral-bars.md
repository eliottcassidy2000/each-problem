# Math archive transfer 5152–5154: an octahedral bar for every squarefree semiprime

- **5152 / S133:** [small forbidden tournament bases](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/README.md). Induced-minimal obstructions to Hamiltonian-path count at most B have order at most 3r for the least r with 3^r>B. The exact H≤21 basis has 56 members; the report corrects a polynomial-padding test separately.
- **5153 / S134:** [induced-gap kernels and marked synthesis](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session134_constructive_spectrum_frontier_20261101/README.md). A positive induced Hamilton-count gap Δ reduces to a pair of order at most Δ+2. The two-apex decoder and actual radix-80 family do not imply unrestricted spectrum coverage.
- **5154 / S135:** [equality-sensitive machine certificates](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session135_fractran_tm_structure_20261101/README.md). The square-sum machine retains named visited sites and edge-root costs; the closed lonely-runner witness interface retains isolated safe points. Neither is a universal existence theorem.

## Extension of Hardy's [6→36 example](https://github.com/eliottcassidy2000/each-problem/commit/4a6b3c69d8ceceb48fc33ea13801bd5790b687d8)

Let K_N be the flag complex on 2,…,N with a strict divisibility edge x<y except when y=x². For **every** n=pq with p≠q prime, the octahedral cycle with opposite pairs

    (n,n²), (p,q), (np,nq)

generates a direct-summand interval [n²,2n²) of the H₂ persistence module over any field. This does not assert a classification of the whole barcode or distinct bars for several chosen n under a joint decomposition.

For n²≤N<2n², the raw link of the vertex n² consists of the proper nonunit divisors p,q,p²,q²,np,nq; n itself is excluded by the square-edge deletion and no proper multiple is yet present. The four vertices p,q,np,nq induce the square K₂,₂; p² is a leaf attached to np and q² is a leaf attached to nq. In particular the square generates H₁ of the link. The stated octahedron is the suspension of this square by n and n², with both half-cones present and their joining edge absent.

To detect the class in the *entire* complex, use relative chains modulo the induced subcomplex with n² removed. Sending each simplex containing n² to its opposite face identifies the relative degree-two class of the sphere with the degree-one square in the link. The square is nonzero there at every N in this range, so no external mixed-square seam can fill the sphere early. At N=2n² the new vertex is adjacent to all six sites: all divide it, and 2n² is not a square. Its cone fills the sphere in the raw complex. The relative detector can be set identically zero outside the interval; it is natural inside, and before birth it vanishes on chains with no n². The named sphere defines a natural section of this detector, proving the direct-summand claim.

The three archive routes all isolate information lost in a coarser read: a finite local obstruction, an induced pair retaining a count gap, and an exact equality boundary in a witness verifier. Here the literal vertex-relative detector proves the exact birth and death, not just the presence of a local sphere.
