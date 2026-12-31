# From a terminal Rayleigh variable to the entire physical ballot path

**Conditional input.** Assume the visiting set V for the positive shortcut has a positive natural density ρ (the density input used in [Plasma L13856](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13856_the_mean_terminal_valuation/_index.md)). We do not identify ρ with 1. Below we give the needed extension of the [L13856 trit argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13856_the_mean_terminal_valuation/_proof.md), rather than assuming its endpoint estimate applies to an arbitrary function of the orbit. Compare the [terminal allowance proof](terminal-allowance-rayleigh-and-seven-quarter-reserve.md).

## Result

On odds T(x)=(3x+1)/2 and on evens T(x)=x/2. Let J_i count odd departures to time i, D_i=2J_i−i, and M=sup D_i including i=0 and the continuing 1,2 loop. Choose x uniformly through X. Put B=log₂X, θ=log₂3, γ=1−θ/2, N=⌊B/γ⌋. For any nonnegative integer a=o(√N), condition on

    E_a = {x reaches 1 and M ≤ a}.

This is a finite test by the decreasing-map identity in the terminal proof. Its probability is asymptotic to ρ(a+1)√(2/(πN)). In the uniform topology on continuous paths, with linear interpolation,

    (a−D_{⌊Nt⌋})/√N,    0≤t≤1,      converges in law to standard Brownian meander.

The shift by a is immaterial on this scale. If a tends to infinity, the limit is jointly independent of the uniform [0,1] marks x/X and M/a, which are independent of one another. For a fixed, replace the last mark by M uniform on {0,…,a}. In particular the Rayleigh variable of the terminal proof is the endpoint of this same path, not an independent noise. The first-hit time and 7/4 reserve in that proof use this endpoint.

The control needed for tightness is not just the maximum from time zero. We transfer **both extrema on each of any fixed number of time intervals**, with constants independent of the locations. The number of intervals need not be uniform in the requested accuracy.

## 1. An exposed prefix inside a trit comparison

Use the reversed geometric-gap notation of L13856. For independent gaps with P(g=j)=2^(−j), j≥1, put s_i=sum through i and Y_p=sum over 1≤i≤p of 3^(i−1)2^(−s_i). For a block of p gaps, form its binary string in reverse time by concatenating g−1 zeros followed by a one per gap. Mark by s_p and the minimum and maximum partial sums of its ±1 walk including zero. These marks compose by addition and translated extrema, and have joint entropy O(log(2p)) since each is bounded in absolute value by s_p and E s_p=2p.

Define I_h(p) as the expected squared modulus of the conditional third-root Fourier coefficient of ternary digit h of Y_p given the marks and digits through h−1, numbering from 1. As in the source, for 1≤k<min(h,p),

    I_h(p) ≤ I_h(k) I_{h−k}(p−k).                            (1)

Indeed expose both blocks' marks and their low digits separately. In Y_k + 3^k 2^(−s_k)Y' the remaining digit is then a translation of the sum of two independent digits up to multiplication by a ternary unit. Conditioning back uses convexity. The same proof works with the indicated extrema instead of only one minimum.

With l=ceil(s_p/θ), the sum of the expected digit defects, restricted at digit h to h≤l, is O(log(2p)). For completeness, B_i=2^s_i Y_i is odd with B_1=1 and B_i=3^(i−1)+2^g_i B_{i−1}. The quotient floor(B_p/3^l) has mean ≤E Y_p=p/3, hence entropy O(log(2p)) (compare to geometric probabilities). From it, the marks and l digits one recovers B_p, then all gaps by successive valuations and the total. Gap entropy is E s_p, within O(1) of θ E l. The conditional entropy deficit from the uniform trits therefore sums to O(log(2p)); at each digit it bounds a constant times the squared Fourier coefficient by convexity of x log x.

Here is the slack for revealing a prefix. Write A_m(v)=I_{v+m+1}(v). This is nonincreasing in v by (1) with k=1. For 0≤m≤v/10 and integral v≥1,

    A_m(12v) ≤ A_m(v) · O(log(2v)/v).                         (2)

