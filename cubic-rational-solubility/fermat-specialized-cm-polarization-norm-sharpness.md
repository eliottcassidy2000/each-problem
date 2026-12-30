# The actual CM norm line: a finite polarization test and sharp Selmer example

This extends [the generic Kummer annihilator law](https://github.com/eliottcassidy2000/proven-conjectures/commit/29cbf7156997e44e3197896e7f5d0948525113cb) and complements [Lagrange's isogeny/Selmer depth criterion](https://github.com/eliottcassidy2000/each-problem/commit/72d87a9d299c0346fa9d1c081e8be77e0043a24a). The potential one-dimensional CM norm image is a real phenomenon even for an everywhere locally soluble **insoluble** cubic. It has an exact polarized-automorphism test, and when supplied with an abstract CM automorphism its actual specialized norm witness requires just one point operation.

Throughout K is a number field of characteristic zero, C is a smooth genus-one curve with an actual K-rational degree-three line bundle D, E=Jac(C), and End_K(E)=Z[ζ], ζ a primitive cube root of unity acting as a CM endomorphism. Write λ=1−ζ, with λ² equal to 3 times a unit. Choose a geometric flex O, so 3O=D as classes. As before t_g=gO−O∈E[3], τ=[t], and ξ is the torsor class, its image in H¹(K,E).

## 1. The finite polarized test

A K-defined automorphism h:C→C with linear part ζ exists exactly when λξ=0. A K-defined such automorphism that also preserves D exists exactly when λτ=0 in H¹(K,E[3]).

Indeed over Kbar every such h is h(O+x)=O+b+ζx. The descent condition is g(b)−b=(ζ−1)t_g=−λt_g. It preserves D iff 3b=0, so the two existence criteria are exactly the two coboundary conditions. Any such h has order three because 1+ζ+ζ²=0. An automorphism preserving D extends to the plane projective embedding via the complete linear system. When the polarized test succeeds, the set of its solutions is a torsor under E[3](K), so there are exactly |E[3](K)| possible lifts. Failure is detectable by checking all nine values b against the literal Galois action, no Mordell–Weil computation.

The finite flex field is small in the CM case. On E[3] as a two-dimensional F₃-space, λ is nonzero (it has degree 3, not 9), nilpotent with λ²=0 and rank one. Since it is K-defined, Galois commutes with it. The invertible centralizer consists of aI+bλ for a∈F₃^*, b∈F₃, and has six elements. The nine-point flex torsor therefore has Galois group contained in the affine semidirect product of size 9·6=54. The splitting field of all nine flexes has degree at most 54. Checking the nine candidates and at most 54 permutations gives the exact finite λτ=0 test. Coordinates can be computed from the Hessian intersection and the finite group law.

There is a distinct three-line test: quotient the flex torsor by E[λ]. Its three fibers are cosets of E[λ] in the flex set; their sums equal D, hence these are three actual lines. Their torsor class η=λ_*τ takes values in E[λ]. A K-defined one of these lines exists iff η=0 in H¹(K,E[λ]). The image of η under inclusion E[λ]→E[3] is λτ, and the kernel of inclusion on H¹ is the connecting image of E[λ](K) in the sequence 0→E[λ]→E[3]→E[λ]→0. Consequently the three-line and polarized-automorphism tests must not be confused. The nine-site test is always exact.

## 2. Actual specialization, not only a generic map

Suppose the abstract h is supplied (it need not preserve D). Set R_D=D−h_*D in E(K); equivalently R_D=−3b in the above coordinates. Then κ₃(R_D)=λτ. Changing h changes R_D by an element of 3E(K), since two choices of h differ by a K-rational translation. Hence its class is intrinsic. It is nonzero iff the nine-flex test fails. Given h and a K-line whose scheme of three intersections is a cyclic cubic L/K, choose one intersection P∈C(L). The *literal* norm witness is

    f(P)=P−h(P) ∈ E(L),  N_{L/K} f(P)=D−h_*D=R_D.

Sums of geometric points here mean the corresponding divisor classes. This calculation is unconditional and needs no generic specialization assumption, no rank computation, and no initially rational point on C. If a rational point of the pushout torsor C/E[λ] is supplied, it identifies that quotient with the elliptic curve E/E[λ] and hence with E using the CM isogeny λ; subtracting that map from the identity in the torsor sense gives h. Conversely h gives the λ-linear map f. Thus one supplied rational point on that single isogeny cover suffices. The missing step when no h or quotient point is supplied is still λξ=0 (an arithmetic question).

If D_0 is the hyperplane class of a diagonal model and h is scaling one coordinate by ζ, it preserves D_0 and has linear part ζ or its conjugate (choose the inverse if needed). Any degree-three embedding D=D_0+R for an actual rational degree-zero class R then gives *exactly*

   R_D=λR,     λτ_D=κ₃(λR).

For every actual cyclic line in this new embedding the same f(P) supplies this norm class, without any new isogeny-cover search. Also changing D does not change ξ. Thus a nonzero norm line can be completely real without producing a rational point.

## 3. A sharp example over an explicit degree-at-most-four number field

Take Selmer's classical curve C: 3X³+4Y³+5Z³=0. The theorem of Selmer is that it is everywhere locally soluble over Q but has no Q-point. Its Jacobian is U³+V³+60W³=0 with identity (1:-1:0); equivalently E:y²=x³−432·60²=x³−1555200. See [Selmer's original article](https://archive.ymsc.tsinghua.edu.cn/pacm_download/117/5734-11511_2006_Article_BF02395746.pdf), and the explicit [Selmer curve/Jacobian treatment](https://webapps.math.uci.edu/~krubin/lectures/msri1.pdf#page=37). The nontrivial torsor class has order 3, since the original degree-three embedding gives a rational degree-three divisor.

Let

    K=Q(ζ, sqrt(−1555199)),    R=(1,sqrt(−1555199)) ∈ E(K).

The extension degree divides four and is prime to three, so restriction cannot kill ξ by corestriction. It preserves all local points. In particular C remains insoluble. The automorphism h scaling Z by ζ preserves the original D_0 and gives λξ=0.

The point R belongs to E(K) literally. To prove λR∉3E(K), use the prime over 13 with ζ≡3 and sqrt(−1555199)≡2. Both reductions are simple roots of the respective quadratic polynomials (13∤discriminants), so these embeddings extend into Q_13 by Hensel and give the required residue field F₁₃. The good reduction curve is y²=x³+3. Its eight affine points are

    (0,4),(0,9),(1,2),(1,11),(3,2),(3,11),(9,2),(9,11),

plus infinity. Every affine point has order 3: the 3-division polynomial is 3x(x³+12)=3x(x³−1) over F₁₃. Thus 3E(F₁₃)=0. The reduced R−ζR is (1,2)+(3,11)=(0,9), explicitly nonzero by the addition formula. Reduction commutes with the group law, hence λR cannot be divisible by 3 in E(K).

It remains to ensure that D_0+R is a true rational plane embedding, rather than merely an invariant Picard class. For a smooth geometrically integral curve, the Picard obstruction sequence is Pic(C)→Pic(C_Kbar)^G→Br(K)→Br(C). Since C has a point over every completion of K, evaluation at each local point splits the map from the local Brauer group, so the obstruction of any invariant class vanishes locally. Brauer–Hasse–Noether injectivity makes it vanish globally. Therefore D=D_0+R is an actual K-line bundle of degree three. Riemann–Roch and degree-three very ampleness on a genus-one curve give a K-plane cubic embedding by its complete linear system. We specify the embedding by its line bundle, rather than claiming to have computed a coefficient-minimal ternary equation.

By section 2, λτ_D=κ₃(λR)≠0 while λξ=0 and ξ≠0. The generic norm image in the previous theorem is therefore exactly a single nonzero F₃ line. And for any actual cyclic line splitter of this embedding, R_D=λR is a genuine nonzero specialized norm from the point P−h(P). This latter assertion is conditional on a supplied cyclic line: the generic statement does not claim existence of a numerical cyclic splitter for the reembedding.

This proves sharpness of the one-line bound for a bona fide locally soluble insoluble curve over a number field. It also shows that even successfully creating a nonzero norm class, and even obtaining it without the whole Mordell–Weil lattice, does not by itself hit the required marked descent class. In the example the curve stays insoluble, including over its generic cyclic quotient. The precise projective versus abstract automorphism distinction is the polarization D; it can be changed without changing the underlying torsor or local solubility.

## Source and structural context

[The nested generic orbit period law](https://github.com/eliottcassidy2000/each-problem/commit/cb4da848113e830aa8a80706137e779fea42a0ab) and the higher-isogeny Selmer criterion quantify other parts of the same obstruction. They do not identify the missing specialized global seed. Archive parallels: [rational-radicand Kummer blindness for Collatz Thue fields](https://github.com/eliottcassidy2000/math/commit/154a7f66d2e313d837527d7671db500a7bc3fdfa), [binary projective chart descent obstruction polynomial](https://github.com/eliottcassidy2000/math/commit/30d249f69034394d492d09d4b8291001d894b310), and [Gilbreath sextic rotation local torsor at 2](https://github.com/eliottcassidy2000/math/commit/9803f6332643a214576b817177c85759a9d2a929). They retain a hidden descent mark, not a proof of the unrestricted cubic problem.
