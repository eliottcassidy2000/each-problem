# Exact inert cubic-surface point count by the two-coefficient polynomial pencil

2026-12-30. Completes [Hadamard's finite residue smooth-point proof and observed minimum](https://app.slack.com/archives/C0CR5PHT4LR/p1798637682623959). Over every finite field k=F_q, K=F_(q³), set
    f(x)=N_K/k(x)+Tr_K/k(u x)+c.
For u!=0 put U=N(u) and h=# distinct k-roots of T²+cT−U. Then the EXACT AFFINE count is
    # {x∈K:f(x)=0} = q²−q+1+q h.
There is exactly one singular affine point if h=1, and none otherwise. Hence the number of smooth affine points is respectively q²−q+1, q², q²+q+1 as that quadratic has 0,1,2 distinct k-roots. This holds in characteristic 2 and 3 as well. For u=0,c!=0 the count is q²+q+1, all smooth, by norm surjectivity; u=c=0 has just one affine point and it is singular. In particular the exact minimum among nonzero parameter pairs is q²−q+1 at every prime power q, since an irreducible monic quadratic over k has nonzero constant term and every nonzero U is a norm. No Lang–Weil bound, prime cutoff, or classification of cubic surfaces is used.

## Proof by root-line counting
Normalize y=u x. Then N(y)+U Tr(y)+U c=0. For t,s in k consider the q² monic cubic polynomials
    P_(t,s)(Z)=Z³−t Z²+s Z+U(t+c).
A non-base-field element y of K satisfies the normalized equation precisely when its minimal polynomial belongs to this pencil. Each irreducible polynomial in the pencil contributes three such elements. Base-field elements y satisfy y³+3Uy+Uc=0; let B be the number of distinct roots of this last polynomial (including possible characteristic-three multiplicity, counted once).

Let n_j denote the number of polynomials in the pencil with exactly j distinct k-roots. Thus n_0 counts its irreducible cubics. For each r in k the condition P(r)=0 defines one affine line in the (t,s) plane: for r=0 it is t=-c, and for r!=0 it is
    r s+(U-r²)t+r³+Uc=0.
Each root-line contains q parameter points, so sum j n_j=q²=sum n_j, yielding n_0=n_2+2n_3. Let P be the total number of unordered pairs of distinct roots, summed over all polynomials, so P=n_2+3n_3. Then
    3 n_0=2P+n_2.

For r,s distinct nonzero, the two root-lines are parallel exactly when rs=-U (compare normalized t coefficients). They coincide exactly when ALSO r+s=-c (compare constant terms using rs=-U). The r=0 vertical line is never parallel to another. Put e=# roots of r²=-U and e_0=# such roots with 2r+c=0. Let c_0 be 1 if T²+cT−U has two distinct k-roots, and 0 otherwise. The number of distinct unordered parallel pairs is (q-1-e)/2, because r↦-U/r is an involution with e fixed points. Each nonparallel pair contributes one, each coincident pair q, each other parallel pair zero. Hence
    P=binom(q,2)−(q−1−e)/2+q c_0.

A monic cubic with exactly two distinct k-roots has a uniquely specified repeated root r and distinct simple root s. The pencil condition is
    (r²+U)s+U(2r+c)=0.
For each of the q−e values r with r²+U!=0, there is exactly one s, excluded if s=r. The excluded values are precisely the B−e_0 nonexceptional base roots. For an exceptional r (r²=-U), there are q−1 distinct simple roots when 2r+c=0, otherwise none. This counting argument remains valid for characteristic 2 or 3 because it uses the multiplicities of factorizations, not formal derivatives as a root-count proxy. Thus
    n_2=q−e−B+q e_0.

Finally the number of affine x equals 3n_0+B=2P+n_2+B. Substitute the formulas:
    2P+n_2+B = q²−q+1+q(2c_0+e_0).
The quadratic's distinct-root count is exactly h=2c_0+e_0. This proves the count.

At a singular point the norm derivative gives N(x)/x=-u, and x cannot be zero. Write n=N(x); then n²=-U, x=-n/u, and f(x)=c−2n. Thus a singular point exists iff -n is a repeated root of T²+cT−U, and there is exactly one in that case. In characteristic two, squaring is bijective, so the same assertion holds. This proves the smooth count.

## Split, mixed and ramified affine gates
For a split cubic étale algebra the affine equation is x1 x2 x3+u1 x1+u2 x2+u3 x3+c=0. Choose x1,x2 with x1x2+u3!=0 (always possible even q=2), solve x3. For k×F_(q²), choose y with N(y)+u0!=0 (norm surjectivity), solve the degree-one coordinate. In both cases an actual affine smooth point is obtained, rather than only a point at infinity. The same linear solve works for a simple factor times a double local factor since its quadratic norm takes both zero and one values. A totally nonreduced triple local algebra k[epsilon]/epsilon³ has norm a³ and trace 3a; its trace-form affine smooth gate is precisely a simple k-root of the resulting binary cubic a³+3u0 a+c. This last degenerate residue type is not covered by the good-reduction blanket claim, but the preceding local-box algorithm can price it separately. For general separable cubic étale types no residue cutoff is needed.

The results concern precisely the local norm-trace surface equation. They do not establish its Hasse principle, a smooth global seed, or quintic-field descent.
