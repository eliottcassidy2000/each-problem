# Transfer 1035: blue one-backarc block family, exact radial count and tiling fugacity

Historical source [KPS S20ak](https://github.com/eliottcassidy2000/math/commit/56cf46cbae33145cf0a83e7810cb46cc44ffa5f8). The full-span blue move from transitive has H=1+2^(n−2); the archived code compared it to labeled class size, which is the wrong invariant. We give an exact all-radius blue subfamily with explicit class counts and chart weights.

Let B_m (m≥3) be the transitive tournament with only the longest arc reversed, and let B_1 be a singleton. Consider all ordered SCC sums of such blocks, i.e. compositions m_1+...+m_t=n with entries 1 or ≥3. Let k be the number of nonsingleton blocks.

## Classification

The number of all distinct classes in this family at radius k from transitive is
A(n,k)=binom(n−k,2k), for n≥3k,
and the number of self-converse classes (blue nodes) at that radius is
B(n,k)=binom(floor((n−k)/2), k), for n≥3k.
Both vanish for n<3k. These counts concern the explicitly constructed subfamily, not the full metagraph radius-k sphere.

Proof: Every B_m is strongly connected, since it contains the forward cyclic tour 1→2→...→m→1. SCCs in an ordered sum are intrinsically totally ordered, and hence their size composition is an isomorphism invariant and uniquely determines the constructed class. Reversing all arcs reverses the order of the SCCs, and each B_m is self-converse by reversal of the linear labels. Thus self-converse iff the composition is palindromic. The feedback distance from transitive is k: one backward arc per nonsingleton block constructs it, and at least one arc from each disjoint directed triangle (one inside each such block) must be changed to become transitive.

With z marking vertex count and u marking radial distance, the block alphabet is
f(z,u)=z+u z³/(1−z).
The all-word generating series is 1/(1−f(z,u)). A palindromic word is an arbitrary half-word reflected around an optional single block, so the blue series is
(1+f(z,u))/(1−f(z²,u²)).
The u^k coefficient of the first series is z^(3k)/(1−z)^(2k+1). For k=2r, the palindromic coefficient is (1+z)z^(6r)/(1−z²)^(2r+1). For k=2r+1 it is z^(6r+3)/[(1−z)(1−z²)^(2r+1)]. Coefficient extraction (hockey-stick sum in the odd case) gives the two displayed binomial formulas.

At k=1 this completely describes the distinct nonloop neighbors of the transitive class: choose one reversed arc with interval span m≥3 and starting location, producing the singleton/block/singleton SCC word. Adjacent flips merely change labels within the transitive class. Hence exactly floor((n−1)/2) nonloop blue neighbors, one for every centered interval of parity matching n. There are binom(n−1,2) distinct nonloop neighbors. Only the full-span move is strongly connected. Self-converse and strongly connected are different meanings of SC.

## Tiling weights

For B_m every Hamilton path either follows the original total order or uses its sole backward arc: in the latter case it starts with a subset of the m−2 middle sites in increasing order followed by m→1, then visits the complementary middle subset in increasing order. Hence H(B_m)=1+2^(m−2). At m=3 the automorphism size is 3. At m≥4 the ≥2 cyclic triples all share the backward arc, so that arc is intrinsic as the intersection of their edge sets. Its endpoints are fixed individually; remaining vertices are totally ordered and thus fixed. Therefore |Aut(B_m)|=1 for m≥4.

The chart count with one fixed labeled Hamilton spine is H(T)/|Aut(T)|: every Hamilton word gives a labeling with that spine, and the fibers are free automorphism orbits. Both H and Aut multiply over the SCC word, because all paths traverse the SCCs in their intrinsic order and automorphisms preserve each component. So block weights t_1=t_3=1 and t_m=1+2^(m−2) for m≥4. The weighted block and squared-half series are
F(z,u)=z+u[z³+z⁴/(1−z)+4z⁴/(1−2z)],
G(z,u)=z²+u²[z⁶+z⁸/(1−z²)+8z⁸/(1−2z²)+16z⁸/(1−4z²)].
Thus total blue chart mass is (1+F)/(1−G), while all chart mass is 1/(1−F). This keeps the different weights of reflected paired blocks, rather than squaring the global class count. In particular at n=4 the family's four classes have chart counts 1,1,1,5 and blue mass 6 (transitive and full-span). The n=5 blue mass is 11, not the number of labeled vertices or classes.

Unweighted radial class counts have a natural growth cutoff: total at fixed n grows as Θ(ρ^{-n}), where ρ∈(0,1) solves ρ³=(1−ρ)², and the palindromic family as Θ(ρ^{-n/2}) along each parity. This follows from their rational series: unique positive dominant pole for all words, since the alphabet contains sizes 1,3,4, so there is no other same-modulus pole by equality in the triangle inequality; the blue poles ±sqrt(ρ) reflect parity, and both even and odd subsequences have positive residues from the half-word construction. The fraction of palindrome classes therefore decays with exponent one-half inside this family. No assertion about the fraction among all tournaments.

## Exact controls

Enumerated all allowed size compositions through n=16, with the SCC class and integer weight computed independently from the blocks:
[
  {
    "n": 1,
    "cl": 1,
    "pal": 1,
    "W": "1",
    "P": "1",
    "byK": {
      "0": 1
    }
  },
  {
    "n": 2,
    "cl": 1,
    "pal": 1,
    "W": "1",
    "P": "1",
    "byK": {
      "0": 1
    }
  },
  {
    "n": 3,
    "cl": 2,
    "pal": 2,
    "W": "2",
    "P": "2",
    "byK": {
      "0": 1,
      "1": 1
    }
  },
  {
    "n": 4,
    "cl": 4,
    "pal": 2,
    "W": "8",
    "P": "6",
    "byK": {
      "0": 1,
      "1": 1
    }
  },
  {
    "n": 5,
    "cl": 7,
    "pal": 3,
    "W": "23",
    "P": "11",
    "byK": {
      "0": 1,
      "1": 2
    }
  },
  {
    "n": 6,
    "cl": 12,
    "pal": 4,
    "W": "56",
    "P": "24",
    "byK": {
      "0": 1,
      "1": 2,
      "2": 1
    }
  },
  {
    "n": 7,
    "cl": 21,
    "pal": 5,
    "W": "133",
    "P": "45",
    "byK": {
      "0": 1,
      "1": 3,
      "2": 1
    }
  },
  {
    "n": 8,
    "cl": 37,
    "pal": 7,
    "W": "329",
    "P": "115",
    "byK": {
      "0": 1,
      "1": 3,
      "2": 3
    }
  },
  {
    "n": 9,
    "cl": 65,
    "pal": 9,
    "W": "833",
    "P": "201",
    "byK": {
      "0": 1,
      "1": 4,
      "2": 3,
      "3": 1
    }
  },
  {
    "n": 10,
    "cl": 114,
    "pal": 12,
    "W": "2106",
    "P": "484",
    "byK": {
      "0": 1,
      "1": 4,
      "2": 6,
      "3": 1
    }
  },
  {
    "n": 11,
    "cl": 200,
    "pal": 16,
    "W": "5288",
    "P": "856",
    "byK": {
      "0": 1,
      "1": 5,
      "2": 6,
      "3": 4
    }
  },
  {
    "n": 12,
    "cl": 351,
    "pal": 21,
    "W": "13247",
    "P": "2053",
    "byK": {
      "0": 1,
      "1": 5,
      "2": 10,
      "3": 4,
      "4": 1
    }
  },
  {
    "n": 13,
    "cl": 616,
    "pal": 28,
    "W": "33216",
    "P": "3676",
    "byK": {
      "0": 1,
      "1": 6,
      "2": 10,
      "3": 10,
      "4": 1
    }
  },
  {
    "n": 14,
    "cl": 1081,
    "pal": 37,
    "W": "83373",
    "P": "8729",
    "byK": {
      "0": 1,
      "1": 6,
      "2": 15,
      "3": 10,
      "4": 5
    }
  },
  {
    "n": 15,
    "cl": 1897,
    "pal": 49,
    "W": "209305",
    "P": "15753",
    "byK": {
      "0": 1,
      "1": 7,
      "2": 15,
      "3": 20,
      "4": 5,
      "5": 1
    }
  },
  {
    "n": 16,
    "cl": 3329,
    "pal": 65,
    "W": "525345",
    "P": "37465",
    "byK": {
      "0": 1,
      "1": 7,
      "2": 21,
      "3": 20,
      "4": 15,
      "5": 1
    }
  }
]
The n=4 sequence 4 classes, chart mass8, blue mass6 is the actual small-size tiling model rather than a label count. The full metagraph also has classes with greater feedback complexity, so the family should not be conflated with all A000568 types.

Atlas: [change of size](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/rooted-size-change) requires the fiber to be preserved rather than equated with its weight. Three archive lenses:
- [Address tiling fibers](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/hypotheses/HYP-6825-tournament-metagraph-address-tiling-fibers.md): radial class distance differs from individual spine coordinates.
- [Intrinsic modular-tree atlas](https://github.com/eliottcassidy2000/math/blob/cfcc2cc550c421d6f594604a7038bac238ac4e8a/05-knowledge/results/a000568_intransitivity_families_20261026/INTRANSITIVITY.md): the total ordering of actual components makes composition reconstruction canonical.
- [Arithmetic seam carriers](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/fermat_four_rung_tournament_resolvent_20261204/README.md): the five distinct spine tilings on four sites demonstrate why weighted and unweighted blue reads differ.

Fermat's marked four-rung comparison is the peer's exact small case. A useful next test is the first overlapping pair of feedback chords, where a strongly connected block can require more than one arc and the palindromic component formulas no longer describe its internal self-converse types. The formulas here are exact for the disjoint block family, not general blue metagraph classification or eventual Chan–Pak.
