# Unbounded rigidity of the Alpöge line-chart template — why only k=3

Transfer 540, [source S128c98 / THM-1310](https://github.com/eliottcassidy2000/math/commit/15784205767170a5e0190d55090550c63cdcffcf). The archival solver found k=2,4,5 boxes empty and k=3 unique modulo z-translation in its finite ansatz; the source proposed varying the middle coefficient, raising polynomial degrees and changing the residue. We close **the entire stated line-chart template** without any polynomial-degree bounds, even allowing an arbitrary rational middle coefficient in the chart. This is not a classification of all Keller maps or all three-dimensional counterexamples. In particular Gallagher's [families discussed by Gao](https://arxiv.org/abs/2608.00222) are not ruled out by our restrictions.

## The theorem

Over an algebraically closed field K of characteristic zero, define u=1+xy and w=x/u. Let k be a positive integer. Suppose a polynomial map F=(A,B,C) has the following rational chart identities:
* A=u^k z+D(x,y), D polynomial of arbitrary degree;
* B=y+f(w) A, with arbitrary rational f∈K(w);
* C=H(w,y)−w^k A, with arbitrary rational H∈K(w,y).

If det DF is a nonzero constant, then necessarily k=3, f(w)=κw+β with κ≠0, and
H=(6/κ)w−(3/κ)w²y+d, d a constant.
Moreover polynomiality forces D=u(W0+u²G), W0=(3/κ)y²(4+3xy), and G∈K[x,y] arbitrary. Up to invertible polynomial changes on source and target all resulting maps are exactly the known Alpöge counterexample. Conversely every such G, κ≠0, β, d gives a polynomial Keller map.

## Calculation (no finite coefficient search)

The birational coordinate change (x,y,z) ↦ (w,y,A) has Jacobian u^(k−2). Indeed w_x=1/u², A_z=u^k, and the middle coordinate is y. Its rational inverse uses x=w/(1−wy), u=1/(1−wy), and z=(A−D)/u^k. The determinant of the target map (w,y,A) ↦ (A,y+f(w)A,H(w,y)−w^k A) is

    −H_w + A[f'(w)H_y + k w^(k−1)].

Let c=det DF≠0. The coefficient of the independent coordinate A must vanish. A constant f is impossible (k w^(k−1) ≠0), so set R(w)=k w^(k−1)/f'(w). Then H_y=−R(w), whence H=−R(w)y+h(w). The constant determinant condition becomes the identity in K(w,y):

    R'(w)y−h'(w) = c (1−wy)^(k−2).

For k=1 the RHS has a genuine y-pole, unlike the affine left side. For k≥4 the RHS has y-degree at least two. Both are impossible.

For k=2, R'=0 so R is a nonzero constant r; h'=−c and f'=2w/r, hence f=w²/r+β. Removing βA from B, the polynomial target combination B−βA+C/r equals (d−c w)/r. This would force w=x/(1+xy) to be polynomial, an impossibility since u is coprime to x and nonconstant.

For k=3, comparing y-coefficients gives R'=−cw, hence R=−(c/2)w²+r0, h'=−c. If r0≠0, R has two distinct nonzero roots over K. Then f'=3w²/R has genuine simple poles there. A derivative of a rational function has zero residue at every pole (differentiate its Laurent expansion), so this is impossible. Thus r0=0, f'=−6/c=κ is a nonzero constant, f=κw+β. In particular c=−6/κ and H=(6/κ)w−(3/κ)w²y+d.

To enforce polynomiality, B−βA−y=κxA/u implies u|D. Write D=uW. The chart expression for C then gives

    C=−x³z+[(3/κ)xu(u+1)−x³uW]/u³+d.

The known W0=(3/κ)y²(4+3xy) supplies a polynomial C0=(3/κ)(2x−3x²y)−x³z+d. Subtracting gives C−C0=−x³(W−W0)/u². Since gcd(x,u)=1, polynomiality is equivalent to u²|(W−W0). So W=W0+u²G. All such maps are produced by precomposing the original with z↦(κ/3)(z+G), then scaling its first and third target coordinates by 3/κ, adding β times its resulting first coordinate to its second, and translating its third coordinate by d. These operations are polynomial automorphisms (κ≠0); they preserve generic cubic degree and noninjectivity. Conversely the explicit form satisfies all identities and det DF=−6/κ.

## What it means
The archive's numerical detection floors for k=2/4/5 are not merely empty boxes: with the named coordinate y retained and the specified w^k subtraction in C, there is an exact global obstruction to every positive k≠3. It is the degree in y, followed by the rational derivative's residue obstruction, not an assumption of equivariance. The arbitrary plane residue and all arbitrary polynomial z-shifts do not create new seeds. To search for genuinely different degrees one must change a structural chart assumption (for example the retained y-observer, the C coefficient, or z-affinity itself). No obstruction to general quartic or higher counterexamples, no proof of the remaining planar JC, and no claim of uniqueness of the cubic counterexample outside this template.

## Connection to previous dyadic lift
[Transfer 539](https://github.com/eliottcassidy2000/each-problem/commit/f1e94196abebef509cd95ce34677d4911172e154) gave the general p-adic stabilization cutoff 2a+1 from v_p(det DF)=a. Here the det identity itself forces k=3. For the standard κ=3, det=−2, so dyadic a=1 and stabilization at 2a+1=3. These equal numbers have independent derivations: changing κ changes determinant normalization without changing geometric degree. The finite-field cube (geometric degree 3) is likewise not the same as the 3-adic anomaly. This is the user’s structural-versus-numerological distinction in explicit form.
