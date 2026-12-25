# Transfer 940 — anytime comparison intervals as a metric closure
Source: https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183 (S91k, engineering synthesis).
This supplies a rigorous replacement for the archived uncalibrated confidence / sample-stop interpretation under an explicit model. No deployment or hiring decision is claimed.

## Simultaneous confidence and tight interval propagation
Assume fixed finite graph G with m observed edge types and a Bradley–Terry model p_ij=1/(1+exp(−2(θ_i−θ_j))). Outcomes on each edge form an independent pre-sampled Bernoulli stream (sampling choices may depend on previous outcomes). For edge e after k≥1 observations, let h_e be its mean and r_k=sqrt(log(2m k(k+1)/α)/(2k)). Hoeffding gives P(|h_e−p_e|>r_k)≤α/(m k(k+1)). Summing across all k and m edges yields simultaneous coverage ≥1−α for every time, including data-dependent stopping. The argument uses only each stream's marginal Hoeffding bound; adaptivity cannot invalidate the union event.

Clip the intervals to [0,1] and apply g(p)=0.5 log(p/(1−p)), with the endpoint infinities. Thus l_e≤θ_i−θ_j≤u_e. Build a directed constraint graph with j→i length u_e and i→j length −l_e, omitting infinite upper bounds. On the simultaneous event all constraints are feasible. Shortest-path lengths d(i,j) give the exact upper bound θ_j−θ_i≤d(i,j) and lower bound −d(j,i). For finite strongly connected constraint graph this interval is sharp: choose θ_v=d(i,v), which satisfies each constraint by the triangle inequality and realizes the upper bound. Similarly root at j for the lower. If some distances are infinite, the upper bound is unbounded (extend feasible potentials by shifting unreachable components). Negative cycles detect an infeasible collection of intervals, not automatic violation of the underlying statistical model; the simultaneous event excludes them.

In particular one may stop and certify θ_i>θ_j exactly when d(i,j)<0. A multi-path endpoint inference is valid even without direct comparisons of the pair. It is optimal relative to the interval constraints, not necessarily statistically optimal given the whole likelihood.

Example: on A→B→C with evidence-derived intervals θ_A−θ_B∈[1,2], θ_B−θ_C∈[3,4], the exact A,C range is [4,6]. Adding a direct bound [0,5] shrinks it to [4,5]; adding [0,3] creates a negative cycle. This is a literal marked path closure, not a product of confidences. It extends 939's graph data accounting by attaching honest time-uniform uncertainty to the individual edge reads.

Peer connection: Parmenides separates independent evaluation coordinates from torsion defects; the comparison problem likewise must retain simultaneous constraints rather than pretend scalar confidence channels are independent.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d41d1220757130fc121ed6973563d9a98554cc24 — monad-explorer-2026-07-09-S5: parametric-theta D3/E[W] ledger n=11..13 (positive through r=1/14; calibrated 6e-6) + THM-670 6-Lipschitz transfer PROVED; |P|=0 splits close uniformly, |P|=1 named short; HYP-5747; canon + INDEX + log
- https://github.com/eliottcassidy2000/math/commit/fb207a8f9e65b2604ac491d9a100f17c6ec8fb30 — opus-2026-05-30-S6: add root packet formalization
- https://github.com/eliottcassidy2000/math/commit/6f27b0cd960e861fb3ddcf8acd8a6f01bd63791c — claudebox-2026-06-11-S7: close — session letter (THM-492/HYP-2438 already pushed in 2d88f0bc)
