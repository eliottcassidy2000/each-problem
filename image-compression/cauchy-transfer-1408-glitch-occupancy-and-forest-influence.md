# Transfer 1408 — exact corruption occupancy and predictor influence geometry

Source [opus S351v2](https://github.com/eliottcassidy2000/math/commit/312fd32689fb933796c61e8c6eb9ca045e79c382), actual `04-computation/tc.html` read at that commit. Its hex-editor action really reads visible hex, but the parser drops tokens not of length two. The visual fallback from failed inflate sets an error style without tying `decOk` to inflate success; a short or malformed residual array can be silently padded and still labeled bit-perfect when no exception arises. It also uses GRD in both CT branches. A reliable success indicator must require valid header, dimensions, channel count, filter IDs, compressed validation, exact decompressed length and actual supported transform. Intentionally displayed raw-byte fallback is a distinct preview mode, not recovery of the original image. This note concerns the abstract mathematics of edits; no corruption of user's files or adversarial testing of services was performed.

## Exact randomized edit count

For `randomize()`, if the payload has L≥1 bytes, it performs ten independent draws of a byte address uniformly with replacement, and assigns an independent uniform byte each time. Generalize to r draws and q distinct symbol values. Let K count distinct addresses visited and C count final bytes differing from their original values. The exact law is

    P(K=k)=(L)_k S(r,k)/L^r,
    C|K=k ~ Bin(k,1−1/q),

with S(r,k) Stirling number of the second kind and (L)_k falling factorial. The first count chooses and maps onto the k distinct addresses; given the entire address history, last assigned values at distinct addresses are independent uniform symbols. Therefore

    E C=(1−1/q)L[1−(1−1/L)^r].

In particular the claim "10 random bytes changed" is not guaranteed: even if all ten sampled addresses differ, each may receive the original value. For completeness write u=(1−1/L)^r and v=(1−2/L)^r (for L≥2); for distinct addresses the covariance of the changed indicators is (1−1/q)²(v−u²)≤0. Hence the exact variance is Lp(1−p)+L(L−1)(1−1/q)²(v−u²), p=(1−1/q)(1−u). It concerns actual payload bytes, not decoded image damage.

## Exact influence law at the fixed predictor layer

Work on a valid **inflated** predictor stream with filter IDs fixed in {NONE, SUB, UP}. At each pixel v the predictor chooses no parent, left parent, or above parent, respectively (omit out-of-grid parents). This produces a directed forest ordered by the raster scan. For a residual edit vector δ over Z/q, decoded difference at v is the signed group sum of δ over its own ancestor path including v. In particular a single nonzero edit at u affects exactly the descendants of u, with that same value at each site. This holds for any q≥2 and all multiple edits, including cancellations: ∆x_v=δ_v+∆x_parent, and induction gives the result.

When IDs are constant on each row as in the source, the single-site support has an exact rectangular shape. If the edited row is SUB it extends from that column to the right border; if it is NONE or UP it is just the edited column. In every case this support is carried unchanged into the consecutive UP rows immediately following it, and disappears at the first subsequent non-UP row because the new row ignores all above values. Hence the number of changed plane pixels equals the initial support width times one plus the number of immediately subsequent UP rows. (That is, width × (1+number of subsequent UP rows).) A fixed GRD recombination transmits a G-plane perturbation to all three RGB coordinates, and an R−G or B−G perturbation only to its respective color. Distinct channel perturbations can cancel in combinations; the full linear invertibility remains.

This is not a damage bound for arbitrary compressed byte edits or nonlinear predictor choices. One can contrast a different, unimplemented fixed predictor a+b−d: its residual recursion gives a double cumulative sum, so one edit yields a southeast rectangle with coefficient 1 at every site. A predictor a+b instead yields the binomial Pascal unfolding, modulo two the Sierpiński stencil. Thus exact overlap or subtraction of the common diagonal determines which cellular-automaton propagation occurs; a vague association of every predictive filter with Rule 90 is incorrect.

The same reasoning permits local repair without modifying valid remote residuals when the edit location and δ are known: reverse the ancestor-path response. This is a different observation from [anchored graph error correction](https://github.com/eliottcassidy2000/each-problem/commit/47f18f6c6382df823e6664e09d2be7cb5dbb1b56), where the error position is unknown and a redundant bank is needed.

## Archive connections

- [Bundled forest gauge breakpoint propagation](https://github.com/eliottcassidy2000/math/commit/af4524b037c95f7a45667b6312d3be777dd9cd0a): the parent message and its exact descendant effect can replace a global scalar bound.
- [Prime-flip Sierpiński mass](https://github.com/eliottcassidy2000/math/commit/2f2e661c5cba5dba1df4f7748af95bacc5042191): compare a genuine Pascal stencil with one-parent paths and common-diagonal inclusion-exclusion, not number coincidences.
- [Mixed first Smith layers and Pascal rectangles](https://github.com/eliottcassidy2000/math/commit/a2c0539359e19103b18a3454d93c4f238d438a5b): keep integral subtraction before mod reduction; the predictor forest inverse is triangular over every modulus.
- [Littlewood's integral cut matroid](https://github.com/eliottcassidy2000/each-problem/commit/95bfaf197fdfcdfa57cb2011b109a8f1d509b854) supplies a parallel named forest register with unit Smith factors, but its rank concerns backward-arc intervals, not image propagation.

No codec benchmark, file modification or deterministic prime-gap theorem follows.
