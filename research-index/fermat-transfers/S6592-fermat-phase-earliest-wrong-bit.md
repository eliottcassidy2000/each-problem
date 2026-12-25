# Sharp earliest wrong bit of a stabilized Fermat phase

Source: [growing triangle and exact Fermat phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/growing_triangle_and_exact_fermat_phase_marker_20261202/README.md). Transfer 657/7425, base1890.

The source unit recurrence u_1=1, u_{j+1}=u_j+2^(j+1)u_j² has odd units. For every l>j>=1,
 v2(u_l-u_j)=j+1,
because the first summand in the telescope has that exact valuation and all subsequent summands are divisible by 2^(j+2). The same holds for its 2-adic limit U. For Z_j=(1+3^(j+1)u_j)/2 at the actual cut, define the stabilized virtual residue Z_j^*=(1+3^(j+1)U)/2. Then v2(Z_j^*-Z_j)=j exactly. Therefore their signed shortcut parity words agree for the first j bits and disagree at bit j+1 (one-based), by the parity-cylinder bijection. For any requested depth k, the stabilized formula using U is correct iff j>=k; the source's cutoff cannot be improved uniformly, even by one index, if the same phase-only formula is used.

A finite implementation uses u_k mod 2^(k+1), since U-u_k has valuation k+1; for j<k, exactly the first j bits remain correct, and the next bit fails. This is a sharp arithmetic boundary, not merely an eventual stabilization estimate. It is complementary to the previous odd/even cyclic-port precision loss: one is an intrinsic carry threshold of actual integers, the other a modular count marker. The correction for small j can be stored as a finite explicit exceptional prefix table; no claim of a finite-state unbounded phase decoder.
