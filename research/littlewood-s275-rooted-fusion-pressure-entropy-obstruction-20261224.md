# Physical rooted-fusion entropy tariff: finite banks with insufficient pressure cannot cover Chan–Pak targets (S275)

Source: [S275 switches and positive products](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/SYNTHESIS.md), [exact one-way carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/switches/PROOF.md), [converse gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/switches/EXPANSION.md). The archive shows pure one-way digits are superincreasing, then creates genuine quadratic interaction by taking converses. We prove a stronger all-word counting obstruction even after allowing arbitrary ordering of both directions, the parity-repair bank and a concrete spacer menu. This uses exact growth bounds, no signed subtraction as physical operation.

## 1. The positive matrix carrier after a sign change

Retain the physical pointed fusion M as in S275. Conjugate by diag(1,1,−1,1). For a nontrivial pointed letter with d,e≤h, its transformed matrix is

    N=[h, u, d*, H−h;
       0, Q, 0, v;
       0, 0, 0, e*;
       0, 0, 0, h],

where u=U−h≥0, v=V−h≥0, d*=h−d≥0, e*=h−e≥0. H≥h because a Hamilton path of a deletion can insert the root somewhere (start if it beats first, end if last beats it, otherwise at a consecutive crossing), and different deletion paths yield distinct extended paths. U,V≥h by the root-only marked path. Thus N is nonnegative in this class. This is a sufficient condition for the bank theorem, not an assertion that every pointed tournament satisfies the d,e bound.

Q≥2h and Q≥2 for nontrivial pointed letters, by the two empty-slot extreme summands in Q. The singleton identity is excluded from the alphabet (arbitrarily many such letters do not change a graph or count).

For any finite alphabet L of such letters, use words with fixed **positive brackets** A at both ends, where A has u,v>0, e.g. the physical A from S275. Allow arbitrary interior words, all of whose letters are literal, and both forward/reverse types anywhere. Fusion is multiplication and H is entry11+entry14, unchanged by the sign gauge. We prove constants c,C>0 depending only on the fixed bank and brackets such that

    c ∏_(i=1)^m Q_i ≤ H(A · w · A) ≤ C ∏_(i=1)^m Q_i.

Lower bound: select the single matrix path from state1 to2 at the first bracket, stay at state2 through every interior letter, leave2→4 at the last. Since all matrix products positive, its contribution u_A v_A ∏ Q_i is a lower bound. For an unbracketed word whose first and last letters all have u,v>0, the same argument gives a constant times product of Q over the WHOLE word (absorb bounded first and last Q).

Upper bound: normalize each letter by Q. All normalized diagonals besides state2 are ≤ρ≤1/2; the state2 diagonal is exactly1; finitely many offdiagonal coefficients are bounded by B≥1. An upper-triangular matrix path has at most three strict transitions. For a fixed increasing list of visited states, sum over dwell durations. If it visits state2, all durations outside2 have a geometric weight ρ^d, while the state2 duration is forced by total length. Thus the sum is bounded by (1−ρ)^(-3) times at most B³. If state2 is omitted, dwell durations can also be summed as unconstrained geometric series (at most three states). Only finitely many lists exist. Brackets multiply by fixed constants. This proves a uniform upper bound, not a factor growing with length. The result permits arbitrary causal quadratic interactions at the level of digits; they are already paid by the product-Q height.

## 2. Exact entropy threshold for every word, necessary for interval coverage

Let the alphabet have d≥2 distinct named letters, assigning cost Q_a to each. Define σ as the unique positive solution

    Σ_(a∈L) Q_a^(-σ) = 1.

Then the number of words with product cost ≤X is Θ(X^σ). Proof: assign each branch of the prefix tree probability Q_a^(-σ). Stop the tree on first exceeding X. Every leaf's cost is in (X,Q_max X], and the leaf probabilities sum to1. Thus leaf count is between X^σ and (Q_max X)^σ. The tree is finite and full d-ary, so its internal nodes number (leaves−1)/(d−1), exactly the number of words of cost≤X (including the empty word, for X≥1). This is a deterministic elementary renewal estimate, with no asymptotic randomness assumption.

By the uniform comparison in Section1 the number of PHYSICAL WORDS with H≤X is Θ(X^σ) (for the bracketed language; unbracketed all-positive-ended bank similarly, ignoring finitely many lengths). The number of distinct realized COUNTS is at most O(X^σ); possible coincidences or graph isomorphisms can only reduce it. Therefore

    Σ_a 1/Q_a < 1    ⇒    σ<1    ⇒    the entire bank has zero count density.

In particular it cannot contain an unbounded consecutive-odd interval from a fixed initial seed, regardless of flexible forward/reverse order, paid positive quadratic gates, gcd repairs, or adaptive selection. This is a new necessary entropy condition for the source's interval-overlap strategy, not a sufficient condition: Σ1/Q≥1 does not prove coverage.

For a homogeneous Q=64 bank, σ=log(d)/log64. **At least64 genuinely distinct named letters are necessary before this counting obstruction can disappear.** This is an exact structural 64 cutoff produced by the root-deletion two-cover transport scale (rather than simply equating it with the size5 tiling number). If different letters happen to have identical carrier matrices, the effective number may be smaller still. For the archived two-letter pure bank σ=1/6, and the count exponent is exactly1/6 by its superincreasing inverse and H≍64^m. With both orientations (four letters), σ=1/3, so the entire quadratic language is O(X^(1/3)) in counts. This upgrades the pure superincreasing gap to an all-order mixed-word obstruction.

## 3. Concrete spacer and parity-bank numbers

