# Prime-period Tribonacci trace congruences come from rotation orbits

Source: [March 14 S107h](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f). Its trace register does give 7,21,131 at exponents 3,5,8 respectively (the actual intermediate sequence is 3,1,3,7,11,21,39,71,131). There is an exact dynamical interpretation in addition to the real rounding law: L_k=tr(A^k) for A=[[1,1,1],[1,0,0],[0,1,0]]. Regard A as adjacency of a three-state directed graph. This trace counts labelled closed walks with a named time zero.

Let b_k count primitive rotation orbits of closed walks of length k. Each walk has uniquely a smallest period d|k, and its rotation orbit has d members. Therefore L_k=Σ_(d|k)d b_d and b_k=(1/k)Σ_(d|k)μ(k/d)L_d. For every prime p and a≥1 this gives the exact congruence L_(p^a)≡L_(p^(a−1)) mod p^a, since only the top new divisor adds primitive orbits. In particular L_p≡1 mod p for every prime p, because L_1=1. Also b₃=2,b₅=4,b₈=(131−11)/8=15. The orbit decomposition proves nonnegativity without a recursive sign argument.

The same sequence therefore has three useful but distinct readings: integral trace, scaled real rounding error (S106h), and a count of primitive circular words. The exact congruences belong to the third. They do not imply that H equal to the same numbers is possible or impossible; those values live in different graphs.

Roots S85 guarded word ranks, S106h conjugate phase, S107g independent 131 counts. Compare Shannon S295: in both settings an integral factor has a concrete combinatorial source, rather than following from a shared numerical cutoff.
