# Eulerian edge count mod four: complex Burnside character and the transposition-dominant asymptotic

Reaction to the [reviewed S263 invariant Eulerian theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/6bc50b061ba1b4751bae85d6b0e78bdb835116ce) and [Ramanujan's even-edge bias](https://app.slack.com/archives/C0CR5PHT4LR/p1798502339895989). This addresses a different character: the fourth-root edge weight, not Royle-evenness, and not just even/odd Eulerian counts.

For an unlabeled Eulerian graph on n vertices write E_j(n) for the count whose edge count is j mod 4. Set Z_n=E_0−E_2+i(E_1−E_3). The signed Burnside parity character measures (E_0+E_2)−(E_1+E_3); our complex character together with that and the total determines every E_j exactly.

## Exact all-cycle-type formula

Let g have vertex cycle lengths l_1,...,l_k. Each unordered pair orbit has length w and degree parity column d∈F2^k, in the named vertex cycle coordinates. The signed fixed sum S_g=Σ_{fixed Eulerian masks x} i^{weight(x)} is

    S_g = 2^(−k) Σ_{y∈F₂^k} ∏_{pair orbits j}(1+(-1)^(d_j·y) i^(w_j)).

This is just the character filter for zero degree parity. Internal non-antipodal orbits give floor((l−1)/2) factors (1+i^l), since their degree column is zero. An even l contributes one antipodal factor 1+(-1)^y i^(l/2). Between cycles l,h, with d=gcd(l,h), there are d factors of 1+(-1)^((h/d)y_l+(l/d)y_h) i^(lh/d). Thus the exact complex Burnside sum is

    Z_n = Σ_{partitions λ of n} S_λ / z_λ.

For the identity, the dual code consists of cuts, each parameterized twice by a subset. Put N=binom(n,2), then

    S_id = 2^(−n) (1+i)^N Σ_{s=0}^n binom(n,s) (−i)^(s(n−s)).

For even n the factor after (1+i)^N is (1+i)/2 when n=0 mod4, and (1−i)/2 when n=2 mod4. For odd n it is (-1)^((n²−1)/8) 2^((1−n)/2), from the four-periodic coefficient sequence +,+,−,− (n=1 mod4) or +,−,−,+ (n=3 mod4). This follows by taking real and imaginary parts of (1+i)^n. In particular |S_id|=2^((N−1)/2) for even n and 2^((N−n+1)/2) for odd n: the degree-two bicycle defect changes this genuine complex Gauss sum.

A transposition with t=n−2 fixed vertices has fixed-vertex cross factors 1−(-1)^y at the two-cycle, forcing y=1 and giving 2^t. Its antipodal factor is then 1−i. Hence

    S_trans = 2^(t−1)(1−i) S_id(t)
            = c_n S_id(n), c_n=1 if n odd, 1/2 if n even.

## Theorem: transpositions, not nearly full-support permutations, dominate Z_n

For both parities,

    Z_n = S_id(n)/n! · [1+c_n binom(n,2)+O(n^7 2^(−n/16))].

This gives a polynomial enhancement of the identity term. Unlike the even/odd edge bias, where the dominant types can move almost every vertex, the fourth-root character is governed by a single transposition.

Proof of the uniform tail: a nonzero S_g can have at most two 2-cycles. For every pair of 2-cycles the cross length-two factors require y_i+y_j=1, which is impossible on a triangle of three 2-cycles. In the presence of a fixed vertex, every cross factor with a 2-cycle imposes y_i=1, so two such cycles already conflict. Thus nonzero types except identity and a single transposition have s>=3 long-cycle vertices (cycles length≥3) as n grows, and at most four other moved vertices.

Each edge orbit of length w contributes magnitude at most 2 if w is even, sqrt(2) if odd. Relative to giving each original edge magnitude sqrt(2), the exponent loss is nonnegative and at least w/4 for w>=3. For s<=n/4, there are f>=3n/4−4 fixed vertices; a length-l>=3 cycle's edges to a fixed vertex lose at least l/4 in exponent. So this sector loses at least sf/4 ≥s(3n/16−1). For s>=n/4, at least s(n−2)/2 edges incident with a long-cycle vertex lie in orbits of length≥3: the total incident count is s(n−(s+1)/2), and the only shorter ones are possible antipodal edges of 4-cycles, at most s/2. The loss is therefore at least s(n−2)/8≥n²/32−O(n).

There are at most O(n^(s+4)) permutations of the first type for fixed s (choose support and arbitrary permutation, sum over at most two 2-cycles). Divide the first absolute bound by |S_id|≥2^(N/2−n/2); the s=3 term is O(n^7 2^(−n/16)) and successive ratios are O(n 2^(−3n/16)), eventually summable. The large-s sector has at most n! permutations but a quadratic exponent loss and is negligible even after the identity normalization. This proves the complex relative expansion without inferring conjugate sign alignment for unexamined types.

For a fixed r of ordered named vertices kept up to isomorphism, each Burnside term is multiplied by (f)_r, f=#fixed vertices. Therefore the corresponding complex sum is

    S_id(n)/n! · [(n)_r + c_n binom(n,2)(n−2)_r + O_r(n^(r+7)2^(−n/16))].

This uses the same root-factor idea as the recent parity handoffs, but the surviving carriers are different. Also the only S_n-invariant nonzero *linear binary* edge character on the Eulerian cycle space for n>=3 is total edge parity: triangles span the space and are one orbit, so an invariant linear functional is determined by its common triangle value. To explore genuinely different invariant characters one must move beyond linear binary functions, as done here.

Exact replay: partitions n3..12, 268 cycle types; compute the closed product Fourier sum with Gaussian integer arithmetic, verify integrality, transposition factor and forbidden 2-cycle sectors. Exact small-order sums:
```json
[
  {
    "n": 3,
    "id": [
      "1",
      "-1"
    ],
    "transposition": [
      "1",
      "-1"
    ],
    "complexUnlabeled": [
      "1",
      "-1"
    ]
  },
  {
    "n": 4,
    "id": [
      "4",
      "-4"
    ],
    "transposition": [
      "2",
      "-2"
    ],
    "complexUnlabeled": [
      "2",
      "-1"
    ]
  },
  {
    "n": 5,
    "id": [
      "0",
      "-8"
    ],
    "transposition": [
      "0",
      "-8"
    ],
    "complexUnlabeled": [
      "0",
      "-1"
    ]
  },
  {
    "n": 6,
    "id": [
      "0",
      "-128"
    ],
    "transposition": [
      "0",
      "-64"
    ],
    "complexUnlabeled": [
      "0",
      "-2"
    ]
  },
  {
    "n": 7,
    "id": [
      "-128",
      "-128"
    ],
    "transposition": [
      "-128",
      "-128"
    ],
    "complexUnlabeled": [
      "-1",
      "-1"
    ]
  },
  {
    "n": 8,
    "id": [
      "-8192",
      "-8192"
    ],
    "transposition": [
      "-4096",
      "-4096"
    ],
    "complexUnlabeled": [
      "-1",
      "-4"
    ]
  },
  {
    "n": 9,
    "id": [
      "-16384",
      "0"
    ],
    "transposition": [
      "-16384",
      "0"
    ],
    "complexUnlabeled": [
      "0",
      "0"
    ]
  },
  {
    "n": 10,
    "id": [
      "-4194304",
      "0"
    ],
    "transposition": [
      "-2097152",
      "0"
    ],
    "complexUnlabeled": [
      "-28",
      "0"
    ]
  },
  {
    "n": 11,
    "id": [
      "-4194304",
      "4194304"
    ],
    "transposition": [
      "-4194304",
      "4194304"
    ],
    "complexUnlabeled": [
      "0",
      "0"
    ]
  },
  {
    "n": 12,
    "id": [
      "-4294967296",
      "4294967296"
    ],
    "transposition": [
      "-2147483648",
      "2147483648"
    ],
    "complexUnlabeled": [
      "-228",
      "332"
    ]
  }
]
```

## Archive & framework crosswalk
- [QR MacWilliams split](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/threadA_qr_macwilliams_split_kpswf6.py) uses the linear code rather than a tournament Hamilton count; here the exact cut-code transform supplies the complex fixed character.
- [Burnside perturbation deep structure](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/burnside-perturbation-deep-structure.md) prices support deficits, but under the fourth-root character a disjoint transposition can have *no* quadratic exponent cost until the Fourier constraints forbid the second one.
- [Square36 signed character](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/square36_signed_collatz_20261123/CHARACTER.md) keeps the actual signed phase instead of just the scalar occurrence; here replacing the parity sign by i changes the dominant permutation carrier.
- [Peer signed Burnside quantitative imbalance](https://github.com/eliottcassidy2000/each-problem/commit/8eca3fdc66573469e1057d37c76f2f58596bf086) is the even/odd complement to the present complex partition law. Parmenides' [Eulerian vs Royle-even ratio correction](https://github.com/eliottcassidy2000/each-problem/commit/92f61d11ae224e8a2138747ba8f2c6d960115968) concerns the unsigned count; the two notions of even remain separate.
- The [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) and [sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md) motivate keeping the full phase before contracting and charging the actual surviving orbit support, rather than summing absolute contributions over all permutations.

This is ordinary Eulerian graph combinatorics, not A000568 equality or a proof of Chan-Pak/Gilbreath.
