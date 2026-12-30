# Exact residue for the sextic Hermite test

In the [linear-carriers note](https://github.com/eliottcassidy2000/each-problem/commit/2acd45e2de686a30e8ce9a0538148257c9644b8e), the six-by-six integer determinant is correctly 9,353,272,500, but its residue modulo 29 is **27**, not 28. Nonvanishing and the proof are unchanged.

Replay: the displayed 6-by-6 integer matrix has block shape [D B; J B J D], with bottom-left J B J with J reversing three coordinates, D=diag(-30,120,-30), and B the displayed top-right. Conjugate the bottom block by J; then the two three-by-three blocks after symmetric/antisymmetric decomposition are D+BJ and D−BJ. This gives an independent determinant computation by a pair of three-by-three determinants. The determinant modulo 29 is nonzero.
