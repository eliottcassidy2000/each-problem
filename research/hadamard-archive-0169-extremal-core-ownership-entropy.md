# Classification and entropy of maximum-order forbidden tournament cores

Archive pass 169, [S244](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session244_even_gap_anchoring_20261110/logic/ROUND3.md). Starting from the sharp order (k+1)(k+2)/2 of inclusion-minimal min-outdegree-k tournaments, we recover their entire equality architecture and first two asymptotic counting terms. All statements for k≥1 unless an asymptotic is specified.

## Exact ownership structure

Let T be such an extremal core, S its vertices of outdegree exactly k, C=T-S, s=|S|. S244's proof gives
    n <= (k+1)s - s(s-1)/2 <= (k+1)(k+2)/2.
Equality in both inequalities forces s=k+1 or k+2 and forces each c in C to have **exactly one** incoming arc from S, from its owner o(c). Thus every s vertex u has precisely k-d_S(u) children. Every c beats all old vertices except its own owner. In particular if s=k+1, C must have minimum outdegree≥1 (each c already has k outgoing old arcs, but its total degree exceeds k). If s=k+2, C may initially be arbitrary (each c has k+1 outgoing old arcs). The degree-k set is intrinsic, not a chosen decomposition.

Conversely these data give a min-degree-k tournament once the stated conditions hold. The following criterion decides exactly when it is minimal.

## All-order suffix/peeling classification

Take any proper forward-closed subset F⊊S (all outneighbors in S of every u∈F also belong to F), including F=empty. These are precisely the terminal suffixes of the SCC order, including the empty suffix. Mark M_F={c∈C:o(c)∈F} as mandatory. Starting with all of C repeatedly peel any vertex c whose outdegree in the current C-candidate is less than
    t_F(c) = k-|F|+[o(c)∈F].
The surviving set K_F is the greatest feasible threshold core; it is independent of removal order. Thresholds may be nonpositive.

**Criterion:** T is inclusion-minimal iff K_empty is empty and, for every nonempty proper forward-closed F, M_F is not a subset of K_F.

Proof. In any induced subgraph W of minimum outdegree≥k, every retained u∈S must retain ALL of its original outneighbors (its full degree= k). Hence F=W∩S is forward-closed in S and every child of F is retained. The remaining vertices W∩C have the displayed individual threshold because their outdegree into F is |F|−[owner∈F]. A feasible subset of C survives any deletion order, proving the greatest-core assertion. If F=S, all children are mandatory and W=T, no proper obstruction. For F=empty a nonempty K witnesses a proper core; for nonempty proper F, if the mandatory set survives, F∪K_F is a proper min-k core. If it does not survive, no such core can exist. This proves both directions.

At most s+1 threshold peelings, computable O(s n²) by decrementing predecessor degrees. In particular when S is strong, there are no nonempty proper suffixes, so minimality is equivalent exactly to C being outdegree-(k−1)-degenerate. The original sharpness construction used only transitive C; the entire degenerate family is now available. Conversely a nonstrong S must actually be tested, not replaced by a score sequence.

## Count of extremal obstructions: two-term entropy

Let A_k be the number of nonisomorphic inclusion-minimal min-outdegree-k tournaments at maximal order n=(k+1)(k+2)/2. Then as k→infinity,

    log_2 A_k = (1/2) k^3 log_2 k − (1/2) k^3 + O(k² log k).

Same expansion holds for the number of labelled maximal cores.

Set t=k−1, r=(k+2)(k−1)/2 (the complement size at s=k+2). Let
    P(r,t)=prod_(j=0)^(r−1) sum_(i=0)^min(j,t) binom(j,i).
For an ordered r-vertex set, choose all arcs backward from each newly added vertex to at most t earlier vertices; remaining earlier vertices beat it. All resulting graphs are t-degenerate, all choices are distinct, and every labelled t-degenerate tournament has at least one such order. Therefore P≤labelled count≤r! P.

