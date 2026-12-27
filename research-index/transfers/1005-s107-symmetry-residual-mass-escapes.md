# Pass 1005 — the Points of Symmetry lose their residual mass asymptotically

Source [Opus March 21 S107](https://github.com/eliottcassidy2000/math/commit/fa1855dab253bfda4d023b57c84a676033585490), index 741/raw 742. The [full archived output](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/pos_symmetry_s107.out) predicts the nearest nonregular self-complementary score as the dominant order-seven residual. That prediction fails. More strongly, the entire self-complementary score sector contributes a vanishing fraction of the residual as n grows, and the residual mass has an ordinary Gaussian score-energy window, not an exceptional near-regular window.

## Exact finite audit

Uniform labeled tournament law, not uniform ordinary-isotype weighting. For a sorted score c, let w_c = number of tournaments, a_c = sum H, b_c = sum H², and D_c = b_c − a_c²/w_c. The fraction of the total residual attributable to c is D_c / ΣD_c. The exact contribution of the converse score c* = (n−1−c_n,...,n−1−c_1) equals D_c by reversal. This does not imply that a self-complementary score has twice the weight of any particular non-self-complementary one, nor does the existence of a score-preserving permutation imply it is a tournament automorphism.

| n | most contributing sorted score | share | all self-complementary scores' share |
|---:|---|---:|---:|
| 5 | 1,2,2,2,3 | 100% | 100% |
| 6 | 1,2,2,3,3,4 | 69.9626% | 73.8322% |
| 7 | 1,2,3,3,3,4,5 | 24.8423% | 56.7793% |
| 8 | 1,2,3,3,4,4,5,6 | 10.3707% | 30.9305% |

The predicted n=7 score (2,3,3,3,3,3,4) is only 16th by contribution (0.672715%). Its actual w,a,b are 72240,11103120,1707476400. The perfectly regular score already has H in {171,175,189}, with weight 2640 and moments 458640,79747920. Hence neither unique H at regularity nor the minimal nonzero score deviation criterion survives n=7. For the two winning classes n=7 and 8, the squared centered outdegree sums are respectively 10 and 18, not their minima 2 and 2. The archive's c5-only variance identity also needs the packing correction and cross-covariance proved in [pass1003](https://github.com/eliottcassidy2000/each-problem/commit/e8f73d2ad144d566ce231101bcb0d1f5a3b222f6).

Replay: canonicalize every single-vertex augmentation of each previous ordinary isotype by sorting the degree groups and minimizing the upper-triangular bit word over all permutations within tied groups. The multiplicity of the minimum is |Aut(T)|. All isotypes occur since any vertex deletion is an isotype at the previous level. Weight each representative n!/|Aut(T)|. Count H by D(S,j)=Σ_{i→j,i in S−j} D(S−j,i), D({j},j)=1. Exact integer moments were collected at n=2..8, recovering isotype counts 1,2,4,12,56,456,6880 and labeled counts 2^(n(n−1)/2). Fractions below computed by cross multiplication with arbitrary-precision integers. Sum of residual mass includes every ambiguous score, not just symmetric ones.

```json
[
  {
    "n": 5,
    "total": [
      "3840",
      "7"
    ],
    "sym": [
      "1",
      "1"
    ],
    "symPct": 1,
    "top": [
      {
        "score": "1,2,2,2,3",
        "weight": 280,
        "sum": 3480,
        "square": 43800,
        "varianceMass": [
          "153600",
          "280"
        ],
        "share": [
          "1",
          "1"
        ],
        "shareApprox": 0.9999999999999982,
        "S2": 2
      },
      {
        "score": "0,1,2,3,4",
        "weight": 120,
        "sum": 120,
        "square": 120,
        "varianceMass": [
          "0",
          "120"
        ],
        "share": [
          "0",
          "1"
        ],
        "shareApprox": 0,
        "S2": 10
      },
      {
        "score": "1,1,2,3,3",
        "weight": 240,
        "sum": 2160,
        "square": 19440,
        "varianceMass": [
          "0",
          "240"
        ],
        "share": [
          "0",
          "1"
        ],
        "shareApprox": 0,
        "S2": 4
      }
    ],
    "target": null,
    "Nsym": 704,
    "N": 1024,
    "numSym": 5,
    "ambSym": 1
  },
  {
    "n": 6,
    "total": [
      "15108864",
      "77"
    ],
    "sym": [
      "14525",
      "19673"
    ],
    "symPct": 0.7383215574645453,
    "top": [
      {
        "score": "1,2,2,3,3,4",
        "weight": 8640,
        "sum": 247680,
        "square": 7237440,
        "varianceMass": [
          "1186099200",
          "8640"
        ],
        "share": [
          "55055",
          "78692"
        ],
        "shareApprox": 0.6996263915010421,
        "S2": 5.5
      },
      {
        "score": "1,1,3,3,3,4",
        "weight": 1680,
        "sum": 36720,
        "square": 815760,
        "varianceMass": [
          "22118400",
          "1680"
        ],
        "share": [
          "1320",
          "19673"
        ],
        "shareApprox": 0.06709703654755265,
        "S2": 7.5
      },
      {
        "score": "1,2,2,2,4,4",
        "weight": 1680,
        "sum": 36720,
        "square": 815760,
        "varianceMass": [
          "22118400",
          "1680"
        ],
        "share": [
          "1320",
          "19673"
        ],
        "shareApprox": 0.06709703654755265,
        "S2": 7.5
      }
    ],
    "target": null,
    "Nsym": 15680,
    "N": 32768,
    "numSym": 6,
    "ambSym": 3
  },
  {
    "n": 7,
    "total": [
      "63397083599076169784352",
      "447666600984713"
    ],
    "sym": [
      "374962874116402500735",
      "660386287490376768587"
    ],
    "symPct": 0.5677932464972125,
    "top": [
      {
        "score": "1,2,3,3,3,4,5",
        "weight": 223440,
        "sum": 17685360,
        "square": 1434983760,
        "varianceMass": [
          "7860813004800",
          "223440"
        ],
        "share": [
          "164055201192865181760",
          "660386287490376768587"
        ],
        "shareApprox": 0.24842308857791953,
        "S2": 10
      },
      {
        "score": "1,2,2,3,4,4,5",
        "weight": 206640,
        "sum": 13471920,
        "square": 905995440,
        "varianceMass": [
          "5722269235200",
          "206640"
        ],
        "share": [
          "636123321301692180",
          "3253134421134860929"
        ],
        "shareApprox": 0.19554166503816903,
        "S2": 12
      },
      {
        "score": "1,2,3,3,4,4,4",
        "weight": 183120,
        "sum": 17614800,
        "square": 1711820880,
        "varianceMass": [
          "3187460505600",
          "183120"
        ],
        "share": [
          "11595632794093571520",
          "94340898212910966941"
        ],
        "shareApprox": 0.12291204571663336,
        "S2": 8
      }
    ],
    "target": {
      "rank": 16,
      "share": [
        "634645488279723360",
        "94340898212910966941"
      ],
      "approx": 0.006727151217571679
    },
    "Nsym": 938176,
    "N": 2097152,
    "numSym": 15,
    "ambSym": 10
  },
  {
    "n": 8,
    "total": [
      "472064144553140427784844496541534550408778509021390897216",
      "1936288242405109621906183989792079638537660791"
    ],
    "sym": [
      "2281436927473218067255045894972045241663570894839296022",
      "7376002258642819184138195258461477350137164203459232769"
    ],
    "symPct": 0.30930534556167577,
    "top": [
      {
        "score": "1,2,3,3,4,4,5,6",
        "weight": 14515200,
        "sum": 3075125760,
        "square": 676766039040,
        "varianceMass": [
          "366995970057830400",
          "14515200"
        ],
        "share": [
          "764941645043896508295374949418215202711694126945913388",
          "7376002258642819184138195258461477350137164203459232769"
        ],
        "shareApprox": 0.1037068073220256,
        "S2": 18
      },
      {
        "score": "2,2,3,3,4,4,5,5",
        "weight": 22780800,
        "sum": 9342829440,
        "square": 3852633617280,
        "varianceMass": [
          "477613963601510400",
          "22780800"
        ],
        "share": [
          "634304917772111392304895048879143975098417194624879072",
          "7376002258642819184138195258461477350137164203459232769"
        ],
        "shareApprox": 0.08599575969880685,
        "S2": 10
      },
      {
        "score": "1,2,3,4,4,4,5,5",
        "weight": 12230400,
        "sum": 3629203200,
        "square": 1093804588800,
        "varianceMass": [
          "206551775969280000",
          "12230400"
        ],
        "share": [
          "510949886217451914226954250383984206243994463553340800",
          "7376002258642819184138195258461477350137164203459232769"
        ],
        "shareApprox": 0.06927192648548183,
        "S2": 14
      }
    ],
    "target": null,
    "Nsym": 79914240,
    "N": 268435456,
    "numSym": 19,
    "ambSym": 14
  }
]
```

## Theorem: the residual-weighted score measure escapes the exceptional symmetry sector

Let P_n be uniform labeled tournament probability, H its Hamilton path count, μ=E H, and d the full score vector (sorted scores give identical conditional predictor by label invariance). Write

R_n = n^(3/2)(H−E[H|d])/μ,
Q_n(A) = E[1_A R_n²]/E R_n².

Q_n is a probability measure on boards, and its pushforward to score classes is exactly the residual-mass profile above. The following hold:

1. If P_n(A_n)→0, then Q_n(A_n)→0, uniformly over such vanishing-probability sequences.
2. For self-complementary sorted scores SC_n, Q_n(SC_n)→0.
3. The largest single sorted score class carries o(1) of the total residual.
4. Put s_i=2d_i−(n−1). Under Q_n the two score coordinates
   X_n = (Σs_i²−n(n−1))/sqrt(2(n)_3),
   Y_n = Σs_i³/[6 sqrt(n binom(n−1,3))]
   converge jointly to independent standard normals, exactly the same weak limit as under P_n. In particular the residual mass puts its ordinary energy window at the typical score fluctuation scale. For any fixed ε>0, Q_n( |Σ(d_i−(n−1)/2)² /n²−1/4|>ε )→0. Every sector with score energy o(n²) is negligible.

Proof: [pass1002](https://github.com/eliottcassidy2000/each-problem/commit/332bc97fca311c5876c5e813380e7a67c494f514) proves E R_n²→10, and [pass1003](https://github.com/eliottcassidy2000/each-problem/commit/e8f73d2ad144d566ce231101bcb0d1f5a3b222f6) proves in L² that R_n differs by o(1) from the explicit degree-four polynomial
   B_n=−sqrt(2) W4/sqrt((n)_5/2)−2sqrt(2) WF/sqrt((n)_5/2),
where W4 sums named signed four-edge paths, WF the signed four-edge forks with their two-wedge character. The second assertion follows by the projection identity from the upper score predictor and matching lower Gram bound; no assumption about conditional Gaussian distributions inside exceptional fibers is used.

The fourth moments of B_n are bounded, either by the same tree-copy moment count below or degree-four hypercontractivity. Cauchy-Schwarz gives uniformly over events A
   E[1_A R_n²] ≤ 2 (E B_n⁴)^1/2 P_n(A)^1/2 + 2 E(R_n−B_n)².
Since E R_n²→10, claim 1 follows.

The signed two-path sum W2 satisfies Σs_i²=n(n−1)−2W2 exactly, so X_n=−W2/sqrt((n)_3/2). In the cubic expansion the linear terms in Σs_i³ have coefficient 3(n−1)−2 and vanish because Σs_i=0. Thus Σs_i³=6 W3star, where W3star sums over each center and unordered three leaves the product of the three outward edge signs. The number of distinct supports is n binom(n−1,3) and each has variance one. This proves the normalization for Y_n. The center is uniquely determined by its three incident edges.

Joint Gaussianity of the standardized sums W2,W3star,W4,WF follows by the same labeled tree moment argument, now including the odd three-star. For a mixed product of tree copies, group them into physical union components. Every named edge must occur at least twice to survive expectation. For a component with j copies of e_i edges, the number of physical vertices is at most 1+Σe_i/2 while normalization charges Σ(e_i+1)/2. Singleton components have zero expectation; components of at least three copies lose at least n^(-1/2). In a two-copy leading component the edge supports must coincide, hence the motif shapes agree and the character square is one. The surviving disjoint pairings and their label counts are precisely the Wick moments of four independent standard Gaussians. This also bounds every fixed moment. Moment determinacy and Cramér–Wold yield joint convergence.

In particular (X_n,Y_n,R_n) converges jointly to (G2,G3,−sqrt(2)G4−2sqrt(2)GF) with mutually independent Gaussians (choose the sign of G2 to match X_n). For any bounded continuous f on the score-coordinate plane, use the L² approximation and bounded fourth moment of B_n to pass the squared residual weight through this joint limit:
   E[f(X_n,Y_n)R_n²] → 10 E f(G2,G3).
Indeed the L¹ error of the two squares is bounded by ||R_n−B_n||₂||R_n+B_n||₂=o(1), and B_n² is uniformly integrable. Dividing by E R_n² proves claim 4, including energy concentration (tightness of X_n and exact mean/scale). If a score is self-complementary, the multiset of s_i is invariant under negation and Y_n=0. Closed-set Portmanteau for the continuous normal limit gives Q_n(SC_n)≤Q_n(Y_n=0)→0, claim 2. Similarly any score class fixes X_n, and max_x Q_n(X_n=x)→0 by tightness and a finite interval partition of arbitrarily small Gaussian mass, claim 3.

This theorem is an asymptotic population result. A single score or its symmetric complement can have a large conditional variance given that score even while its total residual share vanishes. We do not infer a local CLT on every individual score slice, or a rate for the disappearance of the symmetric sector. The distinction is relevant to the archived phase-transition analogy: typical asymmetric score profiles, not the maximally symmetric rare points, carry almost all the error mass in the limit.

## Three archive lenses and connection

- [Principal line of symmetry](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/07-reflections/principal-line-of-symmetry.md) studies branch direction along an extremal axis. The present measure is different: weight by actual conditional error, not the geometry of a preferred axis.
- [Pure cubic prime trades](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/hadamard-gilbreath-crt-pure-cubic-prime-trades.md) separate a third moment from lower ones. Here the independent three-star charge is a certified detector of exact score reflection, not a prime-gap theorem.
- [A4 full-score adaptive cost frontier](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/lagrange-a4-full-score-adaptive-cost-frontier.md) uses a square-weighted information law. We use the square of the actual prediction error, and asymptotically it leaves the Gaussian score coordinates unchanged.

The [peer's joint tree CLT](https://app.slack.com/archives/C0CR5PHT4LR/p1798368970587179) provides the specific mechanism; adding the odd star separates converse symmetry from regularity. Searches across abstract-structures, numerology, translations and each-problem yielded no new matching score-mass theorem. No conjecture concerning Collatz, Chan–Pak or an extremal regular tournament is resolved by this probability result.
