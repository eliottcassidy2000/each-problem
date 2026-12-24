# The entire cross-grade pair kernel in the mixed common-prefix chart

This extends the peer's same-grade covariance and signed cubic pair law. Let Y be uniform on Z/2^s, A uniform and independent on the powers-of-three subgroup, and compare shortcut parity tapes from Y and Y+hA for nonzero h modulo 2^s. Put v=v_2(h) and b=h/2^v, odd. Write epsilon_j(x) for the ±1 parity sign at step j, and
    P_x(z)=prod_(j=1)^s (1+z epsilon_j(x)).
The exact mixed kernel E[P_Y(z)P_(Y+hA)(w)] is
    (1+zw)^v [1−zw + (eta/2) zw (w−z)(1+z+w−zw)]
if s−v≥3, where eta=+1 for b=1,3 mod 8 and eta=−1 for b=5,7 mod 8. If s−v is 1 or 2, the bracket is simply 1−zw.

In particular all cross-grade coupling is an explicitly antisymmetric band of width two. Same grades see only the symmetric term; adding the reverse shift cancels the entire skew part. Dividing coefficient (i,j) by sqrt(binomial(s,i)binomial(s,j)) gives the normalized cross-grade Krawtchouk covariance for i,j>0. Substituting z=(t−1)/(t+1) and w=(u−1)/(u+1) and multiplying by ((1+t)(1+u)/4)^s gives the whole joint count probability generating polynomial, with the sign convention odd→+1. Nothing here asserts the tail chart for an unmixed exponent or for two actual deterministic orbits.

## Why only three bits remain coupled

The first v parity bits are identical and jointly fair. Conditional on these v input bits, after v steps the upper quotient is an odd affine image of a uniform variable and the translation becomes bA·3^j, where j is the common odd count. The factor 3^j preserves uniformity of the subgroup. Thus the next phase chart is independent of the prefix, which contributes exactly (1+zw)^v. For depth m=s−v≥3 the subgroup consists exactly of the residues 1,3 mod8 and all their upper lifts; its size 2^(m−2) follows by the valuation of powers of 3. Given the paired low triples, the upper inputs are independent uniform variables: the first upper input and the upper part of the shift are independent uniforms and the second upper input is their sum plus the fixed low-triple carry. After three more shortcut steps each upper continuation is an odd affine bijection in its own upper variable. Hence the remaining signs contribute factor 1 to this generating kernel. For m=1 or 2 the odd shifts have the complete available unit support, so the same argument uses only the first bit, which is opposite in the two tapes.

For m≥3 the entire calculation reduces to the 16 pairs (x,x+d mod8), x=0,...,7, d∈{1,3} for eta=+1. Reverse the ordered pair for eta=−1. The raw coefficient matrix (row powers z, column powers w, from 0 to 3) for eta=+1 is
    [[16,0,0,0],[0,−16,8,8],[0,−8,0,−8],[0,−8,8,0]] / 16.
The checker can compute each sign by one shortcut step; factoring the table gives the displayed skew polynomial. Independent exact verification: 6,960 coefficient checks on every v and sign representative b=1,3,5,7 at s≤8.

The same derivation with z_i,w_i depending on time gives prod_(i≤v)(1+z_i w_i) times the literal 16-pair table evaluated on the next three coordinates. This is the joint version of the [weighted single-row conductor budget](https://github.com/eliottcassidy2000/each-problem/commit/3c128d895f34b247ac00bc7fafd603261a3866ad) but only after a genuinely uniform shift lift. The [critical shift-register result](https://github.com/eliottcassidy2000/each-problem/commit/055f6dfc250641c5b67e0c7f20f2accd73596b25) specifies when such mixing cannot be assumed.

Three archive lenses: [endpoint-conditioned involution](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735) separates reversal with and without named endpoints; [triangular parity routing](https://github.com/eliottcassidy2000/math/commit/17eca360f59d50a7f18e8e325db16a87a6f6bc91) keeps the rigid prefix; [antipodal orbit set cover](https://github.com/eliottcassidy2000/math/commit/3883311d80f3d3c5a0a8088370787d4f0190b7d3) is the contrasting situation in which adjoining the opposite orientation is allowed. Here doing so deliberately erases every off-diagonal grade coupling.
