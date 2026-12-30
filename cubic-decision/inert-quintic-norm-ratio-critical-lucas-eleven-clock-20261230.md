# The inert quintic norm-ratio map has only two critical values (the Lucas 11 clock)

2026-12-30. Extends [Euler's exact inert residue image census](https://github.com/eliottcassidy2000/each-problem/commit/095aff344d39ff12ded736e2df655eedc3829d6a) and [the exact nonsplit unit gate](https://github.com/eliottcassidy2000/each-problem/commit/e88be1a7f082b4e421b14b980d030b248c86f292). This settles its derivative obstruction, not global generator existence.

For k=F_q and L=F_(q^5) let tau generate Gal(L/k). On the projective nonzero trace-zero four-space define
    R(z)=N(z/(z+tau z)).
Every denominator is nonzero there: if tau z=-z, iterate five times to obtain z=-z; in characteristic two this instead gives tau z=z, and Tr(z)=5z=z, a contradiction. In odd characteristic the first equation already forces z=0. This is the two-directed-shift ratio after normalizing the generator; the choice of the other nonreciprocal direction changes the sign/reciprocal as appropriate.

**Theorem.** Every critical value of R over the algebraic closure on the torus of nonzero coordinates and nonzero adjacent sums satisfies
    R²−11R−1=0.
Over k, each of those distinct roots lying in k has exactly q+1 critical projective k-points in this trace-zero chart. Every other residue solution is smooth and gives a Hensel lift to any p-adic target in that residue class at an inert unramified prime. In particular at q≡±2 mod5 no critical points exist over k; at q=5 there is one critical value, 3, with 6 critical points. The first-residue image surjectivity for all q still needs proof; smoothness alone is not existence.

## 1. Log derivative and the constant Möbius recurrence
For a trace-zero perturbation w, the log derivative is
    d log R_z(w)=Tr[w(1/z−1/(z+tau z)−1/(tau^-1 z+z))].
Trace pairing is nondegenerate, and the annihilator of its trace-zero space is k. In split coordinates x_0,...,x_4, indices mod5, the critical condition is exactly that the five expressions
    1/x_i−1/(x_i+x_(i+1))−1/(x_(i-1)+x_i)
have one common value gamma. Put u_i=x_i/(x_i+x_(i+1)); these are all nonzero and none is one. Multiplying by x_i gives the crucial identity
    gamma x_i = u_(i-1)−u_i.
If gamma=0, every u_i=u and x_(i+1)/x_i=(1-u)/u=r with r^5=1. For char!=5 trace zero excludes r=1, while in char5 the only possibility is r=1 and u=1/2. Put C=u(u−1).

If gamma!=0, all adjacent u_i differ. Using x_(i+1)/x_i=(1-u_i)/u_i gives
    u_i(u_(i+1)−1)=u_(i-1)(u_i−1).
Thus the edge product is a constant C!=0, and the entire sequence follows the one Möbius map
    u_(i+1)=1+C/u_i,    M=[[1,C],[1,0]].
Since u_0 is not fixed and its orbit has prime period five, M^5 is a scalar matrix. Direct multiplication gives off-diagonal entries C(1+3C+C²) and (1+3C+C²); hence
    C²+3C+1=0,    M^5=(C+2C²)I.
These conditions also hold in the gamma=0 branch: when r≠1 the eigenvalues u,1-u have primitive fifth-root ratio, and when char5 and u=1/2 the same M has unipotent projective order5. Finally
    M[u_i,1]^T=u_i[u_(i+1),1]^T,
so R=prod u_i=C+2C². Eliminating C gives R²−11R−1=0, valid also in characteristic five by direct substitution. For char≠5 the two C-roots correspond bijectively to the two possible R-roots; in char5 there is one of each.

## 2. Exact rational critical-point count over finite fields

Fix C in k solving C²+3C+1=0 and let M act as above. In the gamma!=0 branch, scale z by gamma so gamma becomes one (the derivative coefficient scales inversely to the vector). We have
    tau u=M(u),    z=tau^-1 u−u.
The semilinear projective action M^-1 tau has order five. Since M^5 is scalar, rescale its linear lift by an element whose norm cancels that scalar (finite-field norm surjectivity), obtaining a true semilinear action of order five on L². Finite-field Hilbert90 / ordinary linear descent yields a two-dimensional fixed vector space over k; its invariant projective lines are exactly P¹(k), so there are q+1 solutions to tau u=M(u) in P¹(L). The k-rational solutions are precisely the fixed points of M, with count f=2,0,1 according as q≡1 mod5, q≡−1 mod5, or char5. (The characteristic polynomial of M has eigenvalue ratio a nontrivial fifth root or is nontrivial unipotent in char5.) No other residue q permits a C-root.

Every nonfixed solution has degree five, hence its orbit contains none of 0,1,infinity. Define z=tau^-1 u−u; it is nonzero, trace-zero, and the recurrence gives u=z/(z+tau z). Its common derivative coefficient is one by the displayed log-derivative identity. The construction is injective on these q+1-f projective z lines because u is recovered from z independent of scaling.

The gamma=0 branch gives exactly f more lines: for each fixed point u of M in k, r=(1-u)/u has fifth power one. The eigen-equation tau z=r z has a unique projective k-line of nonzero solutions by elementary cyclic Hilbert90 (also r=1 in char5); the trace vanishes as above. All these are admissible and disjoint from gamma!=0. Thus there are exactly q+1 critical projective points per critical value.

## 3. Actual local lifting
For an unramified inert completion, any noncritical residue preimage yields a nonzero partial derivative of R in a trace-zero integral basis. Hensel then solves R(z)=target for every target lifting that residue. The map 1−tau from integral elements to integral trace-zero is surjective: its reduction surjects on the trace-zero finite field by finite additive Hilbert90, and iterative digit lifting gives surjectivity over the complete local ring (trace maps are surjective for unramified extensions). Hence the Hensel z really is alpha−tau alpha; its nonzero residue makes alpha primitive over the local prime degree extension. This proves a literal higher-precision lifting criterion, not merely the cardinality of the first-residue image.

The exceptional two values are a sharp arithmetic register: only those need further derivative analysis or an alternative smooth residue point. No assertion is made that they lack smooth points, or that every first-residue target is attained over all finite fields.
