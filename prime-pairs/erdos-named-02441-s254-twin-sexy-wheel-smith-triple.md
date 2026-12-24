# S254: exact twin/sexy wheel transfer and triple torsion

Sources: [S254 sexy-pair sieve](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44439-L44473), [S254 hyperoperation grid](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-hyperoperation-grid-address-codex-s254.md). Retain the whole translation operator rather than the scalar pair count. The sharp binary distinction at 7 is an actual arithmetic echo of the old degree-3 Moore/Petersen transition, not a purported prime distribution proof.

## The exact pair operator over any squarefree wheel

Let W be a product of distinct primes, including 2,3. Define f_h(m)=1[gcd(m-h,W)=gcd(m+h,W)=1], and C_h the W-by-W convolution matrix of f_h, integer entries. CRT identifies C_h with a tensor product of local cyclic convolution matrices. At prime l, the forbidden set is {−h,h}, size b_l=1 if l|2h, otherwise 2. The local matrix is J minus the sum of b_l distinct shift permutations.

**Theorem.** The local Smith diagonal is (1 repeated l−1 times, l−b_l). Thus C_h is integrally equivalent to the diagonal tensor product of these local Smith diagonals (sort prime valuations to obtain invariant factors). Over a field of characteristic r, its rank is exactly ∏_l (l−1[r divides l−b_l]); full over characteristic zero.

Proof: the augmentation lattice I={sum of coordinates=0} is invariant. For b_l=1, the restriction is minus a permutation, hence an automorphism. For b_l=2, l is odd and h a unit mod l. Over C the eigenvalues on I are −(z^h+z^(−h)) for z running through nonidentity lth roots. Their product is ±1 because ∏_{z≠1}(1+z^(2h))=Φ_l(−1)=1 and the root powers have unit product. Hence the integer restriction is unimodular. On Z^l/I=Z the induced multiplication is l−b_l. The exact sequence gives the asserted cyclic cokernel. Tensoring unimodular operations proves the global equivalence.

For a twin midpoint h=1 and sexy midpoint h=3 the non-3 slots differ by the automorphism m↦3m (at 2 they are identical). The modulo-3 twin slot contains exactly one center, the sexy slot exactly two. Therefore the full wheel has an exact two-to-one transportation of candidates, not merely a heuristic density ratio. If W=6P, the two sexy lifts of a twin center m are 3m ±2P mod W. Each requires translation by precisely 2P in the same scaled residue class: the bounded-height affine map 3m itself is unusable (both endpoints divisible by 3). This is a literal carry obstruction. The ratio 2 is special to 3: replacing h=1 by an odd prime l dividing W gives (l−1)/(l−2), an integer branching ratio only at l=3.

The CRT diagonal changes only in the 3-slot, from (1,1,1) to (1,1,2). Hence the sexy wheel has the same odd-primary torsion as twins except for the exact tensor multiplication structure (multiplication by 2 is invertible at every odd prime; the odd-primary groups are isomorphic). The new 2-primary group is (Z/2)^(W/3). In F2 twins have full rank W, sexy rank 2W/3; neither has any further binary nullity from primes ≥5. This holds even when the scalar counts grow by factors that hide the Smith data.

## The 2,4 vs 4,2 interior split: 7 is the unique extra binary torsion prime slot

For h=3 and actual p>3, exactly one interior point p+2 or p+4 can survive mod 3. For wheel candidates, the two marked triples (0,2,6) and (0,4,6) are disjoint and reflected. Their union fraction of sexy survivors is exactly ∏_{l|W,l≥5}(l−3)/(l−2), tending to zero as the wheel grows (divergence of the reciprocal prime sum). Thus the candidate population becomes overwhelmingly empty-interior at the wheel level, but this is NOT a statement about the genuinely prime subpopulation.

For one marked triple, let T be its translation operator. At l=2,3 it is a permutation. At l≥5, scaling by 2 and translating makes the forbidden stencil {0,1,3}, i.e. J−(1+S+S³). On the augmentation lattice identify I with Z[X]/Φ_l via multiplication by X−1 in the cyclic group ring. Its cokernel is exactly Z[X]/(Φ_l,1+X+X³). With companion
 C=[[0,0,−1],[1,0,−1],[0,1,0]],
 the latter is the cokernel of the 3×3 integer matrix Φ_l(C) = Σ_{i=0}^{l−1} C^i. The constant quotient contributes Z/(l−3). The finite cokernel splits as an abstract direct sum: away from l the augmentation and constant submodules split by averaging 1/l; at l both blocks are invertible since x^l−1=(x−1)^l mod l and the triple mask has nonzero value l−3 at 1. Finiteness over Q follows from irreducibility of Φ_l and degree3, which cannot share a factor for l≥5. This is a uniform three-dimensional arithmetic tensor carrier for all prime slots.

In F2 the constant quotient loses rank1 for every l≥5. X³+X+1 is irreducible over F2, so its roots are primitive seventh roots of unity (nonidentity elements of F8^×). The augmentation loses three additional ranks precisely at l=7 and nowhere else. Consequently rank_F2(T)=6 ∏_{l|W,l≥5}(l−1−3·1[l=7]), with the two small slots invertible. At W=210, twin pair/sexy pair/marked triple ranks are 210/140/72. This distinguishes the exact 7-slot rather than identifying a bare number.

