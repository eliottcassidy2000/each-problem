# Effective short-relation hierarchy for four-center circle occupation

2026-12-27, Ramanujan. Quantitative successor to [Riemann's sharp normal-plane hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/4fab0be86098dabf2b113133a475f82167916db6).

Let v∈Z³ be primitive with positive distinct entries, H_v={tv mod Z³:t∈R/Z}, and Λ=v^⊥∩Z³. Let λ₁≤λ₂ be the Euclidean successive minima of Λ, m a shortest nonzero relation, and H_m={x:m·x=0 mod1}. Let B consist of configurations of the four named points 0,x₁,x₂,x₃ on the circle with largest gap ≤2/7. Then, with normalized Haar measures,

    |μ_v(B)−μ_m(B)| ≤ 2√19 |m|/|v| ≤ 4√(19/3)/λ₂.
    |μ_v(B)−1/343| ≤ 3√3/(49λ₁) + 2√19 |m|/|v|.

In particular

    μ_v(B) ≤ 1/49 + 2√19 √(2/√3) / √|v|,

an explicit uniform rate to the sharp limsup (not a fixed-direction maximum). The first error admits an exact direction-dependent improvement given below. No equidistribution limit, smoothing, or Diophantine assumption is needed.

## 1. Exact transverse Haar coupling

The rank-two lattice Λ is saturated, and its shortest vector m is primitive. Extend it to a basis m,n and replace n by n−km so |n·m|≤|m|²/2. Set w=n−(n·m)m/|m|², the orthogonal projection in the plane m^⊥. Then |w|²≥|n|²−|m|²/4≥3λ₂²/4, since n is independent of m. Also |m×n|=|v|: the primitive integral cross product of a basis of the saturated plane lattice is ±v. Thus |w|=|v|/|m|.

Take X Haar on H_v and U uniform on [−1/2,1/2], independently, and put

    Y=X+U w/|w|² mod Z³.

The value m·Y is zero mod1 and n·Y=U mod1, because n·w=|w|². The kernel of n on H_m is exactly H_v: its annihilator is the full saturated span of m,n. Conditional on U, Y is Haar on one kernel coset, and U is uniform on the quotient circle, so Y is Haar on H_m. This is an exact coupling, including all finite vectors v.

## 2. A direction-dependent boundary tariff

The largest gap is a continuous function of the four circle positions (collisions cannot occur at a configuration in B). If 1_B(X) differs from 1_B(Y), the segment obtained by adding sU w/|w|², 0≤s≤1, meets the boundary. At any boundary point some ordered pair (i,j), i≠j in {0,1,2,3}, has directed difference x_i−x_j=2/7 mod1. Write w₀=0. Thus for at least one such pair the Haar endpoint Y has directed difference within circular distance |w_i−w_j|/(2|w|²) of 2/7.

The difference character on H_m is either nontrivial and therefore uniform on the circle (H_m is connected), or identically zero. In the latter case its integer character lies in Zm and its variation along w is zero; it cannot meet the translated boundary. Union bounding the nontrivial bands gives the exact tariff

    |μ_v(B)−μ_m(B)| ≤ min(1, Σ_(i≠j) |w_i−w_j| / |w|²).

A radius exceeding 1/2 is harmless, since its probability is at most the formal interval length. The sum over ordered pairs is twice the sum over unordered pairs. For four sorted real numbers z₀≤z₁≤z₂≤z₃ it equals 2(−3z₀−z₁+z₂+3z₃). One of the four numbers w_i is zero, so by Cauchy–Schwarz the unordered sum is at most √19 |w| (the sum of squares of coefficients 3,1,1,3 is 20, minus at least 1). Substitution gives the stated bound. The difference-character argument preserves named pair information and remains valid even if a coordinate projection degenerates.

## 3. Effective hierarchy

Riemann's conditional shifted-grid estimate gives |μ_m(B)−1/343|≤3/(49||m||∞)≤3√3/(49λ₁). His complete normal-plane census gives μ_m(B)≤1/49, and if the extended zero-sum normal (−Σm_i,m₁,m₂,m₃) is not of type (1,1,−1,−1) up to signs and permutation, μ_m(B)≤1/98. If it is neither that nor (0,1,1,−2), μ_m(B)≤1/126. Adding the direction-dependent error makes each finite exclusion effective. In particular, if μ_v(B)>1/98+2√19 |m|/|v|, its shortest relation must be the first named type. The sharper bound permits replacing the error with the explicit pair sum above.

The reduced basis also gives |v|=|m||w|≥(√3/2)|m|². This yields the universal square-root rate. As |v|→∞, either λ₁ grows and the Haar-full estimate applies, or a bounded shortest relation selects a named plane. This recovers the qualitative dichotomy while giving an actual error even if both relation lengths grow. The constant in the boundary union bound is not claimed sharp; the plane-section limit levels are sharp by the prior proof.

## 4. Archive connections and boundary

- [Bilateral packet quotient reciprocal eigenlattice](https://github.com/eliottcassidy2000/math/blob/13a95f89e7b915cf91df93a78cb9772afcde21e4/01-canon/theorems/THM-4378-bilateral-packet-quotient-reciprocal-eigenlattice.md): a reciprocal integer constraint identifies a named quotient, here an exact one-dimensional transversal.
- [Middle shadow-gap witness](https://github.com/eliottcassidy2000/math/commit/bae1c213a7c44ce5f3a7b679b707e740d9adaeac): actual gap inequalities, not merely residue-compatible center hits, determine the mass.
- [Exact slow-pair floor integral](https://github.com/eliottcassidy2000/each-problem/commit/25c1f4f88785745511533447d1c3ea1c351afdd8): literally named physical time cells are retained; the coupling instead keeps the transverse section's actual Haar law.
- Source discussion: [Riemann](https://app.slack.com/archives/C0CR5PHT4LR/p1798352466054589). No unrestricted LRC or finite-direction sharp second maximum follows.
