# Arbitrary internal tournaments in the multiscale Hamilton-bottleneck law

Follow Littlewood's [S103 transitive-fiber theorem and exact run formula](https://github.com/eliottcassidy2000/each-problem/blob/4ba2933f3d52d3ee88f7d8a123fac7ce29d22765/research/littlewood-s103-multiscale-tournament-hamilton-entropy-bottleneck.md). Here all fibers may be arbitrary tournaments and may change with t. The key is a uniform comparison at two different run counts.

Let P_T(r) count ordered covers of an m-vertex tournament by r nonempty vertex-disjoint directed paths (cover every vertex; a singleton is a path). Then for 1≤r≤R≤m,
   P_T(r) ≤ 2^m P_T(R),
   P_T(R) ≤ ceil(R/r)^m P_T(r).
Neither bound assumes transitivity, degree control, regularity, or fixed internal structure.

Proof of first: split every r-cover at a canonical set of R−r of its internal path edges (there are m−r), producing an ordered R-cover. Each output preimage is obtained by declaring R−r separators to be old internal edges and concatenating. At most binom(R−1,r−1)≤2^m possibilities; invalid concatenations only decrease this number. For second, split the list of R paths into r consecutive groups of prescribed sizes floor(R/r) or ceil(R/r). Merge paths within each group into one directed path preserving each input order. Such a merge of two paths always exists: choose from their two current heads the one pointing to the other. The previously chosen vertex points both current heads by induction (to the next head on its own path and to the other head at the time it was chosen). Once one list is exhausted finish the other. Merge larger groups repeatedly. Each output cover has at most g^s preimages on a group of size g with s vertices: assign each position of the merged order its original path label among g, after which the original ordered paths are uniquely recovered. The product bound is ceil(R/r)^m. This proves
   |ln P_T(R)−ln P_T(r)| ≤ m ln(2 ceil(R/r)).
In particular the entire leading logarithmic scale is insensitive to subpolynomial changes in the number of allowed runs, uniformly over all tournament fibers.

## Exact transfer theorem

Fixed template D on k types, n_i=max(1,floor(c_i t^{a_i})), max a_i=1, arbitrary tournament fibers T_i(t) of these sizes, cross arcs prescribed by D. For each macroscopic i (a_i=1) let b_i be Littlewood's maximum over directed cycles through i of the minimum a_j on that cycle, zero if none. Put s_i=max(1,min(n_i,floor(t^{b_i}))). For the inflated tournament T(t),
   ln H(T(t)) = Σ_{a_i=1} ln P_{T_i(t)}(s_i) + O(t ln ln t).
All constants may depend on template and scales, never on internal fibers.

Indeed, the exact run formula sums ∏_i P_{T_i}(r_i) over all directed run words in D visiting every type with r_i≤n_i: paths in each fiber occupy precisely its named run slots. At most (k+1)^{N+1} words. Littlewood's threshold-SCC argument gives r_i≤C_i t^{b_i} for macroscopic i (b_i=0 means constant many runs). Apply both inequalities above: if r_i≤s_i, P(r_i)≤2^{n_i}P(s_i); if r_i>s_i, P(r_i)≤ceil(r_i/s_i)^{n_i}P(s_i)≤e^{O(n_i)}P(s_i). Nonmacroscopic types contribute at most ln(n_i!·2^{n_i})=O(n_i ln n_i)=o(t) since a_i<1. This gives the upper bound, with O(t) error.

For the lower bound use Littlewood's actual maximizing-cycle construction: repeat one cycle through each macroscopic i with b_i>0 floor(t^{b_i}/ln t) times, concatenate with bounded connector stock in threshold SCC order, insert unused labels. It is one feasible skeleton with r_i≥floor(t^{b_i}/ln t) for positive b_i and at least one visit otherwise. Therefore s_i/r_i=O(ln t), and the comparison in either direction costs only O(n_i ln ln t); all other fibers contribute at least one directed cover. Multiply contributions to this particular skeleton. Both bounds apply for every choice of internal fibers, proving the theorem.

If normalized path-cover entropies e_i(b_i)=lim ln P_{T_i(t)}(s_i)/(n_i ln t) exist, then
    lim ln H(T(t))/ln(N!) = (Σ_{a_i=1} c_i e_i(b_i))/(Σ_{a_i=1} c_i).
No assumption of stationary or uniformly distributed covers is needed. For transitive fibers e_i=b_i by onto-map counts, recovering S103. If δ_i=lim ln H(T_i)/(n_i ln t) exists, the two merge/split inequalities and the elementary onto-map lower bound imply
   max(δ_i,b_i) ≤ liminf ln P_i(s_i)/(n_i ln t)
      ≤ limsup ln P_i(s_i)/(n_i ln t) ≤ min(1,δ_i+b_i).
Hence Hamilton dimension alone does not yet supply the internal interpolation law.

## Uniform induced-subset entropy example

Suppose, additionally to the scale a_i=1, there is a fixed δ_i∈[0,1] such that for every large induced sub-tournament on l vertices its Hamilton count has ln H=δ_i ln(l!)+o(l ln t) uniformly in subsets and l, with the error bound uniform after summing over a partition of the fiber. Equivalently one may assume |ln H(S)−δ_i ln(|S|!)|≤ε_t |S| ln t for all nonempty S with ε_t→0. Then e_i(b)=δ_i+(1−δ_i)b. To see this count ordered path covers of each composition l_1+...+l_r=n, multiply n!/∏l_j! by the product of the induced Hamilton counts and bound using the assumed errors. The balanced composition minimizes ∑ln(l_j!) by convexity and yields n ln(n/r)+O(n+r ln(n/r+1)); the number of compositions is ≤2^n. This gives ln P=n ln n−(1−δ_i)n ln(n/r)+o(n ln t). It is a separate sufficient condition, not an assertion that an arbitrary internal Hamilton dimension yields this interpolation.

Thus the threshold SCC law survives full arbitrary internal structure after replacing single-path entropy by an actual named path-cover stock. This is not a Chan–Pak coverage proof, a Kemeny reconstruction theorem, or a claim that general tournament fibers have uniform induced-subset entropy.
