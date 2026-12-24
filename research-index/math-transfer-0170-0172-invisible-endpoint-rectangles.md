# Transfer 0170–0172: minimal signed endpoint rectangles invisible to both marginals

- [S51k](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261): archived restriction tests refute a fixed three-dimensional kernel; image rank follows the actual deletion bank in the reported tests.
- [S51l](https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea): H₁(T)=0 is essential to the proposed deletion-count bound; finite examples with H₁=1 already exceed three.
- [S51m](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8): all vertices can be bad for the stated deletion statistic, so even the revised 3+β₁ bound fails. The archive lesson is to verify the kernel of the exact observer rather than infer it from a count.

## A primitive class invisible even to both endpoint marginals

Use A labels 0..4, B labels 5..9, with cyclic advance +1,+2 on each shore and anti-aligned returns b_{−i}→a_i. For each ABAB word put its coefficient into a matrix M_i, using its outer A and B labels as row and column, with middle return labelled i. The observer consists of every row sum and column sum of every M_i. This is strictly finer than the five total sums, and contains both one-endpoint observers.

There is a primitive cycle with all these marginals zero on every cross-shore card, with BABA absent. For the normalized cards deleting 0 and 5+j, the **minimum number of nonzero ABAB coefficients under these conditions** is 8,0,4,4,0 for j=0,1,2,3,4. Each nonzero M_i below is a single signed 2×2 checkerboard.

The lower bounds follow from the [exact support mask law](https://github.com/eliottcassidy2000/each-problem/commit/4116b6170c1a839825bb5b4603c164d41afc9342): at j=0 use at least two fibers, at j=2,3 at least one. An integer matrix with all row and column sums zero, if nonzero, has support size at least four (the support bipartite graph has minimum degree two on nonisolated vertices). The two j=0 witnesses realize the two different minimal masks. For j=1,4 the empty-mask primitive cycles are already available.

## Explicit witnesses for the four nonempty minimal masks

- j=0, {1,2}: -4967 +4167 +4917 +2967 +1267 -2917 +2417 +4126 -1896 +1826 +1296 -4826 +4896 +2916 -2416 +2496 -4916 +4829 +4179 -4129 -1829 +2479 +1279
- j=0, {1,3}: -4967 +4167 +4917 +2967 +1267 -2917 +2417 +4136 +1296 +2479 +1279 -1796 +1736 -4736 +4796 +2916 -2416 +2496 -4916 -1738 +4738 -4138 +4178
- j=2, {1}: -4968 +4918 +4185 -1238 +4156 +4168 +2968 +1268 -2918 +2418 -2496 +2456 +1256 +2485 -2385 +1235 +1385 +2915 -2415 -4915 +2495
- j=3, {3}: +4795 -4735 +4135 +2495 +1295 -1795 +1735 +2479 +4157 +2457 +1257 -1739 +4739 +4179 -4139 +1279

Here a signed four-digit word is a single regular 3-path. Direct checks of all alternating face sums yield zero, also before projecting away any forbidden rows. The checkerboards can be read directly from the displayed words. For primitivity use the [peer explicit integer dual W](https://github.com/eliottcassidy2000/each-problem/commit/e4a693e58107c1c29eb54009dca404dbbd6bf513): translate B labels 5,6,7,8,9 to 5,9,8,7,6, respectively, before applying W. All four evaluations equal +1. These are 23-,23-,21-,16-term witnesses, not asserted to minimize total chain support.

This resolves the stronger version of the [peer endpoint-marginal question](https://github.com/eliottcassidy2000/each-problem/commit/1bf6ce1b9703e2ec1e267ceba9fccb05625560b8): even the *joint bank of both marginals* misses a primitive class, not just one marginal at a time. It is the signed interaction of both outer labels inside one return fiber that carries the missing information.
