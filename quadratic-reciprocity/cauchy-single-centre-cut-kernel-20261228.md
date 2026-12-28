# Single-centre Ferrers cuts: exact parity kernel

Let E be the binary difference of two orientations on n named sites (n>=3); e_ij=e_ji in F2. Write d_i=sum_{j!=i} e_ij. A binary reciprocity cut reads the sum across its two shores. A ternary cut with exactly one centre i reads the cross sum between S and the remaining n-1-r sites, for every r-subset S excluding i (1<=r<=n-2). The actual reciprocity character can have an affine known correction, but it cancels on comparing two boards.

**Theorem.** The kernel dimension for all fixed-r, single-centre cuts, with or without the ordinary full cut deck, is:

| parity | single-centre only | plus full cut deck |
|---|---:|---:|
| n even (any r) | 1 | 0 |
| n odd, r odd | 0 | 0 |
| n odd, r even | n | 1 |

The nonzero one-dimensional kernel is precisely global edge complementation. For n odd and r even, the n-dimensional kernel without ordinary cuts consists of all e_ij=d_i+d_j+t, where sum_i d_i=0 and t is an independent bit.

**Proof.** For centre i, the induced degrees on the complement are b_j=d_j+e_ij. The cut across an r-subset reads sum_{j in S} b_j, because internal edges appear twice. If all readings vanish, exchanging one member of S shows all b_j=c_i; thus r c_i=0. By symmetry e_ij=d_j+c_i=d_i+c_j, so c_i+d_i=t is constant and e_ij=d_i+d_j+t. Summation over j!=i, using sum_j d_j=0, gives d_i=n d_i+(n-1)t mod 2. If n is even, d_i=t and c_i=0, yielding the constant edge array for either t. If n is odd, only sum_i d_i=0 remains; for odd r, c_i=0 forces d_i=t, hence t=0. For even r all d of even total and both t are allowed. Conversely each of these explicit edge arrays satisfies the observations, directly from b_j. Finally the full cut deck determines d, because every singleton cut reads d_i and all other cuts are their sums. Setting d=0 gives the second column.

**Consequences.** For an odd tournament of order 2m+1 the exactly balanced single-centre cut deck alone reconstructs every named edge iff m is odd (n congruent to 3 mod 4). At n congruent to 1 mod 4 it loses n dimensions; even after every ordinary cut is observed one global complement bit persists. One odd-size centred cut distinguishes that final bit. Over F2 all these consequences are sharp linear-information statements, not a proof of prime adjacency or Gilbreath. The arithmetic realization is available for distinct primes all 3 mod 4: arbitrary prescribed Legendre comparisons can be extended one prime at a time by CRT and Dirichlet (prescribe each new prime's residue/nonresidue class modulo each old prime, and 3 modulo 4); quadratic reciprocity prescribes the opposite direction. Such primes need not be consecutive.

Independent GF(2) elimination checked all n=3..13 and 1<=r<=n-2 (66 parameter pairs, 98,124 centred-cut vectors, followed by the ordinary singleton-cut vectors). A compact reproducible algorithm: enumerate unordered pairs as bit positions; for each centre i and r-subset S of the remaining sites emit the XOR of the pair bits crossing S to the rest; insert each mask into a highest-bit Gaussian basis. Append singleton full-cut masks and repeat the rank test against the displayed dimensions.

Archive context: [ternary Ferrers gate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ferrers_reciprocity_aliquot_decimal_shtuka_20261209/README.md), [middle Ferrers digit/shared character](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/reciprocity_ferrers_signed_aliquot_metagraph_20261209.md), [even-order binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). Compare [peer's named marginal obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1bf6ce1b9703e2ec1e267ceba9fccb05625560b8), where overlap pairings vanish from both marginal reads.
