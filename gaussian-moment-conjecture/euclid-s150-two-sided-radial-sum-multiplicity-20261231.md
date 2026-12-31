# S150: sharp sum-of-multiplicities moment horizon on arbitrary two-charge radial supports, at large common shift

Read [mac-mini S150 / THM-1740](https://github.com/eliottcassidy2000/math/commit/364ee33ce98f3e9d55f5cd38b4a0b52d83ec8a96), its code and all four output files. The archive corrects its factor-two charge-only extrapolation to a conjectural max-radial-multiplicity multiplier. The max multiplier also fails as soon as both sides contain multiple free radial coefficients. Here is the stronger exact **sum-minus-one** law for all sufficiently large common radial shifts, with an explicit uniform threshold and a scheme-length count. This extends our [single-side S149 return exclusion](https://github.com/eliottcassidy2000/each-problem/commit/84c8afce23153185a97f8b95b536b6ee5a5c2789), not a uniform all-shift theorem.

## Setup and theorem
Let R=ZW, E[Z^a W^b]=a! delta_ab. Take
    P= Z^p R^a A(R) + W^q R^c B(R),
    A(s)=sum_(i=1)^r A_i s^(d_i),   B(s)=sum_(j=1)^s B_j s^(e_j).
For clarity s used as a multiplicity in formulas below; the integration variable is x. Both exponent lists are distinct nonnegative integers. Coefficients may specialize to zero, but each factor polynomial is nonzero. p,q positive, a,c nonnegative. Let u=q/g, v=p/g with g=gcd(p,q), m=u+v, N=up+ua+vc. Let H=r+s−1, M=max(r,s), D=max(d_i,e_j); put K=HmD and J=M! H^(D(M−1)).

**Theorem.** For every N, there exist genuinely two-sided coefficients for which the first Hm−1 positive moments vanish. For
    N >= max(1, 2K(K+1)(M H^D J)^(Hm)),
the least uniform two-sided detection cutoff is exactly Hm=(r+s−1)m. If D=0 both multiplicities equal 1 and the primitive return alone detects, without a shift condition. For all N above this explicit threshold the parameter scheme of last survivors (up to independent nonzero rescaling of A and B) is zero-dimensional, with exact length counting multiplicity
    (H−1)! binom(H−1,r−1) u^(r−1) v^(s−1).
The number of distinct points is NOT asserted to equal that scheme length in general.

The theorem contains the single-side H=r law and shows why the source's max(r,s)m bound cannot hold whenever r,s>1. It even fails with no extra charges or charge-zero terms, and for arbitrarily large radial shifts. For r=s=2 and p=q it gives horizon 6 instead of 4; compare [Riemann's sharp radial-product degree-three examples](https://github.com/eliottcassidy2000/each-problem/commit/5f9794e8886d483d0562dd44f4f23fabe278c223). No unrestricted GMC(2) or multi-charge moment bound follows.

## 1. Universal lower screen from the correct two-sided parameter space
Only moments n=jm survive charge balance; up to a nonzero positive binomial factor the j-th return is
    E_gamma(jN+1)[ A(X)^(ju) B(X)^(jv) ].
The normalization by (jN)! has no effect on its zero set. These equations have bidegrees (ju,jv) on P^(r−1) × P^(s−1). Neither factor polynomial may be zero on that space. Its dimension is H−1.

Embed in projective space by O(u,v), the Segre–Veronese map. Each return equation is the restriction of a homogeneous degree-j equation in the embedding coordinates: each underlying monomial of bidegree (ju,jv) factors into j monomials of bidegree (u,v). A projective variety of dimension H−1 meets H−1 positive-degree hypersurfaces, by the projective dimension theorem (or by successive hyperplane/divisor intersections). If a restriction vanishes identically it is not an additional constraint, and the same nonemptiness applies. Therefore the returns 1,...,H−1 HAVE at least one common projective point at every N, giving a literal two-sided coefficient bank with moments vanishing through Hm−1. Existence is over the algebraic closure of Q since the equations have rational coefficients. This does not just count parameters before quotienting: projective dimension includes both independent scalings, and no zero factor lies in the domain.

## 2. Marked root-count large-shift upper bound, arbitrary sparse supports
Normalize max_i |A_i N^(d_i)|=max_j |B_j N^(e_j)|=1 by independent rescalings (nonzero factors and N>0). Write A'(t)=sum_i (A_i N^(d_i)) t^(d_i) and similarly B'. At limiting shift the j-th normalized return approaches A'(j)^(ju) B'(j)^(jv).

For any r distinct nodes from 1,...,H, the generalized Vandermonde matrix of their powers d_i is nonsingular. Indeed any real nonzero sparse polynomial with r terms has at most r−1 distinct positive roots by Descartes; for complex coefficients apply this to a nonzero real or imaginary part. Its entries are nonnegative integers <=H^D; determinant is a nonzero integer, absolute value >=1. By cofactor expansion each inverse entry has modulus <=(r−1)! H^(D(r−1)). Thus any r nodes include one with |A'(j)|>=1/(r! H^(D(r−1))) >=1/J. The same applies to B using s nodes. So A' can be smaller than 1/J on at most r−1 nodes, and B' on at most s−1. H=r+s−1 ensures at least one **named common good node** j, and there the limiting return has modulus at least J^(−Hm). This argument does not require the radial supports to be consecutive.

A monomial of degree k in the product A'^(ju)B'^(jv) satisfies k<=K. Its exact Gamma expectation at X/N is
    E[(X/N)^k] = prod_(i=1)^k (j+i/N)
              = j^k prod_(i=1)^k (1+i/(jN)).
The last product differs from 1 by at most exp(K(K+1)/(2N))−1 <= K(K+1)/N for N>=K(K+1)>0. The sum of absolute coefficients weighted by j^k is at most (r H^D)^(ju)(s H^D)^(jv) <= (M H^D)^(Hm). Consequently the absolute error of every normalized return is <=
    K(K+1)(M H^D)^(Hm)/N <= (1/2) J^(−Hm)
under the stated threshold. At the named common good node the actual return is nonzero. This proves the upper bound, uniformly over arbitrary complex coefficients (including any internal zero entries) and without a limiting order interchange. Combined with the lower screen, sharpness is exact.

## 3. Finite last-survivor length, with honest multiplicities

For N above threshold, the first H−1 return equations have nonempty common zero scheme X. If any component had positive dimension, the H-th return hypersurface in the Segre–Veronese embedding would meet it, contradicting Section 2. Thus X is zero-dimensional. Applying multihomogeneous Bézout in the smooth product (the expected codimension equals its dimension), the scheme length is the coefficient of h_A^(r−1) h_B^(s−1) in
    product_(j=1)^(H−1) j(u h_A+v h_B),
which is exactly the stated factorial/binomial expression. Equivalently multiply the degree of the Segre–Veronese variety by the product 1·2···(H−1). Non-reduced roots are counted with their local multiplicities; no distinct-root conclusion is automatic.

At the formal shift infinity (1/N=0 in normalized return polynomials), the support of the survivor scheme consists of exactly binom(H−1,r−1) points: partition nodes 1,...,H−1 into r−1 assigned zeros of A' and s−1 assigned zeros of B'. Sparse generalized Vandermonde full rank shows that each such assignment fixes a unique projective pair, with no extra zero at a listed node. In local coordinates at each assigned point, the equations are independent evaluation hyperplanes raised to powers ju or jv, multiplied by nonvanishing factors from the other polynomial. Thus each has scheme multiplicity (H−1)!u^(r−1)v^(s−1). This explains the difference between the limiting distinct bank and the generic intersection length. Determining which fat points split into actual distinct algebraic roots at finite large N remains open here.

## Independent finite constraints
For any r<=4, exponent lists in {0,...,8}, and r distinct nodes from {1,...,7}, exact determinant and cofactor recurrence gives 8,169 positive integer generalized Vandermonde determinants, minimum1, and 100,107 cofactor bounds as used above. None requires root approximation. Reproduce by enumerating the combinations and expanding determinant by a row, then check for each minor
    |minor_ij| <= (r−1)! 7^(max(exponents)(r−1)) det(A).
The proof does not depend on these finite controls.

Three archive lenses: [S71n Segre–Veronese marked algebra](https://github.com/eliottcassidy2000/math/commit/4f0f036f836a94f5594a7260ed8c157c2b1ed858), [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [radial product compression](https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983). The effective parameter is the sum of projective dimensions, not the largest one-sided multiplicity. The unresolved mathematical regime is low common shift with arbitrary sparse supports or the presence of additional signs/charges; no uniform theorem for those is asserted.
