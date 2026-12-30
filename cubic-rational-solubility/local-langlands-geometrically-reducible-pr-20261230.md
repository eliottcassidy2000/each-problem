# Uniform PR affine decisions on geometrically reducible cubic families

2026-12-30. This is an unconditional scoped extension of the [cubic decision draft's elementary reductions](https://github.com/elliotglazer/cubic-rational-solubility/blob/main/paper/decision.tex), blob `f25c4aece301ca6159399426cce01ed394e85811`. It makes the uniform primitive-recursive (PR) bounds explicit in arbitrary arity; it does not solve geometrically integral smooth cubic surfaces. The preceding [conditional bounded Mordell–Weil compiler](https://github.com/eliottcassidy2000/each-problem/commit/e18546be0743d8fb332da98d350afbb4de62affc) addresses a different branch.

**Theorem.** Given a rational polynomial of total degree at most three in any finite number of variables, there is a uniform PR algorithm which detects the geometrically reducible branch and decides rational zero existence on that branch (with an actual rational witness when positive). The same holds for every input of degree ≤2. One can more generally specify a rational hyperplane to be excluded after homogenization. In arbitrary arity the rational singular noncone marked-point branch also gives a PR affine witness, provided such a rational singular point is supplied. These statements need no Sha finiteness, rank theorem, Hasse-principle conjecture, or general absolute-factorization oracle.

Throughout, finite loops have PR bounds in the integer input code. We use the elementary polynomial-grid fact: a nonzero polynomial of total degree ≤d over a characteristic-zero field cannot vanish on the entire grid {0,...,d}^N. Proof by induction on N using the univariate root bound. Coefficient heights are ordinary maximum absolute coefficient after clearing denominators.

## 1. Bounded factorization over Q

Homogenize the polynomial to F in N variables, retaining the nonzero rational linear form L that must not vanish. Clear denominators and divide out integer content. Homogeneous factors are homogeneous. To factor over Q, substitute X_i=T^(4^(i−1)) for i=1,...,N. On monomials of total degree ≤3 this is injective (base-four digits), and product substitution preserves the polynomial identity. If F is reducible, Gauss's lemma supplies primitive integral factors; their substitutions are nonconstant integral factors of the univariate image.

Write H≥1 for the largest absolute coefficient of the univariate image and D for its degree (D<4^N). Every root has absolute value ≤1+H by Cauchy's bound. The leading coefficient of an integral factor divides the leading coefficient of the image, and thus has magnitude at most H. The elementary symmetric formulas bound all factor coefficients by H(2+H)^D. As substitution is injective on each factor's monomials, this also bounds the multivariate factor coefficients.

Enumerate integer coefficient lists within that box for pairs of positive-degree homogeneous polynomials of degrees summing to deg F, and test their product literally. This is PR, uniformly in N and H, though not practical. It finds a factorization whenever one exists and otherwise proves Q-irreducibility. Recursing on degrees (at most three) gives every irreducible factor. A product vanishes off L=0 exactly when one of its factors vanishes there. Linear factors reduce to Gaussian elimination.

## 2. Quadratic factors with the affine guard

Represent the quadratic as a symmetric rational form Q, with bilinear form B. Compute its radical R by rational linear algebra. If L is nonzero on R, a basis element gives a zero off the forbidden hyperplane. Otherwise descend both Q and L to a rational complement of R, where Q is nonsingular. A zero-dimensional or one-dimensional quotient is trivial. In larger dimension, clear denominators and apply [Cassels' 1955 small-zero theorem](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/bounds-for-the-least-solutions-of-homogeneous-quadratic-equations/9C3C57BC5549819DF3DBF5F3BC42DCE8): an isotropic integral quadratic form with symmetric entries q_ij in r variables has a nonzero integer zero of max-norm at most (3 sum_ij |q_ij|)^((r−1)/2). A convenient integer bound is max(1,3 sum_ij |q_ij|)^r. Enumerate this finite box. If empty, no nonzero rational zero exists. Otherwise take the zero z; if L(z)≠0 it already works.

If L(z)=0 and L on the quotient is nonzero, choose w in {0,1,2}^r with B(z,w)L(w)≠0. This product is a nonzero polynomial because z≠0 and Q is nonsingular. The point

    y=Q(w) z − 2B(z,w) w

has Q(y)=0 and L(y)=−2B(z,w)L(w)≠0. This is an explicit rational residual point with PR coordinate bound. If L descends to zero, there can be no affine zero. Return to the original coordinates and dehomogenize if appropriate. Thus the degree-two elimination is PR even when the first isotropic point lies at infinity.

## 3. Absolutely reducible but Q-irreducible cubic without an absolute-factorization oracle

Let F homogeneous cubic be irreducible over Q. If reducible over the algebraic closure, the geometric factors are distinct and permuted transitively by Galois, hence have equal degree. Since their total degree is three, there must be exactly three linear factors. Distinctness follows from characteristic zero: a repeated absolute factor of an irreducible polynomial over a perfect field would make the polynomial inseparable (equivalently use the partial derivatives). We now detect this exact situation with fixed-degree algebraic arithmetic.

1. Choose v∈{0,1,2,3}^N with F(v)≠0.
2. For each x∈{0,...,6}^N compute the discriminant in t of F(x+tv). This is a polynomial D(x) of degree ≤6: the cubic coefficient is constant F(v), and the remaining coefficients in descending order have degrees one, two, three. Search for a nonzero D(x).
3. If no such x exists, the cubic is not absolutely split into distinct linear factors. Indeed in the split case write F=F(v)∏ L_j with L_j(v)=1. The roots of F(X+tv) are −L_j(X), and D(X)=F(v)^4∏_{i<j}(L_i(X)−L_j(X))² is a nonzero polynomial of degree six. The grid detects it.
4. If D(x)≠0, solve the single cubic F(x+tv) over its splitting field K, degree ≤6. For each root t_j, compute the rational-over-K linear form

       L_j(Y)= (∇F(x+t_j v)·Y)/(∇F(x+t_j v)·v).

   The denominators are nonzero, since the roots are simple. Form the product and test the exact identity F(Y)=F(v)∏_j L_j(Y).

In the split case the gradient at the point on one factor is proportional to that factor's coefficient vector (the other two factors do not vanish because the root is simple), so this recovers the exact normalized factors. Conversely if the tested identity holds we literally have three linear factors. If it fails, absolute irreducibility follows from the Q-irreducible cubic degree argument. This is a PR absolute-reducibility test; no unbounded search for a field or for a factorization is needed.

The only algebraic number computations here involve polynomials of degree at most six and explicit linear algebra. For example, the cubic's splitting field can be built by factoring a univariate polynomial over Q using bounded coefficient enumeration, adjoining one root, and factoring the remaining quadratic. Arithmetic and equality use the finite-dimensional field basis; field degrees and coefficient heights have PR bounds. Exact product tests compare the at most binom(N+2,3) cubic coefficients.

If split, rational F-zeroes are precisely the common kernel of all three L_j. A rational zero annihilates at least one factor and therefore all its Galois conjugates; transitivity, with preserved normalization L_j(v)=1, gives all three. Expand the coefficients in a Q-basis of K and solve the resulting rational linear system. A rational point off L=0 exists iff the restriction of L to this common kernel is nonzero; a basis vector with nonzero evaluation provides an explicit witness. This completes the geometrically reducible branch of arbitrary arity.

## 4. A marked singular point off the cone radical

For a homogeneous cubic F let T be its symmetric trilinear polarization, T(P,P,P)=F(P). A rational singular point P satisfies F(P)=0 and T(P,P,w)=0 for all w. If L(P)≠0 it is already an affine witness. If L(P)=0 and P is not a cone direction, the quadratic Q_P(w)=3T(P,w,w) is nonzero. Indeed vanishing identically would give T(P,u,v)=0 by polarization, exactly the cone-radical condition.

Choose w∈{0,1,2,3}^N with L(w)Q_P(w)≠0 by the grid fact. Then

    F(w+tP)=F(w)+tQ_P(w),
    t=−F(w)/Q_P(w)

gives a rational zero and L(w+tP)=L(w)≠0. This explicit converter uses only bounded arithmetic in the input and the marked singular point; it makes no claim to find such a point on an arbitrary singular locus. Cone directions with L=0 can be removed by taking a rational complement of the radical T(P,−,−)=0; any cone direction where L is nonzero gives a rational zero directly.

## Scope

These algorithms yield PR positive height bounds (take a finite coefficient box maximum) and PR negative decisions for the entire geometrically reducible family, not just fixed examples or fixed arity. The key certificate is a marked rank-one gradient decomposition of a cubic tested on a single rational transverse line. This resembles the repository's marked-port and finite-fibre proofs: keep the named gradients, not their scalar product alone, and only then descend the common kernel. The general geometrically integral branch, finding rational singular points in arbitrary positive-dimensional singular loci, and the simultaneous twist and Brauer–Manin termination gates remain separate.
