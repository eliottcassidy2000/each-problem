# A marked Poisson law in macroscopic Collatz entrance bands

This is a consequence of the entrance and prefix-resampling lemmas in [Plasma's largest-rise chapter](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/largest_rise.tex), together with the [fair crossing-mark law](https://github.com/eliottcassidy2000/each-problem/commit/f205d0ec57657f4f7f3341714ce955d0d3d8a5c6). It is a random-start distribution, not a forward-duration bound for a named seed.

Sample x uniformly through 2^b and use the shortcut clock. Write K=ρb (fixed ρ>0), z=log_2 K. At each strict running minimum x_i (including i=0), test whether the orbit first gains a factor K before the next strict minimum. Count only crossings through time 6b. A successful start i with crossing time j contributes the mark
     
    (log_2(x_i)/b, ((j−i)−z/μ)/sqrt(z), log_2(x_j/x_i)−z),
     
where μ=3 log_2(3)/4−1. Restrict the first coordinate to compact subintervals of (0,1). On bounded orbits the marked processes converge to Poisson with intensity
     
    (κ_rise/ρ) dt × N(0,3(log_2 3)^2/(16μ^3)) × ν,
     
where ν is the exponentially reweighted tilted ladder overshoot in the fair crossing-mark law. This convergence is asymptotically independent of every bounded terminal test used in Plasma, uniformly, hence also of the cyclic component. Precisely, for a nonnegative continuous test g of compact support in (0,1)×R×[0,∞), and 0≤f≤1 invariant above a cutoff M_b≤b, the expectation of f 1_B exp(−sum g) is
     
    E_b[f 1_B] exp(−(κ_rise/ρ) ∫(1−exp(−g)) dt dNormal dν) + o(1).
     
Here 1_B restricts to bounded orbits. No claim is made at height zero, where escaping components and the cutoff cannot simply be dropped.

## Proof

Use Plasma's geometric entrance intervals [t_j,t_(j+1)) at heights s=b_j and (1−ε)s, beginning above and ending below the compact height support; take ε→0 *after* b→∞. Choose k_0 and ε as in its segment lemma (with a lower linear threshold bound chosen smaller than ρ/2). On B all these entrances occur outside a set of probability o(1) by the visit-deadline lemma, since the last height considered grows linearly in b. Their completions therefore precede 6b with probability 1−o(1). The initial point lies above the first entrance level with probability 1−o(1). On these events each entrance is a strict record, and no successful record crossing can straddle a later entrance: that entrance is already a strict descent below the old record. Thus all marks in the height support are accounted for by those intervals. Initial/terminal grid intervals near the edge of the support can be included with g=0 outside it; use a slightly larger compact height interval in (0,1).

For a segment let W_j=1−exp(−sum of g on its marks), using zero if either entrance is infinite. Above 2^s, deleting the first step leaves W_j unchanged, regardless of boundedness of the orbit. For every weight 0≤F≤1 invariant above 2^{b_(j+k_0)}, we claim uniformly over the selected segments
     
    E_b[W_j F] = q_j E_b[F] + O(ε²+ε ω_g(O(ε))) + o_ε(1),
    q_j = κ_rise ε s/K ∫ (1−exp(−g(s/b,t,u))) dNormal(t)dν(u).
     
Also E_b[W_j W_k]=O(ε²)+o_ε(1) for 0<k−j<k_0. Here ω_g is any uniform continuity modulus of g. These are statements for fixed ε until the final step; s is uniformly comparable to b.

To verify the first statement, the signed comparison (W_j−q_j)F is invariant above 2^s, so apply Plasma's octave-strip lemma. On each octave it supplies, use the same deterministic inner and outer windows and the affine log comparison in the segment proof. Their boundary strips have O(ε² s+1) sites; the fair probability of a K/2 rise starting in a strip is O(ε² s/K)+o(1) by the nonnegative-martingale maximal inequality. Include R=ceil(C log b) sites of padding, where C is fixed sufficiently large. An excursion that starts more than R before a window's end and crosses after the end must have a nonnegative log displacement over a stretch of length at least R. The probability that any such stretch in the octave window has physical nonnegative displacement is o_ε(1), by the fair Chernoff bound and the exponentially small affine errors (using slack 1, for example). The same estimate excludes a short-lookback local minimum that is not a record from the segment start. For displacements of length ≤R there are no fair ties: 3^a and 2^d are different. Their logarithms differ by at least a negative power of b, using their integer separation and d≤R. Thus all local record and descent signs agree with the physical signs away from the exceptional set. A physical tie at one of those distances is impossible on this comparison.

Compare the first crossing at threshold K to the fair first crossing at K(1−b^(−10)), which is below the physical-to-fair uncertainty band only in the safe direction (the uncertainty itself is exponentially smaller). If the latter overshoots its threshold by more than 3b^(−10) in log_2 units, the crossing index is identical in both walks. Otherwise the one-excursion conditional probability of this narrow interval tends to zero by the continuous limiting overshoot law, so the expected number of such attempts in O(εs) possible positions is o_ε(1). In this estimate the local backward record check can even be discarded. At crossings with unchanged index, the overshoot marks differ by an exponentially small amount; the duration mark uses the same z. Freeze the height mark at s/b with cost O(ω_g(O(ε))) per successful start; the expected count is O(ε). All unweighted exceptional estimates also bound their versions weighted by F.

Now use the deterministic fair-word functional on the inner window. Prefix resampling reads F at the later state, and makes the word conditionally uniform given its count. The count outside the central window has o_ε(1) mass. For the remaining counts, the expectation of the sum of the individual scores 1−exp(−g) is q_j+O(ε²)+o_ε(1) by the fixed-count local mark proof; the inner length is (ε s/γ)(1+O(ε)), and D_rise/(μ_- γ)=κ_rise. The expected number of pairs of successes is O((εs/K)^2)+o_ε(1) by the disjoint-interval test from that proof. Replacing the sum by 1−exp(−sum g) therefore costs O(ε²)+o_ε(1). The octave error O(1/s) is absorbed. This proves the weighted estimate. To get the nearby-pair claim apply Plasma's nearby-pair estimate, or its two disjoint-window argument with each threshold K.

For the iteration, let G_j=f 1_B ∏_{k≥j}(1−W_k) over selected segments, with unselected ones assigned W_k=0. The expectation drop when adding segment j is E_b[W_j G_(j+1)]. Omitting the next k_0−1 factors inside this drop costs O(ε²)+o_ε(1) by the nearby-pair bound. Apply the weighted estimate to G_(j+k_0), then restore the missing factors in its mean at cost O(ε²)+o_ε(1), using q_j=O(ε) and the one-segment probability bounds. Iterate the resulting scalar recurrence; there are O(1/ε) segments and 0≤q_j<1. First let b→∞ for fixed ε, then let ε→0. The total error tends to zero, and the product tends to the asserted Laplace functional by a Riemann sum and Σ q_j²=O(ε). This also proves the stated uniformity in terminal tests.

The nested-window estimates here test the named first crossing, not an arbitrary pair witnessing the same rise. The overshoot continuity bound is what makes this change of observer safe.
