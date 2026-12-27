# Transfer 2314 — Quadratic-rate decoupling for empty-window mass

Source https://github.com/eliottcassidy2000/math/commit/596f8e5127f099e629ce51a89dbd039d9ed5fdc6 (HYP-2610 multiplicative contraction). Fix finite distinct nonnegative offsets E including zero, S=Σe, D=Σ_{i<j}|e_i−e_j|, and any θ∈(0,1). Write G_θ(P)=Σ_{circular gaps g}(g−θ)_+, including the unit wrap gap for one point. For a new integer speed w≥1 distinct from E,
[
\left|\int G_θ(E x\cup\{wx\})dx-(1-θ)\int G_θ(E x)dx\right|≤S(D+S)/w².
]
Thus the archived qualitative contraction has a uniform-in-w **quadratic**, not merely linear, rate for a fixed core, including resonances. It controls the averaged empty-window mass, not the discontinuous sector-cover indicator.

Proof. For fixed y, f_y(x)=G_θ(E x∪{y}) is a continuous periodic piecewise-linear function. At changes of circular order or at gaps exactly θ the two formulas agree, so no jumps in the function. On any affine cell its derivative has magnitude at most 2S: each gap's derivative is a signed difference of point velocities, and each point appears in two gap edges. A derivative kink can occur only at pair differences 0,±θ modulo1, between two core points or between a core point and y. For each core-core pair there are at most 3|e_i−e_j| possible times on the circle; for core-y pair at most 3e_i. The stationary point pair (0,y) is constant and cannot create a kink as x moves. Thus the number of possible kinks is at most 3(D+S), counting coincident points conservatively, and total variation of f_y' is ≤12S(D+S). This remains true at degenerate y, by continuity or direct partition refinement.

For a continuous periodic piecewise-linear function f with derivative variation V, its Fourier coefficients satisfy |hat f(k)|≤V/(4π²k²) for nonzero k (distributional twice integration by parts). Its Fourier series converges absolutely. Consequently *every shifted w-grid average* differs from its integral by at most
[
2\sum_{j≥1}V/(4π²j²w²)=V/(12w²).
]
Now partition x=(j+y)/w, j=0..w−1 and y∈[0,1). Then wx mod1=y exactly, and the desired original average is the integral in y of the shifted w-grid average of f_y(x). Apply the uniform bound just proved. The average over independent y equals (1−θ)G_θ(E x), since each empty sliding interval of length θ remains empty of the new uniform point with probability 1−θ. This proves the formula.

For θ=2/7 and AP6 core E={0,...,5}, S=15,D=35 gives 750/w². For multiple strangers added successively this estimate telescopes with geometric factor (1−θ) using the *actual current core* S,D, so it is effective for separated scales but does not imply arbitrary simultaneous escaping coordinates are independent. The rate improvement also keeps the distinction from a qualitative Weyl limit that fails to locate the finite threshold.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dc8340f33440b2c8dff53f2318e21d43b0ec0407 — klein-2026-06-30-S44: HYP-3745 -- the CRT escape is UNCOVERABLE (fused-radius trap): replacing any core speed k raises M>=2/(2n-3)>n/Phi6 (PROVED: radius-0 q-witness 1/(n-2), or ra
- https://github.com/eliottcassidy2000/math/commit/6d9b8a067d1356b203f15bc997d57140bce94d1c — kind-pasteur-2026-11-13-S29: independent audit applied - THM-5154 PASS WITH CORRECTIONS (full order-10 census by the audit confirms (B); moves are not the full invariance group bey
- https://github.com/eliottcassidy2000/math/commit/ea6bdc7ecb61c43b920c30295bbc49e805fe571b — kind-pasteur-2026-03-22-S20bs: H = tiling multiplicity for blue neighbor classes
