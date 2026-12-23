# Native strong square-sum integer code with quadratic, not quartic, label bound

**Theorem.** Every nonnegative integer has an injective encoding as the Hamilton-path count of a strong tournament on labels 1..n, with every backward arc having square-sum endpoints and n=O((log(N+2))²). In fact for an m-bit word including a leading sentinel, the order is exactly T_(9m)=(9m)(9m+1)/2 regardless of data bits. This simultaneously retains the native square-sum property of [S159's strong code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/heaps/NOTE.md) and improves its O(log⁴ N) vertex bound to O(log² N). It avoids the non-square-sum cross-arcs in our previous S158 wrapper. The decoder needs only the absolute H, not the graph or word length. This does not prove a dense Hamilton spectrum.

## Square-sum route with exactly the same terminal height
Write T_i=i(i+1)/2. For n≥2 the usual route from T_n to T_(n+6) takes six consecutive triangular intervals. Each pair sums to (n+j+1)²; the interior lengths are n,n+1,...,n+5. There is a second, much shorter sequence of seams over the **same** terminal height:
[
u=T_n,\quad w=(n+2)^2-u,\quad v=T_{n+6}.
]
Then u+w=(n+2)², and w+v=(n+5)² because v−u=6n+21=(n+5)²−(n+2)². The two interior lengths are
[
w-u-1=3n+3,\qquad v-w-1=3n+16.
]
They are positive and ordered, so both paths are legitimate increasing endpoint chains. Encode 0 by the six natural intervals and 1 by the two-interval alternative. Every reversed extreme edge has square-sum endpoints, and the two choices end at exactly T_(n+6). Thus changing one bit does not move the next bit's source.

## Sentinel and disjoint exponent ranges
Let the data bits be the Zeckendorf digits in increasing order F_2,F_3,... through highest nonzero digit, or empty for N=0. Prefix sentinel1, giving m bits, m≥1. Set n0=3m. Begin with the triangle on [1,3]=[1,T_2], backward edge3→1. Attach the natural triangular intervals for n=2,...,n0−1. Then for each j=0,...,m−1 use the selected bit route from T_(n0+6j) to T_(n0+6j+6). The final label is T_(n0+6m)=T_(9m).

The S158 contiguous attachment lemma applies at every step: each new interval has at least one interior label; its endpoint has only one backward outgoing edge and deleting that endpoint leaves no Hamilton path ending at the preceding endpoint. This is the same induction as S159 and needs *no monotonic assumption on successive interval lengths*. All arcs not specified are forward, all edge intervals meet at a single shared endpoint, and each contains a spanning directed cycle; their union with the initial triangle is strongly connected. The exact H is 3 times the product (1+2^k) over every attached interior length k.

The natural exponents occupy [2,9m−1]; each selected natural block owns its six positions there. Alternative exponents are 3(n0+6j)+3 and3(n0+6j)+16. They lie entirely beyond the natural range because min=9m+3. Within either alternative family successive exponents differ by18; the two families do not intersect since their residues differ by13 modulo18. Thus **every exponent is distinct**, although chronological order can dip. This is the essential separation of representation and physical route: sorted recovery rather than monotonic growth makes the faster native construction possible.

## Decode from a single Hamilton count
Given H/3 (known from this family), repeatedly read the least exponent as v2(product−1), divide out that actual factor 1+2^k, and continue. This returns the entire unordered set of distinct exponents even when factors share odd prime divisors. The first absent integer exponent at least2 is n0: every natural prefix exponent below n0 is present, the first block is sentinel1 so n0 is absent, and alternatives cannot fill it. Therefore recover m=n0/3. Within every known six-position data block, either all six natural exponents occur (bit0) or none occur (bit1). Read the original ordered bits, remove sentinel, and recover N from its Zeckendorf digits. The same code is injective on arbitrary finite binary words with sentinel, though their Fibonacci sums need not be injective unless normalized.

A bonus exact compact statistic: all-natural exponents sum to (9m−1)(9m)/2−1; replacing one natural six-block by its alternative changes 6n+15 to6n+19, a gain4. As all exponents≥2 and distinct, 1≤∏(1+2^(−k))≤exp(1/2)<2. Consequently
[
\lfloor\log_2(H/3)\rfloor=\frac{(9m-1)9m}{2}-1+4\operatorname{wt}(\text{sentinel+data}).
]
Thus length and hamming weight form an exact coarse numerical register while the individual exponent supports retain full source information. For each m there are 2^(m−1) distinct literal strong square-sum outputs at the same order T_(9m) if arbitrary binary data words are used; restricting to canonical Zeckendorf gives the integer encoding.

## Finite exact controls and scope
All binary data words of lengths0..10 (2047 words) were converted to actual endpoint chains, verifying every endpoint square, distinct exponents, exact product division, first missing exponent and recovered bits, with final height fixed T_(9m). Sample data including sentinel:
```json
[
  {
    "bits": [
      1
    ],
    "n": 45,
    "exponents": [
      2,
      12,
      25
    ],
    "hbits": 41
  },
  {
    "bits": [
      1,
      0
    ],
    "n": 171,
    "exponents": [
      2,
      3,
      4,
      5,
      21,
      34,
      12,
      13,
      14,
      15,
      16,
      17
    ],
    "hbits": 159
  },
  {
    "bits": [
      1,
      1
    ],
    "n": 171,
    "exponents": [
      2,
      3,
      4,
      5,
      21,
      34,
      39,
      52
    ],
    "hbits": 163
  },
  {
    "bits": [
      1,
      0,
      0
    ],
    "n": 378,
    "exponents": [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      30,
      43,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26
    ],
    "hbits": 357
  },
  {
    "bits": [
      1,
      1,
      0
    ],
    "n": 378,
    "exponents": [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      30,
      43,
      48,
      61,
      21,
      22,
      23,
      24,
      25,
      26
    ],
    "hbits": 361
  },
  {
    "bits": [
      1,
      0,
      1
    ],
    "n": 378,
    "exponents": [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      30,
      43,
      15,
      16,
      17,
      18,
      19,
      20,
      66,
      79
    ],
    "hbits": 361
  },
  {
    "bits": [
      1,
      1,
      1
    ],
    "n": 378,
    "exponents": [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      30,
      43,
      48,
      61,
      66,
      79
    ],
    "hbits": 365
  }
]
```
For N=0 (empty data) n=T9=45, exponents 2,12,25. For N=1 (data1) n=T18=171, exponents 2,3,4,5,21,34,39,52. These are count-formula controls using the already proved attachment lemma, not full subset DP at large order. Small N labels may be larger than the archival O(log⁴) adaptive examples; this improvement concerns asymptotic growth and fixed terminal height. The earlier non-native S158 wrapper encoded the same source with cross-block arcs unconstrained, so that tradeoff and its induced-source guarantee remain distinct.

## Cross-archive transfer
- [S41 complete Fibonacci branch language](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session41_owned_attachments_fibonacci_20261023/README.md): both branches must use compatible actual attachment endpoints. Here two square-sum routes have an exactly shared terminal triangular label.
- [S106 exact reverse forest with two clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session106_collatz_transfer_20261029/README.md): a shared endpoint alone may have several precursors; the retained clock distinguishes them. Here the exponent multiset and sentinel recover the entire native ordered bit history even though the endpoint is deliberately the same.
- [July three-sixties CRT distinction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2595-from-boxeph-2026-07-20-boxeph-s156-three-sixties-res.md): equal scalar values can arise through different clocks. Our same-terminal two routes are a controlled geometric equality, while their Hamming-weight difference4 is an exact separate register.
- Euclid's S5911 [outer-six named matching observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798052931694589) recovers a hidden attachment from a few named queries. Here all natural blocks occupy a distinct exponent range; the first missing exponent pays for the hidden length, and then each block-membership query reads one named bit.

Next: minimize the quadratic constant or allow more radix options in a fixed triangular span. No conclusion about cofinite Hamilton spectrum or evenly spaced H values.
