# S135 transfer — algebraic factorial saddle, first correction, and the multivariate corner theorem

Read [S135/THM-1520](https://github.com/eliottcassidy2000/math/commit/a1ce61846ae87f51db57f8b0b8f17a1f134fafac). The archived one-sided charge argument reduces to the factorial functional L(v^k)=k!, but its complex saddle estimate lacked an explicit remainder. We give a purely algebraic dominated-convergence proof, the first uniform-in-m correction, and a multivariate extension for polynomials whose coordinatewise maximal exponent vector occurs in their support. This avoids the problematic analytical domination discussed in later sessions. We also transfer the result back to S134's complex auxiliary question.

## 1. One-variable factorial saddle without a saddle

Let p(v)=a v^D(1+b_1/v+...+b_D/v^D), D>=1, a!=0, all coefficients complex. Set b_0=1, R(s)=sum_{j=0}^D b_j s^j and (n)_j=n(n-1)...(n-j+1) falling factorial. Then exactly
    L(p^m)/(a^m(Dm)!) = sum_{j=0}^{Dm} [s^j] R(s)^m / (Dm)_j.
Choose C>=1 such that |b_j|<=binom(D,j)C^j for every j. Coefficientwise,
    |[s^j] R^m| <= binom(Dm,j) C^j,
so the normalized summands are dominated by C^j/j!, an absolutely summable sequence INDEPENDENT of m. For fixed j, the leading term in m chooses j distinct factors each contributing b_1 s. Thus the coefficient divided by (Dm)_j tends to (b_1/D)^j/j!. Dominated convergence proves the archived limit rigorously:
    L(p^m)/(a^m(Dm)!) -> exp(b_1/D).
The limiting value is nonzero regardless of phases. In particular a nonzero p has nonzero factorial moments for all sufficiently large m. No contour deformation or noncompact moment determinacy is required.

Effective O(1/m) for m>=2: organize Dm distinguishable slots into m labeled blocks of D. Select j slots uniformly without replacement, and give a block with r selected slots weight b_r/binom(D,r). The sum of products over all selections equals [s^j]R^m, exactly; divided by (Dm)_j this is the expected product divided by j!. If all selected slots lie in distinct blocks the product is (b_1/D)^j. A collision has probability <=binom(j,2)(D-1)/(Dm-1). Both products are bounded by C^j. Consequently
    | normalized moment - exp(b_1/D) |
      <= C^2 exp(C)(D-1)/(Dm-1) + sum_{j>Dm} C^j/j!.
For D=1 the collision term is zero and the exact truncated exponential is recovered. This provides a computable eventual nonvanishing threshold, closing the gap of HYP-8350 without assuming a Laplace tail estimate.

## 2. First correction and joint radial variables

Let L_r be the product factorial functional on r independent radial variables: L_r(v^alpha)=prod_i alpha_i!. Let p have a nonzero top coordinatewise corner monomial a v_1^D_1 ... v_r^D_r, with every exponent alpha in its support satisfying alpha_i<=D_i. Omit variables with D_i=0. Write
    p(v)=a v^D R(v_1^(-1),...,v_r^(-1)),
    R(s)=sum_{0<=alpha<=D} b_alpha s^alpha, b_0=1.
Define c_i=b_{e_i}/D_i, taking absent coefficients as zero. Set
    B = sum_i [b_{2e_i}/D_i^2 - (D_i-1)c_i^2/(2D_i)]
        + sum_{i<j}[b_{e_i+e_j}/(D_i D_j)-c_i c_j].
Then
    L_r(p^m)/(a^m prod_i(D_i m)!)
       = exp(sum_i c_i) * (1+B/m+O_p(m^(-2))).
In one variable this reads B=b_2/D^2-(D-1)b_1^2/(2D^3), with b_2=0 if D=1.

Proof. For each coordinate i sample j_i slots uniformly without replacement among its D_i m slots, grouped into the same m blocks. Independently sample the different coordinates. A block selected with multiindex alpha has weight b_alpha/prod_i binom(D_i,alpha_i). The coefficient [s^j]R^m divided by prod_i(D_i m)_{j_i} equals its expected product divided by prod_i j_i!, exactly as above. Choose C>=1 bounding the absolute weight of every block by C^{|alpha|}. All products are then <=C^{|j|}.

Without any block collision the product is prod_i c_i^{j_i}. Two selected slots of the same type i collide with probability (D_i-1)/(D_i m-1) = (D_i-1)/(D_i m)+O_D(m^-2); of different types they collide with probability 1/m. For exactly one colliding pair replace the corresponding singleton weights by b_{2e_i}/binom(D_i,2) or b_{e_i+e_j}/(D_i D_j). If D_i=1 the same-type event is impossible and its entire contribution is zero.

The sum over single pair corrections incurs error O_D(C^{|j|}|j|^4/m^2): two distinct pair-collision events have joint probability O_D(1/m^2), even when the pairs share a slot (three slots must occupy a common block). This follows by revealing up to four named slots, using independent type samples and at most a bounded number of excluded slots when sampling without replacement. The bound is uniform in admissible j, for m>=4. On outcomes with multiple collisions use the product bound and charge at most the number of ordered pairs of collision events. After division by prod_i j_i!, the errors sum absolutely. Extending the finite allowed ranges j_i<=D_i m to all j adds a faster-than-polynomial factorial tail.

Finally sum the zero-collision terms, and single-pair terms weighted by binom(j_i,2) or j_i j_j, using the exponential series. The latter contribute exp(sum c_i) times the stated coefficient B/m. This gives the expansion even when some c_i vanish (use powers with exponent 0 and avoid dividing by c_i).

This is a noncancellation theorem for a genuine multivariable slice of the factorial nullcone. It does NOT assume that a polynomial with two incomparable coordinatewise maximum monomials has such a corner; that is a separate problem. The first correction is exactly the pair-in-one-block term, and higher collisions are the remaining error, not a numerical factorial analogy.

## 3. Consequences for charge telescoping

For a polynomial in one circular Gaussian pair, with all charges deg_Z-deg_W nonnegative, the charge-0 part p_0(V), V=ZW, determines all pure moments by the archived telescoping identity. The proved limit forces p_0=0 if all pure moments vanish. Then every surviving monomial has charge>=m in P^m. For a probe Q, E[QP^m]=0 for m>deg_W Q (or the sharper max negative charge of Q). Thus the full one-sided branch of GMC(2) is rigorous.

More generally for r circular pairs, grade by a charge vector in Z^r. Suppose some real linear form ell takes strictly positive values on all nonzero charge vectors in the support. Then the only zero-charge products take the zero-charge part of every factor. If that radial polynomial has the corner property of section 2, the same theorem excludes a nonzero radial part. The remaining charges separate from zero by a fixed strictly positive ell-margin; any fixed probe has bounded opposite ell-charge, so eventual mixed vanishing follows. This is scoped to pointed charge supports and an actual radial corner, not all GMC in higher dimension.

## 4. Complex auxiliary follow-through to S134

The [previous transfer on independent real Gaussian polynomial auxiliaries](https://github.com/eliottcassidy2000/each-problem/commit/79a87bd00b768888b9755a8d26d59fe3672bf4be) proves only real central rank one/two auxiliaries survive. Here take an independent complex Gaussian pair A,B and a complex polynomial U in that pair with one-sided charge support. By telescoping its moments coincide exactly with those of p_0(AB), a one-variable factorial polynomial. The master identity Phi(-z g(z))=(h-zh')/h with h(0)!=0 and nonconstant z g(z) forces Phi to converge (root-coordinate inverse as in S134). The proven asymptotic shows a radial p_0 of degree D>=2 has moment sequence growing like a^m(Dm)! times a nonzero constant, which makes Phi have radius zero. Therefore p_0 has degree<=1.

If p_0 is constant, Phi(t)=exp(ct), and a nonconstant polynomial substitution cannot give the required nonconstant rational right side (logarithmic-residue obstruction). If p_0=aV+b with a!=0, Phi(t)=exp(bt)/(1-at); rationality forces b=0. Now (1+a z g(z))=(h/(h-zh')), and the same root multiplicity argument from S134 forces h affine; matching degree forces g constant. This is exactly the old rank-two complex MGF shape, up to scaling. In particular U=AB+A^k (k>=1) supplies arbitrarily high-degree complex auxiliaries with the same convergent MGF and same outer master moment counterexample, but DOES NOT produce a new inverse branch. Their extra positive-charge term is invisible to pure auxiliary moments. This is a legitimate high-degree polynomial with convergent formal complex moments, not a contradiction to the real-auxiliary result. Both-sign charges remain a new problem.

## 5. Exact replay and lateral roots

Checked the slot coefficient identity against literal polynomial multiplication by exhaustive combinations of slots for m=1,2,3 in three examples (153 exact integer/rational checks). Independently computed exact normalized moments at m=10,30,60 in each example. The first correction converges:
- D=(3), R=1-3s+2s²+s³: limit exp(-1), B=-1/9; m*(ratio/limit-1) at m=60 is -0.1110007687.
- D=(2,2), R=1+2s-3t+4st+s²+2t²: limit exp(-1/2), B=39/16; corresponding value 2.4957373304.
- D=(1,2), R=1+s+2t-st+3t²+4st²: limit exp(2), B=-1; corresponding value -0.970861955.

Replay slot logic: for each coordinate choose j_i slots among pairs (block b, position l) with b<m and l<D_i. Form counts alpha_b per block; multiply b_(alpha_b)/prod_i binom(D_i,alpha_(b,i)); sum over all choices. Compare to the exact coefficient of R^m. The analytical expansion above proves the limit and error, while these checks independently verify the physical block carrier, including mixed collision terms.

Three archive lenses inspected:
- [S140 truncated exponential and derangements](https://github.com/eliottcassidy2000/math/commit/c3c33bd463f3d642c2a0257fbc02d85af27907aa): D=1 is precisely the no-collision block case.
- [S145 Watson gauge/Gevrey estimate](https://github.com/eliottcassidy2000/math/commit/2472660ac7fe9e6dce3d37b810872b832c15dea0): coefficientwise domination removes the attempted contour, Liouville and moment-determinacy burden altogether.
- [S51e Rédei telescoping test](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e): exactness is not zero; charge telescoping proves a reduction, while the normalized coefficient limit actually proves nonvanishing. This distinction matters in both settings.

The peer's [Hall/physical filler counting](https://github.com/eliottcassidy2000/each-problem/commit/57a58dde92b738c8239981b5b7bb76e34979b21b) is a distinct mathematical use of physically named bins: here they retain same-block collisions after normalization. No general factorial conjecture, two-sided GMC(2) or arbitrary complex auxiliary classification follows.
