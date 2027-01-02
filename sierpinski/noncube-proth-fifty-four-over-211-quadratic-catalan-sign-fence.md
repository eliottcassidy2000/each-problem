# Two-degree signed Catalan bank: factor-height 54/211

AI-assisted elementary theorem, continuing the [global positive second-carry gate](https://github.com/eliottcassidy2000/each-problem/commit/1d3c5105ed01ac08f62d49bd181e60be2135c721) and [8/31 adjacent-difference fence](https://github.com/eliottcassidy2000/each-problem/commit/027834227cc4f6b018ad7abc757d8021ff2350af). This is a SECOND signed approximation degree rather than another independent scalar error estimate.

**Theorem.** For fixed positive odd noncube k, if k2^n+1 is composite and p is any of its prime divisors, then
    211 v2(p-1) <= 54n + O_k(1).
Leading coefficient 54/211=0.255924... (beats 8/31). The implicit bound comes from finitely many explicit rational Catalan coefficients and convergent tail estimates, not an unproved height conjecture. No prime witness.

Retain h,d,r,T,U,z,c, R_i=P_i-E_i exactly as in the linked notes. Suppose d<=(49/5)r-D, where D=D(k) is chosen sufficiently large; r tends to infinity in this band, and the previous 8/31 fence gives d>=7r-O_k(1). In particular d>6r. The global sign lemma first gives z²<=C sqrt(U)/T. The p=1 adjacent difference step still works: its error <=C U^(1/4)/T^(5/2)=o(1) since 49/5<10; D_1 odd. Hence
    z²<=C sqrt(U)/T^(3/2).

For p>=0 choose rational A_p>0, B_p<0 and monic leading coefficient 1 so that the quadratic Q_p(s)=s²+B_p s+A_p is orthogonal to 1,s under the positive measure s^(p+1) dmu(s), where dmu(s)=(1/(2pi)) sqrt((4-s)/s) ds on (0,4). Its moments mu_m are Cat_m by the elementary beta integral. The two equations are explicitly
    A Cat_(p+1)+B Cat_(p+2)+Cat_(p+3)=0,
    A Cat_(p+2)+B Cat_(p+3)+Cat_(p+4)=0.
The positive 2x2 moment determinant ensures a rational solution; the quadratic has two distinct roots in (0,4), as follows by the standard sign-change argument for orthogonal polynomials (otherwise a polynomial of degree <=1 times Q_p has one sign and nonzero integral). Thus A>0 and B<0. Multiply all coefficients by a positive integer to get A_p,B_p,C_p integers, C_p>0. For all l>=2,
    A_p Cat_(p+1+l)+B_p Cat_(p+2+l)+C_p Cat_(p+3+l)>0.
Indeed subtract from s^l its linear interpolant on the two roots. The remainder is Q_p(s) times a positive divided difference of s^l on positive nodes; orthogonality removes the interpolant, leaving the integral of Q_p² times a positive function. At l=0,1 the coefficient vanishes identically.

Now define integer-mark candidate
    H_p=A_p k² R_p + B_p k T R_(p+1)+C_p T² R_(p+2).
Pure part is strictly positive, with the first TWO Catalan terms canceled. Using the explicit series and Cat_l<=4^l, its upper bound is
    H_p^pure <= K_(p,k) U/(T^(p+3) z^6).
Exact perturbation is subtraction of
    E_0 z^(2p) (A_p k²+B_p k T z²+C_p T² z^4);
the bracket is positive for sufficiently large T, and E_0<=2z/(TU). Thus the subtracted error is nonnegative and <=C_(p,k) T z^(2p+5)/U. If this error is <1 and H_p is a nonzero integer, then H_p>=1 and the pure bound gives the stronger steering law
    z² <= C U^(1/3)/T^((p+3)/3).                         (1)
For p=0 the coefficients are (3,-4,1), with the first two cancellations 3-8+5=0 and 6-20+14=0. Using z²<=C sqrt(U)/T^(3/2), the error is <=C U^(1/4)/T^(11/4)=o(1), so (1) holds. At successive p>=1, apply the previous (1) to give
    error <= C U^((2p-1)/6)/T^(((p+2)(2p+5)-6)/6).
For p=1,2,3,4,5,6,7 the maximal admissible slope d/r (zero exponent) is respectively 15,10,49/5,72/7,99/9,130/11,165/13. All exceed 49/5 except p=3, where a sufficiently large D(k) makes error<1. Thus every stage p=1..7 works provided the mark is a nonzero integer.

Here is the entire integrality audit. If d>p r and d-p r tends to infinity, R_p is odd, and T R_(p+1), T² R_(p+2) are integers divisible by 2^min(r,d-pr), or its square where appropriate. This holds directly term by term even if R_(p+1), R_(p+2) individually have power-of-two denominators. The first term of H_p then has fixed valuation v2(A_p), while the other two have strictly larger valuation for large r. Thus H_p is a nonzero integer. For p=0..6 this hypothesis follows from d>=7r-O_k(1). At p=6, (1) gives z²<=C U^(1/3)/T³; if d<=8r this is <1 for sufficiently large r, impossible. So d>8r, giving the same hypothesis at p=7. There (1) yields z²<=C U^(1/3)/T^(10/3) <=C T^(-1/15), contradiction. Therefore d>(49/5)r-O_k(1), which is 211h<=54n+O_k(1).

The Catalan positive-measure moment representation supplies the sign of EVERY tail term; estimating the absolute error of three unrelated reads would lose this. The 6/23–8/31 prior results ensure the required denominators are cleared at the moment they are used. This is a fully specified finite sequence of rational signed approximation degrees, not an assertion of convergence of the unbounded ladder. The next obstacle with degree two is p=3 at d/r>49/5, analogous to the previous degree-one bottleneck at p=2. All five surviving coefficients are covered, yet actual prime witnesses and 78557 minimality remain open.
