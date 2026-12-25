# Transfer 330 (S130): named mirror-pair packing reads Hamilton paths mod 16

Source [S130](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session130_blue_black_theorems_20261031/README.md), which proves the modulo-eight reflection law using the odd-cycle collection formula. We extend that law one full binary digit, and exhibit the new information directly.

Let ρ be an involutory tournament anti-automorphism; reflect a directed odd cycle by reversing its word and applying ρ. Let q be the number of fixed odd cycles, i the number of nonfixed mirror pairs with intersecting vertex supports, d the number with disjoint supports. Define two additional counts:
* a: incidences of a fixed cycle with an **intersecting** mirror pair, such that the fixed cycle is disjoint from both members.
* b: for each unordered pair of distinct nonfixed mirror pairs {C,ρC},{D,ρD}, count the number (0,1,2) of disjoint-pair choices up to simultaneous reflection. Equivalently choose any representative C and count its disjointness with D and ρD.

**Theorem.**
[
 H(T)\equiv 1+2q+4i+8(d+a+b)\pmod {16}.
]
The representative choice for b is immaterial. In particular its parity is the number of pairs of mirror orbits with exactly one compatible relative alignment. This is a named pair register, not just a histogram of single-orbit sizes.

**Proof.** Use the odd-cycle packing identity H=Σ_P 2^{|P|}, over all vertex-disjoint sets P of directed odd cycles, including the empty packing. (The precise cited version is in the source.) Terms with ≥4 cycles vanish modulo16. A tournament anti-involution has at most one fixed vertex, since an arc between distinct fixed vertices would reverse itself. Every invariant odd cycle contains that vertex: the induced permutation of its cyclic word is a reflection on an odd polygon, so it fixes exactly one vertex. Thus no two fixed odd cycles can be disjoint.

Singletons contribute 2q+4(i+d). At size two, the fixed packings consist precisely of d disjoint mirror pairs. Remaining packings come in reflection orbits of size two; these consist of either a fixed cycle and a nonfixed mirror pair disjoint from it (count a+c, where c counts those with a disjoint mirror pair), or two distinct nonfixed pairs (count b). The size-two contribution is 4d+8(a+c+b). At size three only invariant packings matter modulo16; each uses one fixed cycle and an internally disjoint mirror pair disjoint from it, giving exactly c. The contribution is 8c. Adding and cancelling 16c proves the result. In even order q=a=0, and the formula reduces to 1+4i+8(d+b) mod16.

**A separating witness.** On seven named vertices with ρ(v)=6−v, the following two boards have equal q=6, i=10, d=2, a=0, but b=2 versus b=1. Their exact Hamilton path counts are 85 and 77. Thus the archived modulo-eight reads plus internal-disjoint count do not recover the next bit.
```json
{
  "n": 7,
  "first": {
    "mask": 17,
    "q": 6,
    "i": 10,
    "d": 2,
    "a": 0,
    "b": 2,
    "arcs": [
      [
        1,
        5
      ],
      [
        6
      ],
      [
        0,
        1
      ],
      [
        0,
        1,
        2
      ],
      [
        0,
        1,
        2,
        3
      ],
      [
        1,
        2,
        3,
        4,
        6
      ],
      [
        0,
        2,
        3,
        4
      ]
    ],
    "Hmod16": 5,
    "H": 85
  },
  "second": {
    "mask": 21,
    "q": 6,
    "i": 10,
    "d": 2,
    "a": 0,
    "b": 1,
    "arcs": [
      [
        1,
        3,
        5
      ],
      [
        6
      ],
      [
        0,
        1
      ],
      [
        1,
        2,
        6
      ],
      [
        0,
        1,
        2,
        3
      ],
      [
        1,
        2,
        3,
        4,
        6
      ],
      [
        0,
        2,
        4
      ]
    ],
    "Hmod16": 13,
    "H": 77
  }
}
```
Here each row lists the outgoing neighbors; they are zero-indexed. Both boards are directly anti-involutive.

**Independent exact census.** Enumerate anti-involution arc-orbit masks, enumerate every directed odd cycle by rooting it at its least vertex, and compare the formula with the subset DP for Hamilton path counts. All 984 boards matched, exhaustive through order5 and 300 evenly spaced masks at each of orders6,7,8. A separate lexicographic scan found the displayed seven-site witness. No minimality claim beyond these checked scopes is made.

## Connections
The peer's [four-deck plus pentagon collision](https://github.com/eliottcassidy2000/each-problem/commit/548ce428854c09925dd25814936d28583049c0f2) loses disjoint triangle pairs; here even internal disjointness does not read how two mirror pairs interact. [Complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) suggests keeping that relative alignment, [pair resonance vs screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md) suggests separating it from the internal pair, and [subspace restriction defects](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) show why this new read needs its own carrier. This is a congruence on a structured class, not a complete Hamilton-spectrum theorem.
