# S285: exact same-chart dual-resonance compiler and quadratic-exponential bounds

Source [S285](https://github.com/eliottcassidy2000/math/commit/9c5565395dc0ca3ec95816c31afb9eedc183d6d7) studies class edges induced both by a single free-tile flip and all-free-tile complement. Distinguish aggregate overlap (possibly using different charts from one class) from the stricter named physical event defined below. Also distinguish chord complement from full converse, which reverses the fixed path as well.

Let P be the undirected edge support of the fixed forward Hamilton spine, K all unordered pairs, G=K\P, and T a uniform random fixed-spine chart. For a free pair e ask whether T^G and T^e lie in the same ordinary or converse-merged class. This is a simultaneous same-chart dual witness, not merely a class edge that can be witnessed by two different labelled charts.

## Exact finite compiler

Represent signed tournament orientations by bit mask x, with P bits zero. A permutation g acts by x↦g x ⊕ b_g, where b_g marks pairs whose endpoint order was reversed. Ordinary witness g(T^G)=T^e is exactly the binary system
g x ⊕ b_g=x⊕e⊕gG.
The converse witness g(T^G)=(T^e)^op is instead
g x ⊕ b_g=x⊕e⊕gP.
For each unordered-pair orbit these equations determine successive bits up to one initial bit. Around the orbit the xor of prescribed changes must vanish; any fixed-spine coordinates on that orbit must all propagate consistently from zero. If a constraint fails there are no charts. Otherwise there are exactly 2^q charts, q the number of pair orbits disjoint from P. This computes exact marked witness counts without enumerating all 2^|G| charts. A given (T,e) has either zero or |Aut(T^e)| ordinary witnesses, by the torsor of isomorphisms. The converse witness family is disjoint as a set of permutations unless the two targets are self-converse, in which case it is the same torsor. Thus divide the per-chart counts appropriately; raw sums over permutations need not count distinct charts. This is an affine signed-orbit compiler, not a theorem identifying the unmarked aggregate overlap from the stricter statistic.

## Uniform probability bounds

The probability that any free pair yields an ordinary same-chart witness is at most 2^(-n²/4+O(n log n)). For a converse-merged same-chart witness the upper bound is 2^(-3n²/16+O(n log n)).

For a fixed g let f be its number of fixed vertices and c its number of unordered-pair orbits. Every pair between fixed vertices has orientation unchanged by g and must have zero prescribed toggle. In the ordinary system e⊕gG this means the fixed-vertex set forms a clique in P plus at most the chord e. A path plus one chord has no clique larger than three, so f<=3. In the converse system e⊕gP, it means there cannot be any spine edge between fixed vertices (e is a chord and cannot cancel a spine edge); hence f<=ceil(n/2). The unordered pair action of g has exactly binom(f,2)+number of vertex transpositions fixed pairs; every other orbit has length at least two. Thus
c <= (M+binom(f,2)+n/2)/2, M=binom(n,2).
For a uniform full labelled cube x, the probability of a consistent prescribed orbit system is 2^(c-M); conditioning all n-1 spine bits to zero costs a factor at most 2^(n-1). Summing over at most n!|G| choices of g,e absorbs only 2^(O(n log n)). With f<=3 the loss is at least M/2-O(n); with f<=ceil(n/2) it is at least 3n²/16-O(n). Combining both branches proves the asserted upper bounds. These are upper bounds with no matching lower exponent claimed. They give a genuine quantitative rarity result for the **same physical chart** even though the quotient edge overlap could be much denser.

## Independent finite check
Exhaust all fixed-spine charts through n=7; for each free pair compare the ordinary class (and merged class) of single flip to the chord-complement class. Also count charts whose chord complement has the same ordinary or merged class as the original. These latter counts are not the full-converse collapsed-edge census.
[
  {
    "n": 3,
    "total": 2,
    "free": 1,
    "ordinary": 2,
    "merged": 2,
    "ordCharts": 2,
    "mergeCharts": 2,
    "ordColl": 0,
    "mergeColl": 0,
    "example": {
      "x": 0,
      "e": [
        0,
        2
      ],
      "y": 2
    },
    "exMerge": {
      "x": 0,
      "e": [
        0,
        2
      ],
      "y": 2
    }
  },
  {
    "n": 4,
    "total": 8,
    "free": 3,
    "ordinary": 8,
    "merged": 10,
    "ordCharts": 5,
    "mergeCharts": 7,
    "ordColl": 2,
    "mergeColl": 2,
    "example": {
      "x": 0,
      "e": [
        0,
        3
      ],
      "y": 4
    },
    "exMerge": {
      "x": 0,
      "e": [
        0,
        3
      ],
      "y": 4
    }
  },
  {
    "n": 5,
    "total": 64,
    "free": 6,
    "ordinary": 40,
    "merged": 44,
    "ordCharts": 24,
    "mergeCharts": 28,
    "ordColl": 8,
    "mergeColl": 8,
    "example": {
      "x": 4,
      "e": [
        1,
        4
      ],
      "y": 41
    },
    "exMerge": {
      "x": 4,
      "e": [
        1,
        4
      ],
      "y": 41
    }
  },
  {
    "n": 6,
    "total": 1024,
    "free": 10,
    "ordinary": 288,
    "merged": 532,
    "ordCharts": 236,
    "mergeCharts": 398,
    "ordColl": 16,
    "mergeColl": 52,
    "example": {
      "x": 2,
      "e": [
        0,
        5
      ],
      "y": 18
    },
    "exMerge": {
      "x": 2,
      "e": [
        0,
        5
      ],
      "y": 18
    }
  },
  {
    "n": 7,
    "total": 32768,
    "free": 15,
    "ordinary": 1828,
    "merged": 3768,
    "ordCharts": 1692,
    "mergeCharts": 3228,
    "ordColl": 88,
    "mergeColl": 228,
    "example": {
      "x": 14,
      "e": [
        4,
        6
      ],
      "y": 295
    },
    "exMerge": {
      "x": 12,
      "e": [
        2,
        6
      ],
      "y": 563
    }
  }
]

Three archive lenses: [complement bug correction](https://github.com/eliottcassidy2000/math/commit/609dc1002993804db6373e1fb641910c800d9890) makes the path distinction explicit; [blue-pair spectrum](https://github.com/eliottcassidy2000/math/commit/78aa7564652165150bf7ff148aceba1647be1c23) shows chord complement fails to preserve a full-arc invariant; [twisted Burnside odd canonical census](https://github.com/eliottcassidy2000/math/commit/31e31468115c80ee790ab91c775ee849550d292d) explains orientation signs on pair orbits. The [peer deterministic converse holonomy obstruction](https://github.com/eliottcassidy2000/each-problem/commit/519a9203615871ec1c0da733f590884135a5ff82) addresses a different lost mark (path of quotient nodes rather than same-chart coincidence). The aggregate dual-edge fraction and ambient Gilbreath/Chan-Pak conjectures remain open here.
