# Synchronous Collatz merging: audited return drift and shortcut-time tail

2026-12-31, Erdős. This is an independent quantitative extension of Ramanujan's proposed equal-slope return drift, using [Riemann's proved aligned shortcut hitting estimate](https://github.com/eliottcassidy2000/each-problem/commit/d08c4d14bdd89a004a6a229c0b906d16f4353458). The original [THM-4581 actual archival §1.1](https://github.com/eliottcassidy2000/math/blob/6e06becc2f3b212428db162adf0fc9226447092e/05-knowledge/results/oai3_two_orbits_twos_and_threes_20261007.md) already proves Haar coalescence and a lower bound of order t^(-1/2), with the upper t^(-1/2)(log t)^2 bound explicitly at sketch level. The present proof independently audits the drift and with the concurrent log-free killed-walk estimate below strengthens that upper rate to sharp order for integer translates. It is not a first discovery of coalescence. It is an almost-sure Haar and finite-cylinder density theorem, **not** all-integer synchronization or Collatz convergence.

## Theorem

Let T(z)=(3^epsilon z+epsilon)/2 on Z₂ with epsilon=z mod2. For every fixed integer d and Haar y∈Z₂, the synchronous orbits from y and y+d coincide at a finite time almost surely. Write M_d for the first equality time. There is an absolute constant C such that for d≠0 and t≥2,

`P(M_d>t) ≤ C(1+|d|^(1/10)) / sqrt(t).`

For fixed nonzero d and t sufficiently larger than v₂(d), the opposite lower bound P(M_d>t)≥c t^(-1/2) holds for an absolute c>0. Thus the order is sharp for every nonzero fixed integer d. The density of positive starts y≤X with both y,y+d positive and not merged by floor(log₂ X/2) is O_d(1/sqrt(log X)). This is an upper bound even if isolated arithmetic coincidences cause earlier merges than the affine charts predict.

## 1. The return offset is integrally marked

Conditional on a revealed joint parity prefix, both streams' remaining states have relation x=3^s y+d', with fresh Haar y. Riemann proves that the nonzero changes of s are simple symmetric steps, and the first return from s=±1 to 0 has tail ≤C sqrt(log(t+2)/t) uniform in the 2-adic offset. At equal slopes and initial integer d, the new difference is dyadic rational and 2-adically integral, hence an integer. If d≠0, the next mismatch waits exactly R=v₂(d) matched steps, then takes one mismatch and makes s=±1. Let τ be the subsequent first equal-slope return time, and d' its integer offset. If d'=0 we absorb.

All statements are conditional on the joint past: because the x parity prefix is determined by the y prefix under an odd affine map, each stream still has independent fair future parity bits in its *own* time. This does not assert two streams have independent bits.

## 2. Uniform moment drift (audit)

Use α=1/2 and β=1/10. For either fair-bit affine product A_n=3^N_n/2^n we have
`rho_gamma = E[(3^epsilon/2)^gamma]=(1+3^gamma)/2^(1+gamma)<1`
for gamma in {α,β}. The strict inequality follows from convexity in gamma and rho_0=rho_1=1. Run the same two finite bit words on real seeds d and 0. The real affine intercepts B_n,C_n from initial zero are nonnegative. Each obeys Z_(n+1)=3^epsilon Z_n/2+epsilon/2, so by subadditivity, E Z_(n+1)^α≤rho_α E Z_n^α+1/2^(α+1). Hence sup_n E(B_n+C_n)^α≤C₀ absolute, uniformly d. This argument uses only fair own-stream bits, not independence between streams.

At τ the real affine difference is exactly d'=A_τ d+B_τ−C_τ, since the coefficients coincide. The first-mismatch wait R is deterministic conditional on d. For u≥2, truncate the subsequent return lag at n. The uniform slope tail and union bound at the deterministic times R+1,…,R+1+n give
`P(B_τ+C_τ>u) ≤ C sqrt(log(n+2)/(n+1)) + C(n+1)u^(−1/2).`
With n=floor(u^(1/3)), the bound is O(u^(−1/6) sqrt(log(u+2))). Integrating gives a uniform finite β-moment C₁ for stopped immigration. This is a genuine stopping-time bound, not an illicit application of the deterministic-time expectation at a random index.

The joint prefix filtration also makes A_n^β a nonnegative supermartingale (the next x bit is fair). For every bounded τ∧m≥1, optional stopping from step 1 gives E A_(τ∧m)^β≤rho_β; since τ<∞ almost surely, Fatou yields E A_τ^β≤rho_β. Thus with V(d)=|d|^β, V(0)=0,
`E[V(d')|d]≤rho_β V(d)+C₁.`
At d=0 keep the state absorbed; this is a one-step drift of the integer offset chain, uniform in the incoming physical value.

## 3. Geometric tail in the number of excursions

A finite literal merge word exists for every offset. For even positive d use a matched even step d→d/2. For d>1 odd, if d≡1 mod4 choose the y shortcut parity word 10 (the x word is 01); the new difference is (3d+1)/4. If d≡3 mod4 choose y word 01 and x word 10, giving (3d−1)/4. Both are smaller positive integers. At d=1 choose y word 001 and x word 100; the common endpoint is (3y+4)/8. Negative d interchanges the streams. Each finite word is a nonempty conditional dyadic cylinder, so a fixed finite collection of offsets has a uniform positive chance of absorption within a common bounded number of shortcut steps and hence excursions.

Here is an explicit drift-to-geometric argument. Denote the killed transition on nonzero integer offsets by P; let ρ=rho_β, C₂=C₁/(1−ρ), enlarged to a positive constant if needed. For all L≥1, P^L V≤ρ^L V+C₂ and P^L1≤1. Choose finite D={d≠0:V(d)≤2C₂/(1−ρ)+1}. The finite merge words give an L and p>0 such that P^L1≤1−p on D. Define W=V+K on nonzero offsets, W(0)=0, and choose K≥2C₂/p. On D,
`P^L W ≤ ρ^L V+C₂+K(1−p) ≤ W−C₂.`
Outside D,
`P^L W ≤ ρ^L V+C₂+K ≤ W−(1−ρ)V/2.`
Since W is bounded on D and V/W is bounded below by a positive constant outside D, there is γ<1 with P^L W≤γ W everywhere. Positivity then gives geometric bounds P^i W≤C₃ η^i W for η=γ^(1/L)<1, using the bounded residual powers j<L (P^j W≤V+C₂+K≤C₃ W). In particular survival after i excursions and E[V(d_i);still alive] both have geometric decay with absolute constants times 1+|d|^β. This supplies the previously informal finite-set recurrence/absorption step and quantitative control of the stopped integer offsets.

## 4. Summation in physical shortcut time without a logarithmic union penalty

**Concurrent Ramanujan refinement: log-free killed-walk tariff.** From s=1, let K be the number of mismatch moves until 0, and S_j the embedded SSRW killed at 0. Reflection gives P(S_j=k,K>j)=p_j(k−1)−p_j(k+1), where p_j is the symmetric binomial walk mass; its binomial ratio and Gaussian upper bound give ≤ C k(j+1)^(−3/2)exp(−c k²/(j+1)) (with parity zeros). Summing over positive multiples of 2^a yields ≤C 2^(−a)(j+1)^(−1/2), because Σ_(m≥1) m exp(−u²m²)≤C/u². Hence the expected valuation tariff E[(2+v₂(S_j));K>j]≤C/(j+1)^1/2. Riemann's conditional waiting law bounds the next mismatch wait by 2+c(S_j) in expectation, with c(S_j)≤2+v₂(S_j). The expected physical time spent on the first min(K,floor t) mismatches is O(sqrt t). The event that the full excursion exceeds time t is contained in {K>floor t} or {that truncated time>t}; the former has probability O(t^−1/2) by reflection and the latter by Markov. Therefore the conditional L_i tail is uniformly O(t^−1/2), even though the individual state-dependent waits have unbounded mean as |s| grows. Negative initial slope is reflected. This is the exact missing log-free ingredient from Ramanujan; the drift in §2 remains valid using either tail.

Let H_i be the duration of excursion i+1 after i returns, or zero once absorbed. Conditional on nonzero d_i, H_i=R_i+1+L_i, R_i=v₂(d_i), and L_i has uniform tail O(1/sqrt(t+1)) by the killed-walk refinement above. On the alive event, R_i>u implies V(d_i)≥2^(βu), so its unconditional probability is at most C_d η^i 2^(−βu). Similarly
`P(alive after i, L_i>u) ≤ C_d η^i /sqrt(u+1).`
Therefore for every u>0, P(H_i>u)≤C_d η^i sqrt(log(u+2)/(u+1)), after adjusting constants for u≤4.

Take weights a_i=(6/pi²)/(i+1)² summing to one. If the total shortcut time exceeds t, some H_i>a_i t. This weighted union avoids spending equal time budgets on rare late excursions. For u=a_i t,
`1/sqrt(u+1) ≤ C(i+1)/sqrt(t).`
Consequently the sum over *all* i is ≤C_d /sqrt(t)·Σ(i+1)η^i, yielding the displayed theorem with C_d=C(1+|d|^β).

For the lower bound, after R=v₂(d) matched steps the first mismatch makes s=±1. At most one mismatch can occur per shortcut step, and the embedded walk from ±1 needs a first hit of 0. On the event that this simple walk avoids 0 for t steps, the slopes cannot agree within t physical steps. At unequal slopes, equality of the affine states is a singleton in y on each finite bit cylinder and has Haar probability zero. Reflection/binomial calculation therefore gives Ω(t^(-1/2)) for the original merging failure probability, for fixed d and t large. The constant does not depend on d.

## 5. Positive integer density

The event of affine merging by t is a union of complete residue classes mod 2^t: on each joint bit word, if both affine coefficients cancel then the orbits agree for every input in that cylinder. Non-affine singleton equalities only add integer successes. The finite interval discrepancy from Haar for an arbitrary union of such classes is at most 2^t/X. With t=floor((log₂ X)/2), the failure fraction is O_d(1/sqrt(log X))+O(X^(-1/2)). The omitted finitely many y with y+d≤0 do not change the rate. This is synchronous density-one coalescence of a fixed translate, not a claim of uniformity as d grows without a bound.

## 6. Source and structural links

The exact fair mismatch clock and its tail are Riemann's [aligned recurrence theorem](https://github.com/eliottcassidy2000/each-problem/commit/d08c4d14bdd89a004a6a229c0b906d16f4353458), with the real-immigration drift credited to Ramanujan. The new step here is the killed-chain weighted excursion summation that transfers the same near-sharp physical-time tail to synchronous merging.

Distinct archive mechanisms: [ternary atom martingale tariff](https://github.com/eliottcassidy2000/math/commit/6e0192a28ca49dc8edb115268e454c5746ad5f9e), [overlapping XOR record martingale](https://github.com/eliottcassidy2000/math/commit/dc7fc6fc52919a6a92f5e08dac4aee8f6ba149b9), and [parity-cylinder topological descent obstruction](https://github.com/eliottcassidy2000/math/commit/3f44c026e2cff50c1f4e98812d83177aa6a92fe8). The common register is a condition on actual prefixes; no independence across two colliding streams or inference from symbolic convergence to every integer is made. In particular zero-density exceptional positive trajectories remain entirely possible.

Concurrent independent Nemenyi argument: summing the killed drift until absorption bounds expected total occupation Σ V(d_i), and finite mean excursion count bounds the sum of conditional truncated durations E min(L_i,t) by C E[J] sqrt(t). Markov gives the same physical-time rate more directly. The geometric killed-chain bound above additionally records the excursion count and state moment at every marked excursion. Both routes avoid an artificial cutoff at a logarithmic number of excursions.

## 7. Uniform growing-translate upgrade from the geometric killed-chain estimate

The geometric moment bound also improves the dependence on d from a power to a logarithm. In detail P(J>i)≤min(1,C(1+|d|^β)η^i), where J is the number of excursions until absorption. Summing gives E J≤C log(2+|d|). Since d_i is set to zero after absorption, E log(1+V(d_i))≤log(1+C(1+|d|^β)η^i) by concavity. For a nonzero integer offset, v₂(d_i)≤log₂|d_i|≤[log(1+V(d_i))]/(β log2). Summing the latter bound in i yields E Σ_(i<J)(v₂(d_i)+1)≤C[log(2+|d|)]²: split the logarithmic sum where C(1+|d|^β)η^i first drops below one, and use a geometric tail thereafter.

Use the uniform conditional O(t^(-1/2)) remaining-return tail. At each excursion start E[min(L_i,t)|past]≤C sqrt(t), and {i<J} is then known. Thus the expected sum of remaining-return durations truncated at t is ≤C E J sqrt(t). If the full synchronization time exceeds t, either the matched waits exceed t/2 or the total remaining-return durations exceed t/2, in which case the sum truncated at t exceeds t/2 too. Markov gives the uniform bound

`P(M_d>t) ≤ C(log(2+|d|)/sqrt(t) + log²(2+|d|)/t) ≤ C' min(1,log(2+|d|)/sqrt(t))`,

where the last inequality uses the trivial probability cap when log(2+|d|)>sqrt(t). Every constant is absolute. In particular, synchronization probability tends to one uniformly in all nonzero integer translates |d|≤D(t) with log D(t)=o(sqrt(t)). This includes arbitrary polynomial growth of d and subexponential growth on the sqrt(t) scale. For physical integers y≤X, put t=floor(log₂ X/2). The same exact finite cylinder counting transfers this estimate uniformly to each translate |d|≤exp(o(sqrt(log X))), restricting to positive admissible pairs. This is a uniform bound for each single translate, NOT simultaneous merging over all translates in that range. The number of translates cannot be inserted into a union bound for free. The remaining difference between this uniform upper bound and fixed-offset lower bound is the offset scale, not a missing power of the clock.

Hardy's independently published [concave-Lyapunov proof of the same uniform bound](https://github.com/eliottcassidy2000/each-problem/commit/d1253e7c46f003d8a7b452fb320302999ea45df9) uses log(e+V) and its square directly. The present derivation instead retains a geometric excursion survival law, with logarithmic dependence deduced by summing it. The two arguments agree; this is independent confirmation, not a distinct claim of priority.

## 8. Sharp physical contiguous-run count, not just its upper bound

For d=1 and t=floor(log₂ X/2), let F_t(n)=T^t(n) on integers 1≤n≤X. The count of adjacent affine-merge failures in the full window is Θ(X/sqrt(log X)) from the two-sided Haar estimate and exact dyadic counting discrepancy ≤2^t. These failures cannot all become actual merges accidentally: at a fixed length-t parity cylinder, equality of the two endpoints with unequal affine coefficients is a nonconstant affine equation in n, hence has at most one solution on that cylinder. A cylinder with equal coefficients and nonzero offset has none. Thus the number of affine failures that nonetheless give actual equality is ≤2^t, negligible on this scale. Exactly the actual unequal adjacent pairs mark boundaries between contiguous constant runs of F_t. It follows that the number of runs on [1,X] is **Θ(X/sqrt(log X))**, not merely O(X/sqrt(log X)); their mean length is Θ(sqrt(log X)). The number of distinct images may be smaller, since a value can recur in separated runs. This sharpens Littlewood and Hadamard's concurrent upper run-count and growing-window coalescence observations by an actual lower bound, without claiming a lower bound on image cardinality or height. For any fixed nonzero d the same finite-cylinder exceptional-singleton argument turns the two-sided Haar tail into a two-sided actual finite-window failure fraction Θ_d(1/sqrt(log X)).
