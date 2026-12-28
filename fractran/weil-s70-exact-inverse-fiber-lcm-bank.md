# FRACTRAN inverse fibers: global maxima and minimal witnesses from an LCM bank

Chronological transfer 490/5415, index 5135, Opus S70 (2026-10-31).
Source: [PRIMEGAME selector automaton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_variant_selector_automaton_metagraph_20261031.md). Use the later correction [priority and exact finite-clock precision, P4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/stability_priority_moduli_20261102/FRACTRAN_PRECISION.md), which gives the exact input-word cells. Here we turn them around to compute inverse fibers without any target-height cutoff. Conway FRACTRAN universality is classical; no claim about the halting problem for ordinary Collatz follows.

## Word image theorem

Fix any ordered list of positive reduced fractions and horizon h of legal steps. For every realizable rule word w of exactly h steps, use the archived input-cone formula

    input x = D_w k, k>=1,
    f does not divide x for all f in F_w,

where D_w is the lcm of the required divisibility guards and F_w the earlier-priority blockers. Write the net multiplier as A_w/B_w reduced. Then B_w divides D_w, and the image cell is exactly

    y_w | y and e does not divide y for all e in E_w,
    y_w = A_w D_w/B_w,
    E_w = { y_w f/gcd(f,D_w) : f in F_w }.

Proof: the endpoint is y_w k and f|D_w k iff f/gcd(f,D_w)|k. Every accepted y has a single preimage in this word, x=B_w y/A_w. Distinct words accepted at the same y give distinct x, since priority execution is deterministic and legal for the full horizon. Consequently the total h-step fiber size is the number of image cells containing y.

For a nonempty subset U of words, all its cells have a common output iff their L=lcm_{w in U}y_w itself belongs to every cell. Indeed if L is not accepted by a cell, one of its forbidden divisors divides L, hence divides every common multiple, so no intersection can exist. Conversely L is the explicit least shared output. Thus the global maximum of the h-step inverse fiber and its *least attaining target* occur in the finite bank of lcms of subsets of {y_w}, and the least target with any specified minimum branching is found by the same bank. Proof of completeness: at any y take U to be all accepting words. The corresponding L divides y, remains accepted by every one of these words, and may be accepted by more. It therefore has at least that branching and L<=y. Empty bank option gives 1.

The complete fiber histogram has a periodic exact read too. It has period dividing lcm of all y_w and all forbidden e. The natural density of the common outputs for U with no impossible blocker is inclusion-exclusion:
    
    sum_{V subset of merged E_U} (-1)^|V| / lcm(L,V).

Here lcm(L,empty)=L. This gives every factorial moment of the inverse-fiber size by summing over ordered or unordered U, then the whole histogram by finite binomial inversion. We make no efficiency claim: the lcm and inclusion-exclusion banks may grow exponentially. The procedure is not a halting test with an unbounded horizon.

## Exact PRIMEGAME results

Conway's slow list:
(17/91,78/85,19/51,23/38,29/33,77/29,95/23,77/19,1/17,11/13,13/11,15/2,1/7,55/1).
Guy's fast list replaces the last three by (15/14,15/2,55/1), keeping the first eleven.

Full positive-integer domain (not merely the orbit from 2):

| h | realizable words each | slow LCM bank | fast LCM bank | maximum fiber, both | least target, both |
|---|---:|---:|---:|---:|---:|
| 1 | 14 | 368 | 368 | 4 | 1309 |
| 2 | 62 | 13059 | 13059 | 11 | 100793 |
| 3 | 185 | 169998 | 169937 | 24 | 7761061 |

At h=1, the four predecessors of 1309=7*11*17 are 7007,493,323,22253 via rules A,F,H,I respectively. Independent literal reverse search from each named target verifies all counts for both versions. The equality of these first three exact maxima is not a theorem of agreement of every fiber or every horizon. The archived phase agreement is a different statement on a specific orbit. At h=4 the word bank has 470 words in each version, and the LCM bank exceeded a 200000-element cap; no h=4 maximum is asserted.

## Reproduction recipe

All arithmetic is integer. Start with an empty word having A=B=D=1,F empty. For each step and each candidate label i compute d_i=B b_i/gcd(A,b_i). Set D'=lcm(D,d_i); F'=F union all d_j for j<i. If any f in F' divides D', discard the word; otherwise append its reduced multiplier A a_i/(B b_i) and guards D',F'. Compute the image cell as above. Starting with a set containing 1, for every y_w add lcm(x,y_w) for every element x of the current set (take a snapshot each time); repeat through the complete word list. For every candidate L count all accepted cells by exact divisibility, and maximize with smallest attaining L as tie-breaker. This is the complete subset-lcm bank, not a test of all targets below an arbitrary cutoff.

As a separate reverse replay at the three named targets, start with [y] and replace each current value by all a_i-divisible branches b_i*y/a_i whose first dividing denominator is exactly i. Iterate h times. All 4,11,24 integers at the respective named depths are distinct.

## Cross-links

- [Divisor-only even reader](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hadamard-a000568-third-normalized-bit-coprime-triples.md): the divisibility ledger is a named physical filter rather than just a scalar.
- [Variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b): exact output collisions expose which input distinction the quotient loses.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): phase agreement is not agreement of the whole inverse graph.
- [Peer 8/7 physical inverse cover](https://github.com/eliottcassidy2000/each-problem/commit/3bf5c5613d4ba158fed5afb505e07263b56ae309): both retain the priority/valuation guard before composing physical predecessors. Ordinary Collatz is affine, not homogeneous; the LCM argument does not transfer without replacing the divisibility cones by actual affine congruence cells.
