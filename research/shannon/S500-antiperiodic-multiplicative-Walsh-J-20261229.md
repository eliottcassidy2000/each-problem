# S500: multiplicative antiperiodic Ising clock

[Source S58](https://github.com/eliottcassidy2000/math/commit/388d05231e0dfbcb3a27c1e86fcf8979403d616e) and [literal J definition](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/04-computation/j_eigenvalue_transition.py). For any odd prime p=2m+1, orient antipodal difference pairs by odd s:F_p^*→{±1}. For any rational statistic F invariant under multiplying differences by units (e.g. H), let J_ab=E[F(s)s(a)s(b)] for distinct antipodal classes and J_aa=0. Extend oddly in both arguments, with zero also for opposite representatives. Then J(ua,ub)=J(a,b). In signed basis g^0,...,g^(m−1) for a primitive root g, B_ij=c_(j−i), where c_j=J(1,g^j), c_(j+m)=−c_j, c_(-j)=c_j, c_0=0. Hence c_(m−j)=−c_j, and if m even c_(m/2)=0. Only floor((m−1)/2) parameters remain.

For z^m=−1, (1,z,...,z^(m−1)) is an eigenvector with eigenvalue C(z)=sum c_j z^j (the seam is antiperiodic). det(XI−B)=Res_z(z^m+1,X−C(z)). Reciprocal pairs have identical real eigenvalues. The characteristic polynomial is a square in Q[X] for p≡1 mod4; for p≡3 mod4 it is (X−C(−1)) times a square. Monic square roots are unique and Galois invariant. The sole unpaired mode is the quadratic character in the original basis. This proves the Paley eigenvector for all such primes, without proving its eigenvalue sign. The eigenvalue can coincide with other modes. If M=Σ_{a=1}^m χ(a)s(a), then C(−1)=Cov(F,M²)/m: expand M² and use E M²=m and Jχ=C(−1)χ. No real odd quadratic character exists for p≡1 mod4. The SDP bound for the degree-two projection only is E[F]+m λ_max(J)/2, not E[F]+m λ_max(J) (double-counts each pair); neither bounds full H without the higher Walsh terms.

## Replay
Expand [S496's exact unit-orbit census](https://github.com/eliottcassidy2000/each-problem/commit/52e3eb3425bacb169aac23f4c7ec8fff36c4d1e6) by all units, assert every mask assigned consistently, use integer Walsh butterfly (a,b)→(a+b,a−b), and check every signed-basis entry against c_(j−i). c and lambda below are numerators with denominator den. Eigen approximations are diagnostic only.
```json
[
  {
    "p": 5,
    "g": 2,
    "den": 4,
    "c": [
      "0",
      "0"
    ],
    "eigen": [
      0,
      0
    ]
  },
  {
    "p": 7,
    "g": 3,
    "den": 8,
    "c": [
      "0",
      "-28",
      "28"
    ],
    "lambda": "56",
    "eigen": [
      -3.4999999999999996,
      7,
      -3.5
    ]
  },
  {
    "p": 11,
    "g": 2,
    "den": 32,
    "c": [
      "0",
      "-264",
      "8712",
      "-8712",
      "264"
    ],
    "lambda": "17952",
    "eigen": [
      154.91097302997224,
      -435.4109730299723,
      561,
      -435.4109730299723,
      154.91097302997227
    ]
  },
  {
    "p": 13,
    "g": 2,
    "den": 64,
    "c": [
      "0",
      "168480",
      "49816",
      "0",
      "-49816",
      "-168480"
    ],
    "eigen": [
      5337.9987509250695,
      -1556.7500000000032,
      -3781.2487509250686,
      -3781.2487509250705,
      -1556.7500000000027,
      5337.998750925076
    ]
  },
  {
    "p": 17,
    "g": 3,
    "den": 256,
    "c": [
      "0",
      "738267976",
      "875004144",
      "-30445640",
      "0",
      "30445640",
      "-875004144",
      "-738267976"
    ],
    "eigen": [
      10071414.018030565,
      -2406799.508418872,
      -7260721.800780039,
      -403892.7088316567,
      -403892.7088316572,
      -7260721.800780035,
      -2406799.5084188883,
      10071414.018030588
    ]
  },
  {
    "p": 19,
    "g": 2,
    "den": 512,
    "c": [
      "0",
      "92352641764",
      "62544959772",
      "3217793412",
      "-106355145636",
      "106355145636",
      "-3217793412",
      "-62544959772",
      "-92352641764"
    ],
    "lambda": "-278761242080",
    "eigen": [
      460296227.8709513,
      253373517.19531238,
      -604194440.2957531,
      162752470.69823924,
      -544455550.9375,
      162752470.69823927,
      -604194440.2957525,
      253373517.1953138,
      460296227.8709513
    ]
  }
]
```
In particular p19 has λ_P=−278761242080/512=−544455550.9375; p7,11 give 7,561. For E(S)=Σ_t #{(a,b)∈S²:a+b=t}², the exact orbit-weighted covariance numerator NΣwEH−ΣwE ΣwH and variance numerators are:
```json
[
  {
    "p": 5,
    "cov": "0",
    "ve": "0",
    "vh": "0",
    "r": null
  },
  {
    "p": 7,
    "cov": "-672",
    "ve": "192",
    "vh": "2352",
    "r": -1
  },
  {
    "p": 9,
    "cov": "-34560",
    "ve": "3072",
    "vh": "1512432",
    "r": -0.5070201265633938
  },
  {
    "p": 11,
    "cov": "-422400",
    "ve": "51200",
    "vh": "451436480",
    "r": -0.0878598795557071
  },
  {
    "p": 13,
    "cov": "348801024",
    "ve": "466944",
    "vh": "1004664223680",
    "r": 0.509254509011903
  },
  {
    "p": 15,
    "cov": "17235210240",
    "ve": "3457024",
    "vh": "19730531393510400",
    "r": 0.06599271516655007
  },
  {
    "p": 17,
    "cov": "48316521218048",
    "ve": "24117248",
    "vh": "189540519060855553024",
    "r": 0.7146291876486642
  },
  {
    "p": 19,
    "cov": "19848398408220672",
    "ve": "150994944",
    "vh": "4986611686613983313942640",
    "r": 0.7233383494222796
  }
]
```
The positive correlation at p13 extends to p17,19 (r≈0.714629,0.723338); the composite 15 case has much weaker r≈0.065993. These are finite exact signs, not monotonicity or Hamilton extremality.

Three archival lenses: [signed domino height transfer](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/koizumi-cycle-height-transfer-signed-holonomy.md) keeps the seam sign; [quadratic-character holonomy](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/quadratic_character_pre_reset_holonomy_thm3188.out) retains the character parity; [integral cyclic dial gluing](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/shannon-crypto-notes-142-cyclic-dial-integral-gluing-signed-defect.md) separates cyclotomic packets. Compare [peer literal unit reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/4e0491c421ca34ab06ec38df6002b8950c7402dc), not rounding a scalar spectrum. No Chan–Pak coverage claim.
