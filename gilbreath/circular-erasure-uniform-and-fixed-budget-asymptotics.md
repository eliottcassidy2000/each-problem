# Circular pure-erasure guards: joint growth and fixed-erasure coefficients

Use the [exact balanced-arc recurrence](https://github.com/eliottcassidy2000/each-problem/commit/a9e59e73c2c29e8e3de48f4a85589cfc2cf2086f) for r pairs of alternating bands, at most k feedback batches, and D−1 detected erasures with no lies. Write F_k(r,D) for its integer optimum, and c_k(r) for the continuous envelope coefficient (large D with r fixed).

## A uniform rounding bound

For every r,D≥1 and k≥1,
```
D c_k(r) ≤ F_k(r,D) ≤ (D+k−1)c_k(r)+k−1.
```
In particular, for fixed k and **any joint growth** r,D→∞, the cost is asymptotic to D·2^(-(k−1)/k)·r^(1/k). The previous iterated-limit coefficient suffices; no relation between r and D is needed.

For the lower bound use induction: each remaining integer budget is at least the associated continuous budget D−tℓ/r (and the full-circle budget is exact). For the upper bound put R=D+k−1, let x be a minimizing normalized opening for c_k(r), and use t=ceil(Rx). If t exceeds the admissible rD, the one-batch rD bound is already cheaper than the claimed upper bound. For an arc of length ℓ gaps with remaining budget d=D−floor(tℓ/r)>0, its induction allowance d+k−2 is at most R−tℓ/r≤R(1−xℓ/r). The same bound for the full-circle branch follows without a floor. A nonpositive d contributes zero. Thus each tail is bounded by R times its continuous normalized contribution plus k−2. The rounded opening adds at most one, giving the stated inequality. The initial case F_1=rD is exact.

## Exact leading coefficient at fixed D

For fixed positive D and k, set S=D+k−1 and write S=k a+b with 0≤b<k. Then, as r grows,
```
F_k(r,D) ~ k·2^(-(k−1)/k)·(a^(k−b)(a+1)^b)^(1/k)·r^(1/k).
```
In particular, two batches cost asymptotically sqrt(2 floor((D+1)^2/4)) times sqrt(r). With D=1 the coefficient is k·2^(-(k−1)/k), consistent with the [clean finite-feedback capacity](https://github.com/eliottcassidy2000/math/blob/2df877cc8c52765c19bc12b11f4e9ce2ac5c803a/research/ramanujan_circular_guards_exact_clean_feedback_capacity.md).

To prove it, write C_k(D) for the desired coefficient and induct from C_1(D)=D. For k≥2 set β=1/(k−1) and scale the opening as t≈A r^(1/k). The full-circle tail dies for fixed D. Partition surviving arcs by j=1+floor(tℓ/r), where j=1,…,D; the remaining distance is D−j+1. Within one class the longest allowed ℓ is asymptotic to j r/t (use the largest odd integer strictly below j r/t). All points near that endpoint have the same remaining budget: the class width r/t tends to infinity. The contracted circle size parameter is approximately ℓ/2. Monotonicity gives that class's largest tail, so after dividing by r^(1/k) the limiting envelope is
```
A + (2A)^(-β) max_(1≤j≤D) [j^β C_(k−1)(D−j+1)].
```
This comparison is uniform on compact positive A-intervals because the number of j classes is fixed and their endpoints tend to infinity uniformly. Openings with A→∞ are too expensive from t alone. For t/r^(1/k)→0, choose an odd ℓ of order r/[2(t+1)] (bounded above by r−1); its floor charge is zero and q≈ℓ/2 tends to infinity. The induction bound on its tail divided by r^(1/k) grows without bound. This excludes escaping minimizers and proves convergence to the minimum of the displayed envelope.

Minimize in A and normalize the resulting coefficient by Z_k(D)=2^(k−1) C_k(D)^k/k^k. Taking the derivative gives
```
Z_1(D)=D,
Z_k(D)=max_(1≤j≤D) j Z_(k−1)(D−j+1).
```
Thus Z_k(D) is the maximum product of k positive integers of sum D+k−1. Balancing any pair differing by at least two strictly increases the product. The optimal product is a^(k−b)(a+1)^b, proving the formula.

This is an observer theorem for pure marked erasures on a circular guard. It does not extend to wrong replies or to an arithmetic statement about prime gaps.

## Additive error for fixed budget

The fixed-D asymptotic can be strengthened to F_k(r,D)=C_k(D)r^(1/k)+O_(k,D)(1). Use this as the induction statement, trivial at k=1. At a compact positive A-range, the optimal circle-size parameter in budget class j is jr/(2t)+O(1); evaluating its power β≤1 changes the unscaled value by O(1), and there are only D classes. The inducted additive tail errors are uniformly bounded across those classes. Thus the full envelope differs from r^(1/k) times the limiting envelope at A=t/r^(1/k) by O_(k,D)(1), uniformly on that compact range. The earlier confinement argument puts integer and continuous minimizers in this range for all large r. Rounding a minimizing opening to the nearest integer contributes O(1) by local Lipschitz continuity. This proves the stronger error bound.
