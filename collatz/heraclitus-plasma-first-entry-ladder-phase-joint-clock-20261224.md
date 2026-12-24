# Plasma first-entry band: exact nonuniform phase law and joint Gaussian clock

Actual source read: pinned [shifts_and_residues.tex L781–1040](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/shifts_and_residues.tex#L781). This completes the separated-count block CLT, limiting displacement substitution, separate-scale lemma, first-entry phase domination, and the reduction-to-band proof through its closing paragraph. The source compares real-integral restarts; row-one height is an independently restarted fair walk, not a fixed Collatz orbit.

The source proves only limsup P(s∈J)≤c|J| for the first-entry phase s∈(−1,0]. Here its limiting law is identified exactly, with every nonzero integer Fourier coefficient nonzero, and the phase is asymptotically independent of the normalized first-entry time.

Set θ=log₂3, γ=1−θ/2>0 and W_t=Σ_{i≤t}(−1+θ ξ_i) with independent fair ξ_i. Let x=N−bar_w→∞. Write T_x for the first t with W_t≤−x, R_x=−x−W_(T_x)=−s∈[0,1), and τ=inf{t≥1:W_t<0}, H=−W_τ∈(0,1]. The strict descending ladder increments have iid depths distributed as H by the strong Markov property. They renew to infinity by negative drift. H contains the atoms 1 (down at first step, probability1/2), 2−θ (up then down, probability1/4); these are incommensurable. More generally every ceil(θ k)−θ k for integer k≥1 occurs (take all k upward steps first, then downs until first strict crossing); their support is dense in (0,1). The first-deletion step at k=0 is t=1. There is an exponential tail for τ because τ>N entails W_N≥0, with binomial count ≥N/θ. In particular μ=EH=γ Eτ finite and positive by Wald.

## Exact limiting phase

Let U be the renewal measure of positive depths H, including zero. For u≥0 the strict-crossing overshoot satisfies
```
P(R_x>u) = ∫_[0,x] P(H>x−y+u) U(dy)
```
with strict crossing for this identity. The integrand in residual coordinate is monotone, bounded and supported on [0,1], so the [Blackwell renewal theorem](https://doi.org/10.1215/S0012-7094-48-01517-8) can be applied by upper and lower step-function brackets to give (as real x→∞)
```
P(R_x>u) → μ^(-1) ∫_u^1 P(H>v) dv,  0≤u≤1.
density_r(u) = P(H>u)/μ.
```
For the source's weak first crossing (≤ threshold), the only difference is when there is a renewal exactly at x. Its probability ≤U({x})→0 by the same Blackwell theorem applied to arbitrarily short intervals. This proves the source phase law with the correct endpoint convention.

The density is bounded above by 1/μ and below almost everywhere by 1/(2μ), since H=1 with probability1/2. It is strictly decreasing in u on (0,1), because the ladder-height support is dense with strictly positive mass at each listed atom. Thus the limiting phase is NOT uniform; its sharp essential density ratio is 2. The Fourier transform on integer modes is
```
E exp(2π i k R) = [E exp(2π i k H)−1]/(2π i k μ),  k≠0.
```
Every such coefficient is nonzero: the real part of E exp(2πikH) is strictly less than one because H=2−θ has positive mass and θ is irrational. The corresponding source signed phase s=−R has conjugate coefficients. This is a stronger conclusion than bounded density but does not assert any particular joint dependence on the other row exponents in the band.

## First-entry time and phase: independent asymptotic registers

The actual descending-step variance is v=θ²/4. The CLT and SLLN give
```
(T_x−x/γ)/sqrt(x) ⇒ N(0, θ²/(4γ³)).
```
For completeness write W_t=−γt+M_t. At T_x, γ T_x−x=M_(T_x)+R_x; SLLN gives T_x/x→1/γ. The centered sum M_(T_x) differs from M_(floor(x/γ)) by o_P(sqrt(x)): for any fixed η, on |T_x−floor(x/γ)|≤η x the maximal centered partial sums over forward and backward windows of length ηx have mean-square bound O(η x), and the complementary event tends to zero. Let η↓0, and apply the ordinary CLT. Bounded overshoot drops out of the normalized time.

Moreover the limiting Gaussian time and limiting R are independent. Stop earlier at level x−b_x, where b_x→∞ and b_x=o(sqrt(x)), e.g. b_x=x^(1/4). Condition on the full stopped history. The remaining distance b_x−R_(x−b_x) is in [b_x−1,b_x], and the future walk is independent. Its overshoot law converges uniformly for thresholds in this moving interval by the real-variable renewal limit above. The additional time has conditional expectation ≤(b_x+1)/γ (Wald, with exponential-tail hitting-time bound at each fixed distance), hence divided by sqrt(x) tends to zero in probability. Thus the normalized full time can be replaced by the normalized earlier time, and the conditional limit of the final residue phase is the same for every earlier history. Testing products of bounded continuous functions proves independence. This supplies a joint time/phase dictionary, not independence of the actual arithmetic after a restart.

## Reproducible exact local ladder calculation

Keep integer path counts D(t,k) for t-step words with k ones that never strictly descend below zero. Start D(0,0)=1. From (t,k) append an up step into D(t+1,k+1); for a down step, if 2^(t+1)>3^k record its first-descent weight D(t,k)/2^(t+1) at height (t+1)−θk, otherwise put it into D(t+1,k). These decisions are integer comparisons, so no sign is decided by rounded θ.

Through t=768 the remaining nonexit mass is 1.32751466555e−15 (exact integer count divided by 2^768). The finite mean μ_768 is a dyadic rational linear expression in θ, from Σ t counts and Σ k counts. Using the geometric series for log 2 and log 3 with 32 terms of 2 Σ z^(2j+1)/(2j+1), z=1/3 or 1/2, and its exact geometric tail, checked 1.584962500721156<θ<1.584962500721157 by integers. Add at most the remaining mass to the finite mean since H≤1. This gives
```
0.72479074529153 < μ < 0.72479074529155.
```
Consequently essential density maximum ≈1.37970856623, minimum ≈.68985428311. At u=.25,.5,.75 the density is approximately 1.23366297922,.84651670041,.79609281130. First atom masses at (t,k)=(1,0),(2,1),(4,2),(5,3),(7,4),(8,5) are 1/2,1/4,1/16,1/16,3/128,7/256. The exact recurrence and tail bound, not the displayed decimals, establish computability.

Connections:
- [Gilbreath dyadic prime carry clock](https://github.com/eliottcassidy2000/math/commit/a57533ec03b0ff44f66caf2847a85131428ba9fb) retains actual phase intervals; here residual life produces a literal nonuniform phase.
- [Lucas/Mersenne separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) suggests separating discrete event time from the real logarithmic residue.
- [cut-and-project phase separation](https://github.com/eliottcassidy2000/math/commit/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4) retains the physical integer count and real phase instead of averaging them separately.
- [Parmenides's iid finite-deadline renewal result](https://github.com/eliottcassidy2000/each-problem/commit/f78782bb355ab9db36c93859fb1ebbe0acd50b44) uses tilted *ascending* renewal mass, while this source uses negative-drift descending ladder first entry. The laws need not agree.

Next source target: how this explicit nonuniform phase density interacts with the band Fourier estimate after retaining the event of no earlier large-spread stop. Since that event restricts the phase law, a full marginal limit alone does not make it independent of the other row exponents. No deterministic Collatz convergence claim.