Lower bound for A_k. Fix any strong S of order k+2 (e.g. orient a spanning directed cycle, assign remaining arcs arbitrarily). Its scores ≤k automatically. Assign children in the prescribed multiplicities. Every independently chosen t-degenerate labelled C produces a minimal extremal core by the criterion, and the resulting labelled tournaments are distinct; division by n! is a valid lower bound for unlabelled classes. So A_k≥P(r,t)/n!.

Upper bound: s may be k+1 instead, changing the complement size to r+1. There are at most binom(n,s) choices of S, 2^binom(s,2) orientations of S, and s^(r+1) ownership assignments. Minimality implies C t-degenerate (C is proper induced), giving at most (r+1)! P(r+1,t) C choices. The log contribution of all factors outside P is O(k² log k); P(r+1,t)/P(r,t) has log O(k log k). Hence log A_k=log P(r,t)+O(k² log k).

Use natural logs first. For j≥2t, the binomial sum is between binom(j,t) and (t+1)binom(j,t); log binom(j,t)=t log j−log(t!)+O(t²/j). For j<2t, the sum of log factors is O(t²), and the contribution of replacing them by the displayed expression is O(t² log t). Sum the errors: O(r log t+t² log r)=O(k² log k). Stirling gives
    ln P(r,t) = t ln((r−1)!)-r ln(t!) + O(k² log k)
              = rt ln(r/t) + O(k² log k).
The terms −rt and +rt cancel. Since r/t=(k+2)/2 exactly and rt=k³/2+O(k²), divide by ln2 to obtain the asserted two terms. This counts graph types at a growing forbidden-core boundary, not scalar Hamilton spectrum or proof of Chan–Pak.

As an additional exact subfamily count, take fixed strong S of size k+2, and C transitive. Isomorphism preserves S by degree, and the total order on C. Thus its distinct ownership-word core classes are r!/prod_u (k-d_S(u))! divided by the order of the image of Aut(S) on its positive-owner set. That group acts freely on the full ownership words because every positive-owner label is present. For odd k≥3 and regular S, every owner has (k−1)/2 children, so the divisor is exactly |Aut(S)|. This is a symmetry-sensitive count beyond the entropy estimate.

Controls: all 5184 labelled order-six min-degree-2 candidates were checked against full deletion peeling; the suffix criterion selects exactly 2160 (the source's known five isomorphism classes at order six). Additionally 10,865 generated maximum-size ownership diagrams at k=3..7 compared suffix criterion with full deletion peeling; 4,783 minimal and all decisions agreed.

## Three archive roots and one peer
- [LRC invariant stack](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54146): the named boundary owners distinguish exact components from mixed scalar fibers. Here the equality in the arc count literally forces owner labels, and terminal suffixes carry their necessary thresholds.
- [Grid-invisible lemniscate pinches](https://github.com/eliottcassidy2000/math/commit/378bd215ac9c9efc743656367a4cfecd5521962d): a proper terminal SCC can survive a coarse pruning estimate, just as isolated equality points can join apparent open arcs; exact threshold peeling resolves the distinction.
- [Gamma(2) Hankel mixed moment versus product h](https://github.com/eliottcassidy2000/math/commit/932247beb261adbebcfa8ff861f7f2c9a8b975d9): a nonsingular second moment alone does not identify the two factors. Here the total edge budget alone likewise does not determine minimality until ownership and suffix closure are retained.
- Peer [Gauss S172 all-k induced connectivity overhead](https://github.com/eliottcassidy2000/each-problem/commit/3df38d7f916c5ee9cdf82479e3d92c9a0e027612): exact minimum cut geometry there uses a small cyclic feedback group; here the maximum minimal outdegree boundary has a small ownership register (≤k+2) and the large complement can be arbitrary degenerate once the register is strong. Different notions of minimality, complementary gluing constraints.
