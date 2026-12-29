# C021: exact Lucas cutoff of scalar dilation in the golden Ferrers register

Corpus lines 7659–8305 contrasts F11=89 with 4F8=84 and 8F8=168, and compares Fibonacci transport with scalar dilation. The following exact all-row cutoff separates them.

Set φ=(1+√5)/2, B(n)=floor((n+1)/φ), e(n)=n/φ−B(n). For a genuine nonnegative row, −1/φ<e<1/φ² (endpoints cannot occur at positive integral n). Then for any positive integer c,
 B(cn)−cB(n)=floor(1/φ+c e).
Thus the dilation keeps the named companion exactly iff
 c|e|≤1/φ when e<0, and c e<1/φ² when e>0.
For positive n the bounds are irrational (since e is irrational and equality would force an integer n or cn equal −1), so the largest admissible c is obtained by flooring the corresponding bound. At n=0 all dilations work.

For the primitive Fibonacci row (F_j,F_(j−1)), j≥2, e=(-1)^(j−1)φ^(−j), from Binet or the Fibonacci recurrence. It lies in the admissible band (j=2 negative, j≥3 positive or negative and strictly below magnitude thresholds). Hence the exact largest integer c is
 L_(j−1) for even j,
 L_(j−2) for odd j≥3,
where L_i is the Lucas number, using L_i=φ^i−φ^(-i) at odd i (so floor φ^i=L_i).
This is a sharp, parity-dependent cutoff, not an asymptotic radius. At j=8, L7=29, hence all scalar factors 1…29, including 4 and 8, retain companions 13c; factor30 is the first failure. At j=11, L9=76, so the Fibonacci-shift row carries a different physical interval. The 89/84 distinction is a case of a general Jacobian of the reciprocal correction.

The companion error is a signed eigen-coordinate. Under the Fibonacci matrix A(x,y)=(x+y,x), e→−e/φ exactly; therefore every forward golden shift preserves the Ferrers band, while scaling expands it. The j→j+3 map is e→−e/φ³, swapping sign and reducing its magnitude. Its admissible dilation budget grows asymptotically by φ² when j is even and by φ⁴ when j is odd, rather than one uniform factor φ³. This alternating effect is due to the unequal two Ferrers thresholds. The exact norm Q=x²−xy−y²=φ e(x+y/φ) has sign e and scales quadratically under dilation; the Fibonacci step changes the sign of Q. Thus the pair (sign Q, companion error) determines the first lost physical scale, unlike a mere residue mod100. No claim about decimal-mask substitution or Fermat cutoff.

Three archive lenses: [golden quintic](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/golden_quintic_recursive_colors_20261203/QUINTIC.md), [five-address affine clock](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/five_return_fermat_aliquot_20261208/README.md), [signed hinge](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/marked_24_fork_aliquot_and_signed_hinge_20261207/README.md). The [inverse Fibonacci clock](https://github.com/eliottcassidy2000/each-problem/commit/ae47b87327b3296b68fbc5114937d48ea7c3aaab) separates projective return from phase; the present cutoff concerns actual integral floor read.
