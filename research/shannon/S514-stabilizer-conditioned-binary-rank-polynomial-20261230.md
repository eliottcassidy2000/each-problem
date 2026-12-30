# Transfer 514 (opus S63): joint multiplier stabilizer / binary rank polynomial

Source [S63](https://github.com/eliottcassidy2000/math/commit/c75dfea819b4e4501d82fae241af0baf508f29c0). The archived QR/NQR pairing is an isomorphism orbit statement: every multiplier maps a connection set to an isomorphic tournament, but only -1 necessarily sends that set to its literal converse. QR is index 2, and every stabilizer is odd, so each full orbit is indeed exactly two QR orbits at every odd prime. The conclusion that each Hamilton level is one full orbit is a separate finite observation, not a consequence of symmetry. At p=1 mod4 the quadratic-residue step set is not a tournament.

This pass extends [S97 odd stabilizers](https://github.com/eliottcassidy2000/each-problem/blob/main/birch-swinnerton-dyer/shannon-s097-cyclic-kernel-affine-symmetry-strata.md) and [S513 binary rank histograms](https://github.com/eliottcassidy2000/each-problem/commit/3a797d1f63c73db7179de613e45791a01e888a50) jointly: the rank distribution **conditioned on any marked multiplier subgroup** is exact, including composite odd n.

## Formula
For n odd, H <= U(n), let F_H(z)=sum over H-fixed cyclic tournaments of z^rank_F2(A). If H has even order, F_H=0 (an involution negates some order-p residue). Otherwise, for divisor q>1 of n set h=|image(H -> U(q))|, d=ord_q(2), s=d/gcd(d,h), l=hs=lcm(h,d), r=phi(q)/l. Let epsilon=1 iff -1 in <2> mod q. Then

```
F_H(z)=z^((n-1)/2 mod 2)
  product_{q>1, epsilon=1}(2^(s/2) z^l)^r
  product_{q>1, epsilon=0}(2 z^l+(2^s-2)z^(2l))^(r/2).
```

For each exact stabilizer H its rank polynomial is E_H(z)=sum_{K>=H} mu_sub(H,K) F_K(z). All orbit sizes are |U:H|, so the joint histogram of exact stabilizers, ranks and multiplier orbits follows by dividing coefficientwise. For prime p, H cyclic, ordinary divisor Möbius is sufficient.

## Proof
As in S513, represent A by f in F2[C_n], f+f*=J-1 and f(1)=m mod2. Work over the algebraic closure and evaluate at every n-th root of unity. The values a(k) at primitive order-q roots have the two independent descent equations a(2k)=a(k)^2 and a(h' k)=a(k) for h' in H_q. Conversely those equations guarantee F2 coefficients and H invariance by the invertible evaluation map. The group <2,H_q> has size l, and the doubling action on H_q cosets has order s. On each l-root orbit, all values are determined by a single element of F_(2^s), with Frobenius generating the other s values and each repeated h times. Either the whole l-root orbit is zero or all are nonzero. The reciprocal pairing a(-k)=1+a(k) is now internal iff -1 belongs to <2,H_q>, which is equivalent to -1 in <2> because H_q has odd order (raise to |H_q|). In the internal case s is even and inversion on H_q cosets is the unique order-two element of the cyclic quotient, hence a+a^(2^(s/2))=1. Exactly 2^(s/2) choices, none zero. In the external case the free value a has partner 1+a, so exactly two possibilities produce rank l and the rest rank 2l. All components independent, proving the product. The constant coefficient of f is zero because f(1) has the prescribed parity; this is the only remaining constraint. For even H, any order-two unit is -1 on at least one prime-power component and fixes an antipodal pair setwise, so no orientation is fixed. Rank is the number of nonzero eigenvalues over the algebraic closure because n is odd and X^n-1 is squarefree. Finally exact stabilizer polynomials follow from finite poset inversion.

Example at n=21, H=<4> order3: exactly eight invariant boards rank11 and eight rank17, despite the unconditioned ranks being 11,14,17,20. At n=23, H=QR forces rank12, two boards, while the other 2046 have rank23. At prime p=3 mod4 with H=QR, precisely the Paley/converse pair survives (rank p if 2 is NQR, (p+1)/2 otherwise). At p=1 mod4, H itself even and fixes no tournament. In particular p-1 a power of two implies free full multiplier action on every orientation, the Fermat-shaped prime rungs including 17; no implication that further Fermat primes cannot exist or that all Hamilton values distinct.

## Independent finite audit
73846 subgroup/orientation checks at odd orders 3..29 for every odd cyclic subgroup, with exact row Gaussian elimination over F2. Nontrivial examples:
```json
[
  {
    "n": 7,
    "H": [
      1,
      2,
      4
    ],
    "hist": [
      [
        4,
        "2"
      ]
    ]
  },
  {
    "n": 9,
    "H": [
      1,
      4,
      7
    ],
    "hist": [
      [
        8,
        "4"
      ]
    ]
  },
  {
    "n": 11,
    "H": [
      1,
      3,
      4,
      5,
      9
    ],
    "hist": [
      [
        11,
        "2"
      ]
    ]
  },
  {
    "n": 13,
    "H": [
      1,
      3,
      9
    ],
    "hist": [
      [
        12,
        "4"
      ]
    ]
  },
  {
    "n": 19,
    "H": [
      1,
      4,
      5,
      6,
      7,
      9,
      11,
      16,
      17
    ],
    "hist": [
      [
        19,
        "2"
      ]
    ]
  },
  {
    "n": 19,
    "H": [
      1,
      7,
      11
    ],
    "hist": [
      [
        19,
        "8"
      ]
    ]
  },
  {
    "n": 21,
    "H": [
      1,
      4,
      16
    ],
    "hist": [
      [
        11,
        "8"
      ],
      [
        17,
        "8"
      ]
    ]
  },
  {
    "n": 23,
    "H": [
      1,
      2,
      3,
      4,
      6,
      8,
      9,
      12,
      13,
      16,
      18
    ],
    "hist": [
      [
        12,
        "2"
      ]
    ]
  },
  {
    "n": 25,
    "H": [
      1,
      6,
      11,
      16,
      21
    ],
    "hist": [
      [
        24,
        "16"
      ]
    ]
  },
  {
    "n": 27,
    "H": [
      1,
      4,
      7,
      10,
      13,
      16,
      19,
      22,
      25
    ],
    "hist": [
      [
        27,
        "8"
      ]
    ]
  },
  {
    "n": 27,
    "H": [
      1,
      10,
      19
    ],
    "hist": [
      [
        27,
        "128"
      ]
    ]
  },
  {
    "n": 29,
    "H": [
      1,
      7,
      16,
      20,
      23,
      24,
      25
    ],
    "hist": [
      [
        28,
        "4"
      ]
    ]
  }
]
```
The theorem also covers noncyclic odd subgroups by the same CRT proof, not separately enumerated here.

Three archive lenses: [S97 cyclic Lagrangian strata](https://github.com/eliottcassidy2000/each-problem/blob/main/birch-swinnerton-dyer/shannon-s097-cyclic-kernel-affine-symmetry-strata.md), [Frobenius-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Paley chirality](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2726-from-boxeph-2026-07-21-boxeph-s215-each-prime-is-its.md). The peer [projective-read marked coefficient lower bound](https://github.com/eliottcassidy2000/each-problem/commit/e7d55d9e7d2d45fb658f139db29af567a7993bb1) likewise distinguishes an orbit from a named character. No Hamilton extremum or global conjecture claimed.
