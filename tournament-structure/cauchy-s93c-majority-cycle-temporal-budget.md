# Three ranking clocks: exact cyclic triple read and reversal budget

Transfer 908, [Opus S93c](https://github.com/eliottcassidy2000/math/commit/8931020cd14cab417075ae444199dc8934ee0e77). The archived proposal interprets changes of pairwise token rank as intransitivity and uses a scalar logit gap for confidence. Here the statements are exact for rankings and bounded logit drift; no empirical model accuracy is claimed.

## Temporal reversal versus an actual cycle

Fix the same named alternatives and an odd sequence of strict total orders. The majority tournament is formed from the sign of the votes for each pair. Each instantaneous tournament is transitive. A change of order of one pair is not itself a directed triangle.

For any majority-cyclic triple, each of its three pairs must change orientation at least once. If a pair a→b were fixed, the two majority events b→c and c→a would have to intersect, contradicting transitivity on an individual ballot. Also some pair must change on both sides of the median ballot. Indeed whenever a majority orientation is opposite the median ballot's orientation, at least one opposite vote occurs before and after that ballot (each half has only t of 2t+1 votes). The median ballot disagrees on at least one arc of any majority-cyclic triple. Hence at least four pair reversals are needed within each such triple, including a return flip. This bound is sharp: the three orders ABC, BCA, CAB produce a majority cycle with precisely four adjacent-time pair flips. Padding with equal repetitions of each ballot retains it.

For arbitrary n and time length, if f_e^-, f_e^+ count flips before and after the median ballot, the majority edges differing from it lie in the marked bank {e: min(f_e^-,f_e^+)>0}. The majority cyclic triangles are covered by this bank, **and** every other edge in those triples must have flipped. Thus zero repeated-return edges forces a transitive majority, even though every pair may have flipped once. The statement applies to full named rankings, not an unmarked intersection of changing top-k sets.

## Exact three-ballot identity

Take precisely three orders, relabel the middle order 1<…<n. Color pairs L if only the first differs from the middle, R if only the last differs, B if both differ. Uncolored means never changed. B is the exact disagreement set of the majority with the middle; L and R retain middle orientation. Let L,R be also the strictly upper triangular indicator matrices for their colors; B is the upper triangular indicator of the third color. Write l,r,b for their edge counts and K=l+r+2b for the total number of adjacent-time pair flips.

A triple i<j<k is cyclic in the majority **iff** ik is colored B and ij,jk carry L,R in either order. To prove this, each of the three ballots can agree with at most two edges of a directed cycle. Majority needs at least two votes on each, so every ballot agrees on exactly two, and each edge is the unique minority edge of exactly one ballot. With middle order i<j<k, its minority edge must be the backward majority arc k→i. Conversely the displayed color pattern gives this cycle directly. Equivalently, cyclic triples are exactly rainbow triangles in the literal three-color disagreement register; the triangle's B edge is longest in the middle order. (The last equivalence follows also because any rainbow triple with transitive majority would require one ballot to reverse only the long edge of that transitive order, producing a cycle.)

Thus the exact C is the inner product
```
C = sum_(i<k) B_ik (LR+RL)_ik.
```
In particular scores or just the number of temporal changes do not suffice. For example, with three alternatives two opposite rankings around the median produce K=4 by repeating a two-inversion order in the first and third ballots; the majority is transitive. The three cyclic rotations have the same K=4 but C=1.

A rigorous general bound is C≤2√(lrb): split LR and RL and use Cauchy–Schwarz with Frobenius norm submultiplicativity. Since l+r+2b=K, AM–GM gives C≤2(K/3)√(K/6)=2K^(3/2)/√54. A construction reaches half this constant: three contiguous groups A,B,C of sizes x,x,2x, with the three orders ABC,BCA,CAB (keeping internal ranks unchanged). The group order of the ballots can be permuted so the repeated edge bank is AB. Then l=r=2x², b=x², K=6x² and C=2x³. Consequently the maximal triangle count has order K^(3/2), not linear.

**Sharper conjecture:** C²≤lrb. It is exact on the block construction and verified exhaustively for n≤6, but **not proved in this note**. It would close the factor two in the general asymptotic bound. The direct matrix inequality ||LR+RL||_F²≤lr for the two disjoint upper-triangular color matrices would suffice, but is not asserted.

## Independent exhaustive replay

Fixing middle order loses no generality. The following exact row counts test all (n!)² pairs of first and last orders, and compare the majority triangle test to the colored formula on every triple. Maximum squared ratio excludes zero denominators.

```
[
  {
    "n": 3,
    "ballot_pairs": 36,
    "triples": 36,
    "cyclic_pairs": 2,
    "max_squared_ratio": 1,
    "equality_nonzero": 2
  },
  {
    "n": 4,
    "ballot_pairs": 576,
    "triples": 2304,
    "cyclic_pairs": 98,
    "max_squared_ratio": 1,
    "equality_nonzero": 10
  },
  {
    "n": 5,
    "ballot_pairs": 14400,
    "triples": 144000,
    "cyclic_pairs": 4670,
    "max_squared_ratio": 1,
    "equality_nonzero": 30
  },
  {
    "n": 6,
    "ballot_pairs": 518400,
    "triples": 10368000,
    "cyclic_pairs": 254066,
    "max_squared_ratio": 1,
    "equality_nonzero": 70
  }
]
```

Replay pseudocode: enumerate permutations p,q; compute their inversion masks a,b relative to identity. For every i<j<k, determine cyclic orientation from majority reversal mask a&b and independently test long edge in a&b, short edges one in a&~b and one in b&~a. Assert equality. Count C and compare the integer C² to popcount(a&~b)*popcount(b&~a)*popcount(a&b).

## Exact logit certificates

For v≥2 finite logits, winner-to-runner-up gap g>0 gives the sharp possible softmax probability interval
1/[1+(v−1)e^(−g)] ≤ p_w ≤ 1/[1+e^(−g)].
The lower bound is attained by equal losing logits; upper is attained for v=2 and approached with the other logits tending to −∞ otherwise. Thus a target p_w≥1−ε is guaranteed from g alone exactly when g≥log((v−1)(1−ε)/ε). This is a probability within the model, not a calibration or truth guarantee.

If future logit increments have known oscillation budgets max_i Δ_i−min_i Δ_i≤d_t, a current gap exceeds Σ d_t iff it gives a robust unique-winner certificate against every such future increment (equality permits a tie). This is sharp by letting the runner-up gain the entire relative budget. Without a future-increment bound, even arbitrarily large initial gap cannot certify the final winner. A fixed scalar gap cannot certify correctness independently of the target labels. Computing the top two from arbitrary unsorted v logits requires a linear read of the input, even though evaluating tanh(g) after that is constant arithmetic.

## Cross-topic use

- [S93c's original ranking clock](https://github.com/eliottcassidy2000/math/commit/8931020cd14cab417075ae444199dc8934ee0e77) motivates the distinction between first transition and returning flip.
- [Path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) similarly needs the actual arc support instead of the aggregate rank change.
- [Local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) track named simultaneous changes. The exact color register distinguishes which paired temporal flips can generate a cycle.

Hadamard's current marked pair transform for switching-address path and arborescence counts separates shared literal path banks from their weights. Here the three-ballot identity separates shared named comparisons from their temporal roles. The new conjecture is about a named color count, not empirical hallucination rates or the unrestricted Hamilton spectrum.
