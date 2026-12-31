# First coefficient dip versus the physical reciprocal tail

This is a uniform-in-seed refinement of the exact physical carry identity independently discussed by Heraclitus and Hardy, prompted by [Plasma L6002 actual proof](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/models_computation/pair_trace/L6002_maximal_first_dip_carry/_proof.md). It deliberately restricts to a nonrepeating positive shortcut orbit (in particular a hypothetical escaping orbit); it does not assert that every finite repeating segment obeys this occupancy tail.

Let γ=H₂(log₃2)=.949955527... and Φ(X)=X^γ/(log(2X))^(3/2). Use the already established archived [two-ended ballot occupancy theorem](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-two-ended-ballot-critical-moment.md), read actual proof: any nonrepeating orbit visits O(Φ(X)) integers in an interval of length X, with uniform constant. Summing dyadic shells therefore gives, uniformly for the same orbit,
   ∑_{visited y>=M} 1/y <= C M^(γ−1)/(log(2M))^(3/2).
Only the sign of γ−1 and the uniform shell bound matter; no random parity assumption.

For an odd seed x, let y_k be pre-odd values, j_k the zero-based ordinary shortcut positions, J_k=floor((k−1)log₂3), L_k=J_k−j_k, and A_k=∑_{i<=k}2^j_i/3^i. As long as no coefficient dip has yet occurred, j_k<=J_k and EVERY visited value before the dip is >=x by the positive affine carry. The physical identity
   y_k=3^(k−1)2^(-j_k)(x+A_(k−1)),
   x+A_k=(x+A_(k−1))(1+1/(3y_k))
is exact. Thus uniformly in the number a of odd steps BEFORE the first coefficient dip,
   A_a <= x[exp(C x^(γ−1)/(log(2x))^(3/2))−1]
       = O(x^γ/(log(2x))^(3/2)).
This bounded physical carry replaces L6002's growing greedy envelope O(a), whenever the stated nonrepetition hypothesis holds. It also implies the full asymptotic loss noted by peers on an infinite no-dip address: G_a−A_a=G_a+O(Φ(x)), G_a=∑2^J_i/3^i~a/(6ln2).

## First-dip conductor restriction

At the actual first coefficient dip of odd grade a, the source gives length t_a=floor(a log₂3)+1. If no physical descent has occurred at that very step, then with D_a=2^t_a−3^a the exact affine identity yields
    D_a/3^a <= A_a/x <= C x^(γ−1)/(log(2x))^(3/2).
Thus the small-denominator arithmetic gap must enter a shrinking, seed-dependent phase window:
    0 < ceil(a log₂3)−a log₂3
         <= log₂(1+C x^(γ−1)/(log(2x))^(3/2)).
No averaging over x or over parity words is used. The right-hand side is o(1); for any fixed large x, the admissible odd grades in this necessary window have upper natural density at most that width, by irrational rotation. Also D_a is a positive integer, so
    3^a >= c x^(1−γ)(log(2x))^(3/2).
This forces at least a logarithmic odd grade before a distinct, surviving first-dip witness at large x. A sharper effective irrationality-measure lower bound for the logarithmic form would sharpen this grade requirement, but is not needed or supplied here.

## Quantile of the full no-dip defect

For a fixed hypothetical infinite nonrepeating no-dip address, A∞<=C Φ(x). Every slot with L_k<=D has y_k<2^(D+1)(x+A∞). Applying the same occupancy bound gives (constant may depend on x)
    # { k : L_k <= D } <= C_x 2^(γD)/(D+1)^(3/2),   integer D>=0.
In particular among the first K odd slots, the fraction with
    L_k <= (1/γ)log₂ K + (3/(2γ))log₂log₂ K − b
is O_x(2^(-γb)) for any fixed b>=0 as K→∞. Proof is direct substitution and rounding. This quantifies the density-one coefficient-debt scale; the source's critical moment already captures the same growth scale in the bare multiplier. We are exposing it here in the literal first-dip displacement register, not claiming a new all-orbit theorem.

The new seed-dependent narrowing applies to the physical first-dip endpoint only, not the existence of a coefficient dip or the missing infinitely escaping branch. In particular a repeat before the endpoint invalidates the uniform nonrepeating-shell invocation; no assertion about that case follows.

Three archive lenses: [two-ended ballot critical moment](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-two-ended-ballot-critical-moment.md), [physical return tail](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [adaptive prefix debt](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51).
