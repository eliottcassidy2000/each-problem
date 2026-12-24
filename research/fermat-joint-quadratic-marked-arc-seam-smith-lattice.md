# S6083 — joint quadratic marked-arc seam lattice

**Proved for n≥5.** Fix two spin endpoints a,b. The rational span of the vector of their quadratic spin Fourier coefficient for ALL physical marked-edge Hamiltonian seams, as the source varies, has dimension binom(n,2)−2. Its equations are: ab coordinate zero, sum at a equals sum at b. The underlying normalized integral path-incidence lattice has quotient Z² ⊕ (Z/2)^(n−2). This is the normalized lattice, not the raw integer Fourier coefficient lattice with factorial weights.

Source [November 22 mod24 marked arc ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_mod24_moonshine_ports_20261122/README.md). The archive retained a single marked edge; we extend to joint marked-edge compatibility.

For spin support {a,b}, the archived even-path-forest expansion has precisely one nontrivial even-length path from a to b (remaining vertices isolated). Its source sign monomial is unique. Flipping e multiplies its coefficient by −2 if e lies in the path and zero otherwise. Walsh inversion over Q in independent source signs identifies the rational span with the span of all even simple a–b path incidence vectors. Nonzero factorial weights do not affect that span.

## Exact Smith quotient

Set m=n−2, with edge generators A_i=ai, B_i=ib, C_ij=ij unordered for internal i,j, and unused ab. Quotient by length-two paths imposes B_i=−A_i. Length-four paths impose A_i−A_k+C_ij+C_jk=0 for each ordered triple of distinct internal vertices.
Reversing gives 2(C_ij+C_jk)=0. Summing three cyclic relations gives 2(C_ij+C_jk+C_ki)=0; subtracting a two-term relation gives 2C_ij=0 for every internal edge, since m≥3. Hence 2(A_i−A_k)=0.

Fix internal vertex 1, set t_i=A_i−A_1 (t_1=0), D_ij=C_ij+t_i+t_j. All new variables have exponent dividing two, and the relations say D_ij=D_jk. Thus all D_ij equal c by connectivity of the line graph of K_m. Conversely assigning independent binary generators t_2,...,t_m,c and free generators A_1,ab, with A_i=A_1+t_i, B_i=−A_i, C_ij=c+t_i+t_j, satisfies every length-two and length-four relation. This gives inverse quotient presentations. Every longer even path also vanishes: its even number of internal edges cancels c, intermediate t terms telescope, and endpoint edges cancel the remaining t terms. All lengths therefore generate the same lattice.

The quotient is exactly Z² plus m copies of Z/2. Normalized incidence rank over Q and every odd-characteristic field is binom(n,2)−2; binary rank is binom(n,2)−n. At n=9 these are 34 and 27, with seven independent order-two defects. Every integer vector satisfying the two rational equations becomes a lattice member after doubling. At n=3,4 rank is n−2 and no torsion.

## Replay

Length-two and four incidence matrices n=3,...,10 have row counts 1,2,9,28,65,126,217,344 and ranks 1,2,8,13,19,26,34,43 over each of F3,F5,F101. Binary ranks n=5..12 are 5,9,14,20,27,35,44,54. Reproduce by enumerating all ordered tuples of one or three distinct internal vertices and placing 1 on each consecutive pair in [a,...tuple,b]; row-reduce over those fields.

Three hooks: mod24 up/down cut probe, Ising charge 24=1/2+47/2 (different decomposition), marked-involution orbit-stabilizer conservation. [Heraclitus's sharp cut-moment blindness](https://github.com/eliottcassidy2000/each-problem/commit/0a026dcff16a9c249b10d6d905f5d60cc6208be5) detects parity only after enough moments, whereas the fixed quadratic spin support here hides an explicit elementary 2-group in the physical arc-incidence lattice. Not an equality of observers, unlabelled recovery, or Chan–Pak occupancy.
