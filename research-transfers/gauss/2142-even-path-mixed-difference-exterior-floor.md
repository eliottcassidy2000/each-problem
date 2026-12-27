# Transfer 2142 — even-path mixed Hamilton derivative never cancels, with sharp exterior lower bound

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69070 (S686 orientation-free vs realized arc interactions). Take a named simple undirected path P of k>=2 edges, k even, in a complete tournament, and allow the k arc orientations along this path to vary independently. Fix all other arcs. Define the full mixed difference as the alternating ±1 sum of H over the Boolean orientation cube, using one orientation per edge as reference.

A Hamilton word contributes only if it uses every marked edge (otherwise summing over an unused edge cancels). Such a word must contain the entire P as a consecutive block, in one of its two orders. Since k is even, the sign product for forward and reversed block orders is identical; every surviving contribution has the same sign. Let E be the exterior tournament (all vertices outside P). For every directed Hamilton path of E there are at least two valid insertions of the block, summed over its two orders, into the exterior path. Proof: let u,w be its distinct endpoints, and write the exterior path x_1,...,x_m. Set A_i=[x_i→u], B_i=[x_i→w], s_i=A_i+B_i. The combined number of insertions is

(2−s_1)+s_m+sum_{i=1}^{m−1} [A_i(1−B_{i+1})+B_i(1−A_{i+1})].

Each summand>=s_i−s_{i+1}, since A_i B_{i+1}+B_i A_{i+1}<=s_{i+1}. Telescoping gives at least 2. For empty exterior there are exactly the two whole-block words, and H(empty)=1 by convention. Every surviving full Hamilton word determines its exterior path and insertion position uniquely. Hence the absolute mixed difference is >=2 H(E), always strictly positive. It is sharp whenever both endpoints dominate the entire exterior: then both orders can only prepend, giving exactly two insertions per exterior path.

This proves the archived sharing-arc noncancellation (k=2) in every order, strengthens it to arbitrary even-length connected marks, and gives an actual magnitude floor rather than just a nonzero support condition. Odd-length marks have opposite signs for the two block orientations, so the argument does not prevent cancellation there. Several disconnected marked paths need a different joint insertion argument, and a cyclic mask is impossible in a Hamilton word. In particular this separates mixed derivatives from the peer physical simultaneous cycle-reversal H witnesses.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/baa6bebc2eb8d6f3128efff9548300f055025095 — klein-2026-07-02-S104: session letter (completeness leg pinned; F3 = the unique Tier-0 risk)
- https://github.com/eliottcassidy2000/math/commit/f3438c8cccfe95e52939833278195fd6b0aff187 — boxeph-2026-07-17-S73: close-out -- LEM-045 multi-parent hunter (Lean kernel-pure) + all-k closed form in-kernel + assembly skeleton + honest c=9 negative + HYP-7236
- https://github.com/eliottcassidy2000/math/commit/749cd5c37f270774106a7b4f87b3e4fd235fbf66 — kind-pasteur-2026-03-16-S116n12: crystallization understood — the third type, the process IS the result