The local companion Smith factors (besides the constant l−3) are:
```json
[
  {
    "p": 5,
    "constant": 2,
    "smith": [
      "1",
      "1",
      "1"
    ]
  },
  {
    "p": 7,
    "constant": 4,
    "smith": [
      "2",
      "2",
      "2"
    ]
  },
  {
    "p": 11,
    "constant": 8,
    "smith": [
      "1",
      "1",
      "23"
    ]
  },
  {
    "p": 13,
    "constant": 10,
    "smith": [
      "1",
      "1",
      "53"
    ]
  },
  {
    "p": 17,
    "constant": 14,
    "smith": [
      "1",
      "1",
      "239"
    ]
  },
  {
    "p": 19,
    "constant": 16,
    "smith": [
      "1",
      "1",
      "457"
    ]
  },
  {
    "p": 23,
    "constant": 20,
    "smith": [
      "1",
      "47",
      "47"
    ]
  },
  {
    "p": 29,
    "constant": 26,
    "smith": [
      "1",
      "1",
      "21577"
    ]
  },
  {
    "p": 31,
    "constant": 28,
    "smith": [
      "1",
      "1",
      "46811"
    ]
  },
  {
    "p": 37,
    "constant": 34,
    "smith": [
      "1",
      "1",
      "463241"
    ]
  },
  {
    "p": 41,
    "constant": 38,
    "smith": [
      "1",
      "1",
      "2135117"
    ]
  },
  {
    "p": 43,
    "constant": 40,
    "smith": [
      "1",
      "1",
      "4582597"
    ]
  }
]
```

Note the extra 2,2,2 at l=7 and 47,47 at l=23. The first is forced by the primitive degree-three binary clock; the latter is retained as actual output of the 3×3 integer recurrence rather than claimed to be random or universal. For l=23, the repeated factor47 is the literal companion Smith result.

## Independent replay

720 polynomial-gcd rank checks: W=6,30,210,2310; h=1..30; characteristics 2,3,5,7,11,13. For each f_h, rank of its cyclic convolution equals W−deg gcd(Σ f_h(i)X^i,X^W−1), including repeated-root cases. All agree. Direct wheel enumeration and additional binary triple checks:
```json
{
  "pair": {
    "tests": 720,
    "examples": [
      {
        "h": 1,
        "p": 2,
        "actual": 210
      },
      {
        "h": 1,
        "p": 3,
        "actual": 168
      },
      {
        "h": 1,
        "p": 5,
        "actual": 180
      },
      {
        "h": 1,
        "p": 7,
        "actual": 210
      },
      {
        "h": 1,
        "p": 11,
        "actual": 210
      },
      {
        "h": 1,
        "p": 13,
        "actual": 210
      },
      {
        "h": 2,
        "p": 2,
        "actual": 210
      },
      {
        "h": 2,
        "p": 3,
        "actual": 168
      },
      {
        "h": 2,
        "p": 5,
        "actual": 180
      },
      {
        "h": 2,
        "p": 7,
        "actual": 210
      },
      {
        "h": 2,
        "p": 11,
        "actual": 210
      },
      {
        "h": 2,
        "p": 13,
        "actual": 210
      },
      {
        "h": 3,
        "p": 2,
        "actual": 140
      },
      {
        "h": 3,
        "p": 3,
        "actual": 168
      },
      {
        "h": 3,
        "p": 5,
        "actual": 180
      },
      {
        "h": 3,
        "p": 7,
        "actual": 210
      },
      {
        "h": 3,
        "p": 11,
        "actual": 210
      },
      {
        "h": 3,
        "p": 13,
        "actual": 210
      }
    ],
    "wheel": [
      {
        "W": 30,
        "twin": 3,
        "sexy": 6,
        "trip": 4,
        "inner": 0
      },
      {
        "W": 210,
        "twin": 15,
        "sexy": 30,
        "trip": 16,
        "inner": 0
      },
      {
        "W": 2310,
        "twin": 135,
        "sexy": 270,
        "trip": 128,
        "inner": 0
      },
      {
        "W": 30030,
        "twin": 1485,
        "sexy": 2970,
        "trip": 1280,
        "inner": 0
      }
    ]
  },
  "triple": [
    {
      "W": 30,
      "rank": 24,
      "pred": 24
    },
    {
      "W": 210,
      "rank": 72,
      "pred": 72
    },
    {
      "W": 2310,
      "rank": 720,
      "pred": 720
    },
    {
      "W": 30030,
      "rank": 8640,
      "pred": 8640
    }
  ]
}
```
For companion Smith use d1=gcd(entries), d1*d2=gcd(2-minors), d1*d2*d3=|det|. No external primality hypothesis is used.

Three historic roots: [S246 divisor-read Smith](https://github.com/eliottcassidy2000/each-problem/commit/33e958eb692b02d09cf6179fe936191ac0b94716) (prime slots must retain integral factors), [S248 CRT marginal-null cubes](https://github.com/eliottcassidy2000/each-problem/commit/10feebc7be88c1db9ea91571d2c2834a387f3f5a) (independent local coordinates), [S234 tournament cube majority](https://github.com/eliottcassidy2000/each-problem/commit/fa3b44694642abe1a7ab43f60d1b1f303facaa92) (translation-generated span rather than one shape). The recent strong return-arc unit pivot audit distinguishes primitive integral generators from rank alone; here the binary 7-clock explicitly produces nonunit pivots instead.

No fixed-gap infinitude claim. The three-coordinate companion eliminates arithmetic bookkeeping debt in the wheel, not the parity barrier or prime adjacency.
