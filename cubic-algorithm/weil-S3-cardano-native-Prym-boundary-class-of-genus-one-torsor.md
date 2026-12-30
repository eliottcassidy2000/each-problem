# The native Prym boundary recovers the actual genus-one torsor

2026-12-30. This extends the peer [native S3 closure and degree-27 polarized isogeny](https://github.com/eliottcassidy2000/each-problem/commit/a46e05cd3f7435b0155ac4f69c723c80c0df50f0) (also [independent proof](https://github.com/eliottcassidy2000/each-problem/commit/f645da4000412428d08f4999ebb5c30510725acb)). We identify the exact torsor class in the native Prym gluing, not merely a geometric 3-torsion point on the discriminant curve. This is a reduction to an actual rational-lifting/Kummer test, not a proof that it passes or a general primitive-recursive solver.

Let E be a characteristic-zero field, C/E smooth genus one with a degree-three simply branched map to P1, Y its native S3 Galois closure, D=Y/A3 the genus-two quotient, p:Y→C a transposition quotient, π:Y→D the étale cyclic triple map. Write r for its E-defined 3-cycle acting on curves and divisor classes, J=Jac(C), A=Jac(Y), B=π*Jac(D) (the image, not Jac(D) itself). From the cited isogeny proof the connected Prym P=(1-r)A embeds as J×J via
    i(x,y)=j(x)+rj(y),    j=p*.
The quotient Q=A/P is an E-defined abelian surface; no coordinate-dependent square-root choices are used.

## The intersection is the anti-diagonal 3-torsion, as a native group scheme

On P, r sends (x,y)→(−y,x−y), since (1+r+r²)j=0. Its fixed group is precisely
    K={i(x,−x): x∈J[3]}.
Thus |K|=9. The B image is fixed pointwise by r, so B∩P⊆K; the peer's degree-27 count gives exactly nine points in B∩P, hence equality as group schemes in characteristic zero. This canonically identifies the kernel of B→Q with J[3] using x↦i(x,−x). In particular B→Q is a degree-nine isogeny and Q→Jac(D) induced by π_* has degree three (π_* on B is degree 3^4/3=27, factoring through degree9). Its kernel is the native constant cyclic group of components of ker π_*, dual to ker π*=μ3, and can be directly exhibited below.

## A canonical point of Q(E)

For any geometric point y∈Y write
    η = image in Q of [y−r y].
Changing y changes the numerator by (1−r) of a degree-zero divisor class, so η is independent of y and hence E-rational. Since π(y)=π(r y), it maps to zero in Jac(D). It is killed by 3: subtract the invariant degree-three divisor y+r y+r²y from 3y before applying (1−r), which does not affect the difference modulo P.

Crucially η≠0. Otherwise [y−r y]=(1−r)L for some degree-zero geometric class L, because P=(1−r)A and the homomorphism is surjective onto its image. The degree-one class [y]−L would be r-invariant. Every r-invariant geometric line bundle on Y descends to D: choose an isomorphism with its pullback by r and rescale by a cube root of the resulting scalar cycle cocycle to give an honest linearization; the action is free so linearized bundles descend through the finite étale quotient. Descended line bundles on Y have degree divisible by three. Contradiction. Thus η generates the order-three kernel. The orientation r fixes the generator; replacing r by r^-1 replaces it by −η in Q.

## The actual arithmetic torsor is the boundary of 2η

Write α=[C]=[Pic^1(C)] in H^1(E,J). Choose a geometric point c on C, and form the degree-zero divisor class
    l = [p* c − r p* c] in A(Ē).
Its image in Q is 2η (counting the degree-two divisor p*c; the formula holds even if ramified). This point is independent of c. For every Galois automorphism g,
    g(l) − l = j([gc−c]) − rj([gc−c]) = i([gc−c],−[gc−c]).
Consequently the connecting homomorphism for
    0 → P=J×J → A → Q → 0
satisfies
    δ_P(2η) = (α,−α).
In particular C(E)≠∅ iff the specific nonzero order-three point 2η in Q(E) admits an E-rational lift to A(E). Since 2η=−η, equivalently ask for a lift of η. This is an exact native period criterion independent of the arbitrary Kummer generator. It works without assuming a rational point on D or Y.

There is a more concrete 3-descent formulation. Lift 2η geometrically to b∈B(Ē) through the isogeny B→Q. For every g, g(b)−b∈K. Under the above identification of K with J[3], this defines a class β∈H^1(E,J[3]). The cocycle in P is its anti-diagonal image. The two choices b and l differ by a geometric P-point, so represent the same boundary class δ_P. Therefore the image of β in H^1(E,J) is exactly α, and

    C(E)≠∅  iff  β lies in the Kummer image of J(E)/3J(E).

This is the promised precise arithmetic content of the nine-point intersection. The geometric 3-torsion class on the discriminant Jacobian accounts for the degree-three map but is not itself α. The finite β representative is recoverable from a degree-nine isogeny fiber at a specified native torsion point. Testing its membership in the Kummer image still requires an arithmetic Mordell–Weil/3-descent computation; no uniform primitive-recursive generator bound follows just from the isogeny. The existence of some rational point on Q (indeed η) alone does not imply any rational lift to A.

## Relation to the original problem

This criterion applies to the smooth rank-two norm-gate cubic if the specified projection is simply branched, and in fact every such genus-one cubic projection. A rational point on the ambient fourfold may exist even if the tested norm-gate curve fails this criterion, as the native cyclic examples illustrate. It does not resolve the fully transitive Singer or Petersen branch, nor the general cubic decision problem.

The parallel archive mechanisms are [cyclic norm defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) (a named invariant quotient can contain torsion even when the average class is invisible), [named conjugate support](https://github.com/eliottcassidy2000/math/commit/da4aacea4c45ea34e6a4208ad246e1170a56618e) (retain the actual field action), and [rank-one port inversion](https://github.com/eliottcassidy2000/math/commit/69648c025dd1a813368d5aaf72f640f08ebd0a8e) (reconstruct the missing specific mark rather than an aggregate). The degree-27 isogeny furnishes the exact anti-diagonal kernel on which the boundary computation depends.
