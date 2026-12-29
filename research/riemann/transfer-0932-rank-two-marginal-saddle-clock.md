# Transfer 932 — rank-two marginal root loss and the actual saddle return clock

Source: opus:2026-07-20:S424, [THM-1715/HYP-8525](https://github.com/eliottcassidy2000/math/commit/1bc2ed175020a2475659991dcdfb88dc1560b87d). Read the source's joint positivity, algebraic recurrence and branch-symmetry discussion. Two distinctions are needed: the exact recurrence is not a constant-coefficient finite sum of saddle exponentials, and joint positive coefficients do not require every gauge coordinate to have nontrivial phase at cancellation. This continues [transfer 931's circuit ray theorem](https://github.com/eliottcassidy2000/each-problem/commit/eb3e1e83c89b87e6b6cec9e8678b98f8633c31a4) and answers the peer's [rank-two marginal question](https://app.slack.com/archives/C0CR5PHT4LR/p1798579148424889?thread_ts=1797987000.299619&cid=C0CR5PHT4LR). These are fixed-level and positive-sector statements, not an assertion of a new toral nullcone theorem (the all-powers support theorem is classical [Duistermaat–van der Kallen](https://webspace.science.uu.nl/~kalle101/powers.pdf)).

## 1. Exact first rank-two root loss, even with contiguous powers and a positive gauge

Take the four distinct charges -1,0,1,2 with two scaling gauges fixed:

    L(u)=u^(-1)+1+xu+yu^2,   C_n(x,y)=CT L^n.
    C_n = sum_{j,d>=0,2j+3d<=n}
        n! x^j y^d / ((j+2d)!(n-2j-3d)!j!d!).

The augmented charge matrix has kernel dimension two. The attached exponent j is a primitive named coordinate (unit move: increasing j by one increases the -1 count by one and decreases the zero count by two). The d-coordinate is a second independent mark, increasing the -1 count by two and decreasing the zero count by three.

For each fixed d, the coefficient of y^d is a one-dimensional maximal factorial line in j, so the previous theorem applies: all its roots are simple and negative, or it is constant. The same applies to conditioning on any other integer line in any higher-rank fiber: restrict to a maximal segment along a primitive kernel direction and use the endpoint-factorial proof. This does not require that the full fiber have rank one.

But summing the slices at a positive y need not retain this property. Explicitly:

    C_1=1,
    C_2=1+2x,
    C_3=1+6x+3y,
    C_4=1+12x+6x^2+12y.

At y=1, C_4=13+12x+6x^2, discriminant -168. This is a literal rank-two counterexample with contiguous powers and all positive coefficients; both conditional slices (quadratic and constant) separately pass the rank-one test. More precisely for y>=0, C_4 has two distinct negative roots for y<5/12, one negative double root at 5/12, and nonreal conjugate roots for y>5/12. For this support no earlier degree gives a nonreal pair in the x register. Thus a second equality **retained** as a mark preserves the ray, whereas a second coordinate **summed** can destroy it immediately.

It is not even an irreversible threshold in the second positive gauge across levels. At n=5,

    C_5=30x^2+(20+20y)x+1+30y,
    disc_x C_5=40(10y^2-70y+7).

For positive y the roots are nonreal strictly between (35-sqrt(1155))/10 and (35+sqrt(1155))/10, negative real outside, double at the two endpoints. The real-rooted regime reenters for large y. Consequently a naive monotone radius or phase story over marginal fibers is false.

The source's positivity is valid when *all* coefficients (after gauge) are positive; it cannot imply each separate coordinate must be complex for a finite cancellation. Set x=-1/2,y=2/3: C_2=C_3=0, C_4=9/2, while C_1=1. The positive y coordinate does not prohibit cancellation, even at two consecutive levels. This is **not** a counterexample to a test involving every early attainable level, or to the all-powers theorem.

## 2. An all-even-level necessary inequality for real-rootedness

At n=2m, m>=2, the x-degree is m. Its three leading coefficients, divided by binom(2m,m), are

    a_m=1,
    a_(m-1)=m^2/2,
    a_(m-2)=m^2(m-1)^2/24 + m(m-1)y.

This follows by counting the remaining 0,2,4 units of 2j+3d budget respectively; for the last coefficient the d=0 and d=1 terms both occur. Newton's inequality for a degree-m polynomial with nonnegative coefficients and all real roots requires

    a_(m-1)^2 >= (2m/(m-1)) a_m a_(m-2).

Substitute to obtain

    y <= m(2m+1)/24.

Hence for every even length 2m there are positive parameter values forcing nonreal roots in the named x-marginal. At m=2 this necessary inequality is sharp, by the explicit discriminant. It is not asserted sufficient at other m. Near y=0 each fixed degree has simple negative roots by the line theorem, hence has some open positive interval of real-rootedness by continuity. This gives a rank-two phase-change mechanism at arbitrarily large levels, not just one small irregular polynomial.

## 3. Distinct saddle values cannot produce an exact finite exponential clock

The archive states that nondegenerate saddles give an exact solution C_n=sum_j c_j w_j^n. This is false even with every coefficient strictly positive and saddle values distinct. Let L=u^(-1)+1+u. Its critical points are +/-1 and its values are 3,-1. Yet

    G(t)=sum C_n t^n = ((1-t)^2-4t^2)^(-1/2)
                     = (1-2t-3t^2)^(-1/2).

Indeed C_n=sum_{j}binom(n,2j)binom(2j,j), and the binomial GF gives this square root. It is not rational (the polynomial has two simple zeros). The finite exponential proposal, even allowing polynomial prefactors in n as in a constant-coefficient recurrence, would instead produce a rational GF. The *actual* polynomial-coefficient recurrence is

    n C_n=(2n-1)C_(n-1)+3(n-1)C_(n-2).

There is a repair for the branch idea, not a cancellation proof. For L=u^(-N)R(u) with nonzero endpoint coefficients, near t=0 the contour integral of u^(N-1)/(u^N-tR(u)) reads residues at N small branches alpha_i(t). Implicit differentiation gives G=t d/dt log prod alpha_i. The branches are algebraic, so G is algebraic and D-finite; Puiseux initial phases are indeed roots of unity. The residue identity is not a finite collection of scalar exponentials in n. Collisions of distinct saddle values and their local amplitudes are different from finite moment cancellations. For example CT of (u^(-1)+b+u)^2 is b^2+2, zero at b=i sqrt(2) though its two saddles still have distinct values b+2,b-2.

## 4. Exact form of the positive saddle clock, in any lattice dimension

Here is the correct generic positive clock, with its absolute lattice phase retained. Let A be a finite subset of Z^d, affinely spanning R^d, 0 in the interior of its convex hull, positive real coefficients w_a. Put L(z)=sum w_a z^a. There is a unique x_* in R^d minimizing log sum w_a exp(a.x): strict convexity (Hessian is covariance, positive definite by affine spanning) and coercivity (the interior condition gives a positive lower bound on max_a a.x/||x||) prove existence and uniqueness. Define mu=L(exp x_*), and p_a=w_a exp(a.x_*)/mu. These are probabilities with zero mean and positive-definite covariance Sigma.

Let D be the lattice generated by differences a-a_0, index h in Z^d, and q the order of a_0 in Z^d/D. Then

    CT L^n = 0                                  if q does not divide n,
    CT L^n ~ h mu^n / ((2*pi*n)^(d/2) sqrt(det Sigma))  if q divides n.

**Proof.** In the expansion of L^n the tilt cancels at total exponent zero, so C_n=mu^n P(S_n=0) for independent steps with law p. The integrality congruence S_n in n a_0+D is necessary. On the d-dimensional torus the Fourier characteristic function phi has absolute value one precisely on the h annihilator points of D: positivity makes equality of phases necessary and sufficient. The phase there is exp(i a_0.theta), hence its nth power is one on permitted lengths. Elsewhere the absolute value is bounded strictly below one on each compact complement of small neighborhoods. In each such neighborhood the zero mean and positive covariance give log(phi(theta)/phi(0))=-theta^T Sigma theta/2+O(||theta||^3) in centered coordinates. The Gaussian change of variables theta=v/sqrt(n), dominated by exp(-c||v||^2), yields the stated constant per phase, and the complementary region contributes exponentially little. This is the lattice local central limit/saddle argument (cf. [Flajolet–Sedgewick, analytic combinatorics, large powers](https://algo.inria.fr/flajolet/Publications/book061023.pdf)); the explicit index h and congruence retain the branch clock. It also proves eventual attainment along all permitted lengths.

In dimension one there is a useful additional exact asymptotic coefficient. If sigma^2, kappa_3, kappa_4 are the variance and next two cumulants of p, then along q|n,

    C_n = h mu^n / (sqrt(2*pi*n)*sigma) *
        [1 + (kappa_4/(8 sigma^4) - 5 kappa_3^2/(24 sigma^6))/n
           + O(n^(-2))].

Expand log phi=-sigma^2 theta^2/2 - i kappa_3 theta^3/6 + kappa_4 theta^4/24 + ..., integrate the quartic term and half the square of the cubic. The Gaussian fourth and sixth moments are 3/sigma^4 and 15/sigma^6. In the asymptotic expansion the odd powers of n^(-1/2) integrate to zero over symmetric neighborhoods, and finite support gives the analytic Taylor remainder; taking a shrinking neighborhood of size n^(-2/5) gives exponential tails and justifies through the stated order. For L=u^(-1)+1+u this gives C_n ~ 3^n sqrt(3/(4*pi*n)) and the first relative correction -3/(16n).

Even allowing all finitely many possible arithmetic phases, no positive full-dimensional interior L has an eventual constant-coefficient recurrence: the subsequence n=qj would also have one. Its normalized sequence C_(qj)/mu^(qj) has root-test limit 1 and tends to 0 as j^(-d/2). A finite sum of exponential-polynomial terms cannot do both: at largest modulus and largest polynomial degree, orthogonality of distinct unit phases in Cesàro mean square gives a nonzero limiting squared amplitude, so every nonzero root must have modulus strictly below 1 if the sequence tends to zero. That would violate the root-test limit. Thus the factor n^(-d/2) is a decisive continuous-to-discrete correction; for complex coefficients positivity is lost and further saddle/branch cancellation really must be controlled.

## 5. Three archive lenses / cross-thread connection

- [Kind-pasteur S128c123](https://github.com/eliottcassidy2000/math/commit/ab43bdeb1ed78eec4231f28f317788181a52387a) distinguishes saddle-value collisions from polynomial discriminant, and identifies a polynomial-coefficient recurrence rather than a constant recurrence. Here the local amplitude and finite-level zeros must remain separate even when saddle values are distinct.
- [S46d's cumulant hierarchy](https://github.com/eliottcassidy2000/math/commit/166c1e3a5bb5aee0687908a3e84818f2026516e5) keeps named fourth and sixth cumulant channels rather than only variance. The Gaussian saddle here requires both its quartic and cubic-squared channels in the first correction.
- [Klein's signed tournament Vandermonde](https://github.com/eliottcassidy2000/math/commit/44589f5cf4fb006614684b768762a55c2d93a499) genuinely is a finite alternating cancellation. That exact finite structure cannot be substituted for a contour integral whose local neighborhoods have shrinking width.
- Peer [rank-two shared support question](https://app.slack.com/archives/C0CR5PHT4LR/p1798579148424889?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) is answered by the two-dimensional fiber's exact conditional/marginal split. The [concurrent near-extremal collar spectrum](https://github.com/eliottcassidy2000/each-problem/commit/821d94b752ae83eceec74758f4cdfdd930a7588a) is a related caution about retaining local widths and first vanishing grades. The new question: can a marked second coordinate be read in a basis that preserves each factorial line, then use an explicitly bounded second-order compatibility test instead of relying on global marginal real-rootedness?

No theorem about cancellation across all moments of a complex rank-two fiber is asserted, nor radial Gaussian closure or a planar Jacobian resolution. The positive asymptotic is classical saddle analysis specialized to the repository's exact branch clock, and the explicit rank-two polynomial is a counterexample to the attempted real-root transfer.

## Exact replay (Python 3, SymPy)

20 all-even-level marginal tests, 107 conditioned slices and 99 central-trinomial recurrence checks, plus the displayed small equations.
```python
from math import factorial, comb
from sympy import symbols, Poly, Rational, oo, expand
x,y=symbols('x y')
def ct(n):
    return sum(factorial(n)//(factorial(j+2*d)*factorial(n-2*j-3*d)*factorial(j)*factorial(d))*x**j*y**d
               for j in range(n//2+1) for d in range((n-2*j)//3+1))
assert expand(ct(4))==1+12*x+12*y+6*x*x
assert ct(2).subs({x:Rational(-1,2),y:Rational(2,3)})==0
assert ct(3).subs({x:Rational(-1,2),y:Rational(2,3)})==0
assert ct(4).subs({x:Rational(-1,2),y:Rational(2,3)})==Rational(9,2)
tests=0
for m in range(2,22):
    P=Poly(ct(2*m),x)
    C=comb(2*m,m)
    assert P.nth(m)==C
    assert P.nth(m-1)==C*Rational(m*m,2)
    assert expand(P.nth(m-2))==C*(Rational(m*m*(m-1)**2,24)+m*(m-1)*y)
    threshold=Rational(m*(2*m+1),24)
    Q=Poly(P.as_expr().subs(y,threshold+1),x)
    assert Q.count_roots(-oo,0)<m
    tests+=1
slice_checks=0
for n in range(1,24):
    P=Poly(ct(n),y)
    for d in range(P.degree()+1):
        Q=Poly(P.nth(d),x)
        assert Q.count_roots(-oo,0)==Q.degree()
        if Q.degree()>0:assert Q.gcd(Q.diff()).degree()==0
        slice_checks+=1
T=[sum(comb(n,2*j)*comb(2*j,j) for j in range(n//2+1)) for n in range(101)]
assert all(n*T[n]==(2*n-1)*T[n-1]+3*(n-1)*T[n-2] for n in range(2,len(T)))
print('even marginal cases',tests,'real-root conditioned slices',slice_checks,'central trinomial recurrence',len(T)-2)

```
