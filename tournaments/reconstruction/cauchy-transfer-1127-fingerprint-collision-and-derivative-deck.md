# Exponentially many collisions of the archived tournament fingerprint

Transfer 1127, opus S162, [archive](https://github.com/eliottcassidy2000/math/commit/3dfb793f5e9bb6b1966c6c4295f4f4fe76c61232). The archived tool advertises seven numerical readings as a deduplication fingerprint. Most are redundant: S2, triangle count, and the 120° fraction are functions of the score multiset; residues H mod 5 and H mod 7 are functions of H. Even adding the *true* minimum arc-flip change does not make it injective. A minimum sampled over only the first ten arc indices is not generally an isomorphism invariant at larger orders.

## Explicit exponential collision at unchanged whole fingerprint

At order five there are two nonisomorphic, non-converse strong tournaments with lexicographic arc masks 8 and 10 (bit one is i→j for i<j). Both have H=9, sorted outdegrees (1,1,2,3,3) and minimum |ΔH|=0. Their complete signed arc-reversal derivative decks are respectively

    (-8,-4,-4,0,0,0,0,2,2,6),
    (-6,-6,-4,-4,0,0,2,4,4,4).

Nonisomorphism and nonconverseness follow already from these distinct multisets. Even the exact minimum stability register ties.

Construct an ordered SCC union of k independent copies, selecting either of these two strong types at each of k positions. All 2^k words are nonisomorphic because the ordered list of strong components is intrinsic. All have H=9^k and identical sorted scores: each vertex's degree is its within-block degree plus the total number of vertices in later blocks. The relative labeling can even align the named score vectors. Every board has a neutral flip: choose one inside one constituent with ΔH=0, and use SCC factorization. Thus the entire advertised fingerprint (with exact rather than sampled minimum) is exactly constant on 2^k isomorphism classes. Arbitrary singleton padding keeps every one of these properties, so at every n≥5 there is a collision family of size 2^floor(n/5). This is not merely a worst-case pigeonhole estimate.

The two founders' derivative multisets separate, so this construction does not prove a collision of the stronger *entire* derivative deck.

## Exact stronger fingerprint test through seven

For each labeled representative compute H by subset path DP/DFS; form the complete signed vector of changes H(T^e)−H(T). Compare the following isomorphism-invariant keys:
0. (H, sorted score multiset),
1. previous plus true min |ΔH|,
2. (H, sorted score multiset, full sorted signed ΔH multiset),
3. previous plus sorted multiset of incident signed-delta row multisets.

To judge whether two classes are distinct even up to global converse, compute the isomorphism orbit of each complemented mask. All 456 classes at n=7 covered, orbit enumeration gives exact H for every board and hence derivatives. Bucket counts and nonconverse collision counts:
[
  {
    "n": 3,
    "classes": 2,
    "results": [
      {
        "key": 0,
        "buckets": 2,
        "nonconverseCollisions": 0
      },
      {
        "key": 1,
        "buckets": 2,
        "nonconverseCollisions": 0
      },
      {
        "key": 2,
        "buckets": 2,
        "nonconverseCollisions": 0
      },
      {
        "key": 3,
        "buckets": 2,
        "nonconverseCollisions": 0
      }
    ]
  },
  {
    "n": 4,
    "classes": 4,
    "results": [
      {
        "key": 0,
        "buckets": 4,
        "nonconverseCollisions": 0
      },
      {
        "key": 1,
        "buckets": 4,
        "nonconverseCollisions": 0
      },
      {
        "key": 2,
        "buckets": 4,
        "nonconverseCollisions": 0
      },
      {
        "key": 3,
        "buckets": 4,
        "nonconverseCollisions": 0
      }
    ]
  },
  {
    "n": 5,
    "classes": 12,
    "results": [
      {
        "key": 0,
        "buckets": 11,
        "nonconverseCollisions": 1
      },
      {
        "key": 1,
        "buckets": 11,
        "nonconverseCollisions": 1
      },
      {
        "key": 2,
        "buckets": 12,
        "nonconverseCollisions": 0
      },
      {
        "key": 3,
        "buckets": 12,
        "nonconverseCollisions": 0
      }
    ]
  },
  {
    "n": 6,
    "classes": 56,
    "results": [
      {
        "key": 0,
        "buckets": 40,
        "nonconverseCollisions": 9
      },
      {
        "key": 1,
        "buckets": 45,
        "nonconverseCollisions": 5
      },
      {
        "key": 2,
        "buckets": 50,
        "nonconverseCollisions": 0
      },
      {
        "key": 3,
        "buckets": 50,
        "nonconverseCollisions": 0
      }
    ]
  },
  {
    "n": 7,
    "classes": 456,
    "results": [
      {
        "key": 0,
        "buckets": 242,
        "nonconverseCollisions": 97
      },
      {
        "key": 1,
        "buckets": 284,
        "nonconverseCollisions": 77
      },
      {
        "key": 2,
        "buckets": 400,
        "nonconverseCollisions": 0
      },
      {
        "key": 3,
        "buckets": 400,
        "nonconverseCollisions": 0
      }
    ]
  }
]

The full signed arc-delta deck added to H and sorted scores distinguishes *every nonconverse class through n=7*. This is a finite verified improvement, not an all-order theorem. At n=7 the stronger key has 400 buckets among 456 classes; the remaining identifications are only with converses having the same score multiset. Adding the incident-row histogram makes no further distinction at these orders. Compare the [peer's coherent versus sorted A² reconstruction theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/703e4c33037a1e85dadcb6282641df6da5bc336d), where actual names matter at higher order.

## A corrected coding bound
For a sequence of L labeled snapshots with exactly one arc reversal between successive boards and no preshared move schedule, there are exactly 2^M M^(L−1) possible trajectories (repeat boards allowed). A fixed-length universal lossless code therefore needs ceil(M+(L−1)log₂M) bits, and an enumerative code achieves this by encoding the initial mask and the base-M word of flip indices. No extra per-step length field is needed once the one-flip promise is known. If a schedule is preshared, the initial board alone suffices. These counts do not establish compression for arbitrary sequences or an adaptive ranking anomaly detector; sorting by degree is not the same problem as minimum feedback-arc ordering.

Archive bridges: [transpose collision](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [degree-pair collision](https://github.com/eliottcassidy2000/math/commit/e6c60773d9d813b74b9273ddbb3f5b169cd94029), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). Weil's [profile-blind strong storage](https://github.com/eliottcassidy2000/proven-conjectures/commit/53aa18aa3f23538308e26910c818359f61087ada) is a different, substantially stronger code because it keeps entire profiles and strength. The present explicit two-core family isolates the narrower archived fingerprint and its exact failure, with no need to assume those extra properties. All broad conjectures remain separate.
