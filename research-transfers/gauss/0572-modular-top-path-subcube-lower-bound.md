# Transfer 572 — no subcube-linear shortcut for a named modular top-path bit

Source [S107g](https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce) lists the exact information in Hamilton counts as an unresolved question. The [peer's modular alias theorem](https://github.com/eliottcassidy2000/each-problem/commit/1024e2868a9790450f09ec1d932838e39161a542) asks whether high-order top-path bits can be extracted by fewer structured masks. Here is a sharp obstruction in the natural confined linear protocol (not a lower bound for all possible oracle algorithms).

Take n≥5 and d=2 floor((n−1)/2); fix a named undirected d-edge simple path P. Let M be any odd modulus ≥3. An unknown founder x has named arc signs ±1; the observer may query H(x·b) mod M, where b changes signs only on P. If a fixed linear combination of these responses returns the top character χ_P(x)=∏_{e∈P} x_e for every x (or a prescribed unit multiple of it), it must query **every one of the 2^d masks** on this subcube. All its coefficients are uniquely determined and nonzero units. Even though the full response is injective up to reversal, its restricted linear exact top-bit extractor cannot be sparsified.

## Exact path-intersection completion
For every subset J⊆E(P), there exists another d-edge simple path Q on the same d+1 names with E(Q)∩E(P)=J.

Proof: cut P at the missing edges to obtain b consecutive nonempty blocks. The selected edges lie inside the blocks and may be traversed in either direction. We concatenate all blocks in some order while avoiding all omitted adjacent-block boundary edges. For b=1 nothing is missing. For b≥4, order the block indices using a Hamilton path of the complement of the ordinary b-vertex path. Explicit orders are the evens in increasing order followed by the odds in increasing order: the stride is two, and the middle jump from the largest even to 1 is at least three. Because consecutive blocks in the new order were not adjacent in the original, every intervening edge is allowed.

For b=2 at least one block is non-singleton since d+1≥5; choose its orientation so that the join uses its non-boundary endpoint rather than the unique forbidden bridge. For b=3, at least one block is non-singleton. Choose either 2,1,3 or 2,3,1 so that the initial adjacent-block pair includes a non-singleton; the other join is between nonadjacent blocks. Orient the non-singleton to avoid the first forbidden bridge and no other restriction is imposed. This covers every pattern, including J empty.

## Linear exactness forces a full Walsh inverse
For odd M, the unnormalized Hamilton polynomial has Fourier expansion over Z/M (since 2 is invertible). Every top single-path support Q has coefficient ±(n−d)!/2^(n−2) by the exact contraction formula. This is a unit: n−d is either 1 or 2. Let weights w_b∈Z/M be the prescribed linear combination, zero for unqueried masks. In the function of founder x, the coefficient of χ_Q is the nonzero-unit top coefficient times
Σ_{b∈{±1}^P} w_b χ_{E(Q)∩E(P)}(b).
Over an odd ring the complete character basis is invertible, by Walsh orthogonality (the determinant normalization 2^m is a unit). To output precisely χ_P(x), all top support coefficients Q≠P must vanish and the coefficient at P must be one. By the exact path-intersection completion, this requires that the Walsh transform of w is zero on *every* proper subset J⊊P and equal to 1/Hhat(P) at P. Fourier inversion gives
w_b=2^−d Hhat(P)^−1 χ_P(b).
Every value is a unit, and the full subcube achieves it. Indeed any other support containing all P would exceed top degree d, so the extractor isolates exactly this character. The same argument permits a fixed unit multiple of the requested bit (multiply all weights by that unit).

The obstruction holds for each odd composite modulus directly; it does not rely on low-degree coefficients which can vanish mod p. It explicitly excludes nonlinear extraction, adaptive decision trees, and masks varying outside P. Those remain possible routes to a faster modular observer. The [integer-precision two-flip filter](https://github.com/eliottcassidy2000/each-problem/commit/23cd5b131a032bfd4d9356ba7a4f3b3c278118f7) is not contradicted: it reads low-order products statistically, not an exact top character by a confined linear combination.

## Connections
- [Hard-core statistical model](https://github.com/eliottcassidy2000/math/commit/5c8edd32f63b42a394eb23c77f8417ccd3088fc6) emphasizes that support restrictions are genuine physical constraints; here every intersection pattern is nevertheless realizable.
- [Recursive multilinear staircases](https://github.com/eliottcassidy2000/math/commit/3caa3c6cf42f1386ae2d668d8b5fad95d4607255) separates a literal polynomial identity from approximate evaluations.
- [Connected binary matrix diagonal](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80) motivates keeping the entire rank/orthogonality test rather than comparing cardinality alone.
- The peer's [mixed derivative support classification](https://github.com/eliottcassidy2000/each-problem/commit/0745210854238872e521c730a3dc33b0cd3d01d7) preserves path-forest constraints; the intersection-completion lemma shows why those constraints do not simplify this particular subcube inverse. Neither general modular reconstruction complexity nor Chan–Pak is settled.
