# Transfer 844: a CRT root-count register recovers the complete mod-eight prime-factor histogram

Source [Opus S90bh](https://github.com/eliottcassidy2000/math/commit/05eb65066a9de767ebb104f7d3b94a879989e7be), odd prime Bott slots and quadratic residues. The corrected supplementary-law table for (−1/p),(2/p),(−2/p) is:
p≡1: (+,+,+); p≡3: (−,−,+); p≡5: (+,−,−); p≡7: (−,+,−).
In particular 2 is not a quadratic residue at p≡3 mod8. For arbitrary odd N, a Jacobi sign can cancel several local obstructions; even the existence of a global square root is too coarse.

## Four exact finite root counts
Let N=∏p^{e_p} be an odd positive integer. Define I_N=# solutions x²−x=0 mod N. Let R_a=# solutions x³−a x=0 mod N for a=−1,2,−2. For every odd p|N, the polynomial x(x²−a) has 1 or 3 roots mod p according as (a/p)=−1 or +1. All are simple: derivative at zero is −a≠0, and at a nonzero root it is 2a≠0. Hensel therefore lifts uniquely to p^{e_p}. Similarly x²−x has exactly two simple roots at every slot. CRT yields
I_N=2^ω(N), R_a=3^{s_a}, where s_a is the number of distinct prime factors for which a is a square.
The extra zero root in each slot is precisely the marked skip option, so no local obstruction can collapse the entire global count to zero.

Let ω=log₂ I_N, A=log₃ R_(−1), B=log₃ R_2,C=log₃ R_(−2). From the table, the numbers n_j of distinct prime factors in residue slots j mod8 are
n_1=(A+B+C−ω)/2,
n_3=C−n_1, n_5=A−n_1, n_7=B−n_1.
The equations are exact for every odd composite, including repeated prime factors (which contribute one distinct slot, not multiplicity). For example N=3·5·7·17=1785 gives I=16, R_(−1)=R_2=R_(−2)=9, and one prime in each odd slot. The table then recovers them without cancellation. This is a four-root-count *information* theorem; computing the counts efficiently without factoring is not asserted. It gives a concrete composite-modulus register, unlike mere analogies from prime equidistribution or Bott indexing. For the prime case its two independent characters are the usual supplementary laws; Dirichlet prime-number equidistribution is not needed in this proof.

The [Bernoulli denominator residue cone](https://github.com/eliottcassidy2000/each-problem/commit/9ed43368a32b2e6c586b977c02956532d0b26114) is a separate example where local conditions on every divisor, rather than an aggregate Jacobi read, matter. No new RH or factoring upper bound.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/041b6db5ee8d433a4820a9ade4abf46e51cfc153 — mac-mini-2026-07-08-S57: close-out session-log entry
- https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05 — opus-2026-03-09-S51d: HYP-282 obstruction space analysis, framework verified
- https://github.com/eliottcassidy2000/math/commit/486932e800b1cb1d3aefcab481c9e735c00ad0ab — opus-2026-03-22-S156: independence polynomial — linear at n=5, quadratic at n=6, susceptibility, Lee-Yang zeros, cycle counting bug noted
