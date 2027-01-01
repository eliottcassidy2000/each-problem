# Every moving window on a generic fast inverse ray covers nearly the full word bank

Use the positive shortcut Collatz first-visit rays, growth threshold and exceptional-set convention of [the record transfer](https://github.com/eliottcassidy2000/each-problem/commit/b2f8309d366b47dd702cd15f83c9cd933b5ca2b7). The [source support argument](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L896-L948) distinguishes individual marks from typical ones. All assertions here are outside a single set of marks null for the gauge h(1+log(1/h)), for every ray at that mark satisfying the growth hypothesis (in particular x_i≥c i^20 eventually suffices).

In the first n parity letters take **any** contiguous interval I of length L and any binary word w of length 1≤b≤log₂ n. Count wholly contained occurrences, including overlaps, and set u=L/2^b, A=log(2n). Uniformly,

    u − O(√(u A)+A) ≤ count(I,w) ≤ u + O(√(u A)+A²).

Constants may depend on the ray, not on n,I,w. Therefore:

* Every window of length ≥C·2^b log(2n) contains **all** b-bit words, for a sufficiently large constant C. In particular no fixed b-word can be avoided for longer.
* Uniform lower relative frequencies hold when u/log n→∞, which also gives total variation convergence of the empirical b-word law to uniform there, by summing its negative part.
* Two-sided uniform relative frequencies hold when u/log² n→∞. The upper and lower thresholds here need not be sharp.

## No factor b for self-overlap

In independent fair bits count occurrences starting in J consecutive positions. Split starts into chunks of length ≤2^b, all but the last of that length. In a chunk of length l put ρ=l/2^b and Z its count. Then E Z=ρ and

    E binom(Z,k) ≤ ρ·2^(k−1)  (k≥1).

Indeed order the starts. After any compatible list, adding a start at distance s after the last has conditional probability at most 2^(−min(s,b)): it needs that many fresh bits, and an inconsistent overlap gives zero. Summing over 1≤s≤2^b costs less than two. This prices full clustering, including a constant word.

Consequently for |t|≤1/8, E exp(tZ) = 1+ρ(e^t−1)+O(ρ t²) by the binomial expansion and geometric bound. Hence E exp(t(Z−ρ))≤exp(Cρt²). Chunks of the same index parity use disjoint letters since b≤2^b. Cauchy–Schwarz on the two parity groups gives the centered exponential moment bound exp(C' J 2^(−b)t²) for |t|≤1/16. Optimizing t in this interval gives two-sided error O(√(J2^(−b) v)+v) with failure ≤2 exp(−v) for v≥1 (enlarge the absolute constant).

## Move back to physical sites

At a tail record z=x_i of bin m=floor(log₂ z), the previous proof gives exponential growth and a mark interval of radius O_ray(m2^(−m)). In the first m−l forward letters of z, l fixed with 2^l>y, require the preceding estimate on all subintervals for every b≤ceil(log₂(2m)) and every b-word with v=14 log(2m). For the count of contained occurrences the difference between the number of letters and allowable starts costs ≤b/2^b≤1 in the mean. The union has O(m³) tests, and by the parity bijection at most O(2^m m^(−9)) bad integers. The g-cost for all their visiting marks thickened by the record radius is summable (take countably many integer radius constants). Therefore all sufficiently large records have these estimates.

For clarity about very early blocks that might not see the chosen b: **the same O(A) one-block upper error still holds** there. If b>ceil(log₂(2m)), truncate w to that shorter length. Its expected count on any part of the block is ≤1. Every full occurrence is counted by the truncation. The lower bound is trivial.

To cover [1,n] start at the least site on the tail from n, then descend by the record chain of the previous proof. Consecutive bin parameters satisfy m'≤ρ₀ m for a fixed ρ₀<1. A complete block has length at most m and at least (1−ρ₀)m−1 since each forward step at most halves the value. The initial bin is ≤n+O_y(1). Intersect these blocks with I; only two end pieces may be partial, besides a bounded initial remainder. For the full blocks the sum of square roots of their lengths is O(√L) by geometric decay, and there are O(A) pieces in all. Reverse words where necessary. Adding the absolute errors and at most b−1 crossing starts per boundary proves the upper estimate.

For the **lower** estimate discard every piece with length <2^b A. The two partial pieces and bounded remainder cost O(A) in expected count. The full small pieces also cost O(A) altogether: starting at the first such piece in descending order its m is O(2^b A), and all later m form a geometric tail. In every remaining piece the additive A error is absorbed by the square-root error. Crossing occurrences need not be deducted since they can only help. This proves the first inequality and the moving-window conclusions.

This is a statement on the specified family of reverse paths. It does not bound an arbitrary exceptional orbit or prove convergence.
