# Transfer 575 — the decimal star is an exact phase code, not a periodic gap tape

Source [S116h3](https://github.com/eliottcassidy2000/math/commit/72d8475ec04efb1bc8c24eea7388b2d9835ac3ff) proposes the repeating (4,3,3) gap pattern in the leading-one positions of powers of two and a 10/3 star approximation. The approximation is real but the exact repetition is false. Here are sharp raw phase-read budgets, including a genuine one-erasure versus one-error distinction.

Let α=log10(2), irrational by unique factorization. Since the leading digit is 1 iff {nα}∈[0,α), its n-th indicator is a rotation coding. The leading-one positions, starting at zero, are exactly n_k=ceil(k/α): the first crossing of each integer k lands in [k,k+α), and each such interval admits exactly one index. Hence the gaps are 3 or 4, with proportion of 4s tending to 1/α−3=log2(10)−3. In fact for k≥0, n_(k+1)−n_k=3+ceil((k+1)β)−ceil(kβ) with β=1/α−3. That is an exact mechanical word, not a fixed three-letter periodic pattern. Direct integer replay of powers 2^0..2^200 finds first deviation from the {0,4,7} mod10 prediction at n=103 (leading one), followed by n=104 (not leading one). The gap from 100 to 103 is 3 rather than 4. The 3/10 star is a rational chart; its drift is 10α−3. No connection to the impossibility of Hamilton count 7 follows from 108/144=3/4.

## Arbitrary initial phase, finite target code
For x on R/Z let b_i(x)=1_[0,α)({x+iα}), i any integer. Target is the entire m-bit word b_0,...,b_(m−1), not the exact real x. Endpoints e_i=−iα mod1. Each bit has interval [e_i,e_(i−1)) in positive circular direction and width α; target boundaries are e_−1,...,e_(m−1), m+1 distinct points. On each internal boundary exactly two adjacent bits exchange 01 and 10; at the two exterior boundaries one bit changes. Every distinct cell gives a different full target word: the nonzero fiber argument below applies; the union of the m consecutive arcs is one arc until it covers the circle, so the zero fiber is at most one arc. At boundaries take right-hand values.

For any finite selection S of physical indices, every nonzero word fiber is a single circular interval (or empty). Indeed one positive arc has length α<1/2, and other positive arcs intersect it in connected intervals. Cutting by a negative constraint cannot remove a strict interior segment from this intersection: such a removed segment would require a full arc of length α contained in an interval of length ≤α. Thus negatives can trim endpoints or erase the interval, not split it. The all-zero fiber is the complement of the union of selected arcs and can have several components.

A selection inside the target must cover every target endpoint, since otherwise two adjacent full words coincide on the selection. Each selected index i covers e_(i−1),e_i. This is an edge cover of a path on m+1 vertices; hence at least ceil((m+1)/2) reads, with both first and last indices mandatory and no consecutive omitted indices. A selected bank with all endpoints covered decodes iff the all-zero fiber has at most one cell. Nonzero fibers are connected by the argument above, and a retained endpoint separates adjacent cells. This proves the exact obstruction beyond a raw dimension count.

For α=log10(2), the minimum physical reads among target indices is

    m=3: 3 reads (one bank);
    m=5: 4 reads (three banks);
    all other m>=1: ceil((m+1)/2) reads.

For odd m other than 3,5 the unique optimal bank is 0,2,...,m−1. For even m=2k all k minimal path edge covers work: take j even positions 0,2,...,2j−2, followed by 2j−1,2j+1,...,2k−1, for j=1..k. Proof for large m: five consecutive step-two arcs cover the circle. Their start points, translated/reflected, have gaps obtained by directly sorting 0,2α,4α−1,6α−1,8α−2 to get 0,4α−1,8α−2,2α,6α−1; maximum gap max(4α−1, 2−6α)<α (since .3010<α<.3011). Odd m>=9 has five such arcs. For even m>=16 one of its two step-two runs has length≥5 (their lengths sum to k+1). Small cases m≤15 are exact endpoint-order checks below. m=3,5 the smallest cover fails because of multiple zero cells; the stated one-extra banks are verified.

## One erasure and one error

Allow reads outside the target, but no repeated physical site. For m>=2 the optimal one-erasure bank is exactly m+2 consecutive reads, indices −1,0,...,m (unique minimum). Necessity: each target boundary must be seen by at least two bits, because just across it one erasure must not erase the sole difference. Only two physical indices i,i+1 can read e_i, by irrationality. Across all target boundaries this forces all m+2 positions. Sufficiency: augmented word length m+2≥4 has at least one positive for every phase, since consecutive phase intervals tile the line before wrapping and (m+2)α>1; equivalently the count is a floor difference. If two augmented words differ in only one coordinate, they share a positive bit, so all their common constraints give one connected interval. The sole mismatch can only be across an endpoint where that single bit changes while every common bit remains fixed. Such an endpoint is exterior to the augmented bank and not a target boundary. They therefore cannot differ on the target. More formally any arc connecting the two phases in the common-constraint interval can cross no target endpoint: both bits flanking each such endpoint are read, so at least one common bit would change. Thus every pair with different targets has distance at least 2, and adjacent interior words attain 2. An erasure is correctable. For one arbitrary wrong bit, **no finite bank of distinct physical time samples anywhere** suffices: choose phases arbitrarily close on opposite sides of a target endpoint, avoiding every other endpoint of the finite bank. They differ on at most two samples, below distance three. This obstruction is local, not an entropy claim or an assertion about sample rereading.

The generalized arbitrary-subset and augmented-erasure arguments are exact for α in the relevant interval (irrational), with no distribution hypothesis. Unlike a numerical angle match, the entire phase read has a sharp finite information bound.

## Replay
The interval .3010<α<.3011 follows by exact integer comparison 10^3010<2^10000<10^3011. For m<=30, endpoint orders at both rational ends of this interval are identical, with no collision because no integer jα crosses an integer for 1<=j<=32. Use a representative α0=3010/10000 and for every successive endpoint pair test its doubled midpoint numerator. The words are constant across the whole interval of α. Minimum edge-cover small cases:
```json
[
  {
    "m": 1,
    "sets": 1,
    "valid": 1,
    "full": 0
  },
  {
    "m": 2,
    "sets": 1,
    "valid": 1,
    "full": 0
  },
  {
    "m": 3,
    "sets": 1,
    "valid": 0,
    "full": 0
  },
  {
    "m": 4,
    "sets": 2,
    "valid": 2,
    "full": 0
  },
  {
    "m": 5,
    "sets": 1,
    "valid": 0,
    "full": 0
  },
  {
    "m": 6,
    "sets": 3,
    "valid": 3,
    "full": 0
  },
  {
    "m": 7,
    "sets": 1,
    "valid": 1,
    "full": 0
  },
  {
    "m": 8,
    "sets": 4,
    "valid": 4,
    "full": 0
  },
  {
    "m": 9,
    "sets": 1,
    "valid": 1,
    "full": 1
  },
  {
    "m": 10,
    "sets": 5,
    "valid": 5,
    "full": 3
  },
  {
    "m": 11,
    "sets": 1,
    "valid": 1,
    "full": 1
  },
  {
    "m": 12,
    "sets": 6,
    "valid": 6,
    "full": 6
  },
  {
    "m": 13,
    "sets": 1,
    "valid": 1,
    "full": 1
  },
  {
    "m": 14,
    "sets": 7,
    "valid": 7,
    "full": 7
  },
  {
    "m": 15,
    "sets": 1,
    "valid": 1,
    "full": 1
  }
]
```
For m=3 the unique bank after adding one bit is the full bank; for m=5 the three banks omit exactly one of 1,2,3. All 29 augmented target lengths m=2..30 have minimum inter-target Hamming distance exactly 2 by exhaustive phase-cell pair checks. The endpoint-based proof covers every larger m.

Three archive lenses: [short shared Collatz address windows](https://github.com/eliottcassidy2000/math/commit/047e0db2449769972dc8ceed91bdc2ad8ffdcce0), [separate Mersenne/Lucas returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [adaptive angular shell returns](https://github.com/eliottcassidy2000/math/commit/1f170351fbcf86044ab4af9d0bf34587ace757de). The peer [matching-register error tariff](https://github.com/eliottcassidy2000/each-problem/commit/e00c7496162d35d0344e6310364d6dd8ce3fad69) has real redundancy from a different carrier; here the local endpoint has exactly two physical incidences, making one-error recovery intrinsically impossible with distinct finite time reads. This is a phase encoding theorem, not a statement about prime distribution, Hardy, Rule30 or actual Collatz convergence.