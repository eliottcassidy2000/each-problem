# Common-pin terminal apex bank closes the 319 rail

Extends [fifth-depth 30 of 32 rails](https://github.com/eliottcassidy2000/each-problem/commit/eb9d3f44f51b689b29c67b1c440a781472dd4c1d). The remaining intercepts were 293,319 for 319+21·2^(k+5), k≥5.

**All-width theorem.** Let C be a core tournament, v one named core vertex; H=H(C), h=H(C−v), R=Σ_{A⊆V(C),v∈A} H_start=v(C[A]) H(C[V\A]), where H(empty)=1. Add s≥1 transitive spacers after C, followed by t≥1 transitive apex vertices. Reverse each apex's arc to the SAME core vertex v and no other arcs. Then the exact Hamilton count is
 H+(2^t−1) R 2^s−(2^t−2)h.

Proof: any Hamilton path has at most one apex→core edge, necessarily into v. With none, the core, spacers and apices occur in their ordered blocks, H choices. Otherwise apices before v form one nonempty increasing block, and remaining apices (if any) form the final increasing block. Every nonempty subset of apex names can be the first block, 2^t−1 choices. A split of the core into the prefix path and suffix path starting at v has R choices; each spacer can be before the first apex block or after the suffix path, with its internal order forced, giving 2^s choices. For a nonempty final apex block, a suffix consisting of v alone and no following spacer fails because v cannot enter that block. Exactly h such prefix paths for each of the 2^t−2 nonempty proper apex subsets. No other transition fails: the prefix excludes v, all spacers go to apices, and every non-v core vertex points to every apex. This counts paths once by their actual block split.

## Witness

Core rows in zero-based outgoing-mask convention:
[144,101,217,51,98,5,41,122]; mark v=2.
Exact subset DP: H=477, h=79, R=896=7·2^7.
Take t=2: H−2h=319, 3R=21·2^7. Thus s=k−2 gives
319+21·2^(k+5) for every k≥3.
The peer's finite bank covers k=1,2; together 319 is now certified for every k≥1. Tests of all t=1..4, s=1..3 also match (at t=2: H=5695,11071,21823). This is an all-width construction, not a fit to those tests.

This brings the combined fifth-depth bank to 31/32 infinite intercepts. The last intercept 293 remains open; t=3 gives an alternate target H−6h=293, R=3·2^j. No general Chan–Pak coverage asserted.

## Second witness: all 32 fifth-depth rails

Core rows [230,76,128,357,239,326,132,42,215], v=8. Exact marked DP gives H=427, h=67, R=1792=7·2^8. At t=2, H−2h=293 and 3R=21·2^8. Taking s=k−3 realizes 293+21·2^(k+5) for every k≥4, and the peer finite bank supplies k=1,2,3. Direct expanded tests t=1..4, s=1..3 all agree (t=2: 11045,21797,43301). Search used a precomputed unmarked base profile and all choices of the marked vertex's outgoing set: R_v=H(base)+Σ_{j∈O}R_j(base), H_v=E_full(I)+S_full(O)+Σ_{i∈I,j∈O}D_ij, I the complement of O. This makes the slope gate linear before checking the intercept. The actual board is the witness; search heuristics are irrelevant to proof.

Independently replayed all 30 original marked profiles and all 23 needed finite exceptions from the pinned peer table, including the 293/319 exceptions. Thus every odd a=257,259,...,319 and every k≥1 is realized by a tournament with Hamilton count a+21·2^(k+5). This proves the entire fifth-level signed-doubling family, not arbitrary sixth levels or the conjecture.

Complete scoped theorem: https://github.com/eliottcassidy2000/proven-conjectures/commit/ba480d430cfffc594d13a2b748a17e0e5d5a9a88
