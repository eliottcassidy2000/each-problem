# Transfer 1030: degree-parity side information has a sharp physical query threshold

Source [KPS S20af](https://github.com/eliottcassidy2000/math/commit/671735fadaa7b3cb4d7394c72a1bf2b8ef25b124) asks what the residual after the score sequence means in a binary cycle chart. Integer scores and binary parities are very different observers. The archived five-site cycle calculation also repeatedly confuses orientations: each cyclic triple of a tournament has ONE compatible directed cycle modulo rotation, not two. We instead quantify exactly when the binary degree-parity bank helps predict the real Hamilton observable, using the actual named arc reads.

## Theorem

Let T be a uniform labeled n-tournament, n≥4, and X=H(T)/E H(T). Supply the entire vector P of outdegree parities, then permit b further distinct named arc queries (adaptive, if desired). Compare optimal mean-square prediction of X with and without P.

For n≥5, at every fixed or adaptive budget b<n−3, P provides exactly NO advantage. At b=n−3 a fixed bank can strictly improve prediction: read n−3 arcs at one star, leaving two missing, whose product follows from the parity at the hub. For n≥6 these are precisely the fixed banks at the threshold with any improvement; each adds exactly 4/(n(n−1))² to Var(E[X|observations]). The two exceptional orders:
- n=4, b=1: every single-arc bank gains two Walsh wedges (one from each endpoint).
- n=5, b=2: a two-edge wedge gains one Walsh wedge; a disjoint two-edge matching gains four length-four path terms. The respective added explained variances are 1/100 and 1/900.

For n=4 the below-threshold empty bank has zero OCR as well: all nonzero cuts have odd size or are 4-cycles, neither a nonzero Hamilton Walsh support. Thus parity alone is blind in all n≥4.

## Proof

Orient reference arcs by the order of labels and let independent spins be x_e∈{−1,+1}. The vector P gives precisely the characters on the cut space C over F₂, up to known reference signs. A fixed queried edge set Q gives the coordinate subspace on Q. Conditional expectation onto this information keeps exactly the Walsh characters whose support is in C+F₂^Q, each with its original coefficient. With only Q it instead keeps F⊆Q.

A nonempty Hamilton Walsh support F is a forest of disjoint paths each with even edge length. If |F|=2j and it has c components, its coefficient in X is ±2^c/(n)_{2j}. This follows by contraction and cancellation under path reversal; single-edge components cancel. In particular its maximum vertex degree is 2 and its total edge count is even.

For a nonzero cut separating shores a≤d=n−a, at most 2a of its edges can lie in F by the degree bound. When a<d the maximum 2a is attained by a single alternating path on 2a+1 vertices. When a=d the support has at most n−2 edges (even, strictly less than n), attained by an alternating path of length n−2. The exact minimum of |F△cut| over nonempty supports is therefore a(d−2) if a<d and a(a−2)+2 if a=d: use the paths above entirely in the cut. Internal forest edges could only increase the distance. The minimum over a is n−3, with the sole minimizing shore size a=1 for n≥6. Indeed for 2≤a<d, a(d−2)−(n−3)=ad−3a−d+3=(a−1)(d−3), strictly positive when d>3; the only nonstar equality a=2,d=3 occurs at n=5. The balanced value minus (2a−3) is (a−2)²+1>0.

Consequently, with b<n−3, no F has F△D⊆Q for nonzero cut D. The oracle projection on each transcript coincides with the raw-Q projection. This argument extends to adaptive queries: for a fixed parity transcript P the adaptive policy is a deterministic query tree (private coins can be conditioned upon). Any branch depends only on the revealed arcs and P; the unobserved arcs are uniform on the resulting affine subspace. All coordinate queries through budget b<n−1 are jointly fair even conditional on P because no nonzero cut has its support in such Q. Thus, for each fixed P, the conditional raw replies have exactly the distribution of the policy obtained by fixing that parity advice, but operating without any parity. With b<n−3 the predictor likewise equals the raw-query predictor node by node. Averaging over P yields no improvement over the best no-parity tree. The converse (ignore P) gives equality.

At b=n−3, n≥6, equality in the cut-distance bound forces a singleton shore and F exactly two star edges (no extra off-cut edge). Hence Q must be the other n−3 star edges, and it reveals their complementary missing wedge. The equality is unique because Q has at least three edges and fixes its hub. The incremental energy is its squared coefficient 4/(n)_2². At n=4 one queried arc belongs to two endpoint stars; each gives a missing wedge. At n=5 the other minimal cut is K_{2,3}; with two edges removed the surviving cut must be a path of length four, since two disjoint wedges need six sites. This happens exactly when removed edges form a matching. Each choice of one endpoint in each removed edge as the two-site shore gives one of four paths (remaining fifth site lies in the larger shore); no two choices yield the same cut. Their coefficient squares are 4/(5)_4² each, totaling 1/900. A two-edge queried wedge is not a matching, so it instead reveals only its own star's missing wedge, energy 4/(5)_2²=1/100. These are orthogonal to each other and the raw bank. Notation: this theorem concerns fixed-bank gains at the threshold, NOT a formula for the adaptive optimum above it.

## Exact controls

All nonempty even-path forest masks and nonzero cut masks were generated on n=4…8 and their symmetric differences counted. There was no smaller distance; the full threshold list and multiplicity of newly read supports are:
[
  {
    "n": 4,
    "forests": 12,
    "cuts": 7,
    "controls": 84,
    "thresholdBanks": 6,
    "hist": {
      "2": 6
    }
  },
  {
    "n": 5,
    "forests": 90,
    "cuts": 15,
    "controls": 1350,
    "thresholdBanks": 45,
    "hist": {
      "1": 30,
      "4": 15
    }
  },
  {
    "n": 6,
    "forests": 510,
    "cuts": 31,
    "controls": 15810,
    "thresholdBanks": 60,
    "hist": {
      "1": 60
    }
  },
  {
    "n": 7,
    "forests": 4515,
    "cuts": 63,
    "controls": 284445,
    "thresholdBanks": 105,
    "hist": {
      "1": 105
    }
  },
  {
    "n": 8,
    "forests": 36288,
    "cuts": 127,
    "controls": 4608576,
    "thresholdBanks": 168,
    "hist": {
      "1": 168
    }
  }
]
In particular 45 two-edge banks on five points consist of 30 wedges and 15 disjoint matchings; the 4.9 million forest/cut controls reproduce all low-order exceptions.

## Connections and scope

The [marked binary matrix halves atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) motivates retaining the named coordinates while projecting. Three archive mechanisms:
- [Guarded delayed activation](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/guard_reconstruction_20261026/CONNECTIONS.md): a physical marked edge can become visible only after enough later contacts; here distance to the Walsh support gives the exact activation time.
- [Masked parity switching distance](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md): minimized cut mismatch, not just cut rank, specifies the surviving signal.
- [Integral trace duality, perpendicular contacts](https://github.com/eliottcassidy2000/math/commit/4ee030eb6cb0c4242770bc7bd41e41b7153c11f1): the fixed mark changes the actual local reconstruction burden.

[Ramanujan's star-code moment blindness](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/ramanujan-tournament-star-code-sharp-Hamilton-moment-blindness.md) prices an independently supplied parity code, whereas here the entire natural degree-parity bank is free but useless for small physical read budgets. The analogy to Gilbreath is a rigorous warning: a complete binary seed can be insensitive to a magnitude-valued observable until enough named contacts have been added. This model does not prove any statement about the actual prime sequence, Chan–Pak exact heights, or an all-order adaptive optimum.
