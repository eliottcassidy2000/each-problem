# Exit-phase concentration in the bounded-gap argument: atom and area scales

This is a local refinement of [Plasma's displacement proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L3257-L3375). Keep its original independent spacing law (before conditioning), fixed h,g, D=2h+12 and Q=9. Write θ=log₂ Q, P_s=Σ_{i≤s} S_i−sθ, τ=min{s:P_s≥v−D}. The increments of P are bounded above and below by positive constants. For |t₀|=2^(−v), w=t₀ 2^P_τ is the hypothetical exit phase without corrections. Assume the source's ‖dθ‖≥c d^(−κ), κ=4.12, d≥1. This note does not sharpen that irrationality input.

For large v and 0<δ≤1 put B(δ)=sup_{|I|≤δ}Pr(w∈I). Then

    max(δ,v^(−1/2)) ≪ B(δ) ≪ δ+v^(−1/2)+(δ/√v)^(1/(κ+1)).

In particular at the paper's v^(−2) resolution one obtains O(v^(−125/256)). At every resolution ≤v^(−2.06) the largest interval mass is Θ(v^(−1/2)), as is the largest atom. For δ≥v^(−1/(2κ)) it is Θ(δ). The proof does not assert sharpness between these regimes.

## Joint clock lattice

Since log₂|w|=−v+N_s−sθ when τ=s, N_s=Σ_{i≤s} S_i an integer, and |w| lies between fixed positive constants, an exit in I restricts N_s−sθ to an interval of length O(δ). For s in a window of length H≥1 there are

    O(1+Hδ+(H^κ δ)^(1/(κ+1)))

possible (s,N_s) pairs. In coordinates (s,N_s−sθ) these are points of a determinant-one lattice in a rectangle. If not collinear, triangulate their convex hull using all points, including collinear boundary points by subdivision. With k points there are at least k−2 triangles of area ≥1/2, proving the area term. A vertical line gives O(1) points. Otherwise for primitive direction (d,m−dθ), d≥1, there are at most 1+min(H/d,O(δ d^κ)) points. Balancing the two quantities proves the remaining term. This argument counts actual time/height pairs, not independent times and phases.

## Local probability and sharp endpoints

The possible s are comparable to v. By periodicity E P_s=ρs+O(1) and N_s is a translate of a binomial with Θ(v) trials. Write s₀=(v−D)/ρ. A candidate contributes at most

    C v^(−1/2) exp(−c′(s−s₀)²/v).

Indeed N_s must deviate from its mean by at least ρ|s−s₀|−O(1). Split its binomial trials into two comparable halves. At least one half deviates by half that amount; use the exponential tail there and the maximum atom bound on the independent remaining half. Dropping the first-crossing requirement only increases the probability. Apply the rectangle estimate on successive √v-wide windows on either side of s₀ and sum the Gaussian tails. This proves the upper bound without a logarithmic penalty.

By concentration at two deterministic times, τ lies within C√v of s₀ with probability at least 1/2 for sufficiently large C. The fixed overshoot bound leaves O(1) possible integers N_s per such time. Pigeonholing proves the atom lower bound. Covering the compact exit range by O(1/δ) intervals gives the other lower bound.

## Where this applies

At a regular stop in the source the error is ≤2^(−30⌈log₂ v⌉). Thus the cost of each candidate correction sum is O(v^(−1/2)) under the original spacing law. With at most γ log₂ v nonzero corrections the source's count gives O(v^(−1/2+ε(γ))) for the sparse regular stops, ε(γ)→0. No independence of the choices of corrections and the spacings is required: sum over the deterministic list of possible sums. The remaining weighted paths, arithmetic separation and final conditioning on the total are separate issues. This is not a pointwise bound on a fixed Collatz orbit.
