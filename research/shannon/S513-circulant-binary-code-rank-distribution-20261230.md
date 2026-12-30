# Transfer 513 — binary row-span rank law for every odd circulant tournament

Source: [opus S62d](https://github.com/eliottcassidy2000/math/commit/b47604c206dd5596c53580592330b109960bbd51). The archived distinction between interval and Paley *rows* is useful, but row-code distance is not linear-span distance. The exact binary rank law below separates the two. This is an independent algebraic deduction, not an assertion of a Hamilton-path extremum.

## Theorem
Let n=2m+1, and let A be the adjacency matrix of a labelled cyclic tournament on Z/n, with independent uniform choices of one member from each pair {j,-j}. For each divisor q>1 of n put d_q=ord_q(2), r_q=phi(q)/d_q, and let epsilon_q=1 iff -1 belongs to <2> in (Z/q)^*. Write F_n(z)=sum_A z^rank_F2(A). Then
```
F_n(z) = z^(m mod 2)
  * product_{q>1, epsilon_q=1} (2^(d_q/2) z^d_q)^r_q
  * product_{q>1, epsilon_q=0} (2 z^d_q + (2^d_q-2) z^(2d_q))^(r_q/2).
```
All products run over divisors of n. In particular the rank deficit relative to n-1+(m mod 2) is a sum of independent d_q times Bernoulli(2^(1-d_q)) variables, one per paired reciprocal factor. Self-reciprocal factors give no deficit. The exact minimum rank is (m mod 2)+(n-1)/2+sum_{epsilon_q=1} phi(q)/2. The maximum rank is n-1+(m mod 2) (every paired factor has d_q>=3 here, or more generally d_q>=2 and its both-nonzero term exists; d_q=1 would require q|1). The probability of maximum rank is product_{epsilon_q=0}(1-2^(1-d_q))^(r_q/2). The number of minimum-rank boards is the product of the constant factors for self-reciprocal components and 2 per paired component.

## Proof
Work in R=F2[X]/(X^n-1). The circulant operator is multiplication by f=sum_{j in S}X^j, up to transpose, which does not change rank. With star X -> X^-1 and J=sum_{i=0}^{n-1}X^i, skewness is f+f*=J-1 and the constant coefficient is zero. Conversely the first equation fixes every antipodal pair to sum one and leaves the constant coefficient free. The condition f(1)=m mod2 fixes that coefficient to zero.

Since n is odd, X^n-1 is squarefree over F2. CRT components are F2 at 1 and finite fields of degree d_q at primitive q-roots, indexed by the Frobenius orbits. Star exchanges reciprocal orbits unless -1 is a power of 2 modulo q. On each nontrivial factor J=0. A self-reciprocal degree d_q factor has star equal to the unique nontrivial involution x -> x^(2^(d_q/2)); the equation x+x*=1 has exactly 2^(d_q/2) solutions (relative trace onto the half-degree field), none zero. All give full rank d_q. In a paired orbit, choose one field coordinate x freely, the opposite coordinate is its transported 1+x. Exactly x=0,1 have one zero coordinate and rank d_q; all other choices have rank 2d_q. Multiplying the independent local polynomials proves the claim. This also proves realizability of every listed rank, with no enumeration needed.

At prime p, even d implies self-reciprocity, while odd d implies paired factors. For example p=23 gives 2 boards of rank12 and 2046 of rank23. Composite order 15 is a useful distinction: d_15=4 is even but -1 is NOT in <2> mod15, hence 16 rank11 and 112 rank15 boards. This distinguishes cyclic CRT sign from naive order parity. In the interval case f=X(1-X^m)/(1-X), gcd(m,n)=1, so all nontrivial components are nonzero. For Paley p=3 mod4, if p=3 mod8, the standard difference set identity A A^t=(p+1)/4 I +(p-3)/4 J gives A A^t=I mod2, so *the linear row span* includes every weight-one vector despite long distance between different rows. For p=7 mod8 the QR polynomial squares to itself because multiplication by 2 preserves quadratic residues; f+f*=1 on all nontrivial components gives exactly half active, rank (p+1)/2. This is minimum rank. The archived entropy of complex eigenvalues does not determine this binary rank or the named path count.

## Reproducible census
All 32766 labelled cyclic orientations through odd n=29 independently enumerated using XOR Gaussian elimination; every histogram equals the CRT polynomial:
```json
[
  {
    "n": 3,
    "data": [
      {
        "q": 3,
        "d": 2,
        "r": 1,
        "self": true
      }
    ],
    "hist": [
      [
        3,
        "2"
      ]
    ]
  },
  {
    "n": 5,
    "data": [
      {
        "q": 5,
        "d": 4,
        "r": 1,
        "self": true
      }
    ],
    "hist": [
      [
        4,
        "4"
      ]
    ]
  },
  {
    "n": 7,
    "data": [
      {
        "q": 7,
        "d": 3,
        "r": 2,
        "self": false
      }
    ],
    "hist": [
      [
        4,
        "2"
      ],
      [
        7,
        "6"
      ]
    ]
  },
  {
    "n": 9,
    "data": [
      {
        "q": 3,
        "d": 2,
        "r": 1,
        "self": true
      },
      {
        "q": 9,
        "d": 6,
        "r": 1,
        "self": true
      }
    ],
    "hist": [
      [
        8,
        "16"
      ]
    ]
  },
  {
    "n": 11,
    "data": [
      {
        "q": 11,
        "d": 10,
        "r": 1,
        "self": true
      }
    ],
    "hist": [
      [
        11,
        "32"
      ]
    ]
  },
  {
    "n": 13,
    "data": [
      {
        "q": 13,
        "d": 12,
        "r": 1,
        "self": true
      }
    ],
    "hist": [
      [
        12,
        "64"
      ]
    ]
  },
  {
    "n": 15,
    "data": [
      {
        "q": 3,
        "d": 2,
        "r": 1,
        "self": true
      },
      {
        "q": 5,
        "d": 4,
        "r": 1,
        "self": true
      },
      {
        "q": 15,
        "d": 4,
        "r": 2,
        "self": false
      }
    ],
    "hist": [
      [
        11,
        "16"
      ],
      [
        15,
        "112"
      ]
    ]
  },
  {
    "n": 17,
    "data": [
      {
        "q": 17,
        "d": 8,
        "r": 2,
        "self": true
      }
    ],
    "hist": [
      [
        16,
        "256"
      ]
    ]
  },
  {
    "n": 19,
    "data": [
      {
        "q": 19,
        "d": 18,
        "r": 1,
        "self": true
      }
    ],
    "hist": [
      [
        19,
        "512"
      ]
    ]
  },
  {
    "n": 21,
    "data": [
      {
        "q": 3,
        "d": 2,
        "r": 1,
        "self": true
      },
      {
        "q": 7,
        "d": 3,
        "r": 2,
        "self": false
      },
      {
        "q": 21,
        "d": 6,
        "r": 2,
        "self": false
      }
    ],
    "hist": [
      [
        11,
        "8"
      ],
      [
        14,
        "24"
      ],
      [
        17,
        "248"
      ],
      [
        20,
        "744"
      ]
    ]
  },
  {
    "n": 23,
    "data": [
      {
        "q": 23,
        "d": 11,
        "r": 2,
        "self": false
      }
    ],
    "hist": [
      [
        12,
        "2"
      ],
      [
        23,
        "2046"
      ]
    ]
  },
  {
    "n": 25,
    "data": [
      {
        "q": 5,
        "d": 4,
        "r": 1,
        "self": true
      },
      {
        "q": 25,
        "d": 20,
        "r": 1,
        "self": true
      }
    ],
    "hist": [
      [
        24,
        "4096"
      ]
    ]
  },
  {
    "n": 27,
    "data": [
      {
        "q": 3,
        "d": 2,
        "r": 1,
        "self": true
      },
      {
        "q": 9,
        "d": 6,
        "r": 1,
        "self": true
      },
      {
        "q": 27,
        "d": 18,
        "r": 1,
        "self": true
      }
    ],
    "hist": [
      [
        27,
        "8192"
      ]
    ]
  },
  {
    "n": 29,
    "data": [
      {
        "q": 29,
        "d": 28,
        "r": 1,
        "self": true
      }
    ],
    "hist": [
      [
        28,
        "16384"
      ]
    ]
  }
]
```

## Three structural links
* [Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): the orbit bank lives over F2 rather than C; the literal zero factors are visible.
* [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): the same distinction between open state choices and closing reciprocal orbits.
* [Even-order cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): the odd-order squarefree component decomposition is precisely the feature absent at even order.
* Peer [marked induced character tariff](https://github.com/eliottcassidy2000/each-problem/commit/e7d55d9e7d2d45fb658f139db29af567a7993bb1): known group components reduce the exact observer, but one must retain which components vanish, not just the count.

Beyond the rank histogram, the full Frobenius zero-pattern is a finer invariant of a given board. It need not recover H. This result does not prove Chan–Pak, finite Hamilton extrema, or RH.
