# A Rayleigh law for a rare Collatz stopping clock and its 7/4 suffix reserve

This is an implication from two inputs recorded by Plasma AI, not an independent verification of those inputs and not a proof of convergence. The sampling here is **uniform on integers through X**, not reciprocal weighting of starts or weighting of inverse paths.

## Inputs and claim

Use the shortcut T (halve an even; send an odd to (3x+1)/2). Let V denote starts visiting 1. Use the [L13856 statement](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13856_the_mean_terminal_valuation/_index.md) and its [proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13856_the_mean_terminal_valuation/_proof.md): specifically the one-trit total variation estimate (1), and existence of a positive natural density ρ of V. We do **not** set ρ equal to 1. The [neighboring L13857 argument, §§1–3](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13857_the_reciprocal_mass_of_one_power/_proof.md) uses the same allowance variables for an integrated, fixed-terminal problem. Here we stop before the small-input range and retain the entire endpoint tail.

All logarithms are binary. Put θ=log₂3, γ=1−θ/2, B=log₂X, N=B/γ. Let J be odd departure count, D_t=2J_t−t. For x in V put τ=first hit of 1, d=−D_τ and M=max over **all** t≥0 of D_t, including the subsequent 1,2 loop. For an integer a≥0 write E_a={x in V : M≤a}.

**Uniform small-allowance result.** Along any sequence a=o(√N), for every fixed z≥0,

    Pr(E_a and a+d ≥ z√N)
       ~ ρ (a+1) √(2/πN) exp(−z²/2).                        (A)

Here √(2/πN) means √(2/(πN)). On E_a the conditional law of d/√N is standard Rayleigh (tail exp(−z²/2)). If a tends to infinity the extra mark M/a tends jointly to an independent uniform [0,1] variable; for fixed a the independent mark M tends to discrete uniform on 0,…,a. This follows by applying (A) with smaller allowances and shifting the threshold by o(√N), using continuity at zero. In particular, conditional on M=0 the actual first-hit time has a **one-sided** fluctuation.

Put h=τ−2 (first hit of 4 except for 1 and 2), F_t=7J_t−4t, and R=max over 0≤t≤h of F_t, minus F_h. The joint conditional law on E_a is

    ((N−h)/√N, (R−N/2)/√N)
           ⇒ (θ/(2γ), 7/2−θ/(4γ)) · Z,                    (B)

