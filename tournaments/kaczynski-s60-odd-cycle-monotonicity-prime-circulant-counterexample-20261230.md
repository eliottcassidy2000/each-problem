# S60 transfer: more odd cycles can lower Hamilton count even while disjoint pairs increase

Source [kind-pasteur S60](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The archive conjectures effective overlap coefficient magnitude <1/2 and infers that more odd cycles always increases Hamilton paths. This is false even on prime circulants; higher-order packs are decisive.

Enumerate full multiplier orbits of skew halfsets and count all directed odd cycles C by rooted subset DP (close at the fixed root and multiply by p/k at length k), and Hamilton paths H by the same DP without closure. Largest observed inversion in total odd-cycle count at each p≤19:
[
  {
    "p": 7,
    "orbits": 2,
    "best": null
  },
  {
    "p": 11,
    "orbits": 4,
    "best": {
      "a": {
        "p": 11,
        "x": 0,
        "D": [
          10,
          9,
          8,
          7,
          6
        ],
        "H": 93027,
        "C": 18397,
        "c": [
          0,
          0,
          0,
          55,
          0,
          484,
          0,
          3399,
          0,
          9350,
          0,
          5109
        ]
      },
      "b": {
        "p": 11,
        "x": 1,
        "D": [
          1,
          9,
          8,
          7,
          6
        ],
        "H": 92411,
        "C": 19629,
        "c": [
          0,
          0,
          0,
          55,
          0,
          572,
          0,
          3729,
          0,
          10274,
          0,
          4999
        ]
      }
    }
  },
  {
    "p": 13,
    "orbits": 6,
    "best": {
      "a": {
        "p": 13,
        "x": 0,
        "D": [
          12,
          11,
          10,
          9,
          8,
          7
        ],
        "H": 3711175,
        "C": 606027,
        "c": [
          0,
          0,
          0,
          91,
          0,
          1274,
          0,
          15847,
          0,
          104676,
          0,
          317577,
          0,
          166562
        ]
      },
      "b": {
        "p": 13,
        "x": 5,
        "D": [
          1,
          11,
          3,
          9,
          8,
          7
        ],
        "H": 3703011,
        "C": 645937,
        "c": [
          0,
          0,
          0,
          91,
          0,
          1482,
          0,
          17589,
          0,
          119808,
          0,
          340197,
          0,
          166770
        ]
      }
    }
  },
  {
    "p": 17,
    "orbits": 16,
    "best": {
      "a": {
        "p": 17,
        "x": 0,
        "D": [
          16,
          15,
          14,
          13,
          12,
          11,
          10,
          9
        ],
        "H": 13689269499,
        "C": 1651334601,
        "c": [
          0,
          0,
          0,
          204,
          0,
          5712,
          0,
          157590,
          0,
          3001452,
          0,
          39578108,
          0,
          285439928,
          0,
          867903465,
          0,
          455248142
        ]
      },
      "b": {
        "p": 17,
        "x": 9,
        "D": [
          1,
          15,
          14,
          4,
          12,
          11,
          10,
          9
        ],
        "H": 13560055389,
        "C": 1712334018,
        "c": [
          0,
          0,
          0,
          204,
          0,
          6358,
          0,
          169779,
          0,
          3356548,
          0,
          43371488,
          0,
          309978969,
          0,
          906340482,
          0,
          449110190
        ]
      }
    }
  },
  {
    "p": 19,
    "orbits": 30,
    "best": {
      "a": {
        "p": 19,
        "x": 0,
        "D": [
          18,
          17,
          16,
          15,
          14,
          13,
          12,
          11,
          10
        ],
        "H": 1184212824763,
        "C": 126443605257,
        "c": [
          0,
          0,
          0,
          285,
          0,
          10488,
          0,
          391362,
          0,
          10807884,
          0,
          224515210,
          0,
          2961329208,
          0,
          21901889133,
          0,
          66503305202,
          0,
          34841356485
        ]
      },
      "b": {
        "p": 19,
        "x": 134,
        "D": [
          18,
          2,
          3,
          15,
          14,
          13,
          12,
          8,
          10
        ],
        "H": 1172695746915,
        "C": 130965270477,
        "c": [
          0,
          0,
          0,
          285,
          0,
          11628,
          0,
          424080,
          0,
          12156390,
          0,
          249208902,
          0,
          3280900392,
          0,
          23662379790,
          0,
          69401425077,
          0,
          34358763933
        ]
      }
    }
  }
]

At p=11 compare the interval converse D={10,9,8,7,6} to D'={1,9,8,7,6}. The exact odd-cycle packing polynomials have coefficients
    I_D:  (1,18397,11110,1474)
    I_D': (1,19629,10912,1188).
Thus Δα1=+1232, Δα2=−198, with |Δα2/Δα1|<1/2 as the archive hoped, but Δα3=−286. At fugacity2 the Hamilton difference is 2464−792−2288=−616. So even the claimed two-coordinate bound would not suffice.

At p=13 take interval converse D={12,11,10,9,8,7} and D'={1,11,3,9,8,7}. The polynomials are
    I_D:  (1,606027,436748,87568,3224)
    I_D': (1,645937,439452,77428,2119).
Here BOTH α1 and α2 INCREASE, by 39910 and2704, yet H decreases by8164, due to α3 and α4. This is a stronger obstruction than anti-correlation of pair overlaps. Full named regularity and circulancy hold.

Replay of the packing counts: enumerate cycles with smallest vertex as root to avoid rotations, recording c(S) by vertex support S. Let I_empty(z)=1. For nonempty mask U choose its smallest vertex v, then I_U=I_(U\{v})+z Σ_{S⊂U,v∈S} c(S) I_(U\S). This counts an uncovered root or each possible cycle containing it, exactly once. Evaluate coefficients with integers. The displayed H values also match the independent Hamilton DP. No floating estimates or fitted effective slopes are used.

The phenomenon also propagates to arbitrary larger orders without asserting regularity: ordinal sum with a common tournament R preserves the raw-cycle difference (cycles cannot cross SCC boundaries), and multiplies both Hamilton counts by H(R). Repeating each founder k times in an ordinal sum makes cycle-count difference grow linearly while the ratio of the two Hamilton counts diverges exponentially in the opposite direction. Thus one cannot bound higher packing corrections by a universal pair-only slope.

Three archive lenses: [complementary-pair forcing](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [all-conflict frontier](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a), [mixed-sign quartic Walsh grades](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) each require the actual packing or sign register rather than a monotone scalar proxy. Peer bridge: Shannon's magnitude-to-path contraction preserves actual differentials rather than just dimension counts; likewise the odd-cycle packing polynomial must retain its higher coefficients. No Hamilton extremality or general cubic proof.
