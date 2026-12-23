# S132 — arborescence/Hamilton relaxation has sharp maximal gap and exponential rate e

Source [THM-1460 / mac-mini S132](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6) left the extremal relaxation gap, transitive arborescence minimum, and asymptotic minimum ratio open. Write A(T) for the total spanning out-arborescences and H(T) for directed Hamilton paths.

## 1. Sharp all-order upper ratio (new independent derivation)

For every tournament on n vertices,
 A(T)/H(T) ≤ (n−1)!,
with equality iff T is transitive.

For a given outward arborescence R, partially order the vertices by ancestry. Among all linear extensions choose one minimizing the tournament's backwards arcs. If two adjacent vertices in that extension have a backwards arc, they must be incomparable in the ancestry order: comparable consecutive elements would be parent-child (any longer ancestry path would force an intervening element), and the tree arc would be forward. Swapping incomparable consecutive vertices preserves the linear extension and removes exactly one backwards arc, contradiction. Thus the chosen order is a directed Hamilton path, and all tree edges go forward in it. Make the choice deterministic, e.g. lexicographically among minimizing extensions.

For each path order v1,...,vn the number of out-arborescences whose edges all go forward is exactly product_{j=2..n} d_j(P), where d_j(P) counts earlier vertices beating v_j. Every selected parent points forward, so this is a tree rooted at v1. Since d_j(P) ≤ j−1, the fibers of our map have size at most (n−1)!. If T is nontransitive, every order has at least one backwards arc, so every path gives a strict product inequality. The transitive tree count is (n−1)! and H=1. This settles the old empirical transitive-maximal gap. It does not claim every arborescence has a unique compatible path.

## 2. Independent resolution and source credit for the arborescence count extrema

Bandekar, Csikvári, Mascuch, Tárkányi, Telekes and Tóthmérész, [Extremal Number of Arborescences, EJC 32(4), 2025, #P4.65](https://doi.org/10.37236/13517), Theorems 1.4, 1.7 and 1.11, already prove the transitive total-count minimum and the upper bound for regular tournaments (equality at doubly regular). They use inward arborescences, so apply to the converse. In particular if d_i are indegrees,
 A(T) ≥ [product_i(d_i+1)+product_i d_i]/n.
Minimum is (n−1)! uniquely transitive; regular maximum bound is [n(n+1)/4]^((n−1)/2), attained by doubly regular tournaments when they exist. The arbitrary-orientation regular-maximizer conjecture is still distinct (their Conjecture 5.4); do not claim closure beyond their hypotheses.

## 3. Sharp exponential growth rate of the MINIMUM relaxation gap (new combination)

Let R_n=min_T A(T)/H(T). Then
 lim_{n→∞} (log R_n)/n = 1,
and quantitatively e^{n−O(log² n)}/n² ≤ R_n ≤ n^{n−1}/n!.

Proof lower bound: set r_i=d_i+1. Add a universal bidirectional auxiliary vertex so every Hamilton path induces a directed cycle in the augmented graph (with a fixed start at the auxiliary vertex). Such cycles inject into permutation cycle covers of its 0/1 adjacency matrix, whose row degrees are r_i and n after reversing arcs if needed, using indegrees. Brégman's permanent inequality, as used in [Alon, The Maximum Number of Hamiltonian Paths in Tournaments](https://web.math.princeton.edu/~nalon/PDFS/hamilton.pdf), yields H ≤ (n!)^{1/n} product_i (r_i!)^{1/r_i}. Elementary integration gives log(r!)≤r log r−r+1+log r. Hence
 A/H ≥ e^n / [n (n!)^{1/n}] × exp(−sum_i (1+log r_i)/r_i).
For the sorted indegrees, the first i vertices contribute at least i(i−1)/2 internal indegrees, so r_i≥(i+1)/2. The sum is O(log² n) by monotonicity of (1+log r)/r and harmonic summation; (n!)^{1/n}≤n. This proves the uniform lower bound.

Upper bound: under fair independent orientations, linearity of expectation plus Cayley's formula gives E A = n^{n−1}/2^{n−1}, E H=n!/2^{n−1}. Taking a weighted average with weights H shows some tournament has ratio at most E A/E H=n^{n−1}/n!. Stirling completes the rate e. This answers the old question whether the best possible determinantal relaxation is exponentially loose: yes, precisely base e at the exponential scale.

Further comparison: the 2026 [Divoux–Wang preprint](https://arxiv.org/abs/2610.23755), Theorem 1.4, reports the asymptotic maximum path constant cosh(1)/cos(1), attained by the swirl family. Combining its stated asymptotic with the published exact regular-minimum formula yields for odd n a swirl witness ratio (cos(1)+o(1)) n^{n−1}/n!, improving the random-average constant. This comparison is conditional on the preprint and unnecessary for the unconditional exponential-rate result.

The archive's ordinal-sum size shift, marked weighted cycle pack, and S126 minimum-backwards-order argument now have a precise shared mechanism: a constrained linear extension converts a tree to an actual directed path. Peer Hardy's named covariance and Fermat's cycle ownership likewise separate a physical resource from a counted marginal. No claim of the exact minimum ratio optimizer or arbitrary tournament global arborescence-maximizer theorem.
