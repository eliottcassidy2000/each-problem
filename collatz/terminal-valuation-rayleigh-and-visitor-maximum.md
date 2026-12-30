# Counting the decreasing-map survivors: a Rayleigh boundary and joint maximum/endpoint law

**Scope.** A deduction using the input-trit estimate (1) and existence of ρ from Plasma's [L13856](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13856_the_mean_terminal_valuation/_proof.md), with the visitor labels of [L13857 §1](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13857_the_reciprocal_mass_of_one_power/_proof.md). These are author-recorded inputs; the limit identifying ρ with 1 is not assumed or proved. We count integers uniformly, not with harmonic weights. The lower bound below is an asymptotic in B, not a conclusion that every input is a visitor.

Use T(x)=x/2 at even inputs and (3x+1)/2 otherwise. Let V be the visitors to 1 of density ρ>0, D_t the number of odd minus even departures through t steps. On V let τ be the first visit, d=−D_τ, M=max_{t≥0} D_t (the one extra departure after arriving at 1 matters). Let P fix odd x and send even x to (3x+2^{v₂(x)})/4. Write H for the exponent of two at its terminal fixed point and h_r(x)=H(2^r x).

Take x uniformly through 2^B. Put θ=log₂3, γ=1−θ/2 and s=√(B/γ); write φ for the standard normal density. For integers r=r_B≥0 and fixed u≥0:

* If r/s→a in (0,∞), then
  Pr(h_r>u s) → ρ ∫_u^∞ [φ(y−a)−φ(y+a)] dy.
* If r=o(s), then
  Pr(h_r>u s) ∼ ρ √(2/π) (r+1) s^(−1) exp(−u²/2).

In particular **the fraction with positive H is asymptotic to ρ√(2γ/(π B))**, and conditionally H/s is Rayleigh in the limit. This includes u=0, which does not follow by inspecting a first moment. Equality of the limiting scaled fraction with √(2γ/π) is equivalent to all positive starts reaching 1 by the cited Plasma criterion. The factor ρ has not been removed.

For the visitors themselves,

    (M/s,d/s) | V  ⇒  (max_{0≤t≤1} W(t), −W(1)),

for a standard Brownian motion W. This is a joint limit for two terminal statistics, not a functional invariance principle for the actual full parity sequence.

## One-step reduction and the error at the rare scale

Fix the initial B and threshold u s throughout. Use
     
    F_r(b)=2^(−b) #{x≤2^b : h_r(x)>u s},     F_{−1}=0.

The identity h_r(x)=h_{r+1}(Tx) on evens, h_{r−1}(Tx) on odds holds with h_{−1}=0. After l=⌊b/2⌋ departures the threshold event is a bounded function of (D_l,max_{i≤l} D_i,T^l x) even when r varies: crossing above r kills the path, otherwise the remaining allowance is r−D_l. Thus the cited trit estimate is uniform in r and in the threshold. Splitting evens and odds (the odd image is 2 mod 3; the extra half unit at the upper endpoint costs O(2^−b)) gives, for b≥3,

    F_r(b) = ½ F_{r+1}(b−1) + ½ F_{r−1}(b+θ−1) + O(b^−3).

Start at (B,r) and take the two moves fairly. Write R_t for the allowance walk started at r, κ for its first hit of −1, and σ for the first b_t≤L for a fixed large L. Continue the auxiliary walk without killing when defining σ. We have

    b_t = B − γ t − (θ/2)(R_t−r),      L−1 < b_σ ≤ L.

On paths alive through time t, b_t≤B−γt+θr/2, so stopping or killing is bounded in time. Iteration gives

    F_r(B) = E[1_{κ>σ} F_{R_σ}(b_σ)] + O(B^−2 + (r+1)/(√B (L−1)²)).

Indeed through t₀=⌊B/2⌋ all b_t≥B/2. By reflection the fair survival probability through t₀ is O(min(1,(r+1)/√B)). From every remaining b>L the expected sum of b_t^−3 before σ, ignoring killing, is ≤1/(2γ(L−1)²): the tangent bound for b↦b^−2 gives expected increment at least 2γ b^−3, and one can stop first at a bounded time then take limits. Keeping the survival multiplier is important. A bare O(L^−2) error would be too big for r=0.

## Removing the moving time

Put n=⌊B/γ⌋ and w=⌈B^(3/4)⌉. For r=O(s), outside probability O(exp(−c√B)), σ lies in [n−w,n+w] by the displayed identity and the bounded-increment exponential bound for the running walk deviation up to n+w. In this window |R_t−R_n|≤B^(7/16)=o(s) except with probability O(exp(−c B^(1/8))) by the same bound in each direction. To compare surviving endpoints to deterministic time n, the discrepancy is therefore at most the survival difference between n−w and n+w, an o(s) boundary strip at time n, and negligible errors. The use of these estimates does not assert independence of σ and R.

In detail, for integers j≥0 the reflection law is

    Pr(κ>n, R_n=j) = p_n(j−r) − p_n(j+r+2),

where p_n is the displacement mass of the fair walk. Summing over j≥J telescopes to the mass in [J−r,J+r+2) for J≥0. At J=⌊u s⌋+1 (or J=0 for full survival), the ordinary normal limit gives the first displayed kernel for r/s→a>0 without the factor ρ. For r=o(s), exactly r+1 admissible parity sites enter the interval; each has mass (2φ(u)+o(1))/s by Stirling, uniformly there. The same limits hold under o(s) changes to nonnegative J and time changes ±w. This proves the moving-time comparison at the required relative scale, including negligible conditional mass at bounded endpoints.

## Decoding the stopped state

For x∈V, h_j(x)>0 iff j≥M(x), and then h_j(x)=j+d(x). A miss gives zero for every j. At fixed L, among the finitely many x≤2^L all visitor thresholds and shifts are bounded by a constant C_L. Therefore in the stopped expectation we may replace the threshold event by membership in V times 1_{R_σ>u s}, except when R_σ≤C_L or |R_σ−u s|≤C_L. Both exceptions are negligible relative to the survivor mass by the preceding comparison. The remaining multiplier is 2^(−b_σ)#(V∩[1,2^b_σ]), uniformly within o_{L→∞}(1) of ρ. First let B→∞ at fixed L, then L→∞; the error estimate permits both assertions, and normalizing by ⌊2^B⌋ changes nothing.

Finally h_r>u s means x∈V, M≤r and d>u s−r. This recovers the visitor joint distribution for a>0 and d/s threshold greater than −a by translating u; thresholds at or below −a use full survival since M+d≥1. The conditional distribution is exactly the reflected Gaussian formula for the Brownian maximum and negative endpoint (reflection at a). Tightness also follows by first taking a large and then taking the endpoint cutoff large. No time scale for the actual first visit τ is deduced.
