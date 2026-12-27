# A log-cubed physical test bank from sampled martingale overshoots

The [two-ended sparse Collatz mesh](https://github.com/eliottcassidy2000/each-problem/commit/5db292f098dc56bd501bf8c9c1099251c8b6a1fd) can be thinned from O(log^4 k) to O(log^3 k) times. For both the unrestricted Bernoulli tilt and any fixed forbidden odd-run length L>=3 with its Perron tilt, the resulting all-visit bound for an actual injective positive orbit is

    V(X) = O( X^H (log X)^(-3/2) (log log X)^(3 kappa/H) ).

Here H and kappa are as in the linked proof. In particular 3 kappa/H≈1.54137 for unrestricted orbits and ≈33.3583 for no-111. This does not prove convergence. The gain is the disappearance of the exceptional interpolation event: only the *conditional* overshoot at the crossing grid time is charged.

## Sampled ballot lemma

Let M be the bounded-increment centered martingale obtained from the tilted walk by its bounded state corrector. Uniformly over states, the probability that the future increment over l steps has either weak sign is at least a fixed p>0 for every l>=0. For large l this is the nondegenerate finite-state CLT from the preceding proof. For the finitely many small l, follow consecutively an increment of the required weak sign, which exists by conditional mean zero; the smallest positive transition probability is fixed. Bernoulli is the one-state case. Moreover conditional second moments of l increments are O(l). The one-step variance need not be uniformly positive; sampling at multiples of a sufficiently long fixed block ensures the conditional variance over each such block is bounded below in either time direction.

Let 0=s_0<s_1<...<s_J=n<=k be sample times at multiples of that block length, having gaps Δ_i≤C(1+ε²s_i) and successive positive times comparable. We will use ε=1/log k. At sample time s_i let the lower wall be −g(s_i) with g(t)=A+C0 log(t+2), A>=1 (C0=0 is allowed). The survival probability through n is O((A+1)/sqrt(n)), uniformly in k and n for this grid.

**Conditional overshoot.** Suppose the previous sampled value is above the next lower wall, and consider the unsampled steps of the current gap. If the sampled value is at or below the next lower wall, the walk must have crossed that fixed level during the gap. Stop at its first ordinary-time crossing. It overshoots by at most the increment bound. From that point, the chance to finish the gap still at or below the level is at least p, by the weak sign property. Conditional on the first crossing, the terminal distance to the level has second moment O(1+Δ_i) and first absolute moment O(1+sqrt(Δ_i)). Integrate over first crossings and divide by the probability of *sampled* crossing, which is at least p times the first-crossing probability. Hence conditional sampled-overshoot moments are O(sqrt(Δ_i)+1) and O(Δ_i+1), regardless of the incoming state/value. The upper wall has the same estimate. The previous lower wall is higher than the next one, so the premise applies whenever the walk was alive at the previous sample.

**Stopping calculation.** Stop Z at the first sampled lower hit or upper hit at h=sqrt(n), or at n. Write U_i for survival of only the lower wall through s_i, and set G(t)=1+g(t)+ε sqrt(t). The first overshoot bound gives

    E M_Z^- ≤ C E G(Z)
      ≤ C [G(0)+ sum_(i<=J) (G(s_i)−G(s_(i−1))) U_(i−1)] =: B_n.

At a lower hit, the sampled second-moment bound gives O(g(Z)^2+Δ_i+1) conditional on that exit time. If A≥sqrt(n) the desired survival inequality is trivial. Otherwise these second moments are O(h G(Z)). Non-exiting negative values are bounded by g(Z). The positive contribution at an upper hit is O(h²+Δ_i+1) conditional on its exit time, and the upper-hit probability is at most E M_Z^+/h = E M_Z^-/h. Non-exiting positive values are at most h, so E M_Z²=O(h B_n). By the variance lower bound on fixed blocks and optional stopping, E Z=O(h B_n). Lower-wall survival through n implies an upper hit or Z=n; its probability is thus O(B_n/h).

Apply this estimate at each horizon s_j with upper wall sqrt(s_j). With v_j=sqrt(1+s_j) U_j, the resulting discrete Gronwall kernel has total mass at most a constant times

    sum_i (G(s_i)−G(s_(i−1)))/sqrt(1+s_(i−1))
      ≤ C1 [1+ ε log(1+k)].

Indeed adjacent times are comparable, and the corresponding integrals for log(t+2) and sqrt(t) away from zero are respectively bounded and logarithmic. The first interval is bounded. This gives v_j=O(A+1) uniformly, proving the sampled lemma without any interpolation or failure union bound.

## Physical application

In each outside third use local time s, beginning at that third's relevant endpoint (reverse the last third). Use fixed-block dense samples up to a sufficiently large constant times (log k)^2, then spacing proportional to s/(log k)^2, rounded to the same block grid. Take the first/last-third lengths to be fixed-block multiples, leaving the middle of comparable length. The resulting two meshes have D=O(log^3 k) physical test times, including global time k. Apply the same variable physical hit height as in the prior hybrid proof: in the early third take the larger of X/(B D^(1/H)) and the summably allocated early cutoff; use the constant X/(B D^(1/H)) in the last third. The two contributions to successful-hit counts are a summable early-band charge and D times the smaller-height count, with an arbitrarily small induction constant by fixing large B.

The sampled lemma at A=O(1) applies to the early wall. For a terminal unit bin j above the final wall, the backwards last-third wall has A=O(j+1), so the two survival factors are O(k^−1/2) and O((j+1)k^−1/2). Bounded state correctors only shift the walls by O(1). Middle concentration costs k^−1/2 by conditioning on both interface states and using the same finite-state bridge argument as before; those interface transition probabilities are bounded below for a long middle block by primitivity. Sum the tilted terminal bins to get O(X^H k^−3/2 D^(kappa/H)). Induction now yields the claimed log-log factor. The tilted walks are only devices for counting distinct words, and every success is still charged to a smaller *actual* visit.

## Archive lenses

* [Discretization and aliasing ledger](https://github.com/eliottcassidy2000/math/commit/e91d7a5ea8ec637c87de85d5e5cb3d7b0ff1cfa6): the observable is sampled; here the exact crossing moment replaces a blanket between-samples reconstruction promise.
* [LRC first-doubling seam](https://github.com/eliottcassidy2000/math/commit/2fc96c106733216c4dae90bb036071c28fdd58e1): identify and control the first scale before using a repeatable law; here the dense part starts the geometric mesh without a small-time rounding loss.
* [Leader-ledger climb stopping times](https://github.com/eliottcassidy2000/math/commit/0a35117477206570d4ae6c1a0bea0725fe3ec987): retaining the first handoff makes an integrated charge possible; here the first within-gap crossing supplies a conditional bound for the observed boundary hit.
