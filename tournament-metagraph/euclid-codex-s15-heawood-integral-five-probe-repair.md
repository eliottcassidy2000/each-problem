# Codex July15 S15 backfill: Heawood integer saturation and sharp five-read repair

Archive pass 136, final index 3787. Source [THM-850 §7.2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-850-chi7-face-charge-cyclotomic-law.md). Its 21-label flood carrier has seven point stars, six independent Fano line sums, and eight alternating Heawood hexagons, invertible over Q with determinant -100842. The integer lattice is not saturated. We identify its full cokernel and close the exact coordinate-repair tariff over every field.

## 1. The full arithmetic obstruction

Write E=Z^21 indexed by unordered pairs ab of 1,...,7, and identify ab with the Fano flag (p,L)=(a xor b,{a,b,a xor b}). Let B be the oriented vertex-edge incidence of the Heawood graph (points positive, lines negative). The integral cycle lattice Z=ker B and cut lattice C=im B^T are orthogonal. The eight hexagon rows at triples
125,126,127,134,135,136,137,146
are an integral basis for Z, not just rational: their minor on columns 12,13,14,15,16,24,25,26 is 1 (exact Bareiss replay); any integral cycle lies in their rational row span and that unimodular restriction forces integer coefficients.

All seven original point-star rows S and all seven Fano line sums F generate C, because flag row sums satisfy R_v=sum_{L contains v} F_L-S_v. If one line L0 is omitted, the remaining lattice C' has index two in C: sum_v S_v=2 sum_L F_L gives 2F_L0, and F_L0 is not in C', as detected by the mod-2 vector of the three original K7 edges in L0. Its evaluation against every retained star and line is even, against F_L0 odd. Hence E/(C'+Z) has an exact sequence
0 -> Z/2 -> E/(C'+Z) -> E/(C+Z) -> 0.

Because B maps E onto the vertex zero-sum lattice for any connected graph, E/(C+Z) is the usual critical group (cokernel of the Laplacian on that zero-sum lattice). The Heawood point-line incidence matrix N has NN^T=2I+J, degrees 3, Laplacian [[3I,-N],[-N^T,3I]], nonzero eigenvalues 6 and 3±sqrt(2) each sixfold. Matrix-tree determinant 6*7^6/14=3*7^5. Mod 7, eliminating the invertible 3I leaves 7I-J up to an invertible scalar: rank one, so full Laplacian nullity six. Therefore the critical group has 7-primary rank five and order 3*7^5, giving Z/3 x (Z/7)^5. The extension splits by primary decomposition (odd quotient). The recovery row lattice's saturation quotient is exactly
```
Z/6 x (Z/7)^5
  ~= (Z/7)^4 x Z/42.
Smith: sixteen 1s, four 7s, one 42.
```
In particular the rational eight-cycle repair still leaves mod-2 and mod-3 corank one, and mod-7 corank five. The exact determinant is -100842 and ranks 20,20,16 at 2,3,7; every other characteristic is full by the determinant.

## 2. Exact sharp physical coordinate repair

Add reads of selected original edge coordinates ab. At least five are necessary by the mod-7 corank. For any five selected edges the following tests are necessary and sufficient for *integral saturation*, not just rational recovery:
- at least one belongs to the omitted Fano line L0;
- the six rows consisting of the all-ones vector in F7^7 and the five vectors ell_ab=2 e_(a xor b)-e_a-e_b have rank six over F7.

Proof: the mod-2 nullspace is exactly the indicator of the three original edges of L0, since its dimension is one and the alternating cycle rows pair to zero with a line. The mod-3 nullspace is exactly the all-ones vector, destroyed by any selected coordinate (star degree6, line degree3, cycle alternating). In mod7 the extra index-two difference between C and C' disappears. The joint kernel of cut and cycle rows is the set of gradient flows of harmonic vertex potentials. Eliminating the line potentials from the Laplacian gives the point potential f with sum f=0. The line potential on L equals (sum_{a in L} f_a)/3. Thus the flow on original edge ab is ell_ab dot f /3, up to the fixed sign. Point potentials modulo constants form a five-dimensional space (the constant is in the sum-zero hyperplane mod7). The five reads distinguish this space exactly when the rank test holds. There are no other possible bad primes, as the original determinant has factors 2,3,7. The enlarged row lattice is full if it is full mod each of those primes (a proper finite index would have a prime divisor).

For omitted line L0=356, all 20,349 five-edge subsets were checked using the full nullspace rank tests and independently the seven-coordinate ell test. Exactly 16,800 pass mod7; every one passes mod3, and 9,840 also pass mod2, hence saturate integrally. Breakdown by number of selected L0 edges:
```
                      0       1      2     3
all banks           8568    9180   2448   153
mod7 sufficient     6960    7680   2160     0
all-prime repair       0    7680   2160     0
```
One optimal bank {12,13,14,15,35}. The three edges on a single Fano line have ell vectors summing to zero, explaining the zero in the last row. Any other omitted line has identical statistics by transitivity of GL(3,2) on the Fano lines and preservation of the full cycle space.

Replay the census without a 21×21 rational inverse: enumerate a<b from 1,...,7; for each five-element subset initialize the 6×7 matrix with one constant row then five ell rows; Gaussian elimination modulo7 gives the rank; if 6 and at least one selected pair lies entirely in {3,5,6}, count it. Independently use the original rows (seven stars; lines 123,145,167,246,257,347; cycle triples above), compute their nullspace mod each of 2,3,7, and restrict each nullspace basis to the selected coordinates; rank equals nullity iff the five probes repair it. Both give the table.

## 3. Why this matters

The eight Heawood cycle reads repair rational marginal blindness, but the remaining saturation quotient is a named prime ledger. This differs from the ordinary Fano quotient: the index-two component depends on WHICH line was omitted, the 7-primary part is a full harmonic-potential space, the 3-part is one uniform mode. S12's cubic sparse observation law and S15's own Radon rank distinguish invisible joint modes from impossible recovery; the archive S17 Farey contact ledger also shows why equality strata cannot be discarded. Peer S6077's repeated Niemeier glue and S164's diagonal p-adic receiver have similar local rank-versus-global realization distinctions, but the present quotient is a literal integer cycle/cut lattice. The user-requested Fano-to-tournament dictionary now has a sharp actual five-coordinate read budget. These proofs do not certify flood-body metric closure or global lonely runner, nor do they imply absolute shtuka.
