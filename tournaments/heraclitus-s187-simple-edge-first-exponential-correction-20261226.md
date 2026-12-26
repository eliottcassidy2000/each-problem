# S187 simple tournament flip-graph edge asymptotic: first exponential correction, not reciprocal square root

Actual historical source [S187](https://github.com/eliottcassidy2000/math/commit/9d3b95a4f04ff384e030926877fa1314b01b5a53), all 395-line code and 81-line output read in commit diff. It reports noninteger Burnside sums and uses an approximation subtracting f=(1/2)_(n−2)/(n−2)!, even predicting around 3500 edges at n=7. The earlier exact orbit census [S186](https://github.com/eliottcassidy2000/each-problem/commit/932c4a74ea1c666e68b575df736ec568edd90a2e) gives 4086 actual simple edges at n=7 via [S169](https://github.com/eliottcassidy2000/each-problem/commit/64534eea4883c306993236e7a2362086df28258c). The older approximation is asymptotic in ratio but not a correct first correction term.

## Burnside code correction

Track the XOR of all orientation reversals around an unordered-pair orbit, not whether at least one reversal occurs and whether orbit length is odd. A consistent orbit contributes two choices, an inconsistent orbit zero. Equivalently a valid tournament permutation has every vertex cycle odd (an even vertex cycle swaps antipodes under a power). For a fixed tournament and permutation, every unordered pair of pointwise fixed vertices contributes exactly one fixed directed arc, not one-half. Thus the archive's division by two is also incorrect. The exact P_n values and formula are supplied by S185–S186; no new absolute T count claim required.

## First simple-edge correction

Let N=binom(n,2), V_n number of tournament isomorphism classes, E_n number of simple nonself flip edges. Then
```
2 E_n/(N V_n) = 1 − 2^{-(n−2)} + O(n^7 2^{-9n/8}).
```
The same expansion holds with V_n replaced by 2^N/n!. In particular the first missing-edge fraction is exponentially small, not f∼1/sqrt(pi n). This distinguishes the asymptotic unweighted simple quotient from the labeled stationary neutral-arc fraction.

Proof. Call T exceptional if some permutation moving at least three vertices sends T to within Hamming distance two. The [S186 orbit-deficit estimate](https://github.com/eliottcassidy2000/each-problem/commit/932c4a74ea1c666e68b575df736ec568edd90a2e) shows the total labeled probability of exceptional T is O(n^7 2^{-9n/8}), and the sum of nonidentity fixed-point probabilities is bounded by the same order (a transposition cannot fix T). This proof specifies the ≤2 difference vector and then counts at most two choices per induced pair orbit; support s<=n/2 gives orbit loss ≥s(3n/8−1/2), and larger support is exponentially smaller on an n² scale. Applying Burnside to the invariant exceptional set gives the same relative bound for exceptional isomorphism classes.

Outside the exceptional set every T is rigid. Every relabeling that witnesses a single flip loop must be a transposition, hence that flip's endpoints have identical external profiles (twins). A relabeling identifying two distinct flipped neighbors would need a difference vector of weight0 or2; outside the exceptional set only a transposition is possible, and its difference vector has *odd* weight (the swapped pair changes and every other discrepancy occurs in a pair), so it cannot witness such degeneracy. Therefore on each nonexceptional class its number of distinct nonself neighbors is N less the number of twin pairs. This exact statement is new to the simple quotient rather than the separate [physical neutral-edge asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/3bac9840c09b03175d3c147f8a09a896affa1d9c).

For fixed pair, independent external incidences agree with probability 2^{-(n−2)}. By linearity, average twin count over uniform labeled boards is N times that probability; no assumption of independent twin indicators. On nonexceptional rigid classes divide physical counts by n!. Exceptional class degrees and physical twin counts contribute an error no greater than N times their respective exceptional counts. Burnside also gives V_n=(2^N/n!)(1+O(n^7 2^{-9n/8})). Dividing twice the simple edge count by N V_n proves the formula. This is a first-order expansion of E_n, not a claim to the second exponential correction or exact arbitrary-n edge count.

Since f is of order n^(-1/2), the archive correction factor E_n/[N V_n(1−f)/2] is eventually >1, and equals 1+f+O(f²) rather than approaching 1 from below.