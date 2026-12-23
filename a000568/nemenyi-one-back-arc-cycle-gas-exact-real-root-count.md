# Exact real-root count in the one-back-arc triangle cycle gas

**PROVED.** Explicit historical S37, pass 5, expanded index 3897. Source: [one-back-arc cycle gas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session37_statistics_parity_cuts_20261023/root/ONE_BACK_ARC_CYCLE_GAS.md). It proves nonreal roots for every m≥3; we sharpen to the exact number of real roots.

For the strong tournament U_m obtained from m ordered cyclic triangles by reversing one first-to-last arc, the odd-cycle fugacity polynomial is

    I_m(z)=(1+z)^m + (z/2)[9(z+10)^(m−2)−(z−2)^(m−2)].

Write N=m−2. For every m≥2:
- odd m: exactly one real root in (−1,0);
- even m: exactly two real roots, one in (−1,0), one in (−10,−1).
All are simple. Thus precisely m−1 or m−2 roots are nonreal. As m→∞ the small-magnitude real root is −[2/(9·10^N)](1+o(1)); the second root on even m equals −4−3 log(9)/N+O(N⁻²).

Proof. The coefficients are nonnegative and constant term 1, so all real roots are negative. Set z=−x, x>0. For 0<x<1, a root solves

    1 = x/(2(1−x)^2) [9((10−x)/(1−x))^N − (−1)^N ((x+2)/(1−x))^N].

The RHS starts at zero, ends at infinity and is strictly increasing. For N odd the bracket is a sum of positive increasing terms. For N even, the first ratio a=(10−x)/(1−x) exceeds the second b=(x+2)/(1−x), and a'=9/(1−x)^2, b'=3/(1−x)^2, so 9a^N−b^N is positive and nondecreasing (N=0 constant). This gives one simple root.

For odd N, 1≤x≤10 gives strictly negative I_m(−x) (the first term is nonpositive, and the bracket is positive). For even N, 1≤x<10, divide I_m(−x) by x(10−x)^N/2 to obtain

    2(x−1)^(N+2)/(x(10−x)^N) + ((x+2)/(10−x))^N − 9.

This is strictly increasing for x>1 (including N=0). It is negative at 1; for N>0 it tends to +∞ at 10; for N=0 its limit at 10 is also positive. Unique simple root. For x≥10 and either parity, the magnitude of the initial (1−x)^{N+2} exceeds 9x(x−10)^N/2, since 2(x−1)²/x≥16.2>9 and x−1>x−10. Its sign, even after adding the remaining term of the same sign, cannot vanish. This excludes every other root.

For the first root, substitute x=c/10^N; the displayed increasing RHS tends to 9c/2 at fixed c>0. This gives the first asymptotic by bracketing. For even N, near x=4 the first term in the second equation decays exponentially uniformly on a small fixed neighborhood. At any x<4 near 4 the RHS ratio power tends to 0 and at any x>4 near 4 it diverges, so the second root tends to 4. At that root N log((x+2)/(10−x))=log 9+O(ρ^N) for some fixed ρ<1. Taylor expansion at 4, derivative 1/3, yields the stated expansion. This explicitly quantifies the two surviving real channels even while the formal Hamiltonian specialization at z=2 cancels one channel.

## Cross-links
The archive's commuting square-zero exclusion, its even/odd mixed two-species determinant filter, and the corrected det/per invariance boundary supply independent tests of what a positive free-mode model forgets. The root separation is not a statement about eigenvalues of the tournament dominance matrix, nor about quantum many-body dynamics. It suggests a concrete next question: extend the exact real-root count to blocks of an arbitrary fixed tournament, retaining endpoint path-length parity instead of replacing the block by only H.