Average A_m(j) over 11v≤j<12v and split off 10v gaps by (1). The first factors are I_{j+m+1}(10v) at distinct digits through 12.1v. Their sum is O(log(2v)): truncation at l costs O(1), since s_{10v} has mean and variance 20v and 12.1θ<20. The other factors are ≤A_m(v). Iterate (2) twelve times starting at floor(p'/12^12), then use monotonicity. For p' large and 0≤m≤p'/12^14,

    I_{p'+m+1}(p') = O((log(2p')/p')^12).

For a fair parity word of length d with p≥d/4 ones, take m=⌊d/12^16⌋ and p'=p−m. Expose the last m reversed gaps in full, keeping only marks of the first p' reversed gaps (and the needed residue digits). The first m forward bits, including any initial zero padding, are thus known. We also know the extrema and total of the remaining suffix after these m forward bits: it is made of known fragments and the reversal of the first block. Reversal sends partial sums to total minus complementary partial sums. Given those m gaps, the digit at p+1 of Y_p differs from that of Y_{p'} by a known translation once the first p digits of Y_{p'} and s_{p'} are given. Its mean absolute trit error is O((log d/d)^6), by Cauchy–Schwarz. The passage from geometric lists to fair words uses the mark-measurable multiplier 1[s_p≤d] 2^(s_p−d)≤1 separately for each p. Summing over p loses at most d. Words with p<d/4 cost exponentially little.

Concretely, through 2^b, a word sends inputs in class j mod 3 to the progression with endpoint residue Y_p+3^p 2^(−d) j mod 3^(p+1), in the interval (Y_p,Y_p+3^p 2^(b−d)]. This follows by the parity-word bijection modulo 2^d and the affine formula. Moving the interval to start at zero costs O(2^(d−b)) after summing over words, since 0≤Y_p<3^p. Each normalized progression measure has mass ≤1+3·2^(d−b) after factoring out 2^(−d). Replacing the final digit by a uniform one removes j. This proves total absolute mass error O_c(b^−3) between the full sample and each class sample for cb≤d≤b/2, c>0 fixed, while retaining:

* the first m forward bits;
* total and both extremes of the suffix up to d;
* the **exact** integer T^d x.

All assertions about retained information are in the sampling estimate. The late parity tape is not claimed independent of this integer.

## 2. A gap between observation times

Let there be at most K prescribed nonnegative integer dates, possibly depending on X. Use K+1 test lengths starting with d₀=⌊b/2⌋ and setting d_{i+1}=⌊d_i/12^16⌋. For fixed K all are ≥c_K b for sufficiently large b. Some interval (d_{i+1},d_i] is free of dates. Apply §1 at d_i. All earlier requested dates are in the exposed prefix, all later ones are read off the exact endpoint and total. Any requested interval spanning the gap uses its two extrema, recoverable from §1. Thus the trit comparison holds for arbitrary bounded functions of the values at those dates, both extrema in the intervals they delimit, the all-time upper barrier, and membership in V. The last two require only the known prefix summary and future of the exact endpoint (V is invariant). The same holds with a fixed accumulated prefix and shifted dates: no extra memory of the unknown future is involved. This is why one does not have to keep a growing list of checkpoint pairs inside the entropy bootstrap.

## 3. Stopping the integer recurrence

Test such a marked vector by a function bounded by 1, restricted to E_a. Use unnormalized averages 2^(−b) times the sum for x≤2^b. Splitting by parity gives the two child expectations with weights 1/2: the allowance walk goes up one on an even departure and down one on an odd, and b changes by −1 or θ−1, respectively. Append the actual sign to the already fixed history; kill at allowance −1. The even term is exact. The odd term uses the just-proved comparison of the class 2 mod 3 to all integers at the new size; the half-unit rounding at the right endpoint costs O(2^−b). Thus each split costs at most C_K b^−2. The history-dependent test is allowed because its residual observation has at most the same number of dates.

Stop when b≤L (L large and fixed) or killed. Writing S_t for the unrestricted fair walk from zero, allowance is a+S_t and b_t=B−γt−θS_t/2. Through B/2 steps the total error is O_K(1/B). Survival to then costs O((a+1)/√B) by reflection. For the rest, the conditional expected increment of 1/b is at least γ/b², by convexity, until stopping, with b>L−1 at the end. Telescoping gives total error

    O_K(1/B + (a+1)/(L√B)).                                  (3)

This is small **relative** to the rare mass after taking B→∞ and then L→∞.

Here are details of the final replacement. Let σ be the unrestricted first cutoff of b. With probability 1−O(exp(−c B^(1/3))) it lies within 3B^(2/3) of N, by the fair-sign exponential bound and a union bound. The same estimates give oscillation o_P(√N) throughout this window even after conditioning on an event of order (a+1)/√N: for each fixed ε>0 the exceptional probability for oscillation ≥ε√N decays exponentially in B^(1/3). By reflection,

    Pr(survive t, a+S_t ≥ l) = Pr(l−a ≤ S_t ≤ l+a+1),   l≥0.

There are a+1 points of the required parity. Stirling's formula for t/N→1, l/√N→z≥0 yields (a+1)√(2/(πN)) exp(−z²/2) asymptotically. Comparing survival at the window endpoints proves the survival events at σ and N differ by o((a+1)/√N). In particular the surviving allowance at σ escapes every fixed bounded interval in probability.

Only finitely many actual integers y≤2^L remain at the cutoff. The visitors among them have uniformly bounded D for all future times, with a bound depending on L alone. Thus except for negligible surviving mass all visitors qualify, and nonvisitors do not. Their effect after σ on the scaled path is within O_L(1/√N) of holding it constant. The random stopping window estimate lets us use the actual fair walk through N instead. The remaining multiplier is the visiting density at log cutoff b_σ in (L−1,L], uniformly within o_{L→∞}(1) of ρ. Apply this to bounded Lipschitz functions of scaled marked vectors. Combining with (3) proves the asserted event probability and transfers each fixed vector of positions and interval extrema to its fair-walk counterpart conditioned to survive N.

## 4. Fair walks and tightness

For a=0 use the classical nonnegative-walk meander limit; see [Caravenna–Chaumont, §3, (3.3)](https://arxiv.org/pdf/math/0602306). For clarity here is why the same limit holds for a=o(√N). Bias the surviving walk by (A_N+1)/(a+1), where A_t=a+S_t, relative to the **unconditioned** path probabilities on survivors. This is a probability by the killed harmonic function j+1. Couple these transformed walks for starts a and 0 as follows. Draw U uniformly from 0,…,a; take W_t=2U−a+S_t, L_t=max(U,max_{i≤t}W_i) and Y_t=2L_t−W_t. Conditional on Y history, L_t is uniform on 0,…,Y_t: each downward W step raises Y, and the extra upward W step at the maximum also raises Y with the new maximum; all other upward steps lower Y. This proves the induction and gives upward probability (Y_t+2)/(2Y_t+2), the transformed transition. The two Y paths driven by the same S differ by at most 3a. Unbias by √N/(A_N+1) and normalize. The contribution below ε√N tends to zero uniformly as ε decreases to zero by the reflected survival formula above (its limiting relative mass is 1−exp(−ε²/2)); truncating the inverse weight elsewhere and coupling proves the same conditional limit.

Consequently the transferred marked vectors converge to those of the meander. To see tightness, subdivide [0,1] into m fixed equal intervals. The modulus on distances ≤1/m is bounded by twice the largest interval range. Each range is the difference of the two extrema already transferred (rounding dates changes scaled values by ≤2/√N). For any threshold use the closed-set upper bound for this finite vector and then send m to infinity. The limiting continuous meander has vanishing mesh ranges. This proves the full functional limit without interchanging m and B.

Finally restricting to x≤uX for fixed 0<u≤1 changes the time horizon by O_u(1) and the rare-event mass by an asymptotic factor u when divided by X. Replacing a by any smaller allowance with asymptotic ratio (a'+1)/(a+1) changes the conditional mass by that ratio and shifts the scaled path by o(1). Applying both restrictions at once proves the two extra independent marks. The terminal excess d=−D_τ from the first-hit proof can be retained too: take the infimum and supremum of D from N onward as two further observations. At the stopped visitor these are within O_L(1) of the cutoff value if σ≤N; otherwise the stopping-window bound applies. After the first hit the loop has range one, so d/√N has the same limit as the path endpoint. This observation uses that D_τ is one of the two recurrent values even if the visit precedes N.

No assertion of survival for an individual unknown orbit follows. The result only describes sampling conditioned on a finite positive outcome of the decreasing map.