# Exact integral Smith law for cyclic alternating Hamilton-path telescopes

2027-01-01. Follows Parmenides' and Nemenyi's marked Hamilton-cycle repair. This is a proof in the formal boundary register, with a tournament consequence. It does not assert H2 vanishing.

Let n>=3, let b_s be formal consecutive triple boundary symbols on a cyclically marked Hamilton cycle, indices modulo n, and define A_s=sum_{j=0}^{n-3}(-1)^j b_{s+j}. In the actual tournament b_s=0 when the triple is cyclic.

## Theorem
The quotient of the free Z-module on b_s by/span(A_s) is zero for odd n. For even n=2m it is Z ⊕ Z/(m-1), where the torsion relation is (m-1)(e_even-e_odd). Imposing any collection of zero symbols gives:
* odd n: zero, independently of zeros;
* even n: unchanged if no zeros; Z/(m-1) if all zeros lie in exactly one parity; zero if both parities contain a zero.

Proof. Adjacent sums give A_s+A_{s+1}=b_s+(-1)^{n-3}b_{s-2}. Conversely the adjacent sums and any one A generate all A by recurrence. For odd n the step-two graph is a single odd cycle, giving b_s=-b_{s-2}, so its quotient is Z/2 with all symbols equal. The single A has odd length n-2 and kills this last generator. For even n the adjacent sums identify all even symbols and all odd symbols separately, with no other relations (each parity cycle has a spanning tree of differences). Each A has m-1 of each parity with opposite signs, hence the claimed presentation. Setting a symbol to zero sets its parity generator to zero. These are integral presentations, hence also describe every base change.

In particular the odd cyclic shift bank is unimodular even if NO consecutive triple is cyclic. For even n with one reset, the only possible obstruction in the formal register is the single cyclic factor of order m-1, not arbitrary residual torsion. Additional actual dependencies among TT boundaries may further quotient it; the formal law does not guarantee it survives in a physical board.

## Consequence
For an odd tournament, if every TT occurs consecutively on some Hamilton cycle then the full alternating HP telescope bank generates B1 integrally. No cyclic reset or DRT condition is required. In particular every regular tournament of odd n>=19 meets this condition using the same cut/Hamiltonian-connected argument used by the peers: after deleting the three vertices of a prescribed TT, any further deletion of at most three leaves a strong tournament. Indeed a directed cut X→Y after deleting t vertices of a regular parent forces |X|,|Y|>=n-2t by averaging the in/out degrees on the respective shores, so n<=3t, impossible at n>=19 and t<=6. Thus the remainder is 4-strong, and Thomassen's Hamiltonian-connected theorem (https://doi.org/10.1016/0095-8956(80)90061-1) closes the prescribed length-two path using distinct suitable endpoints in the remainder. There are at least (n-1)/2-2 candidates at each endpoint. This improves the earlier sufficient order 23 by removing the need for a fourth prescribed reset vertex.

Archive contexts: literal boundary lattice 731b1f75b71ae0d398f06a2d234db88d76788871; even skew congruence 1c0f842ac5a835c92433f759fbc59ee5eef2ba5e; pinned cuts c7c1c0433a7fa4cde659a00aede71553e4388e10.
