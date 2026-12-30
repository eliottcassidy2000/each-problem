# Every descended discriminant line has a bounded cubic line converter, including the repeated-contact case

2026-12-30. Extends [Littlewood's transverse line/conic gate](https://github.com/eliottcassidy2000/each-problem/commit/221c33e4fb06037a0e7c4340e1425f77175e3f07) and [reviewed discriminant delta budget](https://github.com/eliottcassidy2000/proven-conjectures/commit/a2d628a15eb30fc02b8c06804699fdaea6c3c275). The previously identified example q=-ell² and c=2N(ell) obstructs the *critical section* -c/(2q), not line existence.

Let E be a characteristic-zero field, K/E a cubic field, and X be
    F(x,z)=N_K(x)+Tr_K(x q(z))+c(z)=0
with x in K, a three-coordinate base z, q K-valued quadratic, c E-valued cubic. Write D=c²+4N(q).

**Theorem.** If D has a supplied E-defined base line L, then X contains an explicit E-defined line projecting isomorphically onto L. No restriction on tangency of L to the q_i or squarefreeness of q|L is necessary.

Proof: parametrize L by independent homogeneous variables (s,t); restrict q,c. If q vanishes identically then c does and x=0 works. If q is nonzero squarefree, each of its two geometric roots is a root of c by the displayed norm identity; hence q divides c over K, and the earlier critical graph x=−c/(2q) is homogeneous linear and works. This remains valid if the roots coincide only because of a specialization at infinity: divisibility is in homogeneous binary forms.

The remaining case is q=d ell², d in K*, ell in K[s,t] linear, since the binary quadratic has a repeated geometric root. From c²=−4N(d)N(ell)² in E[s,t], necessarily
    c=k N(ell), k in E*, k²=−4N(d).
Indeed the ratio c/N(ell) in E(s/t) has square in E and hence is constant (or compare polynomial divisors). No square root is adjoined.

Choose b in K*, satisfying Tr(b ell)=0 as a binary linear form. This is two E-linear equations in three unknowns. As K is a field every nonzero solution is a unit, so N(b)≠0. The three split expressions b_i ell_i sum to zero, and the standard cubic identity gives
    Tr(b³ ell³)=3 N(b) N(ell).
Now put either of the two linear graphs
    x = (k/N(b)) (b³/d) ell,
    x = (−k/(2N(b))) (b³/d) ell.
More generally for x=(v/N(b))(b³/d)ell,
    F = N(ell) [v³/N(d)+3v+k].
Because N(d)=−k²/4 this scalar bracket factors as
    −4/k² · (v−k)(v+k/2)².
Both choices are E-defined lines on X. They are distinct since k≠0 and ell≠0. Their graph projection is an isomorphism onto L; a pole in the old critical map is irrelevant. **All line-component cases are covered.** The repeated-root branch requires only a quadratic factorization over K and one 2×3 rational linear solve, followed by bounded field arithmetic.

If [E:Q]=5, the independently reviewed [quintic line and quartic-cycle converter](https://github.com/eliottcassidy2000/proven-conjectures/commit/5fb55302c34ce523eeeec8b905ecc3f1885a920a) now gives a bounded Q-point. This does not prove that the geometric sextic factor bank contains an E-defined line.

## A descended quadratic pair of transverse discriminant lines also suffices

Let two distinct base lines L,L' form one quadratic orbit over E (field M/E of degree two), and suppose each q restriction is squarefree, or identically zero. The critical linear graphs from the previous step are M-conjugate. Their base lines meet at a rational point z0, since the unordered pair descends. If q(z0)≠0 then c(z0)≠0 since D=0 and K is a field; both critical graphs pass through the same x=−c/(2q). If q(z0)=0 then c(z0)=0. The graph values at that point satisfy N(x)=0 over the cubic field KM/M (it stays a field by coprime degrees), hence both x=0. Thus the two graph lines meet in either case. Their span is an E-defined plane. If the cubic is identically zero on it choose any E-line; otherwise its two conjugate linear factors leave an E-linear residual. This is an actual line, not merely a degree-two point. Tangent line pairs with nonboundary intersection are NOT covered by this pair argument since their alternative graph values need not agree.

## Related conic extension

If an E-defined geometrically integral conic C carries a square restriction q|C=d ell² with ell the restriction of a K-valued homogeneous linear form, c=k N(ell) on C and k²=−4N(d), then the same proof works provided there exists b≠0 in K with Tr(b ell)=0 on C. This holds whenever the E-span of the three coefficient entries of ell has dimension ≤2. The resulting linear graph plane contains the E-conic on X; its residual line descends even without a parametrization of C. The rank-three coefficient case requires another argument; general conic components with one repeated intersection remain open.

## Distinct archived lenses

[Trace transport double annihilator](https://github.com/eliottcassidy2000/math/commit/4ecaa7217669f154afe5fbe0a62bb9db40327cad) isolates missing scalar directions: here two trace reads leave a one-dimensional carrier whose nonzero elements are units.
[Eight-plane contact-line jets](https://github.com/eliottcassidy2000/math/commit/0b53fce133b547c1935061daf41646cddc31e366) separates the actual contact restriction from a global candidate; the old critical section is only one choice of graph.
[Collatz 485 square-sum return](https://github.com/eliottcassidy2000/math/commit/1506fac1b3ece54c408795a071805f9149af1689) keeps a marked exit under a secondary arithmetic constraint. In this line compiler the two roots have different multiplicities and the double root is still an actual line.

This is a positive unconditional *supplied E-line-factor converter*, not a proof that an E-line factor exists, a general Q-point-from-index-one theorem, or an IΣ1 formalization.
