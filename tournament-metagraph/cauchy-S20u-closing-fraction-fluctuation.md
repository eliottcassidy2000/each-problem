# Closing fraction: exact source/sink count and a sharp n^(-3/2) random fluctuation

Transfer 1112 from [S20u](https://github.com/eliottcassidy2000/math/commit/57c80112bf5d52e88b26786fddbbe463004cb1d5). Its decomposition H=n C_n+L is correct, where C_n counts directed spanning cycles modulo rotation and L counts Hamilton paths that do not close. Its inference C_n=floor(H/n) is false, and the archive uses that false formula on the seven-site extreme chart.

For the actual source/sink return embedding S→B→T→S, every spanning directed cycle contains the unique return T→S and traverses all of B in a Hamilton path between S and T. Hence C_ext=H(B) exactly at every order m+2, not just m<=3. With the proved H_ext=H(B)+F2(B),
`
L_ext=F2(B)-(m+1)H(B).
`
At m=5 regular B gives H_ext=135, C_ext=15, L_ext=30, closing fraction 105/135=7/9, not 133/135. For Paley-seven middle the values are H_ext=2205, C_ext=189, L_ext=504, closing fraction 27/35. These follow from transfer [1111](https://github.com/eliottcassidy2000/each-problem/commit/6836ee3056ba9a02a5b4d686dc0a25386151db84). On uniform random middle B the same ratio tends to 1/2 by that transfer's typical multiplier.

## A sharper law for a uniform ordinary tournament
Let H_n, C_n be random Hamilton path and spanning cycle counts in the uniform labeled tournament n>=3. μ=EH_n=n!/2^(n-1), ν=EC_n=(n-1)!/2^n. Put P=H_n/μ, Q=C_n/ν. Then
`
n^(3/2) [ n C_n/H_n - 1/2 ] => Normal(0,2).
`
In particular the closing fraction converges to one half, and its fluctuations are of smaller order than those of H or C separately. This is a simultaneous marked Fourier argument, not an inference from equality of the two expected counts.

Take the independent fair arc signs as Walsh coordinates. Every proper nonempty supported edge set that contributes to a cyclic-order average must form a disjoint union of paths (a proper cycle cannot occur in a spanning simple cycle). Such a forest with j edges and r path components occurs in exactly 2^r(n-j-1)! directed cyclic arrangements before orientations are scored, compared with 2^r(n-j)! linear arrangements. If any path component has odd length, reversing that individual component pairs terms of opposite sign; otherwise both give the same sign. Thus at every proper Walsh degree j<n each Fourier coefficient of Q is exactly n/(n-j) times the corresponding coefficient of P, with all odd levels zero. At degree n, only a full Hamilton cycle support can contribute to Q; it contributes zero for odd n by reversal, and for even n its coefficient has absolute value 2/(n-1)!. Since there are (n-1)!/2 undirected spanning cycle supports, this entire extra Walsh level has energy at most 2/(n-1)!. The path polynomial has no degree n component.

Let P_2 denote the degree-two part of P. The [proved full Walsh tail bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) says path energy E_(2k)<=(4/n)^k/k!, and sqrt(n/2) P_2 tends to a standard Gaussian. Orthogonality and the coefficient factor show
`
Q-P=(2/(n-2))P_2+R_n,   E[R_n²]=O(n^-4).
`
For proper even levels 4<=j<=n/2 bound the ratio minus one by 2j/n and sum E_j times its square, giving O(n^-4). For j>n/2 ratio squared bounded by n², and the full tail bound from any fixed cutoff k>=6 gives O(n^-4) again for sufficiently large n. The extra full-cycle level is factorially small. Thus n^(3/2)(Q-P)/2 converges to Normal(0,2), while P→1 in probability by the uniform variance bound. The exact identity n C_n/H_n=(1/2) Q/P completes the claim by Slutsky. This derives the cancellation of the larger correlated score fluctuation, rather than assuming independent path/cycle counts.

The archive's actual cycle and path data for small n do not imply C_n is determined by H_n at higher n. For even n, L is odd since H is odd and n C_n even; always L≡H mod n but L can be much larger than the least residue.

Three historical roots: [finite Walsh level corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [finite spectral-to-Omega chart](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a). Compare the [literal cycle-support trace counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): the fixed spanning cycle exception is a named support term, not a general closed-walk count. This is a random-board fluctuation theorem, not a Hamilton-extremal or Chan–Pak proof.
