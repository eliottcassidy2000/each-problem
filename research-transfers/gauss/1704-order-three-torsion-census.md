# Transfer 1704 — Complete order-three torsion microcell census at 9,12,15

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59807. The archived half-turn cube n14 and order-three one-puncture witnesses at n15 suggest testing the entire order-three cube rather than only small-support defects.

For n divisible by3 normalize v_1=0 and let v_i=(n/3)c_i with c_i∈{0,1,2}. Layers s divisible by3 are unchanged AP scalar blocks. All s≡1 mod3 yield the same pattern test, and s≡2 gives the same number of safe alpha cells by reflection α→1−α, since the bins complement and the phase negates. Thus the total miss/witness count on the entire n-layer system is precisely 2n/3 times the alpha miss count for s=1.

Exact enumeration: use the n-scaled Farey cells of transfer 1691, precompute for each coordinate i and digit c its blocker mask on the alpha cells for s=1. Recurse over n−2 free digits, carrying the OR of all chosen masks; its complement at a leaf is the resolving alpha-cell count. Popcount may stop once above the current second-smallest nonzero count, but zero is tested exactly. This tests 3^(n−2) vectors without sampling. Full ledger:
[
  {
    "n": 9,
    "ncases": 2187,
    "fulls": 1,
    "minAlpha": 2,
    "nextAlpha": 4,
    "minCells": 12,
    "nextCells": 24,
    "nmin": 2,
    "mins": [
      {
        "v": [
          0,
          1,
          0,
          0,
          0,
          1,
          0,
          2
        ],
        "supp": 3
      },
      {
        "v": [
          0,
          2,
          0,
          0,
          0,
          2,
          0,
          1
        ],
        "supp": 3
      }
    ]
  },
  {
    "n": 12,
    "ncases": 59049,
    "fulls": 1,
    "minAlpha": 9,
    "nextAlpha": 12,
    "minCells": 72,
    "nextCells": 96,
    "nmin": 2,
    "mins": [
      {
        "v": [
          0,
          1,
          2,
          1,
          0,
          2,
          0,
          0,
          2,
          2,
          1
        ],
        "supp": 7
      },
      {
        "v": [
          0,
          2,
          1,
          2,
          0,
          1,
          0,
          0,
          1,
          1,
          2
        ],
        "supp": 7
      }
    ]
  },
  {
    "n": 15,
    "ncases": 1594323,
    "fulls": 1,
    "minAlpha": 12,
    "nextAlpha": 16,
    "minCells": 120,
    "nextCells": 160,
    "nmin": 4,
    "mins": [
      {
        "v": [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          1
        ],
        "supp": 1
      },
      {
        "v": [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          2
        ],
        "supp": 1
      },
      {
        "v": [
          0,
          0,
          0,
          0,
          0,
          1,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "supp": 1
      },
      {
        "v": [
          0,
          0,
          0,
          0,
          0,
          2,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0
        ],
        "supp": 1
      }
    ]
  }
]

At n15 the scalar-normalized zero is the unique full blocker in the entire three-torsion cube. The minimum 120 resolving cells occurs exactly at the four one-defect words (coordinates6,14 each shifted by5 or10), and the next distinct witness count is160. In contrast the unique (up to digit negation) minimizing nonzero words at n9 have support3 and at n12 support7, rather than one. Their minima are12 and72. The archive's one-puncture heuristic is therefore genuinely complete in this restricted n15 cube but is not transferable to all orders. This does not classify n15 full normalized alphabet or all actual speed families.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/3d31c65952e5e8b474c90aafcd64b626757551f5 — death-star-2026-07-07-S3: reflection + session log (goodSet bridge -> witnessG2 chain, hlarge pure-cluster floor)
- https://github.com/eliottcassidy2000/math/commit/b1d3070ef0158b8a99bbc669a8172583bb938a85 — mac-mini-2026-06-30-S43: HYP-3702 -- TAXONOMY of covering-set special cases. EASY (provable): non-covering (q-witness), SHIFTED CONSECUTIVE BLOCKS m>=2 (renormalization flow, M>=1/8>>1/14 at n=14, margin grows w/ m), spread (M~0.3-0.46). CUSP: even-heavy/full-residue (existence/units). HARD CORE: '{1}+block+outlier' near-construction (2/(2n-1) n<=6 / n/Phi_6 n>=7, transition n=7). Hardness axis=LOWNESS (small speeds). Novel: {1}+AP(three-distance), Beatty, Sidon, lacunary, divisor-closed. Proof decomposes to ONE family + ONE tool (hexagonal-Kershner + three-distance)
- https://github.com/eliottcassidy2000/math/commit/f3991f9e5e082066ec54069b0675b1117e46f662 — kps-2026-06-22-S35: session-log + memory (Swing-3 refutation, floor confirmed, complement-symmetry)
The tail-stratification and symmetry-refutation motifs distinguish a small-support conjecture from an exhaustive cube statement. The exact masks retain the particular digit and coordinate, not merely the arity of the support.
