# Exact two-nonunit breakthrough: every even-exponent Mersenne seed joins the preceding smaller Mersenne seed
2026-12-28 · follows the [one-nonunit optimality result](https://github.com/eliottcassidy2000/each-problem/commit/68624184c6019179b82ed8b0391e5d33c0de874a)

**Theorem.** For every even integer e≥2, let M_e=2^e−1, J=v_2(3^e−1)=2+v_2(e), P_e=(3^e−1)/2^J. The positive integer shortcut Collatz trajectories of M_e and M_(e−1) meet at P_e. In accelerated odd inverse notation from P_e, the exact smaller seed is M_(e−1), by the word
(J−1,2,1,...,1)
with e−2 trailing ones. The original M_e uses the word (J+1,1,...,1) with e−1 trailing ones. For e=2^j, j≥5, this solves the specified smaller-original-seed endpoint join problem and is optimal in **number of nonunit inverse counts** by the previous one-nonunit exclusion.

## Literal proof
Since e even, 3^(e−1)≡3 mod4. The first inverse from odd P_e at count J−1 gives
x_1=(2^(J−1)P_e−1)/3=(3^(e−1)−1)/2,
a positive odd integer. Its inverse at count 2 is
x_2=(4x_1−1)/3=2·3^(e−2)−1,
also a positive odd integer. Taking e−2 inverse ones thereafter multiplies shifted values by 2/3, giving x_(r+2)+1=2^(r+1)3^(e−2−r) for r=0,...,e−2. All these inverse states are literal positive odd integers. The terminal state is 2^(e−1)−1. Every inverse halving count is exact because odd targets require the specified power of two to divide 3x+1 exactly. Thus the two seeds share P_e.

In particular the union of the two basins is the same on positive integers: one of M_e,M_(e−1) reaches 1 iff the other does. An even-exponent Mersenne number greater than 1 cannot be the least positive Collatz counterexample. This does not prove convergence of either seed in isolation or ordinary Collatz in general.

## The carry cancellation explanation
In the inverse map on negative rational constant terms, let w be the magnitude of the constant, initially 2^(−J) (the constant term of P_e as affine function of 3^e). Each inverse count b sends w to (2^b w+1)/3. The successful new pair is 2^(−J) → 1/2 → 1 under counts J−1 and 2. Reaching w=1 means the shifted carry is zero, allowing a long all-one repayment without spending a large valuation.

There are exactly two ways to first reach this constant magnitude 1 from 2^(−J) with positive intermediate states (up to appending count-one loops at 1). Reverse the constant maps, starting at 1, so w→(3w−1)/2^b. Count one stays at 1. The first departure from 1 gives 2^(1−b) with b≥2, at most 1/2. If another step remains positive, that value has to be 1/2, so b=2; the next value is 2^(−(b'+1))≤1/4, and any further reverse step would be negative. Hence reaching 2^(−J) occurs either directly using b=J+1 or by b=2 then b'=J−1. On reversing these words one obtains exactly the two inverse compilers above. This is a complete classification of *zero constant-term* compilers, not a lower bound for all nonzero-carry two-exception words.

## Consequence for the Fermat-rung program
For e=2^j, the prefix family can be certified by an explicit smaller odd seed without waiting for the aperiodic cooled tape to descend. The first count of the successful compiler is two units smaller than the original (J−1 versus J+1); the additional count 2 compensates just one unit, and the seed height is halved in shifted coordinates. The total odd-step count remains e, and excess E−g decreases from J to J−1, exactly fitting Euler's shorter/equal-time budget. This result resolves the endpoint merger target posed for the Fermat/Mersenne family, while leaving the new smaller Mersenne seed's own convergence open.

The proof uses only elementary arithmetic and the previous all-order one-nonunit lower bound for minimality in count. No external theorem beyond the elementary valuation formula is needed for the merger itself.
