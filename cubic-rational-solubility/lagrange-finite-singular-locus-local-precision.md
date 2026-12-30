# A finite singular-locus precision fence for the p-adic cubic test

2026-12-30. Scoped theorem, independent of BSD. Complements [Weil's single plane-section bad-prime bank](https://github.com/eliottcassidy2000/each-problem/commit/d79a03b580ed4b1eabdde31688c7370dabf336b3) and [the finite gradient quotient](https://github.com/eliottcassidy2000/each-problem/commit/521805223483469e976057a7d7723113f6a11ad1). At a bad prime, when the projective singular scheme is finite (possibly nonreduced or empty), replace general p-adic quantifier elimination by one ordinary congruence bank with an explicitly computed precision. This decides projective local solubility, not necessarily affine local solubility off a given hyperplane.

## The certificate

Let F be a nonzero homogeneous integer cubic in n variables, with finite/empty geometric projective singular locus. Put g_j = ∂F/∂x_j. On chart i, x_i=1, write J_i=(g_1,...,g_n) in Q[x_1,...,omit x_i,...,x_n]. Let B_i≥1 bound the length of the finite chart algebra A_i. This covers nilpotents. For example the preceding single Macaulay matrix construction gives a common bound B=binom(2n−2,n−1): a rational hyperplane missing the entire singular scheme identifies it with one finite affine scheme of that length at most. Each standard chart is an open-and-closed subcollection of its local Artin factors, so has length at most B.

Compute the reduced quotient R_i of A_i and choose a linear coordinate t_i with integer coefficients generating it as a Q-algebra. For an empty chart take h_i=1, t_i=0. Otherwise take h_i in Z[T] proportional to its squarefree minimal polynomial. In both cases h_i(t_i)^B_i belongs to J_i: the element h_i(t_i) is nilpotent and any nilpotent in an algebra of dimension at most B_i has zero B_i-th power. Compute integer polynomials C_ij and a nonzero integer D_i with
     
    D_i h_i(t_i)^B_i = Σ_j C_ij g_j  (on chart i).

Also compute integer polynomials U_i,V_i and E_i !=0 such that

    U_i(T) h_i(T) + V_i(T) h'_i(T) = E_i.

If h_i=1 choose E_i=1. All these are rational linear algebra/Euclid certificates with denominators cleared, so their coefficients remain p-integral.

**Theorem.** For every prime p, let

    T = max_i (v_p(D_i) + B_i(2 v_p(E_i)+1)),
    K = 2T+1.

Then F=0 has a nonzero Q_p-vector iff F=0 mod p^K has a vector with at least one coordinate not divisible by p.

Necessity follows from homogeneity and scaling a local point to a primitive integral vector. For sufficiency lift the residue vector to Z^n and normalize a unit coordinate x_i to 1 in Z_p, which preserves all congruence valuations. If some g_j has valuation at most T, one-variable Hensel changing that coordinate gives a zero of F, with the correction divisible by p because v(F)≥2T+1>2v(g_j). The lift remains primitive; the changed coordinate need not be the fixed chart coordinate.

Otherwise every g_j is divisible by p^(T+1). In the chosen chart evaluate the first identity to get v_p(h_i(t_i))≥(T+1−v_p(D_i))/B_i > 2v_p(E_i). If h_i=1 this is impossible. For nonconstant h_i the second identity gives v_p(h'_i(t_i))≤v_p(E_i); scalar Hensel yields a root of h_i in Z_p. Since R_i≅Q[T]/(h_i) (up to multiplication of h by a nonzero rational constant), this is a Q-algebra homomorphism R_i→Q_p. Evaluating the coordinate classes produces a Q_p singular point in that chart, automatically on F by Euler's relation 3F=Σ x_jg_j over Q_p. Its coordinates need not all be integral in the chart but can be projectively normalized. No approximation of a close singular point by an assumed integral rational root is required. This closes the two cases.

## Primitive-recursive construction, no factoring needed

Use the earlier Macaulay bound B. In a finite algebra of dimension ≤ B, the images of monomials of degree ≤B−1 span it: the degree filtration increases until it is stable under all coordinate multiplications, hence until it is the whole algebra. In each chart compute relations among monomials of degree ≤B using bounded ideal-membership linear systems. For polynomials of degree ≤d, Hermann's field ideal-membership bound for multiplier degree is (2d)^(2^(n−1)); see [Aschenbrenner, introduction](https://www.math.ucla.edu/~matthias/pdf/ideal2.pdf). Compute the entire relation subspace by eliminating multiplier coefficients. This also detects the zero algebra via 1 in J_i. Retain a basis from the lower degrees, and solve for its products by the individual coordinates in this same bank. All matrix dimensions and coefficient arithmetic are primitive recursive.

In characteristic zero the radical of the trace pairing (a,b) ↦ Tr(M_ab) is exactly the nilradical: over an algebraic closure the pairing on each residue field factor is its positive integral length times the scalar pairing. Quotient by the computed radical to obtain R_i. If s=dim R_i>0, the s distinct geometric points are separated by a linear form with coefficients in {0,...,binom(s,2)}: multiply the nonzero linear collision equations in the coefficients and apply finite-grid nonvanishing. Test that 1,t,...,t^(s−1) form a basis. This uses no actual splitting field. The characteristic polynomial of multiplication by t is then squarefree and equals its minimal polynomial. Clear denominators to get h_i. Compute the first certificate again by bounded ideal membership with d=max(2,B_i deg h_i), the second by extended univariate Euclid. All integers D_i,E_i and their valuations are PR, as is enumeration of all primitive residue vectors mod p^K. This is not a polynomial-time estimate. The all-place Boolean compiler on integral finite-singular cubics follows by combining with the peer plane-section finite bank. Positive-dimensional singular schemes are not handled by the finite algebra argument.

## Example: two conjugate singular points

Take F=x(x²+y²−d z²) with squarefree d>1 (the test itself does not require geometric integrality). Singular support is [0:±sqrt(d):1]. At z=1 the chart equation h=y²−d has
    2d h=2d g_x+3x g_z, 2y h'−4h=4d.
At y=1 the equation h=d z²−1 has
    2h=−2g_x+3x g_y, z h'−2h=2.
At x=1 the chart is empty:
    6=2g_x−y g_y−z g_z.
Here B_i=1 suffices as each h directly lies in the ideal, even though the dimension bound would allow B_i=2. The proof only needs a bound on the nilpotence exponent of h(t), not algebra length. These identities and the derivative ceiling were replayed with 882 chart evaluations and 7,200 valuation checks over d,p∈{2,3,5,7,11,13}; no claim that the enormous congruence banks were exhaustively enumerated.

## Connections and boundary

* [Binary delayed tournament Hensel charts](https://github.com/eliottcassidy2000/math/commit/9a8d21d4cff3a310451bf7569162a58587b08519): the mod-4 necessary/sufficient derivative test depends on actual marked Jacobian ranks, while here one switches to the finite singular chart when every derivative fails the usual precision threshold.
* [Trace-polynomial module of the three-sheet map](https://github.com/eliottcassidy2000/math/commit/cb0e6949fb2537c1b81d6ae19481a181292d9c03): trace readouts should be taken on the actual algebra and its fibers; here taking the radical of the bilinear trace before separating sheets removes nilpotents without confusing their multiplicities with distinct support.
* [Named incidence seventh-trace correction](https://github.com/eliottcassidy2000/math/commit/33fe3db874a372e5f8ff16f111e8accd04128318): the raw scalar read loses overlap information. Here the full trace pairing, not just dim A_i or the trace of one multiplication, identifies the nilpotent kernel.

This replaces the general local decision black box in the finite singular-locus branch only, including nonreduced schemes and smooth cubics. It does not imply a positive-dimensional singular compiler, a global Hasse principle, BSD, an affine guard at a solitary singular point on the omitted hyperplane, or formal IΣ₁ correctness. The proof uses the classical Hensel lemma, finite-dimensional algebra and Hermann's degree bound.
