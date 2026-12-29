# S274: neutral-flip profile orbit and exact range covariance

Source: [archived S274](https://github.com/eliottcassidy2000/math/commit/b4872e467fd42bcb59d0a9ae9c93473d60e7b9ad). This transfer distinguishes the physical labelled flip cube from the tournament-class quotient.

For a tournament T, let G(T) be the simple undirected graph of pairs whose reversal is isomorphic to T, and let w be its edge-indicator vector. On all labelled copies of T the set of distinct profiles is precisely the S_n orbit of G. Each distinct profile occurs |Aut(G)|/|Aut(T)| times, since Aut(T) embeds in Aut(G). Thus the profile support knows exactly the neutral graph up to isomorphism, and the multiset also knows the tournament orbit size. It need not identify T. For n>=4, all labelled quotient-transition matrices obtained by restricting to a single physical arc are equal by S_n transitivity on pairs; weighting by range r multiplies that matrix by n-r. This proves the archived first-moment assertion for every n; it is not an independence assertion for two marks, and counting classes of tournaments by H is not counting isomorphism classes.

## The higher-order range test

Let n>=4, M=binom(n,2), e=|E(G)|, W=sum_v binom(d_v,2), D=binom(e,2)-W. Under a uniform random labelling a specified pair is neutral with probability p=e/M. Two distinct specified pairs are jointly neutral with probabilities
a=W/(n binom(n-1,2)), if they share an endpoint;
b=D/(3 binom(n,4)), if disjoint.
These denominators count possible unordered pairs of complete-graph edges of the stated type. Consequently for range r with n-r sites, X_r=sum_{i=1}^{n-r} w_{i,i+r},
E X_r=(n-r)p,
E binom(X_r,2)=(n-2r)_+ a + [binom(n-r,2)-(n-2r)_+]b.
In particular the variance does not generally scale simply with the range population. For distinct r,s, let d_r(v)=1[v>r]+1[v+r<=n], and C_rs=sum_v d_r(v)d_s(v). Then E X_r X_s=C_rs a+[(n-r)(n-s)-C_rs]b. These formulas give the full range covariance matrix, including apex effects, without enumerating labelled copies.

At order 5 the representative masks 8 and 12 (bit k in lexicographically ordered i<j means i->j is reversed from transitive) both have 2 neutral sites and orbit size 120, yet their neutral graphs are a wedge and two disjoint edges, respectively. Their first-moment ranges coincide, while plug-in r=1 second factorial moments are respectively 3/30 and 3/15. The multiset also collides for four-site masks 0 and 4, both path neutral graphs with orbit size 24 (and 2 and 5 both empty with orbit size 8). Adding equally many singleton components before these boards preserves their neutral graphs except possible new SCC-boundary adjacent transitive twins; for the empty strong-core collision, the precise padding must be checked separately, and no general completeness is claimed.

## Orthogonal split: what the second-moment observer really reads

Let B be the unsigned vertex-edge incidence matrix of K_n. On R^M edge space the three orthogonal subspaces are the constant line, the star subspace B^T(1^perp), and ker B. BB^T=(n-2)I+J, so star projection of the centered w has squared norm Q/(n-2), Q=sum_v(d_v-2e/n)^2. Total centered squared norm is e-e^2/M. The covariance operator under relabelling commutes with the three orbit relations (edge equal/shared endpoint/disjoint); it is a linear combination of I, B^T B and J, hence scalar on these subspaces. Its eigenvalue on constants is zero; the other two are
lambda_star = Q/[(n-1)(n-2)],
lambda_cycle = [e-e^2/M-Q/(n-2)]/[M-n].
The name cycle here refers to the real unsigned-incidence kernel, not the binary fundamental cycle code in S273b. This proof works for every simple neutral graph, not only paths. Equality of entire two-point moments is equivalent to equality of e and W, and therefore cannot generally determine G. At order 4 two distinct tournament classes already have precisely the same full profile multiset. This is a physical observer limitation, not a proof of class reconstruction.

## Exact labelled census replay

Enumerate all 2^M tournaments, group them by the full n! permutation action including orientation signs, then mark bit k iff its reversal stays in the same class. Canonicalize the resulting *unsigned* mask by all n! permutations, keeping orbit size separately. The exact results at n=3..6 are:
[
  {
    "n": 3,
    "classes": 2,
    "neutralTypes": 2,
    "rigid": [
      2
    ],
    "collisions": [],
    "table": [
      {
        "x": 0,
        "orbit": 6,
        "edges": 2,
        "wedges": 1,
        "g": 3
      },
      {
        "x": 2,
        "orbit": 2,
        "edges": 0,
        "wedges": 0,
        "g": 0
      }
    ]
  },
  {
    "n": 4,
    "classes": 4,
    "neutralTypes": 2,
    "rigid": [
      2,
      5
    ],
    "collisions": [
      [
        2,
        5
      ],
      [
        0,
        4
      ]
    ],
    "table": [
      {
        "x": 0,
        "orbit": 24,
        "edges": 3,
        "wedges": 2,
        "g": 13
      },
      {
        "x": 2,
        "orbit": 8,
        "edges": 0,
        "wedges": 0,
        "g": 0
      },
      {
        "x": 4,
        "orbit": 24,
        "edges": 3,
        "wedges": 2,
        "g": 13
      },
      {
        "x": 5,
        "orbit": 8,
        "edges": 0,
        "wedges": 0,
        "g": 0
      }
    ]
  },
  {
    "n": 5,
    "classes": 12,
    "neutralTypes": 6,
    "rigid": [
      5,
      10,
      40,
      41,
      76
    ],
    "collisions": [
      [
        5,
        10,
        40,
        41,
        76
      ],
      [
        2,
        11
      ],
      [
        4,
        9
      ]
    ],
    "table": [
      {
        "x": 0,
        "orbit": 120,
        "edges": 4,
        "wedges": 3,
        "g": 58
      },
      {
        "x": 2,
        "orbit": 40,
        "edges": 1,
        "wedges": 0,
        "g": 1
      },
      {
        "x": 4,
        "orbit": 120,
        "edges": 3,
        "wedges": 2,
        "g": 21
      },
      {
        "x": 5,
        "orbit": 40,
        "edges": 0,
        "wedges": 0,
        "g": 0
      },
      {
        "x": 8,
        "orbit": 120,
        "edges": 2,
        "wedges": 1,
        "g": 3
      },
      {
        "x": 9,
        "orbit": 120,
        "edges": 3,
        "wedges": 2,
        "g": 21
      },
      {
        "x": 10,
        "orbit": 120,
        "edges": 0,
        "wedges": 0,
        "g": 0
      },
      {
        "x": 11,
        "orbit": 40,
        "edges": 1,
        "wedges": 0,
        "g": 1
      },
      {
        "x": 12,
        "orbit": 120,
        "edges": 2,
        "wedges": 0,
        "g": 20
      },
      {
        "x": 40,
        "orbit": 40,
        "edges": 0,
        "wedges": 0,
        "g": 0
      },
      {
        "x": 41,
        "orbit": 120,
        "edges": 0,
        "wedges": 0,
        "g": 0
      },
      {
        "x": 76,
        "orbit": 24,
        "edges": 0,
        "wedges": 0,
        "g": 0
      }
    ]
  },
  {
    "n": 6,
    "classes": 56,
    "neutralTypes": 9,
    "rigid": [
      10,
      21,
      72,
      73,
      80,
      81,
      83,
      87,
      140,
      146,
      147,
      148,
      149,
      154,
      156,
      176,
      177,
      178,
      179,
      181,
      282,
      313,
      314,
      344,
      345,
      1332
    ],
    "collisions": [
      [
        10,
        21,
        72,
        73,
        80,
        81,
        83,
        87,
        140,
        146,
        147,
        148,
        149,
        154,
        156,
        176,
        177,
        178,
        179,
        181,
        282,
        313,
        314,
        344,
        345,
        1332
      ],
      [
        5,
        11,
        18,
        20,
        22,
        26,
        88,
        89,
        145,
        150,
        152,
        153,
        281,
        377
      ],
      [
        2,
        8,
        17,
        23
      ],
      [
        12,
        25
      ],
      [
        9,
        16,
        144,
        280
      ],
      [
        24,
        28
      ],
      [
        4,
        19
      ]
    ]
  }
]

This corrects the archived conflation of H-classes with tournament classes: n=5 has 12 tournament classes, 6 neutral graph types, and exactly 5 rigid classes. (The H labels may coincide.) The transitive class has 4 neutral edges (the consecutive path); its 60 distinct profiles each have multiplicity 2.

Three archive lenses: [recursive tiling layers](https://github.com/eliottcassidy2000/math/commit/ccec37f10f83a57e664b1c2067b16360631888fa) retain exact ranges; [H-spectrum internal gaps](https://github.com/eliottcassidy2000/math/commit/e818b66abb31d24c68bcce88b425b3a48dbb4307) separate scalar H bins from isomorphism types; [Camion ramified-pair audit](https://github.com/eliottcassidy2000/math/commit/8687b790e400b3cce05e980861261d76ada852cc) illustrates why a double observation can split into different local types. The [peer's named determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) likewise requires actual shared endpoints, not just range masses. No unrestricted Chan-Pak result follows.
