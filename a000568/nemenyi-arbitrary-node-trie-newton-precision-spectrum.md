# Arbitrary finite-node Newton precision from a merged trie marginal spectrum

S64 [Newton/LCA precision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session64_lca_reverse_valuation_20261026/session64-root/newton-lca/REPORT.md) proves the triangular precision losses at p,p²,... and explicitly leaves general node sets outside that statement. Here is the general finite-node extension using the classical p-ordering idea, with a constructive least-significant-digit trie algorithm and an optimal-prefix energy law. No historical priority for p-orderings is claimed.

## Theorem

Let X be any finite set of S distinct integers and p a prime. Use its finite residue trie, splitting successively by low p-adic digits until every occupied leaf is a singleton. For each subtree define a sorted nondecreasing spectrum of marginal costs as follows.

- A singleton has stream [0].
- If a node has occupied child streams (c_(i,0),...,c_(i,s_i-1)), its stream is the sorted merge of all lists (c_(i,j)+j), j=0,...,s_i-1.

The stream at the root, lambda_0<=...<=lambda_(S-1), has these three exact meanings.

1. It is the sequence of Newton diagonal valuation losses for a greedy p-ordering of X.
2. The image of integer polynomials of degree<h under evaluation on X modulo p^K has elementary cyclic factors

    direct sum over j<min(h,S), lambda_j<K of Z/p^(K-lambda_j) Z.

3. For every l<=S, the minimum among all l-element subsets Y of X of

    sum_{unordered x,y in Y} v_p(x-y)

is exactly sum_(j=0)^(l-1) lambda_j. The same ordered prefix achieves every minimum simultaneously. Equivalently it minimizes the valuation of each prefix Vandermonde product.

### Proof of greedy and prefix energy

At a trie node (after stripping all digits above that node), the cost of adding a new vertex x is the sum of its local LCA depths with the previously chosen vertices. Vertices in a different child contribute zero. Inside a child the first shared digit contributes one per previously chosen vertex, plus the child's deeper cost. Thus after j picks from child i its next greedy cost is j+c_(i,j).

Induct on trie depth. A singleton is trivial. Each child has nondecreasing costs by induction, and adding j preserves monotonicity. A globally greedy choice therefore takes the smallest current head of these sorted streams, with arbitrary tie breaking; its successive costs are exactly the merged sorted list. Within each child, choose its own greedy sequence. This exhibits the global greedy ordering.

For a subset of l vertices taking l_i from child i, its pair energy is the sum of the child pair energies plus binom(l_i,2) in each child (one shared-digit charge per pair). The minimum for that allocation, by induction, is sum_i sum_(j<l_i)(c_(i,j)+j). As the marginal streams are nondecreasing, among all allocations of total l the smallest l entries in their merge are a feasible choice of prefixes (on a tie choose earlier entries first). Their sum is the global minimum. The simultaneous-prefix statement follows.

### Proof of image factors

Let x_0,...,x_(S-1) be the greedy order. The Newton monic polynomials Q_j(t)=product_(i<j)(t-x_i) form an integral change of basis on degrees<h, with terms j>=S vanishing on every node. Diagonal valuation at row x_j is lambda_j by construction. For every r>=j, the product Q_j(x_r) has valuation >=lambda_j because x_j was selected with minimal available sum of depths. This is the exact divisibility guard that is missing for arbitrary node order.

In a linear combination sum_j b_j Q_j, if all b_j are divisible by p^max(0,K-lambda_j), every evaluation vanishes modulo p^K. Conversely proceed through rows in greedy order. Earlier terms already vanish everywhere by their forced divisibilities, later terms vanish exactly at that row. The jth row forces the displayed divisibility for b_j when lambda_j<K, since its normalized diagonal is a p-adic unit. When lambda_j>=K there is no condition. Thus the kernel is exactly the product of these coordinate ideals; quotienting proves the image formula, with ordinary integer coefficient polynomials sufficient. No division of a truncated residue is used.

## Examples

- X={p,p²,...,p^S}: repeated nested chain branches give lambda_j=j(j+1)/2, the original S64 theorem.
- X={0,1,...,p^r-1}: the balanced residue trie gives lambda_j=floor(j/p)+floor(j/p²)+...=v_p(j!), by induction on r. In binary this is j-popcount(j), quite different from the triangular stream.
- X={0,2,4,8} at p=2: the stream is 0,1,3,6. Although 0 is present and the source set is not consecutive powers, its pair-depth tree yields exactly the same valuations as four consecutive positive powers.
- X={0,1,4,5} at p=2: the stream is 0,0,2,2. Splitting into two deeper equal branches allows two fully precise coordinates before either branch must be reused.

This general recursion requires the actual depths/occupied residue hierarchy, but the elementary-factor counts and minimal prefix valuations do not require the unit residues. Actual polynomial transfer operations still do. It unifies the archive's LCA precision and its reverse-budget merger, relates the balanced branch j-popcount(j) to Pascal/Rule90 binary addresses, and connects the exact integer observer lattice of S63. The recent normalized A000568 fourth-bit prime selector is precisely the kind of read where absolute precision must not be confused with division after truncation. No novel closed formula for A000568 or global Collatz descent follows.
