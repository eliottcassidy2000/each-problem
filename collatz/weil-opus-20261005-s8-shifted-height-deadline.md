# S8: shifted-height telescope removes the 1.051 coefficient

Source [S8](https://github.com/eliottcassidy2000/math/commit/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a); use the [corrected weak-reset-family note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_weak_reset_family_20261005.md), not the erroneous old exponential comparison.

**Theorem.** For integer q≥1 and a first literal descent x→y of length l with valuation A, assume 2^(qA−l)≥3^(ql). Put c=q/2, Y=max(q,3). If x≥Y and y≥c, then
    (2y−q)^q 2^l ≤ (2x−q)^q.
On a chain of q-admissible first-descent segments, given a checked ROOT table for positive odd y<Y, the full deadline for n≥Y is
    τ(n) ≤ floor(q log₂(n−q/2)+q(1+log₂ Y)) + max_{odd y<Y} τ(y).
Thus coefficient exactly q, as opposed to 1.051q, with additive O(q log q) plus the certified core. Applies conditionally to fixed-price or bank-relative chains while the admissibility premise holds; no universal membership or all-q core table is asserted.

Proof. Every preterminal state is ≥x, so
    y≤x 2^(−l/q) exp(l/(3x)) ≤ x 2^(−(l/q)(1−c/x)).
The second inequality is justified by ln2>2/3. Set t=l ln2/q, λ=c/x≤1/2. Convexity of exp yields exp(−t(1−λ))≤λ+(1−λ)exp(−t), i.e. y−c≤(x−c)2^(−l/q). When y≥c both sides nonnegative and the integer test follows. For all blocks before entering y<Y, telescope q log₂(x−c). For the last block starting at x≥Y, use y≥1 in the first exponential bound, giving l≤q log₂ x/(1−c/x). Adding previous blocks up to x gives
    total ≤ q log₂(n−c)+q log₂(x/(x−c))+qc log₂ x/(x−c).
The first extra term ≤q since x≥2c. The function log x/(x−c) is decreasing for x≥3, since numerator of its derivative is 1−c/x−log x<0. Hence c log₂ x/(x−c)≤c log₂Y/(Y−c)≤log₂Y. Add checked finite core. Strict descent implies a finite number of completed segments down to the core on the specified family; if any segment fails to exist this is not a certificate.

Reproducible controls: for each odd start 3≤x<32768, iterate through its first literal descent with BigInt. Test exact criterion for q in {1,2,3,7,13,31,104} if x≥Y. Check integer-power inequality for y≥Y and terminal bound numerically for y<Y. Columns q,exact shifted tests,numerical last tests,total:
[[1,4943,11,4954],[2,6052,12,6064],[3,12126,12,12138],[7,13295,22,13317],[13,14998,54,15052],[31,15380,102,15482],[104,15930,310,16240]].
Prior S5 admissible prior optimization and S6 rational shadows preserve the actual carry; S7 height fence separates literal from coefficient resets. Peer [Hardy S302](https://github.com/eliottcassidy2000/each-problem/commit/3a37947ef6fc2567a5cfba1c1a7f037e92eb3f3f) also uses strict positive-moment convexity to show that deleting a named extra sector is not free. This correction uses the true first-descent height, not assumed independence.
