# Supplemental cubic interface 42: cone-vertex pair gives a descended point

This supplements the [exact scalar rank test](https://github.com/eliottcassidy2000/each-problem/commit/461ec6f9dc9f7c1903210fc4ec87a401d30ffbb3), [rank-five/six determinant carrier](https://github.com/eliottcassidy2000/each-problem/commit/62fd653d1b2b20b5e44c2ec64846b70aed76a8d7), and Hadamard's actual cone vertex register. Work in characteristic zero. The geometry is conditional on two actual cone charts and their covector rank, not numerical tests.

## 1. Pair lemma without splitting either cone vertex

Let F be a cubic form on a six-dimensional vector space. Suppose two cone forms
    G=F-lambda h a b,    G'=F-mu h c d
have vertices v,w, respectively, with all three corresponding linear evaluations nonzero. Assume the two 3-dimensional covector spans intersect exactly in the line of h; equivalently the five forms h,a,b,c,d are independent. Normalize h(v)=h(w)=1. A cone vertex annihilates the polar Hessian of its cone at every argument, and G(v)=G'(w)=0. Hence the Hessians of F at v,w are the Hessians of the respective products. By symmetry of the cubic polarization, Hess F(v)w = Hess F(w)v lies in the common covector line, so is a multiple of h.

Writing A=a(v), B=b(v), the coefficients of a and b in Hess(lambda h a b)(v)w are lambda[B h(w)+b(w)] and lambda[A h(w)+a(w)]. Thus a(w)=-A, b(w)=-B. The coefficient of h is consequently -2lambda AB=-2F(v). Similarly it is -2F(w), so F(v)=F(w) is nonzero. The gradient mixed evaluations are grad F(v)w=-F(v), grad F(w)v=-F(w). Thus
    F(v+w)=0.
The vector is nonzero since h(v+w)=2.

Importantly, if the unordered pair of cone charts descends to a field E, their common physical h-line and unordered pair of vertex lines descend, and their lifts can be normalized with an E-linear h. The sum is therefore an E-rational point. This remains true when the two cones are exchanged by a quadratic extension. No norm splitting assumption or point search is needed. Fixed-degree linear algebra gives a PR decoder from explicit charts. Field degree over the original base remains a separate issue.

## 2. Exact geometric rank test at a smooth contact

Fix one physical smooth RNC4 section h, with eight distinct conic marks labeled by F2^3. Two distinct chart cuts give two independent linear functionals on F2^3. Their joint four two-point sets furnish four coprime nonscalar binary quadratics A,B,C,D. The four other contact normals restricted to h have proportional binary quartics AB,CD,AC,BD. Because the RNC4 spans the physical hyperplane, their independence there is exactly quartic independence.

These four quartics are dependent iff A,B,C,D all belong to a single 2-dimensional pencil. For a nonzero dependence alpha AB+beta CD+gamma AC+delta BD=0, rewrite as A(alpha B+gamma C)+D(beta C+delta B)=0. Coprimality forces the bracket linear combinations to be scalar multiples of D,A respectively, and neither bracket can vanish since B,C independent. Thus both A,D are in span(B,C). Conversely if all four are in a pencil, their products lie in its three-dimensional symmetric square.

Equivalently the four chord covectors are collinear in the dual conic plane, so their physical chords concur. An actual pair of cone charts has five independent ambient normals precisely when this concurrency fails.

## 3. At most three bad pair-directions

For each of the seven nonzero binary point directions g, let the four pairs be (x,x+g). Their chords concur precisely when their pairing is induced by an involutive projectivity on the nonsingular conic: the projection from the center swaps the two intersection points on each chord. The center cannot lie on the conic since all eight endpoints are distinct; the involution is nontrivial. Conversely a nontrivial involution of P1 corresponds to the chord pencil through its polar center.

Those binary translations realized by such projectivities, together with zero, form a subgroup of F2^3: composition acts by addition on eight marked points, and projectivities fixing three points are identity. An elementary abelian 2-subgroup of PGL2 over the algebraic closure has rank <=2. To see it, conjugate a nonidentity involution to z->-z. A commuting element preserves its two fixed points and hence has form z->az or z->a/z. The first kind has at most identity and z->-z in an exponent-two group; the second kind is a single coset. Thus at most three bad point directions, and if three they are a binary line.

In the dual Fano plane these bad directions correspond to at most three lines, concurrent (each pair of chart cuts is bad when its annihilator is one of those directions). The graph of bad pairs is contained in the union of three triangles meeting at a common vertex. A clique has at most three vertices. Consequently whenever a contact has at least FOUR actual cone charts, there is at least one pair to which section 1 applies. In particular one-rank-six and two-rank-six local patterns cannot defeat this pair construction over the splitting field. The arithmetic goal is to find a good unordered pair over a useful descended field; a nonempty geometric bank does not guarantee an orbit degree prime to three.

Scope: this is a conditional exact point constructor from actual cone vertices, including unordered quadratic interchange, not a claim that any particular Galois orbit provides the needed global descent. It avoids the disproved stronger local conic cap exclusion and does not decide smooth or all isolated fourfolds.

Three archive lenses: [polar incidence Smith factors](https://github.com/eliottcassidy2000/math/commit/a653d7adf4944f61d4336ae896cc3727d258957e), [named secant margins](https://github.com/eliottcassidy2000/math/commit/23d1060e6f858b4dad276656976131b48c6eb602), [actual boundary subspaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871).
