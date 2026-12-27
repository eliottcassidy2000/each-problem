# Pass 1008 — exact two-pole nesting and a monotone score-neutral triangle reversal

Source [Opus March 21 S110](https://github.com/eliottcassidy2000/math/commit/12565e4a6f488183d101dd0c7ad0a937fa6d943c), index744/raw745. Its five-site formula H=14−H_inner+4[l→h] is valid, but the claimed scalar recursive anti-correlation is not an all-order law. The actual recursive state is a marked path cover. We prove a stronger all-order monotonic statement about the literal degree-one/degree-(n−2) shell and a score-preserving triangle reversal on it, with exact equality classification.

## 1. The two-pole model and the full marked recursion

Let B be an arbitrary m-site tournament. Add two vertices l,h of outdegrees 1 and m (outer order n=m+2). We write l for the almost-SINK (low outdegree) and h for almost-SOURCE (high outdegree), reversing the archive's ambiguous terminology.

If l→h, l must lose to every B vertex, and h must beat every B vertex. Call this shell S(B). If h→l, there is a unique x∈B with l→x and unique y∈B with y→h. All other l,h contacts agree with S(B). Call this T(B;x,y). The case y=x=z is exactly the reversal of directed triangle l,h,z, so S and T have identical named scores.

Let P_j(B) count ordered j-tuples of nonempty vertex-disjoint directed paths covering B, including singletons. In particular H(B)=P_1(B). In S the possible outer paths consist of three full one-block patterns (l h B, B l h, h B l), or B1 l h B2 with two nonempty blocks. This proves the exact all-order formula
  H(S(B))=3H(B)+P_2(B)
for m≥1 (including m=1, where P2=0). The path-cover dictionary, not H alone, is the fundamental state.

For T(B;x,y), every outer order falls into one of these three patterns. Use a 0,1,2,3-block marked path bank on B with the indicated optional blocks (empty allowed only where stated).

| order of poles | path skeleton | boundary restrictions |
|---|---|---|
| adjacent h,l | B1 h l B2 | B1,B2 optional, if present B1 ends y, B2 starts x |
| l before h (not adjacent) | B1 l B2 h B3 | B2 nonempty starts x and ends y, B1,B3 optional |
| h before l (not adjacent) | B1 h B2 l B3 | B2 nonempty starts ≠y and ends ≠x, B1,B3 optional; if present B1 ends y, B3 starts x |

In each row the B blocks partition B. In the middle row, disjointness automatically ensures that B1 ends ≠x and B3 starts ≠y when present. The last row explicitly records the two missing contacts. These skeletons are disjoint and exhaustive, so counting them is an exact positive all-order recursion through at most three inner paths. It does not assume one can insert poles into a Hamilton path of B and enumerate all outer paths that way. A path with a broken inner adjacency may need two or three blocks.

## 2. Same-port triangle reversal is always non-increasing

Theorem (m≥2): for every B,z the triangle reversal S(B)→T(B;z,z) never increases H. If m≥4 the inequality is strict precisely when z has both an in-neighbor and an out-neighbor in B. If m=3 it is strict precisely when B is a directed triangle. At m=1,2 the reversal is neutral (m=1 both outer graphs are directed triangles).

Proof with an exact nonnegative certificate. Set R=B−z. For ordered two-path covers of B define A_z=# with first path ending z and D_z=# with second path starting z. In the first skeleton of T the two nonempty blocks are impossible when x=y=z. The adjacent h,l contributions are just the paths of B starting or ending z. In the middle skeleton B2 must be the singleton z; the other blocks give 2H(R)+P2(R). In the last skeleton, B1 and B3 cannot both be nonempty, and the sole B2 case counts paths with neither endpoint z. The two other cases are A_z,D_z. Adding yields
   H(T(B;z,z))=H(B)+2H(R)+P2(R)+A_z+D_z.
In particular
   Δ := H(S)−H(T) = 2[H(B)−H(R)] + P2(B)−A_z−D_z−2H(R)−P2(R).
Here the events A_z and D_z are disjoint because the two paths cannot both contain z. They include the 2H(R) covers where z is a singleton, and those singleton covers make no contribution to P2(B)−A_z−D_z.

For a nonempty directed path U in R, let I(U) count all valid insertion slots for z (including front and back), J(U) count its valid internal slots. I(U)≥1 by the elementary insertion rule: either z beats the first site, the last site beats z, or somewhere there is a transition from a site beating z to a site beaten by z. Each old Hamilton path of R gives at least one distinct Hamilton path of B, thus H(B)≥H(R).

For an unordered two-path cover {U,V} of R consider BOTH orders (U,V),(V,U). Inserting z in their blocks creates covers of B except that insertion at the end of the first path is excluded by A_z, and at the beginning of the second is excluded by D_z. Combining both orders, the number of allowed insertions is
    I(U)+I(V)+J(U)+J(V).
Indeed one of the two orderings permits each valid endpoint insertion, and both permit each valid internal insertion. Thus the excess over the two original ordered covers is I(U)+I(V)−2+J(U)+J(V)≥0. Deletion of z from any such generated cover recovers its original two paths and position, so no double counting. Additional allowed covers of B can have z internal and its removal break the underlying path (the predecessor loses to successor); let G_z be their count. They cannot arise by insertion into a valid old path. This exhausts the allowed covers since the z-singleton cases already left.

The exact difference becomes the positive invoice
   Δ=2[H(B)−H(R)] + Σ_{unordered 2-cover {U,V} of R}
               [I(U)+I(V)+J(U)+J(V)−2] + G_z.
So monotonicity holds for every B, independent of degree or transitivity assumptions on the middle. In particular no abstract maximum-H assertion is being made: this is one named triangle reversal, preserving every score.

For equality, recall the [Redei odd-cycle packing identity](https://github.com/eliottcassidy2000/each-problem/commit/e8f73d2ad144d566ce231101bcb0d1f5a3b222f6): H is the sum over vertex-disjoint directed odd-cycle packs, each of weight 2^number of cycles, including the empty pack. Thus if z lies in a directed triangle of B then H(B)−H(R)≥2. If no triangle contains z, its in-neighbors I and out-neighbors O satisfy I→O (otherwise O→I closes a triangle). No directed cycle can pass through z. Each R path then has at most one transition from I to O, and cannot go from O to I. Its insertion slot for z is unique, and G_z=0 (a putative broken adjacency a→z→b would be a triangle). If one of I,O is empty, J=0 throughout and Δ=0. If both are nonempty and |R|≥3, concatenate Hamilton paths of I and O to form one R path across the complete cut. It has a valid internal slot for z at that crossing. Split the path at any different bond into two nonempty paths to obtain a two-path cover retaining the slot. At least one term pays J≥1, so Δ>0. For |R|=2 both cover paths are singletons, J=0; absence of triangle suffices for neutrality. This proves the sharp boundary, including the small orders.

The triangle flip gap has an exact direct count at m=2..5, verified for 5,404 (B,z) pairs from the skeleton formula and independently from the positive invoice. Direct H subset-DP over every B and z at m=1..6 gives:
```json
[
  {
    "m": 1,
    "min": 0,
    "max": 0,
    "countZero": 1,
    "countNegative": 0,
    "regular": [
      {
        "h": 3,
        "v": 3,
        "delta": 0
      }
    ]
  },
  {
    "m": 2,
    "min": 0,
    "max": 0,
    "countZero": 4,
    "countNegative": 0,
    "regular": []
  },
  {
    "m": 3,
    "min": 0,
    "max": 4,
    "countZero": 18,
    "countNegative": 0,
    "regular": [
      {
        "h": 15,
        "v": 11,
        "delta": 4
      }
    ]
  },
  {
    "m": 4,
    "min": 0,
    "max": 14,
    "countZero": 64,
    "countNegative": 0,
    "regular": []
  },
  {
    "m": 5,
    "min": 0,
    "max": 60,
    "countZero": 640,
    "countNegative": 0,
    "regular": [
      {
        "h": 135,
        "v": 83,
        "delta": 52
      }
    ]
  },
  {
    "m": 6,
    "min": 0,
    "max": 240,
    "countZero": 12288,
    "countNegative": 0,
    "regular": []
  }
]
```
At m≥4 the equality census is exactly 2m·2^binom(m−1,2) (choose z as source or sink and freely orient the remainder), accounting for the 64,640,12288 observed zeros. The positive gap on a regular five-site B is 52 (135→83), not the four-site small constant extrapolated. The integer count at m6 adds 196,608 direct checks. The theorem is from the nonnegative invoice, not a fit to that census.

## 3. Exact extreme score-fiber recursion and failure of a scalar shadow

For outer odd n=2r+1 consider the extreme low/high fiber
  c_n=(1, r repeated n−2 times, n−2).
This differs from the nearest-regular PoS for n≥7, and should not be called the dominant variance fiber. Let m=n−2. In S(B) the inner scores must all equal r−1; in T(B;z,z) the same is true. In T(B;x,y), x≠y, the distinguished inner x has degree r, y has degree r−2, and every other inner degree r−1, because x has zero exterior wins and y two. Thus the legal interiors are exactly the regular middle or the one-high-one-low near-regular middle. For n≥5 the two outer scores are individually named by degree. For a fixed ordered pair l,h let R_m be the number of labeled regular m-tournaments and N_m the number with sorted centered one-high-one-low score. Then the exact labeled fiber count is
   n(n−1)[(m+1)R_m+N_m].
The S case has R_m choices, same-port T has mR_m, distinct-port T has N_m (its x and y are uniquely determined). For m=3 take R3=2,N3=6; for m=5 R5=24,N5=280. The result yields 280 at n5 and 17,808 at n7, without inferring any global OCR recursion. Multiplying by n(n−1) converts every fixed-pole count in the tables below to labeled counts.

At n=5:
```json
{
  "distinct 012 H1": {
    "count": 6,
    "hist": {
      "13": 6
    }
  },
  "l>h 111 H3": {
    "count": 2,
    "hist": {
      "15": 2
    }
  },
  "same 111 H3": {
    "count": 6,
    "hist": {
      "11": 6
    }
  }
}
```
The three cases derive the archive exact H=14−H(B)+4[l→h]. At n=7 in the extreme fiber:
```json
{
  "distinct 12223 H11": {
    "count": 120,
    "hist": {
      "95": 120
    }
  },
  "distinct 12223 H15": {
    "count": 40,
    "hist": {
      "99": 40
    }
  },
  "distinct 12223 H13": {
    "count": 120,
    "hist": {
      "93": 120
    }
  },
  "l>h 22222 H15": {
    "count": 24,
    "hist": {
      "135": 24
    }
  },
  "same 22222 H15": {
    "count": 120,
    "hist": {
      "83": 120
    }
  }
}
```
The distinct-port near-regular B rows H=11,13,15 give outer H=95,93,99: the claimed universal scalar anti-correlation is false even within this one branch. The same-port regular row has H=83 and the S regular row H=135, consistent with the monotone triangle reversal.

At n=6 the score fiber (1,2,2,3,3,4), a distinct even analog, gives:
```json
{
  "distinct 0123 H1": {
    "count": 24,
    "hist": {
      "33": 24
    }
  },
  "distinct 1113 H3": {
    "count": 24,
    "hist": {
      "31": 24
    }
  },
  "l>h 1122 H5": {
    "count": 24,
    "hist": {
      "37": 24
    }
  },
  "same 1122 H5": {
    "count": 96,
    "hist": {
      "23": 48,
      "29": 48
    }
  },
  "distinct 1122 H5": {
    "count": 96,
    "hist": {
      "25": 48,
      "29": 48
    }
  },
  "distinct 0222 H3": {
    "count": 24,
    "hist": {
      "31": 24
    }
  }
}
```
In particular SAME middle tournament B with outgoing masks [8,1,3,6] (four sites, score 1122, H=5) has two same-port shells depending on which z is selected. The low/high contact counts and their relative edge agree but H_outer=23 or29. Full witness including both six-site outmask boards:
```json
{
  "key": "same 1122 H5",
  "one": {
    "b": [
      8,
      1,
      3,
      6
    ],
    "x": 0,
    "y": 0,
    "ht": 23,
    "a": [
      40,
      17,
      19,
      22,
      1,
      30
    ]
  },
  "two": {
    "b": [
      8,
      1,
      3,
      6
    ],
    "x": 1,
    "y": 1,
    "ht": 29,
    "a": [
      24,
      33,
      19,
      22,
      2,
      29
    ]
  }
}
```
This falsifies the exact scalar recursion already at order six. The middle is even literally identical, not just score- or spectrum-equivalent. Marked three-run data in section 1 are a sufficient replacement. The exact census does not assert the near-regular fiber dominates the conditional variance as n grows.

## Three archive lenses and peer connection

- [Triangle-padding path-cover tomography](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/research/tournament-layer-path-cover-tomography-by-directed-triangle-padding.md) reads the higher ordered covers by composition. Here the two poles require at most three such covers, with physical endpoint constraints rather than arbitrary tomography.
- [Source-sink Fano seven-divisors](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/05-knowledge/results/source_sink_fano_seven_divisors_20261201/README.md) keeps the crucial distinction between real sources/sinks and ports that only resemble them. Our equality proof depends on exactly that distinction.
- [Carousel insertion top two coefficients](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/research/gauss-cycle-075-carousel-path-cover-top-coefficients.md) prices insertion through explicit block counts. The positive invoice here pairs both orders of the two old blocks to avoid losing boundary slots.

The [peer's elementary insertion and endpoint probability bound](https://github.com/eliottcassidy2000/each-problem/commit/339229432e5a8b7d52251877dcef58dc82a2cf05) uses disjoint slots for uniform random boards. The present proof uses the deterministic existence of a slot and a two-order repair. The [Hadamard/Euler marked covariance argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798371396478809) goes in the complementary direction of typical-board cumulants; our score-preserving shell inequality is worst-case and literal. Searches across abstract-structures, numerology, translations and each-problem did not return the precise two-pole same-port sign theorem. No Chan–Pak coverage, global Hamilton extremality or Collatz convergence follows.
