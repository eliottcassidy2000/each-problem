# Critical period, Frobenius degree and the XOR derivative

Conversation passage 71 observes that the critical orbit polynomials of z²+c are linearized trace polynomials modulo two, with exact-period counts 27 and 63. We refine the count to the complete factorization degree pattern, including a literal two-to-one map from primitive binary/Frobenius words. This is an elementary finite-field derivation; no new complex-dynamical landing or irreducibility-over-Q theorem is claimed.

Write P_n(c)=f_c^n(0), n>=1, and G_n=prod_(d|n) P_d^(μ(n/d)), the monic polynomial of critical parameters of exact period n. P_n is monic and reduces modulo 2 to

    T_n(c)=c+c²+...+c^(2^(n−1)).

Since its derivative in characteristic 2 is 1, every P_n has odd discriminant and simple roots in characteristic zero and characteristic two. A critical root has exact period dividing n, and appears once in the corresponding P_n, so G_n is a monic integer polynomial by recursive monic division. The factorizations survive reduction.

## The literal two-sheet difference dictionary

Over the algebraic closure of F2,

    T_n(u²+u)=u^(2^n)+u.

It follows that the first n for which T_n(c)=0, with c=u²+u, is exactly the Frobenius degree of u over F2. Conversely c has two preimages u and u+1, of the same Frobenius degree. Consequently

    G_n(X²+X) mod 2
      = product of all monic irreducible polynomials of degree n over F2.

Both sides are monic and squarefree (composition derivative is 1 on characteristic-two roots). In a normal basis the Frobenius map is cyclic bit shift and u²+u is exactly the cyclic adjacent XOR derivative. Thus primitive binary words of length n map two-to-one onto the exact-period critical parameter roots, with kernel complementary words. This is not a claimed correspondence between complex roots and actual integer Collatz orbits.

## Exact degree pattern of the reduced G_n

If c has Frobenius degree d, T_n(c)=0 requires d|n because T_n(c)²+T_n(c)=c^(2^n)+c. For d|n,

    T_n(c) = (n/d mod 2) Tr_(F_(2^d)/F2)(c).

Hence its exact critical period is d if its absolute field trace is zero, 2d if trace is one. The polynomial G_n mod2 therefore consists precisely of:
- all degree-n irreducibles whose root trace is zero;
- if n is even, all degree-(n/2) irreducibles whose root trace is one.

To count the two populations, define U_1(d) and U_0(d) as element counts of exact field degree d and trace one/zero. The full trace-one half of F_(2^d) is the union of trace-one subfields whose extension degree d/e is odd, so Möbius inversion on the odd divisors gives

    U_1(d)= Σ_(k|d, k odd) μ(k) 2^(d/k−1),
    U_0(d)= Σ_(k|d) μ(k) 2^(d/k) − U_1(d).

Factor counts in the two sectors are U_0(n)/n and U_1(n/2)/(n/2). For n=6 the reduced G_6 has four sextics and one cubic (degree27). For n=7 it has nine septics (degree63). For n=8 it has fourteen octics and two quartics (degree120). Over Z2 the distinct mod-two irreducibles lift uniquely to irreducible monic factors of the same degrees, by Hensel's lemma; every root is in an unramified extension of the corresponding degree. Thus this arithmetic Frobenius profile is exact, not a statement that the complex roots have new nontrivial collisions.

A primitive element u and u+1 lie in the same Frobenius orbit iff n is even and u^(2^(n/2))=u+1. This is precisely the smaller-degree, trace-one sector: if c's degree is n/2, its two preimages are interchanged by that middle Frobenius, since u cannot be fixed there. Equivalently in a normal basis the primitive angle word is complemented by a half rotation. This is the genuine extra partner mark lost by the XOR contraction.

## Replay

For every monic irreducible binary polynomial through degree12, compute u as its root class, form c=u²+u, and iterate z->z²+c from zero in the finite quotient field. All 747 irreducibles returned to zero for the first time at the field degree of u. The independent count of trace-zero and trace-one degree-d irreducibles for d=1..12 was:
(1,1),(0,1),(1,1),(1,2),(3,3),(4,5),(9,9),(14,16),(28,28),(48,51),(93,93),(165,170).
This checks the period dictionary, not a complex parameter enumeration.

## Archive lenses
- [Parity angle and Farey dictionary](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4714-collatz-parity-numbers-are-mandelbrot-external-angles-and-minkowski-farey-addresses.md): mark the cyclic word before projecting to a dynamical address.
- [Primitive necklace Euler product](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/a000568-connected-root-clusters-primitive-necklace-euler-product.md): distinguish actual primitive periods from repeated blocks.
- [Zsigmondy six and pooled phase](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/zsigmondy-six-primitive-power-and-marked-21-63-lift.md): local field period can survive a projection without preserving the carrier mark.

Next test: retain the characteristic-two factor mark while lifting actual complex critical parameters through odd primes, or compare this trace-partner involution with physical odd-cycle packing without equating their carriers. No Collatz, Fermat, Gilbreath, RH or Chan–Pak claim.
