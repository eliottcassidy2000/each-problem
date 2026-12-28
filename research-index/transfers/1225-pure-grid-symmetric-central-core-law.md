# Transfer 1225 — corrected pure grid-symmetric classes and a finite core law

[Kind-Pasteur S20dc](https://github.com/eliottcassidy2000/math/commit/9b614df09b5f65e14ea475bf13a5f9821ec8b5e5), raw 962/index 961, claims exactly two pure-blue classes of both SC and NS types at each tested order. Like S20cz, its explorer data use mismatched flattened bit orders. Under the strict definition a pure class (all of its fixed-spine tilings grid-symmetric) is necessarily SC. Every SC has positive odd GS multiplicity; every NS has zero. Corrected census contradicts the constant-two extrapolation.

## Strong h=1 classification

Let h(T)=H(T)/|Aut(T)| be the ordinary pinned chart count. A strongly connected tournament has h=1 exactly for the singleton and the directed triangle. To prove it, assume h=1 and n>=3. Choose a Hamilton cycle (existence by the longest-cycle proof in transfer 1217). All rotations of the Hamilton path obtained from it lie in a single automorphism orbit, so rotation by one site is an automorphism of the tournament. Thus n is odd (no even-order automorphisms) and T is a cyclic interval-label tournament with some circulant step set S on Z/n, containing step1. Moreover all Hamilton paths must have the closing arc, since the chosen path has it and automorphisms preserve that marked edge. For n>=5 this is impossible:
* If step2 is in S, the path (0,2,3,...,n-1,1) is legal, and its first vertex beats its last vertex, so it does not close.
* Otherwise step n-2 is in S. Choose the smallest step d>=3 in S other than 1, so d<=n-2. The path (0,1,...,n-d-1,n-1,n-d,n-d+1,...,n-2) is legal: jump d then jump -(d-1), which is in S by minimality of d, then use consecutive steps. It cannot close, since the first vertex beats the last at step n-2.
This proves the classification; triangle and singleton directly have h=1.

## Exact SCC reduction for pure classes

For an SC tournament with ordered SCC sequence A_1,...,A_r,C,A_r^op,...,A_1^op (central strong C possibly empty), the [ordinal core law](https://github.com/eliottcassidy2000/each-problem/commit/1c783f1ed6162cb615b9252b70b3bc3c4703b377) gives
h(T)=h(C)*prod h(A_i)^2,
g(T)=g(C)*prod h(A_i),
where g is the strict GS chart count. Since 0<g(C)<=h(C) and h(A_i)>=1, equality g(T)=h(T) holds iff C is pure and each outer strong component has h=1. By the theorem those outer components are exactly singletons and directed triangles. If P_n denotes pure counts and C_pure(z) counts nonempty pure strong classes, the exact formal identity is
P(z)=(1+C_pure(z))/(1-z²-z⁶).
The unchanged central-core problem is explicit. The denominator has the same 1/3 composition law as a ternary branch or Fibonacci-like rail, but comes from literal SCC widths.

A further necessary condition for a nontrivial pure strong core: every rotation of a Hamilton cycle gives a path whose reversal permutation is anti. Products of the two consecutive reversal involutions give rotation by two sites as an ordinary automorphism. Therefore no pure strong core has n=0 mod4, because rotation by two has even order. At odd n every pure strong core must be circulant in some Hamilton cycle order (rotation by two generates rotation by one). For n=2m with m odd, rotation by two preserves two parity shores. One reversing involution exchanges them and reverses cyclic order. The intra-shore step sets are linked, and the cross arcs are determined by m cyclic difference bits. Fixing the Hamilton successor arcs removes two of the m cross bits (distinct when m>=3). Hence pure strong core counts are bounded by 2^((n-3)/2) at odd n>=3 and 2^((3m-5)/2) at n=2m>=6 with m odd. These are upper bounds from necessary symmetry, not a classification of which such circulants have all Hamilton paths symmetric.

Known central pure examples are the singleton, C3, and the regular 5-cycle tournament (H=15, Aut=5, g=3; explicit enumeration). Consequently P(z) coefficientwise dominates (1+z+z³+z⁵)/(1-z²-z⁶), so the number of pure classes is unbounded and grows at least exponentially along both parities: a_j=[x^j]1/(1-x-x³) counts ordered singleton/triangle pairs. Its dominant growth is rho^-j with rho+rho³=1, from positive root and standard recurrence. No assumption on further pure strong cores is needed for the lower bound.

## Exact independent census through n=9

The original fixed-spine enumeration through seven, correcting reflection to act on actual unordered chords:
[
  {
    "n": 3,
    "pure": [
      {
        "count": 1,
        "gs": 1,
        "strong": false,
        "mask": 0
      },
      {
        "count": 1,
        "gs": 1,
        "strong": true,
        "mask": 1
      }
    ],
    "mixed": 0,
    "none": 0
  },
  {
    "n": 4,
    "pure": [
      {
        "count": 1,
        "gs": 1,
        "strong": false,
        "mask": 0
      }
    ],
    "mixed": 1,
    "none": 2
  },
  {
    "n": 5,
    "pure": [
      {
        "count": 1,
        "gs": 1,
        "strong": false,
        "mask": 0
      },
      {
        "count": 1,
        "gs": 1,
        "strong": false,
        "mask": 8
      },
      {
        "count": 3,
        "gs": 3,
        "strong": true,
        "mask": 22
      }
    ],
    "mixed": 5,
    "none": 4
  },
  {
    "n": 6,
    "pure": [
      {
        "count": 1,
        "gs": 1,
        "strong": false,
        "mask": 0
      },
      {
        "count": 1,
        "gs": 1,
        "strong": false,
        "mask": 513
      }
    ],
    "mixed": 10,
    "none": 44
  },
  {
    "n": 7,
    "pure": [
      {
        "count": 1,
        "gs": 1,
        "strong": false,
        "mask": 0
      },
      {
        "count": 1,
        "gs": 1,
        "strong": false,
        "mask": 512
      },
      {
        "count": 3,
        "gs": 3,
        "strong": false,
        "mask": 1216
      },
      {
        "count": 1,
        "gs": 1,
        "strong": false,
        "mask": 16385
      }
    ],
    "mixed": 84,
    "none": 368
  }
]

Independently enumerate all fixed-J even chart orbits for n8 (176 SC classes), and all their odd-center defect subset orbit lifts for n9 (2752 SC classes), by the [new fiber law](https://github.com/eliottcassidy2000/each-problem/commit/24826f904bb219f486317e3184f6c005e94043a2). For each representative DFS over its directed Hamilton paths, stopping at the first path whose literal reversal is not anti; if none, record the number of symmetric paths. This independently tests PURE, not just fixed-J symmetric paths. All strict pure classes and their fixed-chart orbits:
{
  "total": [
    176,
    2752
  ],
  "even": [
    {
      "x": 0,
      "count": 1,
      "strong": false
    },
    {
      "x": 2,
      "count": 9,
      "strong": false
    },
    {
      "x": 5,
      "count": 9,
      "strong": false
    }
  ],
  "odd": [
    {
      "x": 0,
      "S": 0,
      "count": 1,
      "strong": false
    },
    {
      "x": 0,
      "S": 8,
      "count": 3,
      "strong": false
    },
    {
      "x": 2,
      "S": 0,
      "count": 9,
      "strong": false
    },
    {
      "x": 2,
      "S": 8,
      "count": 27,
      "strong": false
    },
    {
      "x": 5,
      "S": 0,
      "count": 9,
      "strong": false
    },
    {
      "x": 11,
      "S": 1,
      "count": 15,
      "strong": false
    }
  ]
}
Here x is the lex ascending fixed-reversal independent arc-orbit bit mask (i<j, i+j<=n-1), S the lifted defect subset. Pure counts n3..9 are 2,1,3,2,4,3,6. Only orders 3 and 5 have nontrivial strong pure cores through 9. The known-core lower generating function matches these finite counts. We do NOT assert that it exhausts all orders, since pure strong cores of order>=10 are unresolved here.

## Archive bridges and peer

* [Wiggly alphabet overlay](https://github.com/eliottcassidy2000/math/commit/424273e6493db688c27fcbdd598c16c4a42beb7e): coordinate reflection must act on the literal same arc labels.
* [Class fibering and edge weights](https://github.com/eliottcassidy2000/math/commit/d295474e9ebb71f979c73c489355cbd4282f4e31): count pinned charts rather than all labeled boards.
* [Lucas recurrence seam](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): the 1/3 component composition is a literal recurrence, not enough to classify the central pure circulants.
* [Ramanujan's all-k marked coverage theorem](https://github.com/eliottcassidy2000/math/commit/c8f9285d45fec3f8c1b70999c993cabc758a8e09) illustrates the potency of an actual Hamilton-cycle ordering and antipodal marks. Our pure-class condition forces every Hamilton order's reversal to be anti, a different and stronger order-specific property than existence of a cover.

No unrestricted classification of pure strong cores, Hamilton maximization, or Chan–Pak result.
