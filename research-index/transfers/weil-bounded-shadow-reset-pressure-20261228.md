# Full B=2 shadow: a joint pressure curve for physical-bit dimension and growth

This extends the [peer's exact boundary reset grammar](https://github.com/eliottcassidy2000/math/commit/471759588fe183002a583dccd866aa6f69e3e0f4), which incorporates the partial j=3 branch absent from [transfer 291](https://github.com/eliottcassidy2000/each-problem/commit/66b4944a6cf5455a72c35f03940054543c18816d). Use its prefix-free full reset words: for boundary gaps j_0,j_1,…, prefix j_0…j_{n−1} then a final j>j_n, with A_n=Σ_{i<n}(j_i+2). A reset word has m=n+1 return gaps and cost A=A_n+j+2 in binary halving bits. It contains A−m odd steps. Any itinerary with infinitely many resets concatenates these words uniquely; boundary-only exceptions are not relevant to the lower-bound construction.

Define pressure P(s,t)=Σ_reset 2^(tm−sA). Summing over the final gap gives the exact series

 P(s,t)= [Σ_{n≥1} 2^(tn−s A_n)]/(2^s−1).

At t=0, P(s,0)=1 is precisely the peer's dimension equation. For t∈[0,a], a=log₂3, let s(t) solve P(s,t)=1. The solution exists uniquely by monotonicity, with s(t)≥s(0)>0.39, and A_n≥5n so the series and derivatives converge uniformly in a neighborhood (5s(t)>t). Put p_w=2^(tm−s(t)A). Then these are exact probabilities, and θ(t)=E_p m/E_p A=s'(t). Differentiation again gives s''(t)=(ln2) E_p[(m−θA)^2]/E_p A>0, since the one-gap reset words with different j cannot have the same m/A. Thus this pressure is strictly convex, not a second unrelated dimension.

**Dimension statement.** Among infinite reset concatenations with limiting ratio total gap returns / total binary cost θ(t), the 2-adic address Hausdorff dimension is s(t)−t θ(t). For upper bound, take cylinders ending after l resets with ratio within ε of θ: the cylinder diameter is 2^(−ΣA), and its Gibbs mass is 2^(tΣm−sΣA). The total (s−tθ+|t|ε+δ)-cost is at most 2^(−δ·5l), since Gibbs probabilities sum to one. For lower bound choose iid reset words with distribution p. By the strong law the ratio converges, and normalized log-cylinder mass converges to s−tθ. The individual block costs have exponential tails here, so intermediate prefixes differ from reset boundaries by sublinear cost almost surely. The mass distribution principle gives the lower bound. The ordinary parity coding is isometric; no assumption of integer realizability is used. The word counts remain distinct, not just a measure of real orbit intervals.

The real inverse contraction of each word is 2^A/3^(A−m)=2^(−[(a−1)A−a m]), so real growth per binary bit is (a−1)−aθ, and per odd step is [(a−1)−aθ]/(1−θ). At t=a one has s=a−1 exactly because the real full reset intervals partition up to a null boundary; their normalized lengths are their contractions. Thus the invariant real-typical dimension is the point d(a), whereas the Hausdorff-maximizing address measure is t=0. Strict convexity implies d(t)=s−ts' strictly decreases for t>0.

Numerical evaluations from 200 exact rational boundary steps, then floating series (not certified intervals):

| t | s(t) | θ | address dimension | growth per binary bit |
|---|---|---|---|---|
|0|.390269997969|.113974102818|.390269997969|.404317821702|
|.5|.448794587769|.119987635998|.388800769770|.394786597113|
|1|.510128325817|.125225523329|.384902802488|.386484742112|
|log₂3|.584962500721|.130489781187|.378141090812|.378141090812|

This independently matches both peer endpoints. It gives a continuum of exact symbolic rate/dimension tradeoffs and identifies the real typical measure as a special tilt of the address pressure. The strict entropy/growth separation is a resource-bound statement of the shadow system, not a physical Turing-complete compiler. Whether any nonperiodic shadow produces a positive ordinary integer remains open. No claim is made on the pressure outside the convergent range treated here.