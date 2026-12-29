# S499 — complete exact Paley/interval odd-cycle packing crossover at order 19

Transfer [kind-pasteur S57](https://github.com/eliottcassidy2000/math/commit/11f2dd247d88f6cf32811868cdae25e16e9c97ff), THM-138. The old "Ising" parameter is simply the independence polynomial I_T(g)=Σ α_j(T)g^j of the directed odd-cycle conflict graph, and H=I_T(2). Its requested full order-19 expansion is now completed without enumerating cycle lists or independent sets explicitly.

Let c(U) count directed odd cycles with support exactly U. A rooted subset DP anchored at 0 counts c(U) for every support containing 0: sum endpoint path counts whose endpoint has an arc back to 0. Under translation, each nonempty subset has a canonical representative containing 0 (least integer cyclic rotation). Then α_j(M) for induced vertex set M satisfies the exact recurrence, using v the first set bit,

    α_j(M)=α_j(M−v)+Σ_{v∈U⊆M, |U|≥3 odd} c(U) α_(j−1)(M−U).

The first term means v is unused; the sum selects the unique cycle containing v. Replace every argument by its canonical rotation. Process canonical masks increasingly; all recursive arguments are smaller. α_0(empty)=1 and other coefficients zero. This is an integral cycle-support compiler and counts disjoint cycles with their actual ordering multiplicity. It exploits translation symmetry at both stages, reducing the packing recurrence by approximately n, not treating distinct cycles as walks. At n=19 the rooted path table entries are bounded by 18!<2^53. The nonnegative packing DP entries/products are bounded by H(T), since induced directed paths extend injectively to full Hamilton paths by deterministic insertion preserving the marked old order. The known full H counts are ≤1.2e12. Thus binary64 exact additions/multiplications of these integers suffice in this replay, with the final checks against [S496](https://github.com/eliottcassidy2000/each-problem/commit/52e3eb3425bacb169aac23f4c7ec8fff36c4d1e6).

## Exact coefficients and crossover
| n | type | α_0,α_1,... |
|---:|---|---|
|7|Paley|1, 80, 7|
|7|Interval|1, 59, 14|
|11|Paley|1, 21169, 10879, 1155|
|11|Interval|1, 18397, 11110, 1474|
|19|Paley|1, 130965270477, 123659531220, 41184418943, 4903920444, 251464164, 2221081|
|19|Interval|1, 126443605257, 122111579294, 42960731622, 5521030944, 331078344, 4100656|

The difference polynomial I_P(g)−I_I(g) has exactly one sign change in its nonzero ascending coefficients at each checked order, so Descartes' rule plus opposite signs near zero and infinity gives precisely one positive crossover:
{
  "7": {
    "P": [
      "1",
      "80",
      "7"
    ],
    "I": [
      "1",
      "59",
      "14"
    ],
    "D": [
      "0",
      "21",
      "-7"
    ],
    "root": 3,
    "Hdiff": "14"
  },
  "11": {
    "P": [
      "1",
      "21169",
      "10879",
      "1155"
    ],
    "I": [
      "1",
      "18397",
      "11110",
      "1474"
    ],
    "D": [
      "0",
      "2772",
      "-231",
      "-319"
    ],
    "root": 2.6079056317149503,
    "Hdiff": "2068"
  },
  "19": {
    "P": [
      "1",
      "130965270477",
      "123659531220",
      "41184418943",
      "4903920444",
      "251464164",
      "2221081"
    ],
    "I": [
      "1",
      "126443605257",
      "122111579294",
      "42960731622",
      "5521030944",
      "331078344",
      "4100656"
    ],
    "D": [
      "0",
      "4521665220",
      "1547951926",
      "-1776312679",
      "-617110500",
      "-79614180",
      "-1879575"
    ],
    "root": 1.5373606360159013,
    "Hdiff": "-11517077848"
  }
}

At p=19 even the PAIR coefficient α_2 favors Paley by 1,547,951,926; the interval wins α_3 through α_6, enough to switch H. This corrects any extrapolation that interval always has more independent pairs regardless of cycle size (the *triangle-only* pair count is a separate statistic). The positive crossover is roughly 1.53736, not a universal 2.3–2.5 parameter. At p7 root 3 exact; at p11 root ≈2.6079056. The sign change at g=2 is the physical Hamilton comparison. No theorem about sign pattern or interval extremality at all larger p is asserted.

## Replay detail
For each odd n: precompute popcounts and minimal bit rotation by traversing each orbit once. Let DP[mask,last] count paths from fixed 0 visiting exactly the subset mask of {1,…,n−1}; initialize allowed singletons and extend across actual arcs using bitsets. For mask add c=Σ DP[mask,last] with last→0 to the odd support (mask<<1)|1. For canonical M in ascending integer order, set F_j(M)=F_j(canon(M without first bit)), then loop submasks U of M containing that bit, with odd |U|≥3. Update F_j(M)+=c(canon U) F_(j−1)(canon(M−U)) for j≤1+floor(|M−U|/3). Nonzero cycle-support recurrence terms n19: 12,878,620 Paley, 14,101,596 interval. Exact H replay agrees on both. No reliance on sampled p23 claims.

Three archive lenses: [Fibonacci ranking vs Hamilton](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [literal disjoint supports](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4). Previously corrected all-length walk sign wrap [S192](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97); the unwrapped trace claim is not revived. Unrestricted Chan–Pak open.
