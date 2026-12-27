# The weighted curl precision loses a binary gap word universally

The [curl-score simplex precision](https://github.com/eliottcassidy2000/each-problem/commit/885fbe2a8431082edc673da2affff983b6dbd4f9) is a scalar multiple of the cyclic Laplacian with conductances 1/a_i. Its spectrum does not recover the cyclic word, even with two arbitrary distinct positive gap lengths and the complete boundary-twist spectrum. The words

    001011001101
    001011010011

are non-dihedral (each is its own lexicographically first word under rotations and reversal), with six symbols of each type. They are universally trace-equivalent over two determinant-one matrices. In particular taking gap lengths 1 and 3 realizes the example with six singleton strong blocks and six directed triangles, on 24 tournament sites.

## Universal trace identity

Write A=0, B=1, Z=AB, X=A^2 B^2, and Y=A^2 B A B^2. The first word is YXZ, the second YZX. Cayley-Hamilton for Z gives Y=A Z^2 B=(tr Z)X-Z. Therefore
    tr(YXZ)-tr(YZX) = tr(((tr Z)X-Z)[X,Z]) = 0
by cyclicity of trace. The same identity works after replacing A and B independently by any determinant-one transfer block. In particular repeating each symbol r times gives an infinite family of non-dihedral collision pairs with lengths 12r. Multiplying every run length by r cannot turn non-dihedral marked binary cyclic runs into dihedral ones.

For weighted cycle length a_i, write f_i=(u_i-u_(i-1))/a_(i-1) in the Laplacian equation. Then f_(i+1)=f_i-lambda u_i and u_(i+1)=u_i+a_i f_(i+1), so the transfer is
    T(a_i,lambda) = [[1-a_i lambda, a_i],[-lambda,1]].
A boundary twist exp(i theta) asks for a monodromy eigenvalue exp(i theta), equivalently trace 2 cos(theta). Thus the normalized characteristic polynomial is trace minus 2 cos(theta), with prefactor 1/product a_i in the det(L_theta-lambda I) convention. For multiplicities, one can first use generic simple eigenvalues: letting the last conductance tend to zero gives an irreducible Jacobi path with simple spectrum for any fixed theta, then extend the polynomial identity to all positive conductances by continuity. The size and sum of gaps are identical, so normalization by the curl precision multiplier preserves the alias.

## Grounding and the named metric

Grounding *does* distinguish these two examples. For gaps 1 and 3, use the integer matrix 3L. With cyclic conductances c_i in {3,1}, delete vertex j and run the usual path continuant along i=j+1,...,j+11:
    P_m = (c_(i-1)+c_i-lambda)P_(m-1) - c_(i-1)^2 P_(m-2),
    P_0=1, P_-1=0.
For j=0 the coefficient of lambda^8 is 8518 versus 8520. The full integer continuant check also finds no polynomial in one twelve-card grounding deck in the other; the example does not establish grounded-path spectral rigidity generally.

The complete gap simplex metric can see the seam: invert each squared distance 4 n h (n-h) to get shorter circular distance min(h,n-h). When all gaps are shorter than n/2, an adjacent pair is exactly a pair whose shorter distance has no equality decomposition through a third site. This recovers the weighted cycle up to dihedral symmetry, so the full point configuration is not congruent even though the covariance spectra agree. The alias is an exact spectral projection loss, not a collision of named curls or full metrics.
