# S6116 — Square-logarithmic generic barrier for positive multi-contact gaps

Source: [linear-in-gap description bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_log_gap_bott_permanent_20261124/README.md), [fixed-gap rays](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_f1_physical_carry_20261114/FIXED_GAP_RAYS.md), [pair contraction identity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_f1_physical_carry_20261114/CONTACT_PAIR_DEFECT.md). The source improves encoding to 2^(128D). Keeping the extreme pair rather than the cheapest pair lets us shorten the *core itself*.

**THEOREM.** With at least two apex outcontacts, positive gap d=R_+−H≤D, D≥2 and H≤X, the number of distinct possible H is at most
2^(4√D+O(log²(2D))) · (1+log₂(2X)), D≤X.
The implicit constant is absolute. Thus for every constant c<1/16, almost every odd H≤X has no such witness with d≤c(log₂ X)²; in particular every o(log² X) budget fails at density one. This is a restriction on this interface, not Chan–Pak or an exclusion of one-contact constructions.

## Extreme-pair core

The source's pair intervals C_uv are intervals of the *full puncture SCC order*. In fact C_uv is exactly the span of the SCCs containing u and v. Every earlier SCC beats both contacts and is completely peeled; every later SCC loses to both and is peeled. Conversely a wing cannot cut a full SCC because its arcs to everything else are ordinal. Choose two distinct contacts in the first and last occupied SCCs (any pair if all occupy one SCC). Their interval contains all contacts and equals the union C in the fixed-gap theorem. It need not be the cheapest pair. We only require its contribution E_uv≤D (in the normalized core, m q E_C≤d and E_uv≤E_C).

Let W=C−{u,v} and write E_uv=A+O+J for the AND and OR contraction path counts plus mixed placements. Each is nonnegative, A,O≥1 and H(W)≤min(A,O)≤D. The Busch bound used in the archive gives total order of nonsingleton SCCs of any tournament of height ≤D at most 3 log_3 D (each strong height h≥3^(order/3)).

Partition W into its nontrivial SCCs, pure singletons (beat both or lose to both contacts), and mixed singletons. By the inherited pair-peeling argument every remaining pure singleton lies in a directed triangle of the AND contraction (beats both) or OR contraction (loses to both): an earlier/later misplaced vertex supplies the triangle, otherwise this singleton would have been peeled. Each pure singleton is therefore among the nonsingleton SCC vertices in one contraction. There are at most 6 log_3 D such pure singletons. There are at most 3 log_3 D nontrivial SCC vertices in W itself.

For mixed types with counts k1,k2, the source's distinct named placements from two mixed singletons of the same type yield
J≥C(k1,2)+C(k2,2)≥k_mix²/4−k_mix/2,
k_mix=k1+k2.
Hence k_mix≤1+√(1+4D). Combining bounds gives
|C|≤3+√(1+4D)+9 log_3 D.
This is O(√D+log D), versus the old linear bound.

## Encoding

Strip neutral prefix singletons and extract the free final transitive tail as in the source. For G,W,B the joint product of path counts is bounded by D (same pair formula; m q H(W)≤D). Their combined nontrivial SCC order is at most 3 log_3 D. Up to relabeling, enumerate ordered SCC words on those vertices (arbitrary labeled orientations and block separators cost O(log² D)). Then insert the singleton gaps in W; there are O(log D) gaps, length bounded by O(√D+log D), costing O(log² D) bits. G and B have had their singleton portions stripped. Assign the two marked contacts canonical labels.

Among the W singleton positions, mark the pure exceptions (≤6 log_3 D) at O(log² D) cost, and encode their two incident arc bits, the nontrivial SCC vertices' two incident arc bits, and the contact-to-contact arc, at O(log D) cost. The mixed singleton positions require just **one bit each** to select their mixed type. Encode the apex contact membership mask with one further bit per W vertex (both extreme contacts are already mandated); the flag for a nonempty suffix and block sizes cost O(log² D). Thus total variable bits are at most 2 k_mix+O(log² D) ≤4√D+O(log² D). This counts all normalized finite templates, possibly including invalid ones, without counting labelings of large transitive pieces.

Each template has one free dyadic tail exponent (or an isolated height), so by the source's exact affine-power inverse it contributes at most 1+log₂(2X) candidate heights. This proves the theorem. Recomputing physical profiles by subset DP on the shortened core gives an exact 2^O(√D+log²D) poly(log X) target-search algorithm. The stated leading constant 4 is for the description count, not the DP time.

For D=c(log₂ X)² the bound is X^(4√c+o(1)), hence o(X) for c<1/16. No implication for gap budgets above that threshold is claimed.

## Controls and structural links

10,650 marked pairs of all labelled orders 2–5 independently checked using SCC interval restriction, complementary path endpoint DP and singleton-type counts. The mixed placement lower bound and pure-singleton logarithmic bound had no failures. The proof relies on the inherited named placement lemma, not the finite scan.

- Fixed-gap dyadic rays and the AND/OR pair defect remain exact; the crucial overlooked choice is **extremal contact pair** instead of least-cost pair.
- The old triangle-packing sparse pivot code trades off triangles and vertex support; this stronger bound uses ordered SCC factorization and actual marked mixed singleton placements, not just their arc budget.
- Bott's marked-versus-trace staircase is a conceptual parallel: delete neutral dimensions only when you retain the exact observer. We do not identify Bott periodicity with this growth exponent.
- Cauchy's [hard-core Poisson register](https://github.com/eliottcassidy2000/each-problem/commit/9895ce883c88b5d5536ccdcf52ce71966ee1314f) retains length-resolved occupancy rather than aggregate count. Here pure singleton exceptions and mixed types are resolved separately. This is a deterministic combinatorial bound, not an annealed estimate.

Open: whether the actual interface can achieve a matching quadratic-log gap scale, and whether suitable one-contact or other constructions attain every admissible odd height.
