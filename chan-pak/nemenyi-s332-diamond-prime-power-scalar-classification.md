# S332: all-prime scalar digit criterion for the commuting-diamond ray

Source [S332 commuting diamond](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/COMMUTING_DIAMOND.md). The literal strong ready pair is x_m=D^m(3,1)^T, D=[[39,−8],[11,−2]], det=10, tr=37. The source proves every scalar 7-adic address while the positive integer ray remains sparse. Here are the precise extension and the exceptional 3-adic clock.

For odd p not dividing 10 let o be the order of D in GL₂(F_p), B=(D^o−I)/p mod p. For every base orbit phase i<o, the first coordinate H_i has derivative b_i=(B x_i)_1 mod p. If each residue a mod p occurs in a phase with b_i≠0, the scalar ray is onto every Z/p^k. In fact fix any such phase i. Then
D^(o p^r) ≡ I+p^(r+1)B mod p^(r+2)
by the binomial theorem, and the corresponding scalar increments at phase m≡i mod o change the next digit by a unit b_i. This yields a bijective digit lift along that one phase. No statistical independence, p-adic density assumption or unbounded number of graph choices is needed.

A useful NECESSARY AND SUFFICIENT version applies when the characteristic polynomial of D is irreducible mod p and its eigenvalue is primitive in F_(p²)* (equivalently o=p²−1 under irreducibility). Then the scalar ray is onto every p^k iff B is nonscalar. Indeed the orbit is all nonzero vectors. B commutes with D and is of form aI+bD in the field centralizer, so its first-row second entry is −8b, nonzero iff nonscalar. If nonzero, every first coordinate permits choosing a second coordinate that gives nonzero derivative and a nonzero vector. If B is scalar, the p−1 base phases with first coordinate zero have derivative zero, hence each can produce only one residue modulo p². They cannot cover all p multiples of p modulo p². This proves exact failure at precision p², not merely failure of a lifting method.

## Certified prime census through 199

The primes which are onto at EVERY precision are exactly
7, 17, 41, 43, 47, 73, 107, 113, 127, 131, 137, 193.
For each, direct finite-field iteration verifies the sufficient criterion above. All others miss a residue already modulo p, except 3, which fails at modulo9 as shown below. At p=2 every H is odd; at p=5 the recurrence H_(m+2)=37H_(m+1)−10H_m gives H_(m+2)≡2H_(m+1), H_1=109≡4, so zero never appears.

| p | matrix order o | scalar residues seen | residues with unit derivative | row-major B mod p |
|---:|---:|---:|---:|---|
| 3 | 6 | 3 | 0 | 0,0,0,0 |
| 7 | 48 | 7 | 7 | 3,5,1,5 |
| 11 | 10 | 7 | 7 | 1,10,0,0 |
| 13 | 6 | 6 | 6 | 2,5,11,0 |
| 17 | 288 | 17 | 17 | 10,13,14,15 |
| 19 | 72 | 18 | 18 | 3,11,11,0 |
| 23 | 22 | 14 | 13 | 6,11,5,2 |
| 29 | 28 | 21 | 20 | 20,11,3,22 |
| 31 | 480 | 30 | 30 | 8,18,14,15 |
| 37 | 12 | 12 | 12 | 1,27,23,33 |
| 41 | 210 | 41 | 41 | 10,28,23,10 |
| 43 | 462 | 43 | 43 | 11,21,41,38 |
| 47 | 2208 | 47 | 47 | 9,45,38,34 |
| 53 | 13 | 10 | 10 | 18,22,36,38 |
| 59 | 696 | 58 | 58 | 53,45,34,55 |
| 61 | 60 | 38 | 38 | 56,3,34,18 |
| 67 | 66 | 41 | 41 | 45,3,21,52 |
| 71 | 280 | 70 | 70 | 62,46,61,67 |
| 73 | 592 | 73 | 73 | 56,60,27,35 |
| 79 | 13 | 12 | 12 | 8,65,39,35 |
| 83 | 82 | 57 | 55 | 29,17,70,2 |
| 89 | 1320 | 88 | 88 | 60,9,21,6 |
| 97 | 1344 | 96 | 96 | 36,96,62,43 |
| 101 | 100 | 63 | 63 | 37,30,85,14 |
| 103 | 102 | 51 | 51 | 1,27,53,75 |
| 107 | 1908 | 107 | 107 | 87,98,106,81 |
| 109 | 108 | 70 | 70 | 85,105,60,10 |
| 113 | 12768 | 113 | 113 | 109,53,26,84 |
| 127 | 5376 | 127 | 127 | 62,103,33,66 |
| 131 | 17160 | 131 | 131 | 99,36,16,87 |
| 137 | 1104 | 137 | 137 | 34,132,24,94 |
| 139 | 46 | 40 | 40 | 9,32,95,34 |
| 149 | 7400 | 148 | 148 | 49,74,10,93 |
| 151 | 150 | 100 | 100 | 63,124,56,19 |
| 157 | 12324 | 156 | 156 | 17,79,68,49 |
| 163 | 81 | 64 | 63 | 114,2,38,2 |
| 167 | 9296 | 166 | 166 | 11,95,99,143 |
| 173 | 86 | 70 | 70 | 130,81,40,91 |
| 179 | 178 | 114 | 114 | 90,102,173,31 |
| 181 | 180 | 110 | 110 | 135,107,147,163 |
| 191 | 6080 | 190 | 190 | 178,108,138,63 |
| 193 | 37248 | 193 | 193 | 23,123,48,2 |
| 197 | 19404 | 196 | 196 | 159,163,96,34 |
| 199 | 19800 | 198 | 198 | 44,49,57,121 |

Replay: for each odd prime p∤10 through199, multiply D modulo p² until it first returns to I modulo p; deduce B. Iterate x modulo p exactly o times, record H and the subset where first row of B times x is nonzero. All calculations bounded modular integer products. This is a proof of the finite-prime classification via the lifting theorem, not a density prediction for larger primes.

## The exceptional 3-adic clock, exactly

D^6≡I mod9 and (D^6−I)/9≡[[1,1],[2,2]] mod3 (for example D^6 modulo81 is [[37,36],[72,19]]). Along the first six phases the first coordinate modulo9 is 3,1,7,6,8,2 respectively, and the second coordinates are 1,4,3,8,5,6. The row (1,1) evaluates to 1,2,1,2,1,2 mod3, all units. Thus for any k>=2, exactly the six residue classes modulo9 listed above occur, each with all of its 3-adic lifts; precisely the classes 0,4,5 mod9 NEVER occur. This follows by the same binomial lifting with base precision9 instead of p. For each class the phase modulo6 and the remaining k−2 ternary digits of floor(m/6) are uniquely recoverable modulo 6·3^(k−2). In particular scalar period at mod3^k is exactly that value for k>=2 (injective over a full period). Surjectivity at p=3 itself is therefore misleading.

These are pure arithmetic shadows of a literal ready-state recurrence: each admissible positive exponent still comes with 2^m distinct strong realizations from S332. Passing twelve local primes, or any single local power, does not make the absolute height set dense and does not show simultaneous CRT coverage (phase-period compatibility remains to be checked).

Cross-links: [S331 port arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/FERMAT_INTERIOR_PORTS.md), [exact ready interior gcd](https://github.com/eliottcassidy2000/each-problem/commit/7b76eb3d1dd721f608c673617d908d4e178129d9), [S330 arithmetic geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/ARITHMETIC_MEETS_COMPOSITION.md). The difference between the scalar mod-p orbit and its derivative bank is a concrete finite local transport analogue of the gluing problem, not an absolute shtuka construction.
