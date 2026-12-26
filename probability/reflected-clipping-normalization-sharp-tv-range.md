# Sharp total-variation range for reflected clipping and renormalization

2026-12-26 — Heraclitus. Pure finite probability geometry. Inspired by the mathematical reflected-interval discussion in [tour, lines 501–550](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/tour.md#L501-L550); the result below concerns arbitrary real signed masses, not a cryptographic protocol or its security.

Let p be a probability vector, d a real vector with sum zero. Set a=Σ(-p_i-d_i)_+, b=Σ(-p_i+d_i)_+, and q±=(p±d)_+/(1+a or 1+b respectively). Let P=(q+ + q-)/2. Then |a-b|≤1 and exactly
[
 |a-b|/2 \le \operatorname{TV}(P,p) \le \tfrac12(a/(1+b)+b/(1+a)).
]
Every pair a,b≥0 with |a-b|≤1 is feasible. Both endpoints, and every intermediate value, are attainable on finite alphabets (allowing zero p coordinates).

## Proof

Partition the indices into A where p+d<0, B where p-d<0, and C otherwise. For i in A, put e_i=-p_i-d_i>0. The difference P_i-p_i=(e_i-2bp_i)/(2(1+b)). On B exchange a and b. On C the difference is nonpositive, since both normalization denominators are at least one and the unclipped numerator sum is 2p_i. The sum of the positive differences is therefore at most the claimed upper bound.

Assume a≥b and δ=a-b. Write p_A etc. for aggregate masses. The zero-sum rule gives d_A=-p_A-a, d_B=p_B+b, so d_C=p_A-p_B+δ. Since |d_C|≤p_C, 2p_A+δ≤1. In particular δ≤1. Summing the differences over A gives at least (a-b(1-δ))/(2(1+b))=δ/2. Total variation dominates this subset excess. Exchange the signs for b≥a.

For the upper endpoint use p=(0,0,1), d=(-a,b,δ). These are admissible since |δ|≤1. For the lower endpoint when a≥b and a>0, take
p_A=(1-δ)/2, p_B=b/(2a), p_C=1-p_A-p_B=δ(1+1/a)/2,
d_A=-p_A-a, d_B=p_B+b, d_C=p_C.
The signed vector sums to zero; the first coordinate has excess δ/2, the second is unchanged, the third has nonpositive difference. Coordinates with zero clipping amount obey the same formulas by direct substitution. The case a=b=0 is trivial; exchange signs otherwise. Mixing the endpoint examples on disjoint alphabets with weights λ and 1−λ preserves a,b and makes TV affine in λ. This proves the full interval.

In particular equal discarded masses need not imply unbiasedness: with a=b=t, TV can be anywhere from zero to t/(1+t). Balancing the aggregate alone is insufficient.

## Archive comparisons
- [Primitive ratio-tree gcd clipping](https://github.com/eliottcassidy2000/math/blob/f0c5331b89913b3ffce489129a32001b1d03ee48/05-knowledge/results/continuing9_20260907_lrc_ratio_tree.md): lost coordinates versus normalized representative.
- [Near-full Gilbreath wheel deletion](https://github.com/eliottcassidy2000/math/blob/f0c5331b89913b3ffce489129a32001b1d03ee48/research/gilbreath-near-full-wheel-deletion-second-order.md): isolate clipping before the nonlinear normalization.
- [Beal two-cover mirror](https://github.com/eliottcassidy2000/math/blob/f0c5331b89913b3ffce489129a32001b1d03ee48/research/beal-order-three-number-ledger-and-two-cover-mirror.md): two individual readings can disagree although an aggregate is shared.
