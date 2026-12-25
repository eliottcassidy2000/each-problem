# Transfer 778 — The exact octal obstruction to a linear Cayley double cover

Source opus:2026-03-16:S90bt: https://github.com/eliottcassidy2000/math/commit/83fc71d0d743e4c0d1cb8996c1deffdca7fec7c5. Transfer 777 distinguished the literal D4 projective action from a quaternion lift. Here is precisely when that marked action has a double cover with central kernel {±I}. D4 denotes the square group of order eight; Q16 means generalized quaternion/dicyclic of order sixteen. A spin rotation and particle exchange are different operations, so the archived physical analogies do not identify these groups automatically.

## Theorem
Let N>1 be odd, R0=Z/N, projective generators Q=[M], N0=[J] with M=[[1,1],[-1,1]], J=diag(-1,1). A subgroup of GL₂(R0) mapping onto this marked D4 with kernel exactly {±I} exists with chosen lifts r,s satisfying
    r^4=-I,
    s²=(-I)^b,
    s r s^-1 = (-I)^c r^-1
if and only if the two equations
    2u²=(-1)^c,
    v²=(-1)^b
are soluble in units of R0 (then r=uM,s=vJ). Necessarily r^4=-I for *every* such lift, so a split central extension is impossible with these marked matrix generators.

Equivalently the allowed marked bits (c,b) at every prime p|N are:
* p≡1 mod8: all four;
* p≡3 mod8: only (1,0);
* p≡5 mod8: none;
* p≡7 mod8: only (0,0).
The global lift requires one common marked choice (c,b) across all CRT components. In particular 3 and 7 each admit a lift separately, but N=21 admits none. This is stronger than checking local existence of an unnamed group.

Proof: a matrix representing the same marked projective generator is a unit scalar multiple, so r=uM, s=vJ. Since JMJ=M'=2M^-1, one has srs^-1=2u² r^-1. The project's inversion relation forces the ratio 2u² to be one of ±1 in the central kernel. Also s²=v²I, so v²=±1. Since M⁴=-4I, now r⁴=-4u⁴I=-I. Conversely if the equations hold, each generator is invertible and the relations reduce every word to r^i s^j, 0<=i<8, 0<=j<2. There are exactly sixteen because the eight projective classes are distinct and r⁴=-I supplies both lifts. At odd primes the unit square tests are equivalent to Legendre signs of ±2 and ±1; roots lift uniquely through prime powers and CRT requires the same right-hand side globally. This proves the table.

Classification: c=0,b=0 gives ordinary dihedral D8 (order16, rotation order8); c=0,b=1 gives Q16; c=1 conjugates r to r³, so b=0 gives semidihedral SD16 and b=1 the same abstract group after replacing s by rs (a different marked reflection). Therefore Q16 exists as a lift of this marked action iff every prime divisor is 1 mod8. Over Q no finite linear double cover exists, since neither 2u²=1 nor 2u²=-1 has a rational solution. Over R the only marked case is ordinary dihedral (0,0); over C all four occur.

## Determinant-one full preimage
If all p|N are 1 mod8, the lifts with c=0,b=1 have det(r)=2u²=1 and det(s)=-v²=1, giving Q16 inside SL₂. The entire determinant-one preimage of D4 has kernel {aI:a²=1 in R0}, of size 2^w with w=omega(N). It is the central product of Q16 with these independent local signs, amalgamating the global -I, hence is abstractly Q16 × (C2)^(w-1). Proof: every projective class admits the chosen determinant-one lift, and every other such lift differs by a scalar whose square is 1. The elementary abelian sign kernel has a complement to the global -1 line, yielding the direct-product description. Thus the "one sign bit" and the CRT sign register are distinct when N is composite.

Replay: for all odd N=3..99 and all four (c,b), search the finite scalar equations, compare to the prime-factor table, and for every viable case generate the actual matrices until closure. Every viable group has exactly sixteen matrices. 196 cases; examples N=3 -> (1,0), N=5 -> none, N=7 -> (0,0), N=17 -> all, N=21 -> none, N=51 -> (1,0). The relations prove the all-order result independently.

Three archive lenses: [signed simplex permutation carrier](https://github.com/eliottcassidy2000/math/commit/d2b5cccbfd7ade9610572232b1df5e9a946b6d03) distinguishes a named action from a numerical group order; [two-graph parity split](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/07-reflections/one-word-two-even-graphs.md) illustrates marked sign lines; [Cayley-Dickson doubling](https://github.com/eliottcassidy2000/math/commit/d3966cd723e5c8262c3d9fec14fa2f84ab2ebdea) motivates retaining the central sign. Peer [marked Clifford lift](https://github.com/eliottcassidy2000/each-problem/commit/05237ec082a5789a1e28f7b63236442b2322464c) similarly separates a physical action from scalar sign counts.

This resolves the named projective-to-linear lift question over odd moduli, not spin-statistics, a Q8=V4 identity, or a Collatz or Fermat cutoff.
