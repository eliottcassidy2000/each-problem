# S33 transfer: exact run-entry threshold and the run-fragmentation register

Source [kind-pasteur S33](https://github.com/eliottcassidy2000/math/commit/9c4608d693d4049024e442353b68708a01e4b2c4), tested TGR3 vs TGR2 and PNG. The archived run version adds a flag before each nonzero residual and a flag before each maximal zero run. Its adaptive contexts and zero-update policies differ; the mathematical comparison below freezes nonzero code lengths and uses ordinary uncapped Rice words. It does not claim to reproduce benchmark size from zero frequency alone.

## Exact deterministic run-cost formula

Let Z≥1 be zero symbols, B nonzero symbols, c maximal zero runs with lengths R_1,...,R_c. For fixed Rice parameter k, coding zeros individually costs (k+1)Z. Source run parameter3 uses zigzag of R−1, hence ordinary length 4+floor((R−1)/4); the flag adds 1. Nonzero flags cost B. The finite excess relative to individual coding is exactly

D = B+5c+Σ_i floor((R_i−1)/4)−(k+1)Z.

For fixed Z,B,c, feasible iff 1≤c≤min(Z,B+1), write R_i−1=4q_i+r_i with r_i∈{0,1,2,3}. Then the minimum and maximum of Σq_i are
max(0,ceil((Z−4c)/4)) and floor((Z−c)/4).
Indeed the nonnegative t_i=R_i−1 sum to Z−c; concentrating mass maximizes Σfloor(t_i/4), and spreading remainders up to3 per run gives the minimum. Every intermediate integer is attainable because for a proposed total q the remainder budget Z−c−4q lies in [0,3c] and can be distributed among c positions independently of q. These bounds are attained by placing at least one nonzero between consecutive runs, distributing any remaining nonzeros arbitrarily.

Merging two runs of lengths a,b reduces their coded overhead by exactly 4 or 5, since floor((a+b−1)/4)−floor((a−1)/4)−floor((b−1)/4)∈{0,1}. Thus the global minimum is the single run and the maximum uses the maximal number of runs. The count of zeros alone is not sufficient. At Z=32,B=8,k=0, a single run gives D=−12 bits, whereas eight runs of length4 give D=+16 bits. Same symbols, opposite result. Independent exhaustive binary-word replay through length14 checks all 308 (length,Z,c) groups against the endpoints.

## Sharp IID boundary

Under IID zero probability p∈(0,1), run starts have limiting intensity p(1−p), and conditional run length has survival P(R≥j)=p^(j−1). E floor((R−1)/4)=p^4/(1−p^4). Therefore the additional run and flag cost per zero, excluding fixed nonzero payloads, equals

f(p)=(1−p)/p+5(1−p)+p^4/(1+p+p²+p³).

Indeed the per-zero run intensity is 1−p, and nonzero flags per zero are (1−p)/p. The third term has derivative ≤4p³/(1+p+p²+p³)≤1; thus f is strictly decreasing from +∞ to1/4. Every integer k≥0 has a unique break-even root f(p)=k+1. The exact criterion for improvement is p above that root. Numeric roots for k=0,1,2,3,4 are:
0.8654784095223524, 0.7035222281193765, 0.5642710972818568, 0.4495638865737325, 0.3591061080405836.
This does not require assuming independence for the deterministic law, only for this one-parameter boundary. At the user's epsilon calibration 0.00306086045, the artificial IID p=1−epsilon has mean run length326.7055 and f(p)=.26646445 bits per zero. This is an exact-model numerical echo, not evidence for Hardy's conjecture or actual photo statistics.

## Literal TGR3 escape boundary

The source uses q>24 escape: 25 ones, zero, 16 raw bits. For positive run count R, z=2(R−1). First unrepresentable R=32769 produces z=65536, encoded low16=0, so reader gets R=1. In a 1-row image with width32770, grayscale pixels 0 repeated32769 times then 1, all predictors at the true run boundary are zero. The encoder emits the long escape then the residual1. Decoder places that residual at position1 rather than32769. Buffers here are ample; the bug is length representation, independent of previous S32 capacity issue. Splitting runs into chunks no longer than32768 (each independently flagged) is a format-compatible way to prevent that specific overflow; it does not alone address capacity and malformed-stream validation.

The reported table has nine successful comparisons, but GR3 loses to GR2 on all nine and to PNG on multiple crops. Aggregate 961801 vs PNG1000068 is a 3.82644% byte reduction; it is 28.51808% larger than GR2's 748378.

## Structural links

- [S32 odd dyadic tails](https://github.com/eliottcassidy2000/each-problem/commit/d64bd1af2e481d6efa153fdb023f20f30a8e24b1) obtains the exact geometric parameter threshold; the run-start register here is the independent additional order information.
- [S349 gap-component ladder](https://github.com/eliottcassidy2000/each-problem/commit/a1dc428d2470c8a7b322cf288c8ba99b383c7c0f) keeps components instead of their aggregate; run fragmentation gives an explicit instance with opposite cost signs.
- [S350b keyframe factorization](https://github.com/eliottcassidy2000/each-problem/commit/313cb8545f62c40fda4a50044162a29236d9ab33) shows why a fixed marginal does not encode temporal placement. Likewise any Gilbreath run observer must retain named relative positions to distinguish equal-frequency words; this is not a Gilbreath proof.

Independent review confirmed the IID derivative and roots, the merge cost, the exact same-frequency counterexample, and overflow at R=32769. A finite extremal-cost theorem and a source audit, not a general claim about entropy encoders.
