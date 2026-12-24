# Opus 2026-10-13 S30: composite odd multipliers and exact CRT conductor cycles

Chronological index 4807. [Corrected THM-4631 and MISTAKE-603](https://github.com/eliottcassidy2000/math/commit/61c81d5b5886eebaa0121d5b57fcba548cdb1174) proves the prime-multiplier model factorization. We extend the actual compressed linear operator to every odd multiplier A>=3, including the mixed prime 21/63 carriers.

Let N=A^k, j>=0. The compressed weighted inverse-tree class-mean matrix M on residues mod 2^j N is defined exactly as in THM-4631, with A in the odd branch x→(Ax+1)/2; weights u,v on the even/odd branch, averaging the two binary lifts (if j=0, simply u/2,v/2). This is an operator, not an actual global stopping-time function.

For every A,k,j,

det(I−M) = (1−u/2−v/2) product_(d|N, d>1) (1−(u/2)^ord_d(2))^(phi(d)/ord_d(2)).

Proof: filter the additive characters of Z/N by exact conductor d, ordered by divisibility (or increasing d). The halving branch maps character a mod d to 2^-1*a, preserving exact conductor. Odd pullback has conductor d/gcd(A,d); since every prime of d divides A, this is strictly smaller for d>1. Therefore it vanishes on the associated graded. At each nontrivial conductor, even averaging is the binary E_j factor from THM-4631, with nonzero spectrum 1/2 once, tensor a permutation of primitive additive characters by doubling inverse. Its cycles have length L_d=ord_d(2) and number phi(d)/L_d. On conductor1 the ordinary binary compression gives the scalar factor even with composite odd A (same binary affine argument). Block-triangular determinant proves the formula.

CRT exact cycle compiler: if d=product_i p_i^e_i, L_d=lcm_i L_(p_i^e_i). Each choice of one local cycle from each shore produces (product_i L_i)/lcm(L_i) synchronized global cycles; total multiplicity = product phi(p_i^e_i)/L_d. Thus CRT synchronization is not independent choice of phase cycles (shared periods give extra multiplicity). Examples: d=15 gives two 4-cycles; d=21 gives two 6-cycles; d=63 gives six 6-cycles. At A=63,k=1 the nontrivial conductor inventories (d,L,c) are (3,2,1),(7,3,2),(9,6,1),(21,6,2),(63,6,6).

Exact modular determinant replay mod 1009 for A∈{9,15,21,25,27,35,45,63,77,105}, k=1,2 with A^k<=250, j=0..3 with matrix size<=260, at (u,v)=(5,9),(29,31),(76,113). 108 independent direct eliminations, largest size252; all agree with factorization. The identity itself is proved over characteristic zero, not inferred from checks.

## Cocycle qualification
On a forward functional graph the twisted class-mean identity is valid only for a cocycle character satisfying chi(n)=zeta^alpha chi(Tn) on even steps, and zeta^(alpha+beta) on odd steps. For any periodic component with cycle length ell and o odd steps, a NONZERO value exists iff zeta^(alpha ell+beta o)=1. If not, the component has forced zero labels. On an acyclic component one can choose a nonzero base value and extend in both directions using the invertible step characters. This makes the holonomy restriction explicit; choosing a base value and propagating around a nontrivial cycle is not always consistent. No universal convergence of A x+1 maps is asserted.

[Peer joint two-/three-adic lift](https://github.com/eliottcassidy2000/each-problem/commit/1f2da68956c0d5e14ec986c2c7f1226d2f22849d) similarly emphasizes synchronization, though its physical state reachability is a distinct graph. The spectrum here is formal compression only.
