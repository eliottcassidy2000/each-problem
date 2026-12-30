# Exclude the rank-six spread by six cone vertices and the conic involution obstruction

This is a geometric exclusion in characteristic zero, not a rational-point theorem. Inputs: [seven-chart tariff test](https://github.com/eliottcassidy2000/each-problem/commit/461ec6f9dc9f7c1903210fc4ec87a401d30ffbb3), [no line of tied directions](https://github.com/eliottcassidy2000/each-problem/commit/cf2d7c4da8e769393f2e5c357946573f59f57b52), [exact cone-pair rank criterion](https://github.com/eliottcassidy2000/each-problem/commit/9ee5cbaccd077f06875d1103a333454e5870d089).

## 1. A concurrent pairing forbids two translated ties

On eight distinct conic marks indexed by F2^3, suppose the four chords in direction g concur. The corresponding projectivity is an involution and can be normalized over the closure to z -> -z. Its fixed points 0,infinity are not among the eight marks. For any k outside {0,g}, choose p,q,r,s nonzero affine parameters of four representatives so the direction-k pairs are (p,q),(-p,-q),(r,s),(-r,-s); the direction-(k+g) pairs are (p,-q),(-p,q),(r,-s),(-r,s). All eight are distinct. Let P=pq, R=rs, U=p+q, V=r+s. With chord covectors (pq,-(p+q),1) and metric 2(a0 b2+a2 b0)-a1 b1, the two cross-matching products for direction k are [2(P+R)-UV]^2 and [2(P+R)+UV]^2. Since U,V are nonzero, a tie forces R=-P. The within-orbit matching product is (4P+U²)(-4P+V²). Equality with U²V² then forces V²-U²=4P (P != 0).

For k+g replace q,s by -q,-s. The required relation would be (r-s)²-(p-q)²=-4P. But the first tie gives this difference as V²-U²-4R+4P=12P. This is impossible in characteristic zero. Therefore a concurrent g forbids ties in BOTH k and k+g. Also direction g cannot itself tie: its four distinct chord covectors lie in a nondegenerate two-space (center off the conic), and the cross Gram determinant of two independent pairs is nonzero.

## 2. Six coincident cone tariffs imply no concurrent direction

Suppose a contact h has exactly six cone charts among the seven binary cut labels. All six tariffs coincide, so for every one of the four nonzero point directions g whose dual Fano line avoids the remaining cut, its three opposite Gram products tie. The four g form an affine cap, coset of the kernel of the remaining cut. The no-line-of-ties theorem shows the other three directions are not tied (adding any of them to a cap completes a line). If any direction g were concurrent, it must be in the complementary line; translation by g preserves the cap and gives a tied pair k,k+g, just ruled out. Thus no direction is concurrent. By the reviewed quartic rank criterion, every pair of the six cone charts shares only the h-line in its two covector spans: h,a_i,b_i,a_j,b_j are independent.

## 3. Six cone vertices contradict smooth contact

For each cone chart write G_i=F-lambda_i h a_i b_i, and take its vertex v_i normalized by h(v_i)=1. All factors at v_i are nonzero (smooth contact excludes a cone apex lying in any of its three hyperplanes). The pair calculation in the cited cone-pair lemma gives for i != j:

    a_i(v_j)=-a_i(v_i),  b_i(v_j)=-b_i(v_i),
    F(v_i)=F(v_j)=A != 0,
    Hess F(v_i) v_j=-2A h.

In particular the evaluation matrix of normalized forms a_i/a_i(v_i) on v_j is 2I_6-J_6, invertible in characteristic zero. The six vertices form an actual vector basis of the ambient six-space. Write x=sum r_i v_i. Single coefficients of F in this basis are A, repeated mixed coefficients are grad F(v_i)v_j=-A (by Euler and the displayed Hessian identity), and every distinct-index cubic monomial has coefficient Hess F(v_i)(v_j,v_k)=-2A. Thus, in elementary symmetric polynomials e_1,e_2,e_3 in the six r_i,

    F/A = sum r_i³ - sum_{i!=j} r_i² r_j - 2 sum_{i<j<k} r_i r_j r_k
        = e_1³ - 4 e_1 e_2 + 4 e_3.

On h=0, i.e. e_1=0, this is 4A/3 times sum r_i³. Its projective singular locus on the trace-zero P4 consists of the ten sign vectors with three plus and three minus coordinates, modulo overall sign: the derivative condition is exactly all r_i² equal. It is finite. But the actual smooth contact restriction has singular locus the entire smooth rational normal quartic. Contradiction.

Hence an actual smooth contact cannot have exactly one rank-six determinant chart. No rank-six spread can occur. This uses the literal cone vertices and the involution translation constraint, not the false claim that four local Gram ties are impossible. It does not yet prove the overall fifteen-node arithmetic branch (two or more rank-six charts through each contact is still possible).

Three archive lenses: [symmetric projective chart vs fixed jets](https://github.com/eliottcassidy2000/math/commit/428d38456c0218f56e3e3c3af2a29aaffbcae227), [Moore polarity obstruction](https://github.com/eliottcassidy2000/math/commit/223e83f9c5a70376b2f218204ba03ca52195588a), [marked triple incidence Smith factors](https://github.com/eliottcassidy2000/math/commit/a653d7adf4944f61d4336ae896cc3727d258957e). The six marked vertices recover a physical change of basis, and the induced Segre singular scheme is incompatible with the required positive-dimensional contact.
