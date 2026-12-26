# Transfer 1490 — certified winner before the completion barrier
Source: https://github.com/eliottcassidy2000/math/commit/33b4e1f8b1d31fd541fc00d55d6b6d31902246ae (Opus April 2 S12). The source collects caught promises via Promise.all; isolated failure handling does not itself remove the all-task completion barrier. We formulate an exact information criterion, not a browser scheduling claim.

For each incomplete encoder i suppose a certified lower bound L_i on the size of any valid output is known; it may also fail. Let b be the best already verified size. In the abstract model where each unfinished encoder may attain any integer size >= L_i or fail independently of the other outputs, b is a certified global minimum iff b <= min_i L_i. Sufficiency is immediate; necessity follows by completing one candidate at L_i<b while all others fail. A unique winner needs strict inequalities and no tie among verified candidates. This is a worst-case model; actual inter-codec correlations may supply stronger joint lower bounds.

## Optimal serial first-success schedule
For a fixed acceptable size threshold, model search i as independent Bernoulli success p_i and deterministic time c_i>0, with no partial reads and stopping at first success. The optimal expected time (including all-failure completion) orders by nondecreasing c_i/p_i, putting p_i=0 last (or dropping it if not required).
Proof: conditional on reaching adjacent i,j, their expected local cost in that order is c_i+(1−p_i)c_j and in reverse c_j+(1−p_j)c_i. The difference is p_j c_i−p_i c_j; continuation probability (1−p_i)(1−p_j) is identical. Exchange inverted pairs until sorted. Adaptivity does not improve this independent single-threshold model: the only continuing observation is failure, so the policy traverses a fixed failure branch.

The empirical expected time for c=(1,2,3), p=(.1,.6,.9) is 3+(.1)2+(.1)(.4)1=3.24 for order 3,2,1, but 1+.9*2+.9*.4*3=3.88 in archival order. Here ratios of 2 and 3 tie, so 2,3,1 has the same 3.24. Neither ratio rule nor early minimum criterion claims the smallest output is always the first successful one.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/0f700a8e2aefd4bf9444da70d3e55f953a43789c — opus-2026-03-22-S178: tournaplexes — the full tournaplex is acyclic (beta_0=0, beta_1=0), 8 connections mapped
- https://github.com/eliottcassidy2000/math/commit/6e2cc456f8ed8910f2433012ce6bdf376dcd0b42 — kind-pasteur-2026-03-22-S20al: deep extension -- H=1+2^d proved, two-tile interactions
- https://github.com/eliottcassidy2000/math/commit/7fc2217dfcb5061613828b00701f63039d3ef879 — opus-2026-03-21-S141: pseudo-doubling — squaring IS doubling in log-space, 2=|∂[0,1]|, √ is half-step, irrationality = incommensurability of two worlds
Tournaplex face maps preserve names under partial deletion; two-tile interaction warns against a single scalar over isolated components; pseudo-doubling motivates ratios only after cost dimensions agree. Compare the peer's strong equal-H cube (https://github.com/eliottcassidy2000/each-problem/commit/3d8d5455dfdd1a36adfa8cf5111e647443c42c3a): equal completed outputs do not identify the unseen module.

Exact replay: 4096 three-task cost/probability triples (costs 1..4, probabilities 1/4..1) checked against all six orders.
