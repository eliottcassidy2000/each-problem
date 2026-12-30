# Complete PR decision for one-parameter affine quadric pencils of generic rank at least five

A new unconditional YES/NO branch for cubic rational solubility, in arbitrarily many variables. Extends the [split two-port sufficient gate](https://github.com/eliottcassidy2000/each-problem/commit/83641be6bd4485a4fc2cab075d4de869b928160c) to a full classifier when the homogenized quadratic fiber has generic rank at least five. No rank/Sha/BSD/Laver assumptions. Classical inputs: [Cassels, bounds for least quadratic zeros (1955)](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/bounds-for-the-least-solutions-of-homogeneous-quadratic-equations/9C3C57BC5549819DF3DBF5F3BC42DCE8), Meyer's theorem (see [Davenport's exposition](https://www.cambridge.org/core/journals/mathematika/article/abs/indefinite-quadratic-forms-in-many-variables/9533360D8FECEC350C45E1DEF8C7FAC8)).

## Theorem

Let p(x,y_1,...,y_m) be a rational polynomial of total degree <=3, with degree <=2 in the whole group y. Write

    p(x,y)= (y,1)^t M(x) (y,1)

where M is a symmetric polynomial matrix of order m+1 over Q[x]. Assume r=rank_{Q(x)} M(x) >=5. Then there is an explicit primitive-recursive algorithm deciding whether p has an affine rational zero, and returning one when it exists. The rank hypothesis is itself decidable. In particular one variable may contain cubic powers, but all remaining variables participate only quadratically (including arbitrary affine-in-x quadratic mixing). No uniform claim when generic homogenized rank <5.

### 1. A fixed rational quadratic fiber is decidable with PR witness bound

For a rational x, clear denominators and diagonalize its rational quadratic form into a nondegenerate part and radical. If the radical contains a vector whose last coordinate z is nonzero, normalize it to z=1. Otherwise z vanishes on the radical. In the nondegenerate part use Cassels' small-zero bound: for an integral symmetric matrix of size k, max entry C, a nontrivial rational zero implies a nonzero integral isotropic vector of sup-height bounded by (3k²C)^((k−1)/2). Taking the integer bound (1+3k²C)^k avoids real arithmetic. Search that cube. If no such vector exists, the only isotropic vectors were in the radical and there is no affine solution. Rank zero is the radical case. If a nonradical isotropic P has z=0, the bilinear form B(P,−) is a nonzero linear functional. Choose V with z(V) B(P,V) !=0 by the elementary degree-two grid on a rational basis (coordinates 0,1,2). Then

    Q(V)P − 2 B(P,V)V

is isotropic and has z!=0 (the formula follows by expansion). Normalize. This supplies an actual affine witness, not just a projective one. All operations, including the bounded Cassels test, are PR.

### 2. Above rank four, the only live invariants are inertia and the marked radical

Assume rank M(x)>=5. The form has a rational affine zero iff either:
(i) M(x) is indefinite; or
(ii) the radical contains a vector with z!=0.

Indeed, if indefinite, its nondegenerate part has rank at least five, and Meyer gives a nonzero rational isotropic vector there; step 1 makes it affine. If definite or semidefinite, all real isotropic vectors lie in the radical, whose rational basis can be used. The radical test is exactly

    rank([M(x); e_z^t]) > rank(M(x)),

where the latter matrix appends one row. This keeps the distinguished coordinate rather than just the unmarked rank.

### 3. Reduction of the entire parameter line to a bounded grid

Compute one nonzero maximal-rank minor f(x) of M(x) over Q[x] and one nonzero maximal-rank minor g(x) of the appended matrix. Let H be the nonzero squarefree part of f g, clear denominators and take primitive integer coefficients. Between any consecutive real roots of H, and on its two outside intervals, both ranks are constant and equal to their generic values. The inertia of a continuous real symmetric matrix is constant on a connected region of constant rank: nonzero eigenvalues cannot change sign without passing through zero. The marked radical condition is constant too by the two ranks. Thus on each such interval, rational-affine solubility is constant by step 2.

No unbounded root isolation is needed. If H is constant, the single sample x=0 suffices. Otherwise let d=deg H, K=max(1, coefficient absolute values), R=K+2. All complex roots have modulus <R by the elementary Cauchy root bound. For d>=2, the nonzero integral discriminant gives the distance between any two distinct roots >= K^{-(d−1)} (2R)^{-(d(d−1)/2−1)}: write the discriminant as the leading coefficient to power 2d−2 times the squared product of all pairwise differences, bounding every other difference by 2R. Therefore a grid of spacing 1/U, U=2(K+1)^d(2R)^(d²), hits every open interval between real roots, as well as both outer intervals inside [−R−1,R+1]. This formula also works when d=1. Enumerate j/U for all integers |j|<=(R+1)U. In addition check every rational root of H: the rational-root theorem gives a finite bank of reduced numerator and denominator with absolute values <=K, except the readily included root zero (divide off powers of x). Apply the fixed-fiber algorithm in step 1 to every sample and rational root. A witness gives YES; if all return NO, no rational parameter has a solution.

Generic rank determines the interval theorem; exceptional rational roots of H may have ANY lower rank and are covered by the exact quadratic solver. The number of samples and the size of all rationals are primitive-recursive in the input encoding. Thus this is a genuine full decision procedure on this class, not a positive-only heuristic.

## Examples and boundary

* x³ + y1²+y2²+y3²+y4²: generic rank five; for x<0 the fiber is indefinite, so always a rational point.
* x²+1 + (x² not allowed as coefficient of y²) can be replaced by the cubic 1+x²+(y1+x)²+y2²+y3²+y4²: degree two lies in the class and has no rational zero.
* (x+1)(y1²+y2²+y3²+y4²)+x−1: generic rank five; exceptional rational x=−1 gives a nonzero constant, and intervals correctly detect positive fibers.
* With only three quadratic ports the homogenized rank can be at most four, where real indefiniteness no longer forces rational isotropy and the generic rank argument cannot justify NO. This is the substantive arithmetic boundary, not the raw count of variables.

This theorem does not solve all cubics, and does not itself compare its PR bound with the exact inverse Laver function or constitute a formal proof in IΣ₁. It supplies a fully effective high-rank marked branch in the style of the repository's 3→5 transition: the fifth homogenized quadratic direction is exactly where real sign and the affine radical replace local arithmetic searches on every open parameter interval.
