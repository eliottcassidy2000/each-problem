# Adaptive formal slopes versus the physical first-hit carry

The [moving polynomial exponent bank](https://github.com/eliottcassidy2000/each-problem/commit/9a120c36fa6fcbab42014d95bde841c1ce18b79e) has an even smaller formal maximal bound from the [carry-digit exponential martingale](https://github.com/eliottcassidy2000/each-problem/commit/088c63aa94b239bb5edbb1236a11589d51dabe89). For a single Haar intercept, any deterministic bank of K_H eligible Q-values up to horizon H, either sign, and every x>0,

    Pr_B( max_{sign,Q in bank,j≤H} |g_j(sign,Q,B)| ≥ x )
        ≤ 4 K_H exp(−9x²/(2H)).

This is a union bound, so it also permits selection of the sign or Q after seeing B. On polynomial-sized banks it gives O(sqrt(H log H)) almost surely by dyadic Borel–Cantelli, without needing the fixed-Q variance contraction. If K_H=exp(o(H)), choosing x=o(H) with x²/H much larger than log K_H+log H similarly gives sublinear uniform drift almost surely. For either chart, conditioning on k initial carry digits and then revealing Haar high digits gives the same bound for the displacement *after subtracting* g_k, with H−k instead of H. This follows by restarting the digit-filtration exponential supermartingale at k. Nothing here asserts that the physical intercept has such high digits.

## The full-length Haar entrance test necessarily fails at the first negative hit

Condition on first hitting s=−h in the rounded controller (any probability law over the tapes, conditional on the hit); no earlier s was below −h. The [reachable carry bound used in the reset theorem](https://github.com/eliottcassidy2000/each-problem/commit/1eb34d848f9f5bd476a2b09d26299748aaae2bdc) is

    −2 ≤ B/3^max(s,0) ≤ 5·3^L   on paths whose debt stays ≥−L.

At that first hit L=h and max(s,0)=0. Thus the entrance distribution on B mod 4^h has at most 5·3^h+3 possible residues. Its KL divergence to uniform, even after conditioning on any further nonempty entrance event, is at least

    h log(4/3) − log 8.

This follows from the entropy upper bound by the log of support size. Equivalently the largest likelihood ratio is at least exp(h log(4/3)−log 8). The result obstructs the sufficient o(h) entropy condition for this specific entrance scale, not the physical sublinear-drift assertion. The support count stops yielding a linear obstruction on shorter horizons j below about h log_4 3; proving smoothing in those lower digits or analyzing the actual signed weighting on the thin support remains possible. The reset construction and formal martingale are compatible with this obstruction.

Archive comparisons: [directional CRT leverage](https://github.com/eliottcassidy2000/math/commit/046a0384aa38273d6be89c032268fa8b0cba101e) separates a geometric support envelope from its actual distribution; [primitive reverse ternary lattice](https://github.com/eliottcassidy2000/math/commit/3759a0b75c37a540c56bd7988eb7120ce82ebb60) counts physical image addresses rather than all formal words; [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) illustrates why a formal independent-mode bank can be the wrong distribution on a constrained path. Neither ordinary Collatz nor rounded return rate 3 is settled.
