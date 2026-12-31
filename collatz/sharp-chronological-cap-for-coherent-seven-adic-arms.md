# A sharp forward debt cap on a coherent seven-adic tree

A deduction from the pinned Plasma inputs [T4](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/first_arrivals_uniform.tex#L71-L102) and [L14046, fixed-count collision moment](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14046_power_sums_of_ternary_offsets/_proof.md#fixed-odd-count). This does not certify those source proofs independently. T4 uses the finite-place Subspace Theorem. All logs are binary.

**Result.** The [marked physical seven-adic tree](https://github.com/eliottcassidy2000/each-problem/commit/5bb19fba40e6452de86f88550b226f76244fa70b) can retain the sharp chronological cap **3**, at a linear but not optimized number of shortcuts per digit. The debt is 7J_r−4r, J_r the number of odd departures in the first r shortcuts from the marked child toward seed 5. It never exceeds three at any prefix, including within the intervening path. Every marked start is odd, so three is necessary at step one. This does not bound debt starting at arbitrary unmarked interior vertices.

Here is a uniform lemma, including the reason a very large parent does not spoil the estimate.

## The early and late cuts

Put γ=1−(log 3)/2. Choose H=2n and W=2^H/3^n, L=log W=γH. For any positive target y coprime to three and any named class modulo an odd q≤W^η of fixed finite prime support, with some absolute η>0 sufficiently small, there is for all sufficiently large n an odd x in that class with

    (y−1/4)W < x < yW,    T^H x=y,   J_H=n, 
    T^r x>y for 0≤r<H,     7J_r−4r ≤ 3 for 0≤r≤H.

First, the [full-exponent iteration](https://github.com/eliottcassidy2000/each-problem/commit/ee2f623113956ddcb378a501075e16bb205b1278) applies on **any translated interval** of positive integers of width W. In particular for some δ>0 uniformly in the translation there are at most W^{1−δ} exceptions to

    |J_r − r/2| < L/40 for all r≤H.

To check translation invariance, start with any family of W^{1−o(1)} distinct sites. In a current interval of width 2^{DL+o(L)} carrying that many sites at exponent D, take l∼uL with 0<u<D. A largest common odd-count bin j retains exponent D and j=l/2+o(L) by parity coding in a translated interval (each residue mod 2^l occurs at most width/2^l+1 times). The **same** j for every chosen site means the translated image lies in one interval of width at most

    3^j 2^{−l}(2^{DL+o(L)} + 2^l) = 2^{(D−γu)L+o(L)},

using the normalized affine carry, bounded by 2^l. The center can be arbitrarily large. This interval spans exponentially many periods 3^j since D>u. The sum of squared inverse multiplicities over one period is bounded by 2^{(2−(log 3)/2)l+o(l)} by L14046 at collision order two. Cauchy–Schwarz therefore gives image exponent at least 2D−(D−γu)−2γu=D−γu. Keep one history per image. For any fixed 0<c<1/γ, iterate in a fixed number of steps of size uL with u<1−γc up to floor(cL). This forces some histories to have J_floor(cL)=cL/2+o(L). Were the displayed uniform power saving false, a full-exponent exceptional subsequence would have a common violating grid point with deviation at least L/80, by taking a fixed grid with gaps ≤L/50 ending just before H and using the 1/2 Lipschitz property of the deviation. Contradiction. In particular for r≥L/2 the good set has debt at most −r/2+7L/40<0.

For the early part force the initial parity word 1 followed by K=ceil(A log n) zeros. This gives one dyadic class modulo 2^{K+1}. Fix η<min(δ,1/4). T4 at ζ=1/4, j=K+1 and i=1, combined by CRT with the given odd class, gives at least

    c W / (q 2^{K+1} √n)

strict first arrivals at the exact clock. Its central errors are zero and O(log n). The total modulus is eventually below W^{1/2}. The global late exceptions above are negligible compared with this count.

Inside this CRT progression in the interval, the next floor(L/2) parity bits after the forced word have all probabilities bounded above by twice the fair law for large n: each extension selects one progression modulo q·2^{K+1+floor(L/2)}, which is o(W). This comparison is **before** imposing arrival, not a conditional independence claim. At the end of the forced prefix debt is 3−4K. Under the fair law a future excess over 3 requires some partial sum of the increments −4,+3 to exceed 4K. For fixed small λ>0, (2^{−4λ}+2^{3λ})/2<1, so the exponential supermartingale bounds the probability by 2^{−4λK}. Choose A with 4λA>1/2. Bad early starts are then o(W/(q 2^{K+1}√n)), also negligible. Removing both exceptional sets proves the assertion. The proof actually retains the same order of lower bound with a smaller constant.

## Compiling the digits

Use the three prefix-free exits in [the original construction](https://github.com/eliottcassidy2000/each-problem/commit/5bb19fba40e6452de86f88550b226f76244fa70b). For a parent y and exit e, pad to Y=2^{14−e}(2^e y−1)/3. Apply the lemma to target Y, prescribing the child digit mod 7^h and 1 mod 3. Take q=3·7^h and the first sufficiently large even H with q≤2^{ηγH}. Thus H=O(h) uniformly in the target. Follow the H-step arrival by the 14-step return Y→y. At H the debt is −H/2, and the fourteen steps have one odd departure so raise debt by at most three. The full debt increment is negative, so concatenating down to the root preserves the same cap. If exact balance on the enlarged block is desired, take the central odd count n+6 rather than n on the H-step part. T4 still applies with error 12, the physical scale is W/3^6 and the translated-interval argument is unchanged (choose η smaller, so fixed factors are harmless). The complete block then has n+7 odds and 2n+14 steps and satisfies the original width strip.

This is a physical existence statement with exact ternary and heptagonal marks, not the finite adversarial-trit controller in [the robust game](https://github.com/eliottcassidy2000/each-problem/commit/b939b80d122697518d796e2d5612f0ed0ee11515). The price is an unspecified leading time constant. No claim of unrestricted Collatz descent follows.
