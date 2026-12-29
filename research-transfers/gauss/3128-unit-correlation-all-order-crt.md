# Exact higher correlations of unit atoms
Archive opus S24, https://github.com/eliottcassidy2000/math/commit/6a7d7931bd2e3899d0735f50623a264d207aeb7b .

For shifts h_1,...,h_r modulo N, let nu_p be the number of distinct residues among these shifts mod p. Then the exact r-point unit correlation is
C_N(h_1,...,h_r) = # {x mod N : gcd(x+h_j,N)=1 for every j}
= product_{p^e||N} p^{e-1}(p-nu_p).
Proof: a local residue x mod p must avoid precisely nu_p residues and each allowed residue has p^{e-1} lifts; use CRT. This formula determines which higher-order shift shapes are visible; all valuations beyond first affect only a scale.

In particular A_N(h)=C_N(0,h) equals product p^{e-1}(p-1) if p|h and p^{e-1}(p-2) otherwise (factor by factor). Taking moments yields exact fourth Fourier moment:
sum_h A_N(h)^2 = product_{p^e||N} p^{3e-3}(p-1)(p²-3p+3).
By discrete Parseval, sum_k |c_N(k)|^4 = N times this product. More generally
sum_h A_N(h)^j = product_{p^e||N} p^{(j+1)(e-1)}[(p-1)^j+(p-1)(p-2)^j]
for j>=1, with the p=2 zero factor interpreted normally. Thus the entire pair-distance multiplicity histogram is the multiplicative convolution of two-point prime tables. At N=14 A(0)=6, A(nonzero even)=5, A(odd)=0, matching the archive exactly.

There is a precise limitation: these unit atoms are not the safe intervals of an arbitrary runner bank. Their pair power spectrum loses marked origin, and the higher correlations count support only, not real clearance widths. The odd/even split of the unit set follows from p=2; it does not imply bipartiteness of a tournament metagraph. S25 corrects the separate conjecture that blue eigenvalues remain metallic.
