# Transfer 2412 — Exact two-clock affine seam formula closes the bounded-gap doublet branch

Source: [claude-opus June 22 S3](https://github.com/eliottcassidy2000/math/commit/2ac7e8b1a20bd644f372559aa107e55a3213a413), actual index 2148/raw2151. Read the session synthesis, finite-window and M-star verification programs, and imported exact p0 and cap definitions. The source's synthesis uses an empirical period-max, probes the frozen room at M=300/500, and silently moves from gaps 1..4 to arbitrary gaps and far counts. The following is an independent rigorous full-height certificate for precisely gaps 1..4, without a Fourier or Tornheim approximation.

## Theorem

Let E=B∪{f,f+g}, 0∈B⊂{0,...,14}, |B|=k−2, f≥15, g∈{1,2,3,4}, k=9,10,11,12. Then anchored seven-sector full coverage p0(E) is strictly below the respective old caps 1979/4004, 55/91, 66/91, 6/7. No primitive or genuine-wide filter is needed.

An exact finite-window certificate uses the following counts and sufficient tail cutoffs; all f≥cut in the relevant row are bounded analytically, and all smaller f≥15 are checked using the exact formula below.

| k | base/gap pairs | maximum sufficient cutoff | maximum exact frozen room | largest scanned p0 (not claimed global max) |
|---|---:|---:|---|---|
|9|12012|162|92339/352800|1271/3528|
|10|13728|184|7895/19208|8899/17640|
|11|12012|154|23557/48020|1943/3528|
|12|8008|120|14085881/24893568|238949/388080|

Each maximum frozen room is attained by B={0,...,k−3}, g=1. The largest scanned entries come from (B,f,g) respectively:
- k9: (0,4,6,8,10,12,14),16,2.
- k10: (0,2,4,6,8,10,12,14),16,2.
- k11: (0,2,4,6,8,9,10,12,14),16,2.
- k12: (0,2,4,6,8,9,10,11,12,14),16,2.

The latter are not necessarily genuine-wide. The proof is stronger in scope (includes every B and f), not a sharper estimate of the source's filtered maximum.

## Exact affine-seam formula

Let D=7 lcm(B\{0},g), h=D/7. Partition x at every j/(7b), b∈B\{0}, and j/(7g). Write cell endpoints as l/D,r/D. The base missing mask m is constant on each open cell; the order of the fourteen circular y thresholds
j/7 and j/7−gx modulo 1
is constant there (the two moving banks collide only at x=j/(7g)). Coincident walls, endpoints and x=0 have no effect on Lebesgue integration.

For fixed x let F_x(y) be the indicator that the two new sectors floor(7{y}),floor(7{y+gx}) fill all base misses. It is constant if there are zero or more than two misses. Let A_j be the signed jump at y=j/7, C_j the signed jump at y=j/7−gx; each is determined by the two neighboring payoff values on the cell, including the circular wrap. They are constant in x on the cell and their total sum is zero (periodic payoff). Denote its circular mean by φ(x). For centered periodic sawtooth S(t)={t}−1/2,
F_x(y)=φ(x)−Σ_j A_j S(y−j/7)−Σ_j C_j S(y+gx−j/7).
Indeed the right side has exactly the sixteen-or-fewer prescribed jumps and zero slope between them, as Σ(A_j+C_j)=0, and the same mean. Here there are at most fourteen jumps.

Because the wall ordering is fixed, each gap length is affine in x, and the midpoint value of φ gives its exact cell average. Using units of 1/(2D) at the midpoint, its covered length is an integer L. Consequently Φ:=∫φ(x)dx=P/(2D²), P=sum (r−l)L. This is the exact frozen room, not a large-f probe.

Write b(u)=u(u−D) for 0≤u<D. The periodic primitive of S is the periodic Bernoulli polynomial B₂({t})/2, so over a cell
∫S(Kx−j/7)dx=[b((Kr−jh) mod D)−b((Kl−jh) mod D)]/(2D² K).
Substitute y=fx in the payoff, with K=f for A and K=f+g for C. Combine boundary coefficients at adjacent cells: at x=l/D, a_{l,j}=A_j(right)−A_j(left), c_{l,j}=C_j(right)−C_j(left); identify x=0 with x=1. For each j both coefficient rows sum to zero. Therefore exactly
p0(B∪{f,f+g})=P/(2D²)+H_A(f)/(2D² f)+H_C(f+g)/(2D²(f+g)),
where H_A(K)=Σ_{l,j} a_{l,j} b((Kl−jh) mod D), and H_C analogously. Both H are periodic functions of integer K mod D. This gives an exact two-carrier correction, with two separate denominators, and is valid for every positive integer f with distinct clocks. It avoids the finite-M factor omission in the archived Fourier expansion.

Let TV_A=Σ|a_{l,j}|, TV_C=Σ|c_{l,j}|. Since b has range length D²/4 and coefficients sum to zero, |H_A|≤TV_A D²/8 and similarly for C. Thus
|p0−Φ|≤TV_A/(16f)+TV_C/(16(f+g))≤(TV_A+TV_C)/(16f).
If cap>Φ put cut=floor((TV_A+TV_C)/(16(cap−Φ)))+1. All integer f≥cut give a strict inequality, no continuity extrapolation. This bound is deliberately not claimed optimal.

## Replay

The companion JS exhausts all 45,760 base/gap pairs. It compares exact integer P/(2D²) to the cap, computes the strict cutoff by BigInt division, and checks exactly every f=15,...,cut−1 via the two periodic numerators. There are 2,462,107 exact finite-window evaluations and 650 deterministic independent literal endpoint integrations, all matching. There are no exceptions. Largest cutoff by row is 162,184,154,120, so the archived [15,50] finite test alone would not have established this particular elementary tail bound. It is now independently closed through the larger exact cutoffs without demanding the archived period-max estimate.

Number arithmetic in the chart and initial exact sums remains integral: D≤2522520; P≤2D²<2^53; actual TV is <16·184 since all cap gaps ≤1 and the computed cuts are at most184. Thus any partial H sum is bounded by 2944D²/4<2^53. All final products and rational comparisons use BigInt. In literal controls f≤114 so the direct denominator and products also fit exactly. This is an executable exact certificate, not a Lean replay.

The derived seam formula extends in principle to a fixed affine ray V=a t+v, W=b t+w: walls in the fast sheet have slopes −v/a and −w/b; after cutting at their coincidences, marked jump amplitudes are constant and individual primitives retain denominators V and W. An all-ray result still requires an actual chart compiler and error control for the other directions and residuals. Neither arbitrary gaps g≥5, more far clocks, the source's unproved far-count reduction, nor LRC(14)'s remaining glue follows here.
