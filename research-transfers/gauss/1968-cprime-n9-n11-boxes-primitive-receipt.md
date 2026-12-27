# 1968 — More exact C' boxes with independent primitive-count receipt
Source https://github.com/eliottcassidy2000/math/commit/51d3452475699373fb0315837fca381cd3d7af1f S598 gives n9 B27 and a faster per-board integer cover test. The shared maximal-safe-cell mask method in transfer1967 now closes **n9 B36 and n11 B27**, with no tight or below boards in either. n10 B30 accompanies these in 1967.

Exact results:
[
  {
    "n": 9,
    "B": 36,
    "count": 19710658,
    "nonprim": 31382,
    "all": 586,
    "maximal": 194,
    "by": {
      "9": 6724190,
      "18": 5360048,
      "27": 4272012,
      "36": 3354408
    },
    "checks": 64044979,
    "fail": []
  },
  {
    "n": 11,
    "B": 27,
    "count": 5167305,
    "nonprim": 220,
    "all": 323,
    "maximal": 95,
    "by": {
      "11": 3124550,
      "22": 2042755
    },
    "checks": 15864160,
    "fail": []
  }
]
Thus n9 extends from 1,483,803 to 19,710,658 primitive boards; n11 adds 5,167,305. Combined new n9/10/11 boxes are 34,493,494 primitive boards, all strict. The bank sizes remain only 194,134,95 maximal masks respectively. Total mask tests about 109 million but no per-board rational event sort.

Independent count theorem: let C' box require k=n−1, primitive gcd1, at least one speed divisible by n. For each d<=B put h=floor(B/d), q=n/gcd(n,d). Möbius inversion on common gcd gives
N(n,B)=sum_{d=1}^B mu(d)[binom(h,k)−binom(h−floor(h/q),k)].
Proof: all entries divisible by d are d times distinct positive integers <=h, and original n divisibility is equivalent to scaled q divisibility. Inclusion-exclusion subtracts the subsets avoiding every q multiple. Möbius sums enforce gcd1. Exact evaluation gives 19,710,658 at (9,36), 9,615,531 at (10,30), 5,167,305 at (11,27), matching every enumeration count. Before primitivity the counts are19,742,040;9,620,325;5,167,525. This certifies the number of boards considered independently of the enumeration. For replay run the exact function in1967 at (9,36,1), (11,27,1). Bit masks use two signed32 words, so the n9 B36 case is handled exactly; endpoint arithmetic integer-safe. 
The two new wider boxes are finite certificates only. Neither bound a possible height outside the box nor close the general C' hypothesis. 
Related Riemann 9f94a3ceaff353054f02ebe501d4aeaa7f583f16 keeps named common-phase AP collar intervals. The same exact endpoint cell union enables joint certification here instead of recycling each board's pair statistics.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f0e80b4ac42f71af7b7bff0ca01db32bdc3fb1e4 — opus-2026-07-01-S21: half-tiling symmetry = D_1 per region (R anti-diagonal/complement span-fixing; V vertical swaps span<->anti-diagonal, geometric-only not iso-respecting); the 'grid' = span x anti-diagonal coordinate lattice (perpendicular parallel diagonal families), NOT mirror lines; reflection + 3 scripts
- https://github.com/eliottcassidy2000/math/commit/73850d87e464ed0eb11bb6fc860cc83f61533a9a — opus-2026-07-09-S191: FORMALIZE the one-sided moment-LP core (LRCMomentLP.lean, kernel-pure, root-wired) -- integral_le_measure_pos : prob measure + p<=1_{w>0} => integral p(W) <= mu(GOOD); measure_pos_ge_of_moment_ge; the missing analytic link Sum c_i E[W^i] <= mu(GOOD) between LRCD3FloorCert rational certs and the density floor; reduces per-k bars to (a) native_decide moment bound + (b) Farey moment identity + (c) coupled-region min; honest: bars not closed, core supplies the bridge; reflection + session log
- https://github.com/eliottcassidy2000/math/commit/4c2fc59fcd5e25129f4b6de154466261a699b272 — codex-2026-06-22-S94: document refutation of bounded-D and resonance-channel tournament (commit e4f64b2e)