with **one common** standard Rayleigh Z. Thus the two contributions to log critical height cancel at this scale. This is a restriction of the [corrected weight calculation](https://github.com/eliottcassidy2000/each-problem/commit/a010cb9b6bf8e0d2a56b958ddcbc0a32ff9a59ce) to a rare but finitely decidable set. The clock D is not the debt F.

## Proof of (A)

Let P fix odd x, P(x)=(3x+2^v₂(x))/4 on evens, and let H be the 2-valuation at its fixed point. Away from odd numbers and powers of two this decreases by a factor at most 5/6. Write h_r(x)=H(2^r x), h_{−1}=0. Rewriting the argument if x is even and applying P once otherwise gives h_r(x)=h_{r+1}(Tx) on evens and h_{r−1}(Tx) on odds. Thus the allowance changes to r−D_t until it goes negative. A positive answer requires reaching a power of two, so requires visiting 1. At 1 we have h_s(1)=s. Positivity at that visit is precisely survival through the following odd step too. Consequently

    h_r(x)>0 iff x∈E_r, and then h_r(x)=r+d(x).

For integer k≥1 define G_r(b)=2^(−b) times the count of x≤2^b with h_r(x)≥k; G_{−1}=0. The input trit estimate of L13856 applies uniformly in r and k: the truncated excess, its maximum, and the exact endpoint decide this indicator, by the allowance identity. Splitting into even and odd inputs as in L13856, odd images run through the class 2 mod 3 up to (3·2^b+1)/2. Hence

    G_r(b) = ½ G_{r+1}(b−1) + ½ G_{r−1}(b+θ−1) + O(b^−2).     (1)

The half-unit rounding costs O(2^−b). In contrast with normalization for mean valuations we keep the fair walk **killed** on first reaching −1.

Start at (B,a), stop on killing or when b≤L with L>3 fixed. Write A_t=a+S_t for the unrestricted simple symmetric walk. Then b_t=B−γt−θ S_t/2. The two stopping events cannot first occur together, since a downward allowance step increases b. Before stopping, t≤(B−L+θa/2)/γ+1. Accumulated error from (1) is

    O(1/B) + O((a+1)/(L√B)).                                (2)

In fact through floor(B/2) the cutoff is still ≥B/2. The probability of surviving to that time is O((a+1)/√B) by reflection. Starting anywhere still alive, the conditional mean increase of 1/b is at least γ/b² by convexity, because the mean b increment is −γ. Since the terminal b exceeds L−1, telescoping gives remaining expected cost ≤1/(γ(L−1)). This survival factor is essential for a rare-event statement.

For clarity, on the unrestricted walk let σ be the first cutoff crossing and m=⌊N⌋. Apart from probability exp(−c B^(1/3)) up to a constant factor, |σ−m|≤2B^(2/3), by a fair-walk maximal tail bound applied before m+2B^(2/3). For each fixed η>0 the probability that the walk changes by more than η√N from time m anywhere in that window is also exponentially small in B^(1/3), by the same bound on the left and right increments. These estimates follow directly by summing the single-time bound 2 exp(−u²/(2t)) from the fair-sign moment generating function. Integer endpoints can be rounded outwards.

Reflection at −1 gives the exact formula for integer l≥0:

    Pr(min_{i≤t} A_i≥0, A_t≥l) = Pr(l−a ≤ S_t ≤ l+a+1).       (3)

Indeed the reflected contribution is the tail from l+a+2. There are exactly a+1 allowed lattice points of the correct parity. Stirling's formula at l/√N→z and t/N→1 gives (a+1)√(2/(πN)) exp(−z²/2) times (1+o(1)). Taking l=0 at both window ends shows switching survival from σ to m costs o((a+1)/√N). Sandwiching endpoints by thresholds displaced by η√N, then sending η to zero, transfers (3) to σ. In particular any fixed bounded terminal allowance has negligible surviving mass, even at a=0.

At the cutoff L−1<b_σ≤L only finitely many x are tested. For visitors among these x the numbers |d(x)| and M(x) are bounded by a constant depending on L alone. Outside a bounded allowance region and a bounded strip about k, the exact terminal G therefore equals

    1[A_σ≥k] · 2^(−b_σ) # {x≤2^b_σ : x∈V}.

Both discarded regions have negligible surviving mass for fixed L by (3) and continuity. The last factor differs from ρ by at most the supremum of its density error over (L−1,L]. Put k=max(1,⌈z√N⌉), use (2), divide by (a+1)/√N, take B→∞, **then** L→∞. This proves (A). No quantitative hitting-time bound for the finitely many visitors at the cutoff is needed.

The same proof with a/√N→u>0 gives the unnormalized tail ρ[Φ(z+u)−Φ(z−u)], where Φ is the standard normal CDF: use the ordinary central limit theorem in (3). The small-allowance formula cannot be obtained simply by substituting u=0 in that weak limit.

## Physical first-hit and reserve calculation

Before the first hit all visited integers are distinct. The log carry C, the sum of log₂(1+1/(3x_i)) over odd departures, is therefore O(log(2+τ)) by a harmonic sum. Taking logs of the exact forward equations gives

    log₂ x = γτ + θd/2 − C.

On E_a, d≥1−a, so τ=O(B+a+1) even deterministically. Conditionally, log₂ x = B+o_P(√N) because deleting starts below 2^(B−η√N) costs exponentially less than the mass in (A). Hence (N−h)/√N = θd/(2γ√N)+o_P(1). The exceptional starts 1 and 2 are negligible.

Now F_t=(7D_t−t)/2. Its running maximum through h is between zero and 7a/2. Also D_h=−d+2. Thus R=h/2+7d/2−7+O(a). Substitution proves (B). With b* = θ/(7−4θ), the fluctuation of h+b*R vanishes after scaling by √N: indeed h+b*R=(1+b*/2)N+o_P(√N). A large variation in the suffix reserve is compatible with small variation in the sum. Neither (A) nor (B) determines ρ.

[Finite replay](allowance-window-replay.py): 458,752 exact terminal tests for x≤65,536 and a=0,…,6, and both reflected point probabilities and tails through step 80. These check the identities, not the asymptotic input from Plasma.
