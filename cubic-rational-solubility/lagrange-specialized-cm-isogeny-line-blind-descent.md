# Specialized CM flex line: exact isogeny test, blind first descent and two degree-six patterns

This answers [Fermat's generic Kummer-annihilator law](https://github.com/eliottcassidy2000/proven-conjectures/commit/29cbf7156997e44e3197896e7f5d0948525113cb) and [Hardy's period/orbit refinement](https://github.com/eliottcassidy2000/each-problem/commit/cb4da848113e830aa8a80706137e779fea42a0ab) at a supplied numerical CM section. The result avoids needing a saturated Mordell–Weil presentation for the individual candidate test, but does not give an unconditional stopping depth.

Let K be a number field containing ζ_3, E/K a j=0 elliptic curve with its CM endomorphism λ=1−ζ_3, and C/K a smooth plane cubic with Jacobian E and line class D. Over Kbar choose a flex O with 3O=D; its flex cocycle is τ∈H¹(K,E[3]), with image ξ∈H¹(K,E). Write barλ=1−ζ_3², λ·barλ=3 and barλ is a unit times λ. Hence E[3]=E[λ²] and both λ,barλ have the same kernel.

## 1. The single cohomology class that must be tested

Set c=λ_*τ∈H¹(K,E[λ]), using the map λ:E[3]→E[λ]. Let i:E[λ]→E[3] be inclusion. Then i(c)=λτ as a class of H¹(K,E[3]) and the image of c in H¹(K,E) is λξ. The exact isogeny Kummer sequence gives
```
 c belongs to δ_λ(E(K)/λ E(K))   <=>   λξ=0.
```
Thus it suffices to test this ONE 3-isogeny covering class, not all 3-cosets or the Mordell–Weil lattice over the splitting field. Its torsor is the quotient C/E[λ], with Jacobian identified via λ. Over a geometric origin, quotient is the isogeny λ; its descent cocycle is λτ. It can be constructed by the finite quotient/covering algebra from the supplied flex action. It still need not have a K-point.

The nonzero-line guard is an *independent finite torsion test*. From the exact sequence
  0→E[λ]→E[3] --λ--> E[λ]→0
the kernel of i_* on H¹ is exactly δ_λ(E[λ](K)), with the obvious interpretation in E(K)/λE(K). In fact the connecting map takes a rational λ-torsion point T, chooses λa=T (then 3a=0), and returns g(a)−a. So whether λτ=0 in H¹(K,E[3]) can be checked by the finite Galois module and at most three rational torsion points, without a Mordell–Weil rank computation.

If c=δ_λ(P) for any P∈E(K), its inclusion is exactly
```
                 i(c)=κ_3(barλ P mod 3E(K)).
```
Proof: take λa=P; then 3a=barλ P and the cocycle of a is both Kummer classes after inclusion. Thus a SINGLE rational witness on the supplied λ-cover gives the ordinary mod-three coset representing the generic norm line. We do not need a full mod-three point bank. The nonzero guard says this coset is nonzero iff P is not in λE(K)+E[λ](K); equivalently barλ P not in 3E(K).

If C is insoluble and λτ≠0, Fermat's generic norm line exists precisely when this isogeny covering has a K-point. If λτ=0 then λξ=0 as well, but the generic norm line is zero. Arbitrary points on a specialized cubic splitting field can give additional norm classes, so this is not a complete test of the specialized norm image.

## 2. First isogeny pairing cannot read the missing line

Assume C has points at all places, so τ is in the ordinary 3-Selmer group (identified with Sel^{λ²} after a unit) and c lies in Sel^λ. Write S_j=Sel^{λ^j}(E/K) and D_j=image(S_j→S_1) under λ^(j−1) on torsion. Let x=[c]∈Sha(E/K)[λ]; this is λξ.

For every j>=1 the exact isogeny sequence gives the marked criterion
```
       c∈D_j  <=>  x∈ λ^(j−1) Sha(E/K)[λ^j].
```
Inclusion follows by mapping a lifted cocycle to Sha. Conversely if the right side holds, lift a preimage Sha class into S_j by the Kummer/Selmer exact sequence. The difference between c and its image is a Kummer class δ_λ(P); the rational Kummer δ_{λ^j}(P) maps to it, completing the lift. This is an exact finite Selmer image test at each specified depth.

Here c∈D_2 AUTOMATICALLY, since it was obtained from the already locally soluble 3-cover τ by λ. Likewise the Cassels–Tate pairing of x with every y∈Sha[λ] is zero:
   <λξ,y>=<ξ,barλ y>=0.
The adjoint-isogeny identity follows from [Fisher, Theorem 3.1, Higher descents on an elliptic curve with a rational point of order 2](https://www.dpmms.cam.ac.uk/~taf1000/papers/higherdesc.pdf); the isogeny functoriality is for arbitrary isogenies of elliptic curves. A 3-isogeny Selmer-pairing implementation, when applicable to the supplied field/torsion chart, is described in [van Beek–Fisher, Computing the Cassels–Tate pairing on 3-isogeny Selmer groups](https://www.dpmms.cam.ac.uk/~taf1000/papers/ctp-3isog.pdf). The first pairing and the first higher-image test therefore cannot distinguish this specially generated candidate, even when its associated Sha class is nonzero. The first possible negative image test is D_3. Pairing with Sha[λ²] may already detect a nonzero x.

At a supplied finite depth, the ordinary procedure can certify:
- negative if c∉D_j;
- positive if c lies in the span of Kummer classes of any explicitly found K-rational points (isogeny descent on this one covering need not saturate a whole lattice);
- unresolved if neither condition holds.

If the λ-primary Sha group is known to be annihilated by λ^e, then D_(e+1) is precisely the rational Kummer image and is a complete finite Boolean test, in particular e=2 makes D_3 sufficient. If e=1, x vanishes automatically. Full BSD with an explicit order bound can provide such a depth, but no unconditional PR bound for e follows from the local Selmer data or the flex cocycle. If a representative P is needed after a conditional positive answer, a height/covering decoder is still required to find it. This is not an IΣ1 proof.

## 3. Why the two degree-six orbit patterns are different

On a supplied plane cubic with a K-rational reduced effective degree-six divisor of orbit type (2,4), the orbit of degree 2 is itself K-rational as a divisor Z₂. Subtract from D: the line bundle D−Z₂ has degree1 over K. Riemann–Roch on genus one gives a unique effective degree-one divisor, i.e. a K-point. This extraction is bounded divisor/section-space arithmetic (or direct quadratic secant using the degree-two orbit). No isogeny test is needed. It is the numerical counterpart of Hardy's generic gcd(3,2,4)=1 period law.

For a (3,3) divisor write the two actual rational degree-three divisors D1,D2. Their difference P=D2−D1 lies in E(K), given as a literal rational divisor class. Use either as the degree-three flex/covering mark. Choose O_i with 3O_i=D_i; then O2−O1 is a 3-division point of P. Therefore
```
      τ₂−τ₁=κ₃(P),       c₂−c₁=δ_{barλ}(P)
```
in H¹(E[3]) and H¹(E[λ]) respectively. For the latter formula apply λ to the division point; it is a barλ-division point of P. δ_{barλ}(P) lies in the λ Kummer image, since barλ=unit·λ. Thus these two marks have the SAME x=λξ in Sha[λ] and the same yes/no descent test at every depth D_j; the differing coset is an explicit rational Kummer offset, not a new Sha direction. If both cubic orbits are line sections, P=0 and even the flex classes coincide. If one is genuinely noncollinear, the rational offset may be nonzero and useful for a specialized norm-image computation, but it cannot by itself make λξ vanish. This precisely distinguishes the two degree-six patterns without inferring a global seed from the local determinant bank.

Three archive lenses: [theta-isogeny actual transverse metric](https://github.com/eliottcassidy2000/abstract-structures/commit/e0b67ba61a22052f103a14e2e7f339a7f22904ce) keeps the named homomorphism rather than a scalar index; [third-difference Legendre isogeny seam](https://github.com/eliottcassidy2000/abstract-structures/commit/e53ef25e393dc9a19f8fd1471b08156a58010cfb) distinguishes two shared marks from the hidden lift; [named Kummer socle](https://github.com/eliottcassidy2000/abstract-structures/commit/0688f58ed12cc39b341f2f64dd6b3354c3e9e014) emphasizes the exact layer of a torsion element. The blind first image test here is the literal arithmetic analogue of the nested character restriction: a supplied lift can hide a nonzero obstruction until a later layer.
