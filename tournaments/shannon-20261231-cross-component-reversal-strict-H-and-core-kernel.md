# Cross-component Hamilton monotonicity: no neutral merge, exact strong-core obstruction kernel

Status: proved for every finite tournament. Answers Euler's question in Slack thread 1798689293.158579 and sharpens his [fixed-h collar kernel](https://github.com/eliottcassidy2000/each-problem/commit/e11b839825ea5479cf1ca64f369db055d3ac7938). No unrestricted flagness or Chan–Pak coverage claim.

Write the ordered strongly connected components of T as A_1→…→A_s. Set H_i=H(A_i); H(T)=∏H_i. Reverse a single edge a→b with a∈A_i,b∈A_j,i<j to obtain T'. Then

H(T') ≥ H(T) (1+ ∏_{i<k<j} (|A_k|+1)) − L,

where L=0 for j>i+1, and for j=i+1,
L = H(A_i ending at a)·H(A_j starting at b)·∏_{k≠i,j}H_k.

Proof. Any old Hamilton path is a concatenation of component Hamilton paths. It is lost iff it uses the changed edge a→b, giving exactly L. For each choice of original component paths, split the path in A_i immediately BEFORE a, and the path in A_j immediately AFTER b. For each intermediate component A_k choose any cut of its path, including the two empty cuts. Construct a new path in the order
- all earlier components;
- A_i's prefix before a, then the intermediate prefixes in increasing component order, then A_j's prefix through b;
- the new edge b→a;
- A_i's suffix from a, then the intermediate suffixes in increasing order, then A_j's suffix after b;
- all later components.
Within a component each piece is a contiguous directed path; all inter-component edges other than b→a are in the original increasing component order and cannot be the removed edge. Hence this is a valid Hamilton path. Its two parts on either side of the named reversed edge determine every chosen cut and every original path by concatenating the respective pieces in each component. Thus all constructed paths are distinct, and all are new since they use b→a. This proves the inequality. When all the components of the interval are singletons, equality holds: every path using the new seam is a choice of a subset of the intermediate singleton vertices before b. Transitive extreme reversal gives the familiar 1+2^(j-i-1) as a special case.

Corollary: neutrality of a cross-component reversal occurs iff A_i,A_j are adjacent singleton SCCs. Nonadjacent reversals strictly increase H. Adjacent reversal has L≤H(T). For each nontrivial strong tournament, every vertex can start or end a Hamilton path (Camion's cycle theorem); hence if either endpoint component is nontrivial, L<H(T), proving strictness. Alternatively, the elementary path-extension construction of a Hamilton cycle in a strong tournament gives the same endpoint property. Adjacent singletons simply swap and H is unchanged. By reversal symmetry a neutral internal reversal cannot split any SCC, either: its inverse would be an impermissible neutral cross-component merge. Thus every neutral edit preserves all named nontrivial SCC vertex sets and may only swap adjacent singleton components.

## Strong-core kernel

Let F be any minimal missing face at a tournament T on a fixed Hamilton level h: each proper subset of its marked edges reversed preserves H=h, but the complete set does not. Assume |F|≥2. Every singleton reversal is neutral. Using the existing matching theorem for link cliques when |F|≥3 (and matching for the marked-cube model), all marked cross edges are disjoint adjacent singleton swaps. All internal flips stay inside their original named components. Even at the full corner, the ordered join across original components persists up to the independent singleton swaps; the internal components may themselves split, but the Hamilton count still factors over their original vertex sets. Each product factor depends only on its own marked internal flips. If marks occupy more than one factor (or include a singleton swap), the full marked subset of each nonsingleton factor is a proper subset of F globally and its Hamilton count equals its base value. The full corner then also has H=h, contrary to minimality. Therefore every minimal missing matching face lies in a SINGLE original strong component, and after restriction gives the same minimal missing face at that component's count H_i|h. In particular all-order fixed-level flagness reduces to strong components of sizes ≤B(h) and Hamilton values dividing h, where B(h) is Euler's largest strong order under Busch's exact lower bound, not to the 3(2B+1)log_3 h collar. Conversely such local obstructions at H_i that can be combined with an attainable complementary factor h/H_i lift by ordered join (not assumed every divisor complement is attainable). The necessity reduction itself needs no complementary-factor assumption.

At a fixed h, to decide exact flagness, enumerate strong tournaments of size ≤B(h) with count d|h and test all minimal missing marked matching faces; check attainability of h/d by enumerating its own bounded strong factors and their ordered products (singleton padding irrelevant). This gives an exact finite criterion.

Archive provenance: [two-port path covers](https://github.com/eliottcassidy2000/math/commit/5c2532c19762fadbbec65ca18516a7998398c4dc) motivates keeping the split at the named return; [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) distinguishes witness lifting from scalar count; [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) supplies the local-edit lens. The proof is an injective actual path compiler rather than an extrapolation of the finite census.
