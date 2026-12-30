# Fermat-prime symmetry yields a cubic point; the septic Fourier pair has a precise quadratic obstruction

2026-12-30. An input-side primitive-recursive YES criterion for homogeneous cubics from a rational linear symmetry; in particular a literal 3-to-5 transition. Does not prove that there are only five Fermat primes, nor arbitrary cubic rational solubility.

## 1. Eigenvalue descent

Let F be a nonzero homogeneous cubic over Q in n variables and A a supplied rational matrix such that F(Ax)=c F(x) for a rational c. Let lambda be an eigenvalue with lambda³ != c. If lambda is presented over a field K in a supplied tower of relative degrees 2 or 4 over Q, a nonzero eigenvector v is obtained by Gaussian elimination over K, and

    (lambda³-c) F(v)=0.

So [v] is a literal K-point of the cubic. Descend each relative quadratic stage by the conjugate chord (or the rational line if the chord is contained); each quartic stage uses the [reviewed quartic-cycle converter](https://github.com/eliottcassidy2000/proven-conjectures/commit/5fb55302c34ce523eeeec8b905ecc3f1885a920a) over that characteristic-zero field. This gives a rational projective point. In particular a single eigenvalue of degree one, two or four with the nonresonance condition suffices. The quadratic-tower branch needs only elementary chord descent and does not depend on the quartic theorem.

For clarity, at a quadratic step either the point is already defined over the smaller field (normalize one nonzero coordinate), or the two conjugates span a descended projective line. A cubic restricted to that line either vanishes identically or has the quadratic divisor of the two points and a rational residual linear divisor. Thus a finite rational point construction works even for singular cubics. The field-tower computations are bounded exact algebraic arithmetic.

If the original problem is affine and its projective closure is smooth, the [supplied-point affine converter](https://github.com/eliottcassidy2000/each-problem/commit/b40a148bd99315173774c1c07591908a6676dc40) converts the rational projective witness to the affine chart. Without that hypothesis or a separate affine chart compiler we assert only a projective point.

## 2. A finite constructible-clock recognition test

If a cyclotomic eigenvalue lambda of order m has phi(m) a power of two, K=Q(lambda) is a Galois 2-extension. Its subgroup chain of index two supplies the preceding quadratic descent. This can be recognized even without a supplied finite order of A: compute its characteristic polynomial, and test divisibility by Phi_m for 1<=m<=2n² and phi(m) a power of two. The bound is elementary, phi(m)²>=m/2: multiply p^(a-2)(p-1)² over the prime powers p^a; every odd prime factor contributes >=1, and the only factor below one is p^a=2, contributing 1/2. Thus any cyclotomic factor of a degree-n polynomial is in the finite range. Exclude lambda³=c by checking the degree-at-most-three polynomial on that factor (if Phi_m is irreducible, either all its roots satisfy the equation or none).

All tests are primitive recursive: finite m enumeration, cyclotomic polynomial computation by exact divisor product, bounded rational linear elimination, explicit cyclotomic Galois group (Z/m)^× and finite index-two subgroup search. Fixed field bases arise from invariant linear equations or orbit sums in the field basis. No unbounded search for an original rational point is needed.

For an invariant cubic (c=1), every such eigenvalue of order not dividing three gives a rational point. In particular:

**Fermat-prime consequence.** If a rational invariant cubic has a nontrivial eigenvalue of odd prime order p>=5 with p-1 a power of two, it has a constructive rational point. Such primes are precisely Fermat primes >=5 (if prime p=2^a+1 then a is a power of two, by factoring if its odd part exceeds one). This works on all four known Fermat orders 5,17,257,65537 and any additional such order if one exists. It has no implication about whether any more Fermat primes exist.

The excluded p=3 is necessary: the norm of a cyclic cubic field is a homogeneous cubic invariant under an order-three rational linear action with primitive cube-root eigenvalues, yet its only rational vector zero is 0. The eigenvalue resonance lambda³=1 is real, not a numerical cutoff. The first nonresonant odd Fermat order is 5. More generally the admissible constructible m have no repeated odd prime factor and all their odd prime factors are Fermat primes, by the totient formula; the actual nonresonance test still must be applied.

## 3. Cyclic trace forms and the *septic* obstruction over the quadratic character field

Let E/Q be cyclic prime degree p with automorphism sigma. On its rational vector space consider the cubic

    F(z)=Tr_(E/Q)(z² sigma(z)).

It is invariant under sigma, and its rational representation contains every p-th root of unity eigenvalue once: after base change to a splitting field, sigma permutes the p embedding coordinates cyclically. Therefore for a cyclic quintic field (indeed any cyclic Fermat-prime field p>=5), the eigenvalue theorem supplies a rational projective zero. This works for **every** such field and generator, not only Gaussian periods at one conductor. In particular the axial one-way tangent determinant obstruction can coexist with an independent uniform rational-point converter.

At p=7 there is a sharper carrier analysis. Set K=Q(zeta_7), disjoint from E by coprime degrees, and write L=EK (a field). Let V_j be the one-dimensional K-eigenspace of sigma with eigenvalue zeta_7^j in E tensor K=L. Each nonzero rational Galois orbit of characters determines a linear subspace over the chosen fixed cyclotomic subfield.

**Over the real cubic subfield K+=Q(zeta_7+zeta_7^-1)** the three pairs {j,-j}, j=1,2,3, define three 2-dimensional linear vector spaces (projective lines). The cubic vanishes identically on each: every degree-three monomial on two opposite characters has total exponent ±j or ±3j, never zero mod 7. Invariance forces its coefficient to vanish. These three conjugate lines are disjoint in the full trace-zero projective P5. Thus a real-cubic-base point is uniform for all cyclic septic fields, but a cubic extension does not belong to the quadratic/quartic descent budget.

**Over the quadratic character subfield K2=Q(sqrt(-7))**, the two nonzero character orbits are A={1,2,4} and B={3,5,6}. Their 3-dimensional vector spaces are defined over K2. Unlike the real cubic pairs, each has one and only one zero-sum degree-three multiset, namely the three distinct elements of that orbit (the list is checked directly modulo 7). For the one-way trace cubic the coefficient is NONZERO. For A choose nonzero v_j in the corresponding eigenlines in L. In the expansion of F(sum x_j v_j) the triple coefficient is

    2(zeta+zeta²+zeta⁴) Tr_(L/K)(v_1 v_2 v_4)
      =14(zeta+zeta²+zeta⁴) v_1 v_2 v_4.

The product is nonzero because L is a field, and lies in K because its sigma eigenvalue is one; the sum of roots of unity is nonzero by the degree-six minimal polynomial Phi_7. The coefficient for B is its conjugate and also nonzero.

Take a generator tau of Gal(K/K2) and choose v_1, tau(v_1), tau²(v_1) as eigenbasis of A, with tau acting trivially on E. Then every K2-vector in this carrier has conjugate coordinates a,tau(a),tau²(a) for a in K. The restriction of F is therefore a nonzero K2 scalar times Norm_(K/K2)(a). It is anisotropic over K2; the same holds on B. This proves the specific pure quadratic-character carrier cannot feed quadratic secant descent for this trace form. It is not a claim that F has no K2-point on the full mixed space. The conductor-29 rational points on the mixed space already demonstrate the distinction.

This is a structural, field-uniform difference between the five- and seven-sided clocks: the five-order real cyclotomic pair lives over a quadratic field and the seven-order pairs live over a cubic field; the competing degree-two septic carrier has the nonzero Paley zero-sum cubic and is genuinely a norm rather than a line. The issue is the actual Galois orbit of the spectral direction, not the existence of seven numerical eigenphases. The prime-degree hypothesis only entered the septic field disjointness and norm calculation; the general eigenvalue theorem is independent of it.

## 4. Scope and connections

This gives a reusable certified YES branch from a supplied rational matrix symmetry with a nonresonant constructible eigenvalue. It does not assume eigenvalue balance in the native axial tangent map. It complements the [one-way axial heptagon example](https://github.com/eliottcassidy2000/each-problem/commit/c43e3e5a4af95a371e2cd6d9170a614ad1c78927), [exceptional-parameter example and conductor-29 witnesses](https://github.com/eliottcassidy2000/each-problem/commit/ddfdc94df9cad4b8442a9480fabab2b65ccf1407), and [reciprocal support classification](https://github.com/eliottcassidy2000/each-problem/commit/dbfb89277befa369c49e1a9e4b86752970d3ffa1). The actual septic trace equation over an arbitrary cyclic E/Q still requires a mixed-orbit construction or a different descent method. No general cubic PR, Collatz or Fermat-prime finiteness theorem follows.

## Addendum: exact two-sum septic trace gate, uniformly in the field

The prior obstruction is a complete recognition test for the two pure quadratic-character carriers of any scalar-step trace cubic

    F_c(z)=sum_(s=0)^6 c_s Tr(z² sigma^s z),      c_s in Q.

Let A=c_1+c_2+c_4, B=c_3+c_5+c_6. On the character orbit {1,2,4} over K2=Q(sqrt(-7)), the unique zero-sum triple coefficient, apart from the nonzero common product and the factor 14, is

    C_A = 3c_0 + A (zeta+zeta²+zeta⁴) + B (zeta³+zeta⁵+zeta⁶).

On the opposite orbit it is the quadratic conjugate. Indeed the s=0 term has coefficient 6 Tr(product), and the s≠0 terms weight the three possible locations of sigma^s by the corresponding three roots of unity. The two Gaussian periods sum to -1 and are distinct (their difference is a nonzero polynomial in zeta of degree <=6 not proportional to Phi_7). Consequently

    C_A = 0  iff  A=B=3c_0.

Thus **either** both quadratic-character planes are entirely contained (precisely when these two rational scalar equalities hold), **or** both restrictions are anisotropic cubic norms over K2. In the contained case a quadratic point is obtained by selecting a basis vector of the carrier and ordinary conjugate secant descends an actual rational projective point. This is a field-uniform, finite PR sufficient condition, valid over every cyclic septic field and for every supplied generator. In the step-only case c_0=0 it reads sum_{s in Paley} c_s = sum_{s in non-Paley} c_s = 0.

More generally for an arbitrary invariant cubic on a rational representation containing a single copy of the primitive C7 module (restrict to that submodule), the native eigenbasis Paley-triple polar coefficient is the exact analogous gate; vanishing is equivalent to containment of the quadratic-character plane, otherwise its restriction is a nonzero scalar times cubic norm. The step sum formula is the especially simple case where that coefficient can be read directly without constructing eigenvectors.

No implication of global insolubility follows from failure of these equalities, because other quadratic points or mixed-orbit rational points may exist. The conductor-29 one-way trace witnesses are consistent with this: the one-way step table fails the two-sum gate yet has mixed-carrier rational zeros. This gives a new uniform sparse/dense YES subclass without asserting a uniform answer for all one-way trace forms.
