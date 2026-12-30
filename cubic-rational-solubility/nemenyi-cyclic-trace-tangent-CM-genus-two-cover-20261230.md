# Tangent CM-plane quartic gives a genus-two double cover on the cyclic trace core

Start with the [bounded pentahedral split](https://github.com/eliottcassidy2000/each-problem/commit/01d217c4a44d2f87dd83294d6859482630ad1357) over K:
    X: a x³+b y³+Tr_{L/K}(c z³)=0,     x+y+Tr(z)=0,
where L/K is cyclic cubic (the split triple also works). A hyperplane in this four-dimensional ambient space is represented by five coefficients h modulo addition of constants. The Aronhold invariant of its ternary restriction has, up to a nonzero coordinate-basis scalar, the weighted four-difference formula
    A(h)=(∏ c_i) Σ_m c_m^{-1} ∏_{j≠m}(h_m−h_j).
This follows by polarizing the classical degree-four bracket invariant on four distinct cubes: their four triple determinants are complementary differences of h; the product signs agree. Terms with repeat cubes vanish. See Ottaviani's [Aronhold invariant paper](https://arxiv.org/abs/0712.2527). Vanishing gives j=0 when the plane cubic is smooth.

## 1. Exact quadratic moving chart

Restrict to planes whose first two h-values, on x and y, coincide; subtract a constant to set both to zero. Thus planes are Tr(hz)=0 for h∈P(L). Put h=s+u with Tr(u)=0; over a splitting field denote conjugates u_i and weights w_i=1/c_i (i=1,2,3), and D_i=∏_{j≠i}(u_i−u_j). The two fixed-coordinate terms vanish. The moving CM plane equation, after omitting a common nonzero scalar, is exactly
    Q(s,u)=Σ_i w_i D_i(s+u_i)² = A s²+2 B s+C,
    A=Σ w_i D_i, B=Σ w_i D_i u_i, C=Σ w_i D_i u_i².
All three coefficients are in K. The projective parameter [u] lies in P(ker Tr)=P¹. Therefore the plane chart is a quadratic cover of the rational slope line, with s a root of a quadratic over K. If u has distinct conjugates then A,B,C cannot all vanish (the 3x3 Vandermonde matrix is invertible and w_i D_i≠0). Where A≠0 at least one root exists over degree <=2, and both roots are given by the following literal discriminant.

Let V=(u1−u2)(u1−u3)(u2−u3). Then
    B²−AC = −Σ_{i<j} w_i w_j D_i D_j (u_i−u_j)²
           = V [w1 w2 (u1−u2)³ − w1 w3 (u1−u3)³ + w2 w3 (u2−u3)³].
The two factors are binary cubic forms on ker Tr, and individually defined over K because the cyclic Galois action is even. The normalization of this double cover has genus <=2 (when nonsplit; degenerate/split cases counted separately). If c is nonscalar in the cyclic field, its conjugates are distinct and the two binary cubics share no root: on u1=u2, the bracket becomes w3(w2−w1)(u2−u3)³, nonzero at that projective point; cyclically the same applies to the other two roots. Moreover the plane quartic is geometrically integral for nonscalar c: the discriminant is nonsquare over the algebraic closure because V has three simple disjoint roots. There is no vertical component since A,B,C cannot vanish simultaneously on a nonzero trace-zero projective u: if exactly two conjugates coincide the remaining D_i is nonzero and its weight is nonzero, so A≠0; if all distinct use the Vandermonde. Thus the quadratic is irreducible over the slope function field and has no binary factor. Generically its normalization is genus two. It may drop to genus one if the second cubic has multiple roots; there is no claim of generic smoothness for every coefficient.

## 2. Scalar coefficient specialization

If c∈K, all w_i=w, and setting A0=u1−u2, B0=u2−u3 gives
    A0³ − (A0+B0)³ + B0³ = −3 A0 B0(A0+B0).
Hence B²−AC = −3 w² V². The double cover splits into two rational branches after adjoining √−3, degree at most 2, without adjoining cube roots. In particular scalar c admits a rational moving CM plane selection from any slope where A≠0, over this fixed quadratic extension. This is stronger than choosing one of the ten canonical polar directions. It does not imply that any selected plane cubic is soluble.

## 3. Arithmetic scope and the incidence cover

The plane chart has a node parameter h=(1,1,1), equivalent in the five-coordinate system to the canonical 3+2 value pattern; projection from there explains the quadratic. If the canonical plane section is smooth (equivalently a−b≠0 and the trace-zero restricted binary cubic is squarefree), at least one quartic component through this parameter has generically smooth CM-plane sections, since singularity is closed. Smooth roots can be checked by the ternary discriminant; no genericity claim is needed on particular slopes. In the nonscalar integral quartic case the bad planes form a finite set (when that canonical section is smooth). The incidence of X with this one-dimensional plane family maps generically four-to-one to X: for a point (x,y,z) with z≠0, the requirement Tr(hz)=0 is a line in P(L) and intersects the quartic in length four. If X(K) is nonempty, its rational points are Zariski dense by the classical unirationality of a smooth cubic surface with a rational point over an infinite field. Avoid the finitely many bad planes and the locus where the intersection is not proper; choose a rational point of X in that open. It lifts to a CM plane parameter of residue degree prime to three and at most four, with the point still rational over that residue field. Conversely any such soluble CM fiber gives a prime-to-three seed and descends by the supplied-cycle compiler. This is an existence equivalence with a moving CM incidence problem, not a finite coefficient-height bank: the rational point used in the forward proof is unknown and cannot be searched for with a bounded budget merely from the degree-four incidence map.

A fixed genus-two (or degenerate) base and isotrivial CM genus-one fibers therefore describe a concrete remaining arithmetic task. The degree bound on plane parameters is not a height bound on them. Neither a full PR witness producer nor IΣ₁ correctness follows. The [prior finite-slice counterexample](https://github.com/eliottcassidy2000/each-problem/commit/dd3f2fb52dd36e0c22641060364bd56ead831674) is consistent with this genuinely moving chart.

Archive connections: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [quartic flag reconstruction](https://github.com/eliottcassidy2000/math/commit/57bd7862597cf82004956782e9097b34f46d84d9), [Pell chart's actual height guard](https://github.com/eliottcassidy2000/math/commit/0769659f5987280b1aaa49ac789049d992c6ebda). All are structural analogies: named differences distinguish the actual branch, and bounded degree is not bounded height.

Exact replay: all integer trace-zero triples u=(x,y,−x−y), −4≤x,y≤4, and all weights in {1,2,3,4}³ verify the displayed discriminant identity (5,184 tests).
