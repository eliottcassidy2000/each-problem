# Coxeter entry primes: a literal regular-root bank and Paley deletion necklaces
Archive pass 957; [Kind-Pasteur 2026-03-21 S18h](https://github.com/eliottcassidy2000/math/commit/10dfe17cd0ccd0b2389c487e518d2149cc476645). The source correctly uses von Staudt–Clausen to give first Bernoulli denominator entry at p-1 for odd p, but interprets a list of selected Coxeter numbers as a tournament classification. Here the entry has a concrete finite-torus interpretation, with an exact root-digit bank and a type-A Paley tournament realization.

## 1. The exceptional entry prime is genuinely a single regular Weyl orbit
For an irreducible crystallographic root system Phi with rank r, coroot lattice Q^vee, Weyl group W, highest root theta=sum m_i alpha_i, and h=1+sum m_i, call a class in Q^vee/pQ^vee regular if no root evaluates to 0 mod p. Use the usual affine-Weyl fact that W ⋉ pQ^vee acts simply transitively on the open alcoves cut by alpha(x)=kp; see [C. Thiel, From Anderson to zeta, sections on the fundamental alcove](https://www.sciencedirect.com/science/article/pii/S019688581630046X) and [E. Sommers, A family of affine Weyl group representations](https://www.math.utah.edu/~ptrapa/math-library/sommers/affine-weyl-group-repns.pdf). We use this established geometry, not a new assertion of affine Weyl theory.

Every regular W-orbit has a unique representative in the open p-alcove. Its coordinates a_i=alpha_i(x) are positive integers with sum m_i a_i < p. Set a_i=1+b_i and add slack b_0>=0:
b_0+sum m_i b_i=p-h.
In addition the vector of a_i must lie in the Cartan column lattice A Z^r (because these are the simple-root coordinates of a coroot-lattice vector). Thus no regular orbit exists when p<h. An interior point has trivial affine stabilizer, so the corresponding finite W stabilizer is trivial too.

For each of the five exceptional types the explicit Cartan calculation below gives exactly one solution at p=h+1; the primes are 7,13,13,19,31 respectively. Since h is even, these are the first primes admitting regular vectors. This makes the exceptional-entry coincidence precise but does not imply that those primes alone control tournaments.

Here are the Cartan matrices, highest-root marks, determinant (connection index), root counts, and exact first-shell orbit counts. Each tuple after "rows" gives [p, count, unique simple-root coordinate witness if p=h+1]. Values at p=h are included to show the nonprime integer boundary:
[
  {
    "type": "G2",
    "A": [
      [
        2,
        -1
      ],
      [
        -3,
        2
      ]
    ],
    "marks": [
      3,
      2
    ],
    "h": 6,
    "D": 1,
    "roots": 12,
    "rows": [
      [
        5,
        0,
        null
      ],
      [
        6,
        1,
        null
      ],
      [
        7,
        1,
        [
          [
            1,
            1
          ]
        ]
      ],
      [
        11,
        5,
        null
      ],
      [
        13,
        8,
        null
      ],
      [
        17,
        16,
        null
      ],
      [
        19,
        21,
        null
      ],
      [
        23,
        33,
        null
      ]
    ]
  },
  {
    "type": "F4",
    "A": [
      [
        2,
        -1,
        0,
        0
      ],
      [
        -1,
        2,
        -2,
        0
      ],
      [
        0,
        -1,
        2,
        -1
      ],
      [
        0,
        0,
        -1,
        2
      ]
    ],
    "marks": [
      2,
      3,
      4,
      2
    ],
    "h": 12,
    "D": 1,
    "roots": 48,
    "rows": [
      [
        11,
        0,
        null
      ],
      [
        12,
        1,
        null
      ],
      [
        13,
        1,
        [
          [
            1,
            1,
            1,
            1
          ]
        ]
      ],
      [
        17,
        10,
        null
      ],
      [
        19,
        21,
        null
      ],
      [
        23,
        66,
        null
      ],
      [
        29,
        231,
        null
      ],
      [
        31,
        325,
        null
      ]
    ]
  },
  {
    "type": "E6",
    "A": [
      [
        2,
        -1,
        0,
        0,
        0,
        0
      ],
      [
        -1,
        2,
        -1,
        0,
        0,
        0
      ],
      [
        0,
        -1,
        2,
        -1,
        0,
        -1
      ],
      [
        0,
        0,
        -1,
        2,
        -1,
        0
      ],
      [
        0,
        0,
        0,
        -1,
        2,
        0
      ],
      [
        0,
        0,
        -1,
        0,
        0,
        2
      ]
    ],
    "marks": [
      1,
      2,
      3,
      2,
      1,
      2
    ],
    "h": 12,
    "D": 3,
    "roots": 72,
    "rows": [
      [
        11,
        0,
        null
      ],
      [
        12,
        1,
        null
      ],
      [
        13,
        1,
        [
          [
            1,
            1,
            1,
            1,
            1,
            1
          ]
        ]
      ],
      [
        17,
        26,
        null
      ],
      [
        19,
        77,
        null
      ],
      [
        23,
        418,
        null
      ],
      [
        29,
        2695,
        null
      ],
      [
        31,
        4485,
        null
      ]
    ]
  },
  {
    "type": "E7",
    "A": [
      [
        2,
        -1,
        0,
        0,
        0,
        0,
        0
      ],
      [
        -1,
        2,
        -1,
        0,
        0,
        0,
        0
      ],
      [
        0,
        -1,
        2,
        -1,
        0,
        0,
        -1
      ],
      [
        0,
        0,
        -1,
        2,
        -1,
        0,
        0
      ],
      [
        0,
        0,
        0,
        -1,
        2,
        -1,
        0
      ],
      [
        0,
        0,
        0,
        0,
        -1,
        2,
        0
      ],
      [
        0,
        0,
        -1,
        0,
        0,
        0,
        2
      ]
    ],
    "marks": [
      2,
      3,
      4,
      3,
      2,
      1,
      2
    ],
    "h": 18,
    "D": 2,
    "roots": 126,
    "rows": [
      [
        17,
        0,
        null
      ],
      [
        18,
        0,
        null
      ],
      [
        19,
        1,
        [
          [
            1,
            1,
            1,
            1,
            1,
            2,
            1
          ]
        ]
      ],
      [
        23,
        22,
        null
      ],
      [
        29,
        352,
        null
      ],
      [
        31,
        715,
        null
      ],
      [
        37,
        4160,
        null
      ]
    ]
  },
  {
    "type": "E8",
    "A": [
      [
        2,
        -1,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      [
        -1,
        2,
        -1,
        0,
        0,
        0,
        0,
        0
      ],
      [
        0,
        -1,
        2,
        -1,
        0,
        0,
        0,
        -1
      ],
      [
        0,
        0,
        -1,
        2,
        -1,
        0,
        0,
        0
      ],
      [
        0,
        0,
        0,
        -1,
        2,
        -1,
        0,
        0
      ],
      [
        0,
        0,
        0,
        0,
        -1,
        2,
        -1,
        0
      ],
      [
        0,
        0,
        0,
        0,
        0,
        -1,
        2,
        0
      ],
      [
        0,
        0,
        -1,
        0,
        0,
        0,
        0,
        2
      ]
    ],
    "marks": [
      2,
      4,
      6,
      5,
      4,
      3,
      2,
      3
    ],
    "h": 30,
    "D": 1,
    "roots": 240,
    "rows": [
      [
        29,
        0,
        null
      ],
      [
        30,
        1,
        null
      ],
      [
        31,
        1,
        [
          [
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1
          ]
        ]
      ],
      [
        37,
        39,
        null
      ],
      [
        41,
        187,
        null
      ],
      [
        43,
        364,
        null
      ],
      [
        47,
        1173,
        null
      ]
    ]
  }
]
The E7 base vector is not the all-ones one: its sixth simple-root coordinate is 2. Merely counting compositions without the Cartan-lattice condition would overcount E6/E7.

Replay: start with each simple root as a coefficient vector; iteratively reflect in every simple root j, changing only its j-coordinate by subtracting sum_i c_i A_ij. The finite closure has the root counts in the table. Choose the root of largest coefficient sum to obtain m. Enumerate nonnegative b with sum m_i b_i<=p-h; apply the integer adjugate test adj(A)(1+b)=0 mod det(A). This verifies the unique first-shell representatives and subsequent small-prime counts.

## 2. Root values, Bernoulli moments and genuine prime-power banks
Take any regular x in the unique regular orbit at an exceptional entry p=h+1. For any u in F_p^*, ux is also regular, hence conjugate to x under W. Since W permutes the roots, the multiset of root evaluations alpha(x) is invariant under multiplication by every nonzero residue. Its size is |Phi|=rh=r(p-1), and zero is absent. Therefore **each nonzero residue occurs exactly r times**. This proves, for every positive even weight w,
(1/r) sum_{alpha in Phi} alpha(x)^w ≡ p B_w mod p.
Indeed the left is the power sum over F_p^*, equal to -1 iff p-1 divides w and zero otherwise. Von Staudt–Clausen gives precisely the same residue for pB_w in Z_p. Thus the denominator enters exactly when this named regular root bank has nonzero average moment. It is not merely a comparison of p-1 with a table of Coxeter numbers.

The explicit roots yield the following histograms:
[{"p":7,"n":2,"z":[1,1],"hist":[0,2,2,2,2,2,2]},{"p":13,"n":4,"z":[1,1,1,1],"hist":[0,4,4,4,4,4,4,4,4,4,4,4,4]},{"p":13,"n":6,"z":[1,1,1,1,1,1],"hist":[0,6,6,6,6,6,6,6,6,6,6,6,6]},{"p":19,"n":7,"z":[1,1,1,1,1,2,1],"hist":[0,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7]},{"p":31,"n":8,"z":[1,1,1,1,1,1,1,1],"hist":[0,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8]}]

There is a literal lift law. Fix x_0 in the unique regular orbit modulo p. At level p^k, all vectors reducing to the regular orbit are still regular mod p; each W-orbit has exactly one representative reducing specifically to x_0, because the W stabilizer of x_0 is trivial. Consequently there are exactly p^{r(k-1)} lift-orbits, indexed by the full affine coroot-coordinate digit box x_0+p Q^vee/p^k Q^vee. For each root alpha its linear form has at least one unit coefficient in the coroot basis (alpha(x_0) !=0 mod p), so among these lift representatives each lift of its residue is attained p^{(r-1)(k-1)} times. Summing over roots, every unit modulo p^k occurs exactly
r p^{(r-1)(k-1)}
times, and every nonunit zero times. If several named root forms are independent modulo p, their outputs are jointly uniform over the corresponding product digit box: invert a unit minor to solve any target values. Dependent forms need not give independent outputs. This is a complete root-value digit bank, not a complete Hamilton-count bank. It addresses the lifting aspect of Weil's question, not the central integer steering problem itself.

## 3. Type A realizes exactly the Paley-deleted tournament
For prime p and 1<n<p, use A_{n-1}, Q^vee={(x_i) in Z^n: sum x_i=0}. Regular points modulo p are exactly ordered distinct residues of total sum zero. Every n-subset of F_p has a unique translate with sum zero (because n is a unit), and W=S_n permutes the ordering. Hence the regular orbit set consists of centered subsets, or ordinary subsets modulo translation, of cardinality binom(p,n)/p.

At n=p-1, h=n=p-1, the only centered subset is F_p^*: missing one residue and summing to zero forces the missing residue to be 0. At this Bernoulli entry p=h+1, **all regular type-A vectors give precisely the labeled versions of the Paley p-tournament with site 0 deleted**, by orienting i->j when chi(x_j-x_i)=+1 (if p=3 mod4). For p=1 mod4 the signs instead define a symmetric Paley graph. With g a primitive root, the coordinate list (1,g,...,g^{p-2}) puts a Coxeter cycle into a representative. Its coordinate rotation corresponds to multiplying all entries by g or g^{-1}. The character of g is -1; one step takes the orientation to its converse, two steps preserve it. Thus the actual Coxeter element yields the alternating automorphism/converse law, with no unexplained j-value. Compare [pass 954](https://github.com/eliottcassidy2000/each-problem/commit/fe300346dde32d1a5f29e587dceab8bd51fbdf95), where projective p+1 charts have uniform outdegree parity and none is self-converse. The p-1 deletion chart is self-converse via the explicit nonsquare multiplier. This is a real two-site difference.

## 4. Exact square-affine orbit and converse formula for arbitrary centered subsets
Assume p=3 mod4 and m=(p-1)/2. After the type-A centering, the square-multiplier group C_m acts on the regular orbit set. Equivalently use the square-affine group G (size pm) on all n-subsets. For 0<n<p:
O_{p,n} = [binom(p,n)+p sum_{d|m,d>1} phi(d) ( [d|n]binom((p-1)/d,n/d) + [d|(n-1)]binom((p-1)/d,(n-1)/d) )]/(pm).
The identity fixes every subset; nonzero translations fix none of proper positive size. Every nontrivial multiplier of order d has p choices of its unique affine fixed center, fixes that center and partitions the other p-1 points into cycles of length d. This proves the formula by Burnside.

The converse involution on these affine orbits is induced by negation. A fixed orbit means that a nonsquare affine map preserves its subset. Because a nonsquare multiplier has order 2d with d odd, its d-th power is reflection about its center. Conversely a reflection suffices. Reflection center is unique for a proper nonempty subset: two different reflections would generate a nonzero translation; equivalently its center must be the arithmetic mean. At the unique centered subset this condition is exactly S=-S, with zero included iff n is odd. The remaining antipodal pairs are indexed regularly by C_m (square scalings). Consequently the number of converse-fixed square-affine orbits is precisely the constant-weight binary necklace number
F_{p,n}= (1/m) sum_{d|gcd(m,k)} phi(d) binom(m/d,k/d), k=floor(n/2).
The named # of reflection-symmetric n-subsets before quotient is p binom(m,k). Conjugacy under arbitrary tournament isomorphisms may identify additional objects: the formula counts affine-converse, not the full self-converse tournament deck. At p=7 and n=3, for example, all abstract three-vertex tournament types are self-converse but only one of the three affine orbits is fixed. This is why the named residue carrier is required.

For n=3 the transitive triple affine orbit count is (p-3)/4, since no nonidentity automorphism fixes a transitive triple. The cyclic triple count is (p+1)/12+4I_{p=1 mod3}/3: the regular tournament has p(p^2-1)/24 directed triangles, and if 3|m exactly p(p-1)/3 special triples have stabilizer C_3 (one orbit for each of the two square classes of first elements of a centered triple). Their contribution is two orbits rather than their mass 2/3 in a free-orbit quotient. Thus p=7 and p=11 both have three total affine triple orbits, but their cyclic/transitive division reverses from 2:1 to 1:2.

Exact exhaustive subsets across p=3,7,11,19 using BFS under translation and a square generator verify both formulas. Vectors below run from n=0 to p; g is the square generator; orbs is O and self is F:
[
  {
    "p": 3,
    "g": 1,
    "orbs": [
      1,
      1,
      1,
      1
    ],
    "self": [
      1,
      1,
      1,
      1
    ]
  },
  {
    "p": 7,
    "g": 2,
    "orbs": [
      1,
      1,
      1,
      3,
      3,
      1,
      1,
      1
    ],
    "self": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ]
  },
  {
    "p": 11,
    "g": 3,
    "orbs": [
      1,
      1,
      1,
      3,
      6,
      10,
      10,
      6,
      3,
      1,
      1,
      1
    ],
    "self": [
      1,
      1,
      1,
      1,
      2,
      2,
      2,
      2,
      1,
      1,
      1,
      1
    ]
  },
  {
    "p": 19,
    "g": 4,
    "orbs": [
      1,
      1,
      1,
      7,
      24,
      68,
      162,
      298,
      442,
      546,
      546,
      442,
      298,
      162,
      68,
      24,
      7,
      1,
      1,
      1
    ],
    "self": [
      1,
      1,
      1,
      1,
      4,
      4,
      10,
      10,
      14,
      14,
      14,
      14,
      10,
      10,
      4,
      4,
      1,
      1,
      1,
      1
    ]
  }
]
At p=19,n=9 or 10, the 546 affine objects have only 14 affine-converse fixed classes. This complements Hadamard's new four-symbol necklace DP for the next Paley Hamilton count: here the fixed-converse subset constraint collapses four symbols to two; it does not eliminate the translation transport needed for computing path counts.

## 5. Guardrails and links
In S18h the denominator computation itself uses the correct divisibility, but "accumulation" confuses first appearances with simultaneous membership: B18 has 2,3,7,19, not all seven. The selected seven coexist first at weight180 as established earlier. B12 numerator 691 is not the first irregular prime: for example 37 divides 7709321041217, the absolute numerator of B32. The exceptional list is not a universal list of tournament primes (the exact Paley23 ratio already has a factor 167). No representation of the Monster, proof of Collatz, or general classification of tournament invariants follows from the root bank.

Three archive lenses: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) becomes a distinction between root moments and marked Paley coordinates; [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) motivates retaining the physical center through converse; [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) now has a named finite-field power-sum detector. The [overlapping Apéry mesh proof](https://github.com/eliottcassidy2000/each-problem/commit/aecf182038d90b93db802064747067fa4d26f573) likewise distinguishes an actual complete bank from a residue-level count: our root forms have a full p-adic box, without any justification that Hamilton central values do. Search of each-problem, abstract-structures, numerology and translations for Weyl alcove regular orbit found no indexed matching note. The underlying affine alcove theory is standard as cited. Math remains source only.
