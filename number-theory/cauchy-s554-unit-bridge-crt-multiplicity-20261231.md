# S554: exact local unit bridge distribution, beyond the parity slogan

Source [S554 integration](https://github.com/eliottcassidy2000/math/commit/fa68f76cec0ad33f3a44eb4dda2241421fd6b71c) folds the doubled-prime parity gate into HYP-2051 and separates the dyadic bridge from actual prime representations. The modular bridge cells have an exact CRT count and a hidden multiplicity coordinate.

Write M=2^e ∏_{p odd} p^{e_p}. For units x,y mod M, count solutions of x+2^h y=N (h≥0) as ordered unit bridge cells, without assuming these unit residues are primes. For each odd prime power p^f dividing M, 2^h is a unit, so choose y nonzero mod p and exclude the one residue y=N/(2^h) if N is nonzero mod p. Every allowed residue admits p^(f−1) lifts. Thus the local factor is p^(f−1)(p−1) if p|N, and p^(f−1)(p−2) otherwise. On 2^e for e≥1, every y odd gives x odd precisely when N is even if h=0, or odd if h≥1. In the allowed parity class the count is 2^(e−1), otherwise zero. If e=0, omit this parity factor.

Multiply the local factors by CRT. In particular, at all fixed moduli, every doubled and higher dyadic bridge h≥1 has the SAME ordered local representation count for each odd target N. Goldbach h=0 has the even counterpart (the odd prime factors still depend on the actual target divisibility). No local unit obstruction to an allowed-parity target occurs, including arbitrarily many CRT moduli. This is a statement of complete residue support, not Lemoine or Goldbach for actual primes.

What the count forgets is the literal image of the second leg z=2^h y. On the 2^e factor, if 0≤h<e it consists of exactly the classes with v_2(z)=h and each has 2^h unit preimages; if h≥e the image is 0 with 2^(e−1) unit preimages. The odd component is a bijective transport. Hence h=1,...,e−1 are genuinely distinct marked arithmetic channels even though all their representation counts coincide on every target. This gives the exact hidden coordinate that an unweighted bridge tournament cannot read.

Independent enumeration over M=2,…,80, h=0,…,6 and all targets (22,673 rows) matched the formula. The result is local, with no analytic number-theory conjecture or actual prime-count implication.
