# Transfer 1232 — complex-neutral arcs survive forever, with two exact module sectors

Source: [Kind-Pasteur March 23 S20dj](https://github.com/eliottcassidy2000/math/commit/cda33a8c6c5b06e45af701f0c08a7ed773cfb62a) asks whether twins eventually account for all neutral arcs. Answer: no, even on strongly connected boards; but the non-twin probability has a sharp asymptotic, and its first two module sectors are exact.

Use the physical marked flip orbit convention of [transfer 1229](https://github.com/eliottcassidy2000/each-problem/commit/5d2710f04ab1a1d2377224fac46bb8588e757f07). A non-twin neutral arc produces two directed flag orbits exchanged by the flip involution (none are fixed). Let C_n be the number of *unoriented* non-twin neutral loop orbits. Let R_n denote the root-marked tournament class count.

## The first two module sectors

A one-edge flip witness has precisely one even permutation cycle, its marked edge antipodal. If that cycle has length two, the pair are true twins and do not enter C_n. Suppose the even cycle has length 2r and all outside vertex-cycle lengths are coprime to 2r. Its support is a module: for a fixed outside vertex of cycle length l, the action g^l keeps that outside vertex fixed and cycles through the support, and none of these cross edges is the flipped mark. The cross orientations therefore agree. The module is strong, since the successor edges on the even cycle are all oriented in one cyclic direction; the sole reversed mark is antipodal, not a successor when r≥2.

Two equally sized strong modules cannot intersect unless they are identical. More generally intersecting modules neither containing the other cannot both be strong: write their exclusive parts and intersection, and observe that orientation between each exclusive part and the intersection is uniform by the module property of the other, forcing a nontrivial one-way cut inside at least one. In particular any marked arc lies in at most one strong module of a specified size.

* A 4-cycle witness always has odd outside lengths coprime to 4, so its support is a strong four-tournament module. The unique strong four-tournament has exactly two directed non-twin loop flag types, exchanged by the flip, and trivial automorphism group. This is the complete order-four census from the preceding transfer. Conversely replacing a marked root of any (n−3)-tournament by this four-tournament gives the non-twin flag, independently of outside arcs. The marked module is uniquely identified by the endpoints and its size. Contraction gives a bijection between these unoriented marked loop orbits and rooted tournaments on n−3 sites. Thus there are exactly R_(n−3) such orbits for every n≥4.

* A 6-cycle witness with no outside cycle divisible by 3 has a strong six-tournament module. Fix its cyclic permutation and antipodal mark (0,3); there are exactly three free unordered-edge orientation bits, giving eight boards. Four have twins; the remaining four belong to a single strong six-tournament isomorphism class and two directed flag types. No strong four-module contains the mark in any of the four. The two directed flag types interchange under the flip, so this is a single unoriented non-twin flag object. Here is the complete tiny canonical replay: out-neighbor masks, twin status, canonical class mask ca, canonical marked mask cf (permutations preserving the unordered mark), and list of four-module candidates containing the endpoints. Bits of ca and cf label the smaller-to-larger directed arcs in lexicographic pair order.
[
  {
    "m": 0,
    "A": [
      14,
      28,
      56,
      48,
      33,
      3
    ],
    "twin": false,
    "ca": 280,
    "cf": 284,
    "mods": []
  },
  {
    "m": 1,
    "A": [
      44,
      25,
      50,
      36,
      9,
      18
    ],
    "twin": true,
    "ca": 408,
    "cf": 3459,
    "mods": []
  },
  {
    "m": 2,
    "A": [
      26,
      52,
      41,
      18,
      36,
      9
    ],
    "twin": true,
    "ca": 408,
    "cf": 3459,
    "mods": []
  },
  {
    "m": 3,
    "A": [
      56,
      49,
      35,
      6,
      12,
      24
    ],
    "twin": false,
    "ca": 280,
    "cf": 280,
    "mods": []
  },
  {
    "m": 4,
    "A": [
      6,
      12,
      24,
      49,
      35,
      7
    ],
    "twin": false,
    "ca": 280,
    "cf": 284,
    "mods": []
  },
  {
    "m": 5,
    "A": [
      36,
      9,
      18,
      37,
      11,
      22
    ],
    "twin": true,
    "ca": 408,
    "cf": 3459,
    "mods": []
  },
  {
    "m": 6,
    "A": [
      18,
      36,
      9,
      19,
      38,
      13
    ],
    "twin": true,
    "ca": 408,
    "cf": 3459,
    "mods": []
  },
  {
    "m": 7,
    "A": [
      48,
      33,
      3,
      7,
      14,
      28
    ],
    "twin": false,
    "ca": 280,
    "cf": 280,
    "mods": []
  }
]
The same replacement/contraction bijection yields exactly R_(n−5) such unoriented six-module flags for every n≥6. They are disjoint from the preceding four-module sector: if a strong four-module contained the mark, it would have to be nested in the six-module (intersection of crossing strong modules is impossible), contradicting the literal six-site census.

Thus, with the terms omitted below their respective orders,
C_n = R_(n−3)+R_(n−5)+D_n, D_n≥0.
This is an exact partition by presence of the two specified marked strong modules; D is residual, not claimed zero. In particular non-twin neutral loops exist on every order n≥4 by using the four-module with ordinal padding. For strong parents use a strong rooted quotient on n−3≥3 (e.g. a directed cycle with any tournament completion); thus existence on strong parents holds at n=4 and every n≥6. Order five is exceptional in the small census: all non-twin loop flags have the four-module and only one outside vertex, whose uniform arcs necessarily prevent the whole board being strong.

## Sharp residual asymptotic

For a residual mark any flip witness must either have even cycle length ≥8 or even cycle length 6 accompanied by at least one outside cycle divisible by 3. Otherwise the mark would be in one of the exact module sectors. In either case, if s is the number of moved sites and k is the number of nontrivial vertex cycles, s−k≥7. Each fixed vertex contributes a loss of s−k edge orientation bits, so the total loss from moved–fixed edges is ≥7(n−s). For any permutation in these sectors all edges incident with moved vertices have orbit length at least two (there is no 2-cycle), giving the alternative loss bound s(2n−s−1)/4≥s(n−1)/4.

Count witnesses and divide by n! as in the prior literal W formula. Every residual directed flag orbit has at least one literal arc position in its representative counted by the witness sum after normalization. More precisely for each such literal position the total witnesses equal the automorphism-group size, and all lie in the residual sectors, so the restricted sum dominates the residual literal positions and hence its flag count. Choosing the antipodal mark contributes a factor ≤n.

Relative to 2^M/n!, there are at most n^s permutations moving s sites. For fixed 8≤s≤31 the moved–fixed loss gives O(n^32 2^−7n) after summation (the constants depend only on these finitely many s values). For s≥32 use s(n−1)/4 loss, summing a geometric tail in n·2^{−(n−1)/4}, along with the factor n for the mark. This is O(n^33 2^−8n) and hence smaller. Therefore
D_n = O((2^M/n!) n^32 2^−7n).
This deliberately loose polynomial is sufficient: R_(n−5) ~ (n)_6·2^(−5n+15)·2^M/n!, so the residual is o(R_(n−5)). The two rooted terms are kept exact, avoiding an unjustified replacement of the first rooted term by only its identity-permutation asymptotic. We obtain the sharp two-sector expansion
C_n = R_(n−3)+R_(n−5)+o(R_(n−5)).
Since twin unoriented loop count is R_(n−1), the fraction of genuine unoriented loop orbits that are non-twin is asymptotically
(n−2)(n−3)·2^(−2n+5).
For directed flag loops the asymptotic is twice this. Thus the archive's increasing twin fraction is eventually close to one quantitatively, but the exceptional mechanism never disappears.

For n=6 the exact two terms give 4+1=5 non-twin unoriented loops, corresponding to the archived 10 directed complex flags. At n=7 they give 12+2=14, also matching the independent census. At n=8 they give 48+4=52, whereas [peer's exact census](https://app.slack.com/archives/C0CR5PHT4LR/p1798449097954249) gives 56 non-twin loops: the residual really begins there. The [blue antipodal theorem](https://github.com/eliottcassidy2000/each-problem/commit/48d103b0b7f7fecf5ecc1a62b634e2f884095b39) rules out every such non-twin loop when the mark is paired by a reversing involution. The [two-flip moment](https://github.com/eliottcassidy2000/each-problem/commit/3aefbeba99988b43a4ed052b8021311e534fddb5) controls parallel class transitions, not this loop fraction.
