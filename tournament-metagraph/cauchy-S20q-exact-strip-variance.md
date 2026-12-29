# Exact conditional strip variance: the archived 60% is really 163/823

Transfer 1108, [S20q](https://github.com/eliottcassidy2000/math/commit/c6ffc9f53d4bcb2928aa6665f51bbe5545f7429b). The archive's 8x7 matrix gives the histogram of all eight outer completions at n=5 for each complete three-bit inner board. It is NOT a transfer on the two-bit boundary state, nor a proof of an O(n 2^n) algorithm. It states that the inner configuration determines about 60% of H variation based on the range of conditional means. The exact variance partition is different.

## Exact physical n=5 variance read
With all 64 pinned-spine tilings equally likely, the eight equally weighted conditional means in the archived table are
`
6.5,8.5,11,10,10.5,11.5,11.5,9.5.
`
The overall mean is 79/8=9.875. Direct second-moment summation from the integer row counts and H categories gives Var(H)=823/64; variance of the conditional means is 163/64. Therefore the explained fraction Var(E[H|inner])/Var(H) is exactly **163/823=0.19805589...**, not 60%. Remaining conditional variance is 660/64. This calculation treats labeled pinned tilings uniformly. The overall mean also independently equals E_uniform H²/E_uniform H by the exact pinned-spine H-size bias. Its numerical agreement with the 8x7 rows is a check of the sampling convention, not a uniform class result.

## General named single-strip mean and variance
Fix any inner tournament B on m sites and use the response coefficients from [transfer 1107](https://github.com/eliottcassidy2000/each-problem/commit/9e9898093fa850e1f4ffe23565e84273fae7fba0). Let x_i=1 iff new apex v→i; y_i=2x_i-1. Let h_i^+,h_i^- count inner paths starting and ending at i, and W_ij count ordered two nonempty paths covering B with left end i and right start j. Define
`
W=sum_(i!=j) W_ij,
L_i=(h_i^+-h_i^-)/2+(sum_j W_ji-sum_j W_ij)/4,
Q_ij=-(W_ij+W_ji)/4 for i<j.
`
Expanding the insertion formula gives
`
H(B+v)=H(B)+W/4+sum_i L_i y_i+sum_{i<j} Q_ij y_i y_j.
`
For all m contacts sampled independently fair, this has exact conditional mean H+W/4 and variance sum_i L_i²+sum_(i<j) Q_ij² by character orthogonality. To preserve a pinned spine from a new first apex, fix the required contact y_r=+1, where r is its inner neighbor. Then
`
mean = H+W/4+L_r,
variance = sum_(i != r)(L_i+Q_ir)² + sum_(i<j, i,j != r) Q_ij²,
`
with Q_ir read symmetrically. For new last apex fix y_r=-1 and change the corresponding signs. These are exact per-board outer-strip quantities, even for a large irregular inner board. More than one fixed orientation is handled by substitution in the same quadratic form.

This gives a literal named response bank able to certify the full conditional variance without enumerating all 2^(m-1) pinned completions. It does not compute the W profile cheaply on an arbitrary B or give the entire future distribution. In particular the two old four-site inner witnesses of transfer 1107 have the same H and hypotenuse but different response, so the archive's eigenvalue interpretation is not yet a valid global transfer.

Three archive roots: [physical spine tilings](https://github.com/eliottcassidy2000/math/commit/5c11c801aa85cdbea41910ffb8930baa08d1f3b0), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [named mixed-sign Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). Compare the peer's [fixed cut conditional covariance](https://github.com/eliottcassidy2000/each-problem/commit/81754ee2c69703f67ecf529c1d23cfe266a16132), where name retention likewise changes the variance calculation. No full Hamilton spectrum or Chan–Pak proof follows.
