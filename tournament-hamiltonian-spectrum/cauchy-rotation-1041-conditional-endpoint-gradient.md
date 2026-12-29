# Transfer 1041: exact conditional arc-gradient from a named endpoint bank

Historical source [KPS S20aq](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) asks whether the local supporters/opponents context determines the Hamilton count change upon flipping an arc. It does not determine the individual change, but it determines the exact conditional mean under independent fair orientations, even when all named endpoint incidences are known.

Let e=a→b, reveal this orientation and every orientation incident to a or b. Put s=#(a→w→b), o=#(b→w→a), and Δ=H(T^e)−H(T). Then for n≥3,
E[Δ | full endpoint bank] = 2(n−2)! 2^(−(n−3)) (s−o).
Equivalently E[Δ/(E H) | bank] = 8(s−o)/(n(n−1)).
For n=3,4 this is exact boardwise; n=5 is the first failure, including opposite signs on the same named bank.

## Proof by counting completions

A Hamilton word changes status only if it uses the consecutive pair a,b or b,a. For the old order a,b write α=# outside sites beating a, β=# outside sites beaten by b. Let K=(n−3)!2^(−(n−3)). Words with pair at beginning or end have expectation K(α+β): in each case one named outer neighbor is chosen, and the remaining n−3 arcs are independent fair orientations. For the pair strictly interior, its two outside contacts must be distinct, giving αβ−o choices; each choice has (n−3)! completions and n−4 independent outside arcs, giving 2K(αβ−o). This last count is zero at n=3 because no two distinct outside sites exist. The new pair b,a gives α'=common-in+s and β'=common-out+s, whereas α=common-in+o and β=common-out+o. The difference of the two expected counts is K[(2(s−o))+2(s−o)(n−2)−2(s−o)], proving the formula.

## Exact variance share of the local gradient

Put X=H/EH and recall the [even-path forest Walsh energy](https://github.com/eliottcassidy2000/each-problem/commit/419f6a3499dd0391e6d9aab3af6062b558fdb46a)
W_{j,c}=2^c binom(j−1,c−1)(n)_{2j+c}/[c!(n)_{2j}²], for forests with 2j edges and c components. Write W_j=Σ_c W_{j,c} and M=binom(n,2). The variance of normalized Δ, with the orientation a→b fixed, is exactly 4Σ_j(2j/M)W_j: a flip multiplies the coefficients containing e by −2, and permutation symmetry makes the fraction containing a fixed edge 2j/M. After fixing e, the remaining Walsh supports are distinct and nonempty (all original nonempty degrees even, no singleton), so Parseval applies unchanged.

Conditioning on all endpoint incidences keeps just the wedge terms containing e. Any even path forest containing e can have at most three edges incident to a,b because each has degree≤2. A nonempty other component supported exclusively on these two stars cannot be disjoint from the component containing e, and the length-three possibility cancels. Thus the kept energy is exactly 8W_1/M. The quotient
Var(E[Δ|bank])/Var(Δ)= W_1/(Σ_j jW_j) = 1−2/n+O(n^−2)
follows from W_1~2/n, W_2~2/n², and the exponentially summable degree-tail bound from transfer 1029. In particular the local score difference is an asymptotically excellent *mean-square* gradient predictor, even though exact signed ascent is not locally decidable. The predictor's variance is the same using only s−o; enriching to the full named stars improves no mean-square error under this fair ensemble.

## Minimal signed counterexamples and exact controls

Masks use lexicographic ordered pairs i<j, bit 1 means i→j. Fix e=(0,1) in its forward direction. At n=5 masks 771 and 899 have identical named endpoint bank (mask 3 after masking all nonincident bits), but Δ=2 and 4 respectively. More sharply, masks 789 and 917 have the same bank (21), but Δ=+2 and −2. Thus one cannot choose the direction of a positive local climb from these complete endpoint incidences. Exact variance-share at n5=9/10, n6=6/7. Exhaustive tests fixed e forward and independently evaluated H before and after every flip; grouped by every possible endpoint bank and checked the exact mean formula:
[
  {
    "n": 3,
    "groups": 4,
    "share": 1,
    "minAmbig": null,
    "minSign": null
  },
  {
    "n": 4,
    "groups": 16,
    "share": 1,
    "minAmbig": null,
    "minSign": null
  },
  {
    "n": 5,
    "groups": 64,
    "share": 0.9,
    "minAmbig": {
      "mask": 3,
      "values": [
        [
          2,
          771
        ],
        [
          4,
          899
        ]
      ]
    },
    "minSign": {
      "mask": 21,
      "values": [
        [
          0,
          533
        ],
        [
          2,
          789
        ],
        [
          -2,
          917
        ]
      ]
    }
  },
  {
    "n": 6,
    "groups": 256,
    "share": 0.8571428571428571,
    "minAmbig": {
      "mask": 3,
      "values": [
        [
          2,
          30723
        ],
        [
          4,
          31747
        ],
        [
          6,
          31235
        ],
        [
          8,
          32259
        ],
        [
          10,
          23555
        ],
        [
          12,
          24067
        ]
      ]
    },
    "minSign": {
      "mask": 37,
      "values": [
        [
          0,
          30245
        ],
        [
          2,
          28709
        ],
        [
          4,
          31781
        ],
        [
          -2,
          31269
        ],
        [
          -4,
          32293
        ],
        [
          -6,
          24101
        ],
        [
          6,
          29733
        ]
      ]
    }
  }
]

## Connections and scope

The [local edits versus reads atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/local-update-global-read) was the relevant distinction. Three older mechanisms:
- [Electrical Hodge potentials and Kirchhoff currents](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/electric_metagraph_20261021_hodge_kirchhoff_determination_consecutive_ports.md): actual edge currents depend on retained contacts; a local mean does not fix a joint flux.
- [Masked triangle parity and wedge transfer](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md): the first supported sign correction is a wedge, but higher interactions remain.
- [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): a mean drift is not a certified first escape.

This complements [Ramanujan's signed sparse-query optimum](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/ramanujan-hamilton-three-read-adaptive-optimum-and-all-sparse-star-improvement.md) and the earlier actual Morse traps, rather than replacing them. It gives an exact conditional expectation and a variance share for the random uniform model, not a pointwise positive gradient, a Chan–Pak height theorem, or a proof about any actual consecutive-prime tape.
