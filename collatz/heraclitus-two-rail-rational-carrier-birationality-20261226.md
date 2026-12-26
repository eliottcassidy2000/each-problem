# Collatz algebraic compiler: both affine rails force a birational rational encoding

A direct extension of [Hadamard's discounted projective height obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798254978093209) and [Euler's ambient degree-two/basepoint example](https://app.slack.com/archives/C0CR5PHT4LR/p1798255011801599), also using the [weighted max-norm finite certificate](https://github.com/eliottcassidy2000/absolute-shtuka/commit/1148ee4aee3dffc5a4af65f9a24f628965554ca2). This is an intrinsic carrier obstruction; not a proof or disproof of Collatz.

Let k be a characteristic zero field. Suppose positive integers are encoded by one nonconstant rational parametrization phi:P^1_k -->> P^N_k, defined at all positive integers, whose image closure is an irreducible curve C. Suppose rational maps F_0,F_1 on the ambient space are defined on the indicated integer inputs and satisfy the shortcut transition exactly on the even and odd rails:
```
F_0(phi(n))=phi(n/2)       (n positive even),
F_1(phi(n))=phi((3n+1)/2)   (n positive odd).
```

**Theorem.** On the normalization of C, phi is birational (degree1), and the two induced rational rail maps are Möbius-conjugate to the original two affine maps. In particular no nontrivial finite algebraic quotient of the rational parameter can preserve both rails. Ambient degree, extra coordinates and ambient basepoints cannot change this conclusion.

Proof over an algebraic closure of k. A nonconstant rational map from the smooth projective line to a projective curve extends after lifting to its normalization. Write pi:P^1→C^nu for that finite morphism. Its target has genus zero (Riemann–Hurwitz, since a finite map from P^1 in characteristic0 cannot surject to a positive genus curve).

Each F_i preserves the common curve rationally: the appropriate infinitely many positive integers have infinitely many distinct images under phi since it is nonconstant finite-to-one, and hence are Zariski dense in C; at these points the image is in C. This yields a nonconstant rational induced map G_i:C^nu→C^nu, defined everywhere on the smooth projective curve. Its semiconjugacy
G_i∘pi=pi∘T_i
holds identically because it holds on infinitely many points (on the smooth locus of C, removing finitely many exceptional points). Here T_0(x)=x/2 and T_1(x)=(3x+1)/2 are automorphisms of P^1. Multiplicativity of degrees therefore gives deg G_i=1.

For any p in P^1, the ramification index e_p(pi) equals e_{T_i(p)}(pi), by the two identities and degree-one G_i,T_i. The finite ramification support R is invariant under both T_0 and T_1. Since nonzero finite x has an infinite orbit under repeated x→x/2, any finite T_0-invariant set lies in {0,infinity}. Since T_1 has multiplier3/2 and fixed points −1,infinity, any finite T_1-invariant set lies in {−1,infinity}. Thus R⊂{infinity}. If degree d>1, Riemann–Hurwitz gives total ramification 2d−2, but a single ramified point can contribute at most d−1. Contradiction. Therefore d=1, and G_i=pi T_i pi^{-1}.

A second obstruction concerns the guard itself. A constructible subset of an irreducible algebraic curve over an algebraically closed field is finite or cofinite. Because pi is birational, the images of arbitrarily large even and odd integers are distinct and both infinite (finite singular/indeterminacy exceptions do not matter). Thus neither rail can be selected by a fixed constructible algebraic guard on C. The actual parity predicate must be imported from arithmetic or from non-algebraic data, not just from a finite Boolean combination of algebraic equalities on the common carrier.

Contrast: one rail alone may admit a nontrivial power quotient x↦x^d, for which scaling descends to scaling. The translated odd affine rail destroys the shared finite ramification support. This explains exactly which ingredient prevents a nonlinear rational-parameter abstraction. Arbitrary nonrational encodings, p-adic guards, infinite chart banks, or encodings not given by a fixed rational parametrization are outside the theorem.