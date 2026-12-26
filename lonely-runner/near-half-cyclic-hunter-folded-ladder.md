# Near-half cyclic Hunter losses fold to a bounded-width ladder

The [near-half transition](https://github.com/eliottcassidy2000/each-problem/commit/ec48b9afe819acc371afebadaac7db9e78949621) gives a matching and a second-order cycle at the first two nontrivial lags. Here is a locality theorem at every fixed lag deficit for **even** label counts. It concerns the optimization of actual atom masses for arbitrary events, not their realizability by speed sets.

Write n=2m, b=m−t≥1, and assume m>3t−3. Identify opposite positions i,i+m as a column i mod m, with two slots. A membership atom has nonzero cyclic deficit exactly when it has two long gaps: three gaps of length ≥m−t+1 do not fit. Its deficit is one. Furthermore every such atom:
- has at most 2t occupied positions;
- lies entirely in **2t−1 successive folded columns**, sharply.

Indeed cut at the starts of the two occupied islands, take the first start as coordinate 0, and let the lengths of their short chains be l1,l2. If the second starts at m+d, the two long gaps have lengths m+d−l1 and m−d−l2. Consequently
```
l1+l2 ≤ 2t−2,  l1−(t−1) ≤ d ≤ t−1−l2.
```
The occupied indices project into the union of the integer intervals [0,l1] and [d,d+l2] modulo m. This union lies in an interval of length at most 2t−2: if d≥0, use max(l1,d+l2)≤2t−2; if d<0, either the span is l2 or l1−d≤t−1. Each short-chain position uses one site, giving the cardinality bound. The island of consecutive positions 0,…,2t−2 and singleton m+t−1 have both long gaps exactly m−t+1, and occupy all 2t−1 folded columns, proving sharpness.

## Fixed-deficit optimization

Make a template of position masks in each window of 2t−1 folded columns, deduplicate masks, then retain only those with exactly two long gaps. These are the entire cost support; no other atom weights are needed. Assign event labels in ordered pairs to successive columns. For nonwrap templates charge their exact atom weight when the last occupied column is assigned. The state consists of the used label subset, the first 2t−2 ordered columns and the last 2t−2 ordered columns. Wrap terms are evaluated at the end from those boundary columns; if a template also fits a nonwrap window use just that occurrence. The minimum retained sum optimizes the cyclic loss exactly. For fixed t this uses 2^n n^{O(t)} arithmetic operations with access to the atom weights. For windows too large relative to m, hold the whole order; the exceptional regime is n=O(t). Nothing here claims a polynomial optimizer for arbitrary costs.

## The first folded ladder: n=2b+4

Take t=2, m≥4. The template census has:
- 3m pair masks, at cyclic distances m−1 and m;
- 6m triple masks, with gap multisets (m−1,m,1) or (m−1,m−1,2);
- 3m four-label masks, with two gaps m−1 and two gaps 1.

The counts follow by ordering the listed gaps, choosing a start, and dividing by the number of possible starts of the same mask. Pair templates form a cubic graph: antipodal rungs and two links to the neighbors' columns. Swap the slot names in alternate columns. The interior links then go straight; the seam goes straight when m is odd (a prism), and swaps slots when m is even (a Möbius ladder). Triple and four-label costs still have to be charged and reach at most three consecutive columns. Exhaustive masks for m=4,…,11 give the claimed counts and attain three columns in every case.

Three archive comparisons:
- [Parity of wrapped Rule 30 wires](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/results/riemann_rule30_direct_wires_quadrangular_genus_20261211.md#L15-L33) distinguishes a local two-slot convention from whether it closes at the seam. The ladder twist comes from the same distinction, not from the Rule 30 dynamics.
- [Shared zero and short physical spans](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/gilbreath-depth-two-four-exact-span-and-shared-zero.md#L10-L23) obtains locality from a small span budget. Here the two long gaps pay for almost the entire order, leaving only 2t−2 units.
- [Separated retirement blocks](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/erdos-600-saturated-clique-retirement-exact-two-page-gap.md#L8-L21) account for real cross-block terms rather than multiplying local totals; here each wrapping mask has to be charged exactly once.