Use named letters A,B and their converses (each h5,Q64); N,P and their converses (h9,Q84); and optionally root-source edge, root-sink edge (h1,Q2), rooted C3 (h1,Q4). The signed d,e values of the six-vertex banks are explicitly in S275 and meet the sign requirement. For a root-source edge, (U,V,d,e)=(2,1,0,1); root-sink swaps those; C3 gives (3,3,1,1). All are admissible nonnegative after the sign change, with the fixed positive A brackets. The explicit pressure rows (numerical roots shown only as approximations) are

```json
[
  {
    "name": "pure forward",
    "pressure1": 0.03125,
    "exponent": 0.16666666666666663
  },
  {
    "name": "forward/converse",
    "pressure1": 0.0625,
    "exponent": 0.33333333333333326
  },
  {
    "name": "mixed both banks",
    "pressure1": 0.11011904761904762,
    "exponent": 0.48467615828720945
  },
  {
    "name": "one edge + triangle",
    "pressure1": 0.8601190476190477,
    "exponent": 0.8946496834281574
  },
  {
    "name": "both edges + triangle",
    "pressure1": 1.3601190476190477,
    "exponent": 1.3084451978877176
  }
]
```

Even with arbitrary parity-bank letters, **one** arbitrarily repeated direction of rooted edge plus arbitrary rooted triangles, the pressure at1 is

    4/64+4/84+1/2+1/4 = 289/336 < 1,

so σ≈0.89464968 and zero density remain unavoidable. With both edge directions the pressure exceeds1, so THIS obstruction disappears; it proves neither target coverage nor even that output count growth saturates the pressure. This sharply identifies where the spacer menu might merit an actual overlap proof, rather than prolonging a doomed one-edge repair.

## 4. Exact arithmetic controls

For all words in A,B,converse A,converse B at m≤9, use their signed-gauge parameters (u,d*,H−h,v,e*) = (11,3,4,27,5), (5,5,0,27,5), (27,5,4,11,3), (27,5,0,5,5). Diagonal h=5,Q=64,k=0. Integer fusion by one matrix-row update gives these full exact count sets (ratio is displayed approximately):

```json
[
  {
    "m": 1,
    "words": 4,
    "values": 2,
    "min": "5",
    "max": "9",
    "ratio": 0.5
  },
  {
    "m": 2,
    "words": 16,
    "values": 10,
    "min": "75",
    "max": "819",
    "ratio": 0.625
  },
  {
    "m": 3,
    "words": 64,
    "values": 30,
    "min": "2775",
    "max": "52411",
    "ratio": 0.46875
  },
  {
    "m": 4,
    "words": 256,
    "values": 130,
    "min": "128275",
    "max": "3489619",
    "ratio": 0.5078125
  },
  {
    "m": 5,
    "words": 1024,
    "values": 470,
    "min": "7942975",
    "max": "223997691",
    "ratio": 0.458984375
  },
  {
    "m": 6,
    "words": 4096,
    "values": 1928,
    "min": "495653275",
    "max": "14383326899",
    "ratio": 0.470703125
  },
  {
    "m": 7,
    "words": 16384,
    "values": 7458,
    "min": "31657823975",
    "max": "920769932411",
    "ratio": 0.4552001953125
  },
  {
    "m": 8,
    "words": 65536,
    "values": 30087,
    "min": "2022173826275",
    "max": "58944614692179",
    "ratio": 0.4590911865234375
  },
  {
    "m": 9,
    "words": 262144,
    "values": 119088,
    "min": "129399477840975",
    "max": "3772532026326331",
    "ratio": 0.45428466796875
  }
]
```

At m9 there are119,088 distinct counts among262,144 words, so the interacting language grows substantially, but scale64^m is much faster than word supply4^m. No inference of an exact count-growth exponent1/3 from this finite ratio is made; the theorem gives an upper bound. All values generated by inherited exact physical fusion carrier, not by independent subset path recount of these large boards.

## 5. Retrieval, constraints and next step

* [S275 causal multiplication](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/switches/EXPANSION.md): mixed terms positive, no cubic terms. The normalized path-cost proof explains why this extra nonlinearity does not buy enough digit entropy in the finite bank.
* [S269 guarded Moon CRT](https://github.com/eliottcassidy2000/each-problem/commit/98c832803933b64ffcf2364a775aa7a6dc17e38e): all compatible residues can be hit in sparse families, but residue success never overcomes this absolute counting tariff.
* [S268 invisible chronicle](https://github.com/eliottcassidy2000/each-problem/commit/038b8f425311253956ea48443882d4cbce036620): physical class entropy and observable entropy differ; here scale-normalized word entropy gives even a generous upper bound below unit density.
* [S270 marked-spine census](https://github.com/eliottcassidy2000/each-problem/commit/d8cb30adc1a32710cdb35c1b851b29d7bc28ebf9): marked carrier counts are genuine recurrences but cannot identify scalar support. Root resource Q is the multiplicative scale in this different grammar.
* [Riemann S181 named port floor](https://github.com/eliottcassidy2000/each-problem/commit/7f373d224dcce9601f0cdce23d0d45158cd56ff0), [Fermat S6116 gap barrier](https://github.com/eliottcassidy2000/each-problem/commit/4d067214e0be2a58da36b0712a6cbb642ebb01a1): deterministic cost constraints survive arithmetic modular success. The entropy floor here is a fully enumerated alphabet pressure, not a conjectural endpoint inequality.

A constructive next target is the two-direction edge-spacer language with pressure>1: identify redundant carrier words, actual image dimension, and eventual overlapping integer intervals. Alternatively build a physically renewable menu with at least unit pressure at the growth scale. Neither is claimed here; Chan–Pak remains open.
