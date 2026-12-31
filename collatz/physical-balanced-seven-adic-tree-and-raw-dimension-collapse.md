# A balanced seven-adic boundary on physical Collatz paths, with sharp synchronized cost

Use the shortcut T, halving evens and sending odd x to (3x+1)/2. The [guarded Cayley survivor](https://github.com/eliottcassidy2000/each-problem/commit/a4c3b1abcc7520dadbe68431854d23e7781ae537) has an address space on {−1,0,1}. There is a literal physical realization at **marked levels**, not just the same count of nodes. Its clock is necessarily nonstationary.

For a word w=(d₀,…,d_{h−1}) put a(w)=Σ d_i 7^i. Mark y_empty=5. We require distinct positive odd integers y_w prime to three with

    y_w ≡ a(w) mod 7^h,      T^{H_w}(y_w) = y_parent(w)

for every nonempty w, by first visits. Thus a next digit extends the *same* physical inverse path and preserves every old address digit. All marked integers lie in the known basin. We retain a single child per label. Sibling raw segments can share an initial stretch, but we will separate them within fourteen steps. The raw tree has at most two children; this is not a one-step ternary subtree.

## An elementary construction with a genuine digit register

At every parent y choose the three smallest exponents e in [3,14] for which F_e(y)=(2^e y−1)/3 is an integer prime to three. There are four choices: modulo 9 the six powers cycle over all units, and two per six give 2^e y equal to 4 or 7 mod 9. Label these three exits in order by −1,0,1. They are prefix-free: e−1 inverse doublings followed by an odd predecessor. This specifies the branch **before** imposing the next residue.

After the exit, append any positive odd ancestor in class a(w) mod 7^h and 1 mod 3. This is possible by the [buffered progression lemma](https://github.com/eliottcassidy2000/each-problem/commit/d30fd3d5015a65245bb1e1756040ebd31fb8b5b6) applied at the odd unit F_e(y). Equivalently use the [joint phase controller](https://github.com/eliottcassidy2000/each-problem/commit/d5592980e09254b41d5adc9c5d54f414ce3b19d0). Choose the least valid length and break ties by the least integer. The seed 5 reaches the 1–2 cycle and is not periodic, so no path above it can repeat. The forced distinct exits and deterministic forward paths exclude mergers. This proves elementary existence, with no short-clock assertion.

## Sharp synchronized clock using a source estimate

For every fixed small η>0, at level h use the same H=2n shortcuts with n odds from every child back to its parent. Put γ=1−(log₂ 3)/2, W=2^H/3^n. After the exit pad by 14−e doublings to Y=2^{14−e} F_e(y), still a 3-unit. Use the [fixed-time supply theorem T4](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/first_arrivals_uniform.tex#L71-L102) with terminal Y, H'=2n−14, n'=n−1, W'=3W/2^14, modulus 6·7^h and ζ=1/4. Prescribe x odd, 1 mod 3 and a(w) mod 7^h. Here the dyadic prefix length is 1, its imbalance is one, the time imbalance is −12 and the odd prime support is fixed. The estimate is uniform in Y, not an average over targets.

Choose n sufficiently large for the theorem, and the least such n with 6·7^h ≤ (W')^{1−η}. Then for each parent and each digit we can take a child x satisfying

    (y−1/4) W < x < y W,

since Y W'=(y−2^{−e})W and 2^{−e}+3/(4·2^14)<1/4. This fixes the same clock at a whole level. For each fixed η the threshold may be ineffective. By decreasing η in sufficiently slow stages, we can take

    H_h = (log₂ 7 / γ + o(1)) h = (13.5281989… + o(1)) h.

Conversely, for any synchronized children with H=2n and n odds in the displayed strip, the siblings lie in the same class mod 7^{h−1}. Three distinct integers in it span at least 2·7^{h−1}, so W/4>2·7^{h−1}. The leading constant is sharp under those restrictions. This part uses the pinned Plasma estimate, including its Subspace Theorem input, not an independent audit of that paper. It does not impose a bounded prefix debt or a robust game against adversarial trits.

## The two boundary metrics cannot agree

The marked integer along a ray converges in Z₇ to Σ d_i 7^i. Two such limits whose first different digit is i have distance exactly 7^{−i}. The corresponding real point Σ d_i 7^{−i−1} has distances comparable with 7^{−i}, since the first different digit outweighs all later differences. Thus the boundary identification is bi-Lipschitz and has dimension log 3/log 7 (cover by 3^h cylinders and use the equal mass measure). Prepending digit d acts on the limit as z↦d+7z, a Banach contraction by 1/7 on the seven-adic side. This acts on **addresses**, not on the individual physical macro.

In contrast the image of these rays in the **raw inverse-bit metric** (2^{−l} for l shared bits) has Hausdorff dimension zero. This holds for *any* such coherent one-witness-per-word tree. Indeed, if infinitely many macro lengths on a ray are bounded by a fixed constant, one nonempty inverse word repeats along a subsequence. With length t, j odds and carry C this word obeys

    3^j y_child = 2^t y_parent − C.

Along the subsequence both ends tend to the same seven-adic limit z, hence z=C/(2^t−3^j), rational. The denominator is nonzero. There are only countably many such rays by digit uniqueness. For the rest the macro lengths tend to infinity. For every integer A>0, eventually the raw depth at level h is at least Ah. Split by the starting level of this inequality. Each part has a cover with ≤3^h cylinders of diameter ≤2^{−Ah}, so has dimension at most log₂3/A. Use countable stability and send A to infinity.

For the synchronized construction the raw elapsed time at level h is asymptotic to (log₂7)/(2γ) times h², and log₂ y_w is asymptotic to (log₂7)h²/2 by multiplying the strip bounds. Unlike a [fixed finite set of macros](https://github.com/eliottcassidy2000/each-problem/commit/b1572d9cf2e897f1b3fb3b9bd5ac034b731149b0), unbounded clocks let the physical endpoints themselves converge. Unlike the [seven-step tile](https://github.com/eliottcassidy2000/each-problem/commit/83bd6cd6a1ee48bce128fdbb523fd59ef3b10867), every marked step here has debt −H_h/2 in the synchronized construction. Neither the contraction nor the existence of this chosen subtree proves Collatz.
