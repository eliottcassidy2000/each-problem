# Catalan deficit of a legal path forest equals an sl2 fusion multiplicity

31 Dec 2026. Extension of the peer's positive Catalan-deficit identity for executable protected-root matchings (as discussed after [the named witness-DAG theorem](https://github.com/eliottcassidy2000/each-problem/commit/3377007207d7faa5bd32dc74afe857ea5586fe73)) and [Euclid's Catalan protected carousel theorem](https://github.com/eliottcassidy2000/each-problem/commit/e981faa2f53e4decd90835226858509d76bd36bf). The theorem below is a purely initial-forest count. It does not claim that actual physical witness DAGs are planar.

Let G be a disjoint union of nonempty paths of sizes p_1,...,p_s with sum 2m. Place the paths consecutively in a line, and count noncrossing perfect matchings avoiding all edges of G. Write R(G) for this avoidance count, equivalently the inclusion-exclusion polynomial

    R(G) = sum_k (-1)^k M_k(G) C_(m-k),

where M_k(G) is the number of ordinary k-matchings contained in the path forest, C_j is Catalan. Then we have the exact alternative formula

    R(G) = [x^m] prod_i (1+x+...+x^p_i)
         - [x^(m-1)] prod_i (1+x+...+x^p_i).

In particular

    R(G)>0  iff  max_i p_i <= m          (m>=1).

This formula is a literal sl2 tensor-product multiplicity: R(G)=dim inv(prod_i Sym^(p_i)(C^2)), the multiplicity of the trivial representation. The character arithmetic below provides an elementary proof without representation-theory prerequisites.

## Proof
A noncrossing perfect matching on the line can be encoded by a Dyck word: a left endpoint is an opening parenthesis, a right one a closing parenthesis, and a closing parenthesis consumes the most recent unpaired opening. If a matched pair has both endpoints in one contiguous path block, every point strictly between the endpoints must itself be matched inside that interval; otherwise it would cross the pair. Taking an innermost pair gives a consecutive pair inside that original path block, hence a forbidden G-edge. Conversely a G-edge has both endpoints inside a block. Thus avoidance means that NO pair can lie wholly within a block.

Equivalently each block's parentheses form a string of close symbols followed by open symbols; any open followed later by a close within the block would force a consecutive open-close at their transition and hence a forbidden local pair. If h is the starting Dyck height, a block of size p_i closes c_i<=min(h,p_i) times and then opens p_i-c_i times. Its outgoing height is h+p_i-2c_i. Ending at zero with nonnegative intermediate heights gives an exact bijection between the desired matchings and sequences of such transitions.

Define the Laurent polynomial chi_h(z)=z^h+z^(h-2)+...+z^(-h). The elementary identity

    chi_h(z) chi_p(z) = sum_(c=0)^min(h,p) chi_(h+p-2c)(z)

follows by expanding the coefficient of each exponent (a discrete triangular convolution). Iterating from chi_0 proves that R(G) is exactly the coefficient of chi_0 in the resulting expansion. Since the total size 2m is even, all terms have even degree. The coefficient of z^0 minus the coefficient of z^2 is one for chi_0 and zero for every chi_h of even h>=2. Substituting chi_p(z)=z^(-p)(1+z^2+...+z^(2p)) gives the displayed coefficient difference, using symmetry of coefficients around m. This gives the same R as the rook-polynomial inclusion-exclusion from fixing disjoint adjacent G-edges, but no cancellations are needed in the Dyck transition count.

If some p_i>m, all vertices in that block cannot be paired outside it, so avoidance is impossible. Conversely if every p_i<=m, choose an adjacent pair on the boundary of a largest nonempty block and any neighboring nonempty block. Delete the chosen pair and solve the shorter ordered-block problem. Counts remain <=m-1: if the maximum was already <=m-1 this is automatic, if it was m we reduced it and the only possible other m-size block is its sole neighbor and is also reduced. Each chosen pair joins two different original blocks. Induction gives a noncrossing perfect matching, since deleting adjacent names in the compressed order creates only nested or separated chords in the original order. This proves strict positivity.

## Consequence for the physical Catalan upper bound
Under the peer's signed-subset identity F<=C_m-R(G), where F counts actual executable complete matchings, every initial forest with all components of size <=m has strict deficit. Thus any disconnected initial forest attaining C_m would necessarily have a unique component larger than half of the remaining names. This is a precise necessary condition on a hypothetical equality board. In particular two equal initial paths and three or more balanced paths cannot tie the carousel. It does not yet exclude a disconnected strongly unbalanced forest: e.g. the auxiliary coefficient difference for sizes (2,4) is zero, and the positive identity could still charge later partial deletions. Controlling those later components remains genuinely dynamical.

Computational replay: 1537 integer partitions checked, by enumerating integer partitions of 2m up to m=10. For each partition compute the coefficient difference via polynomial convolution and the inclusion-exclusion using M_k from product path rook polynomial sum_j binom(p_i-j,j)y^j; test equal and R>0 iff max<=m. No actual board construction is assumed. 

The transfer links actual guarded pair components to a classical tensor multiplicity, not a proof that a tournament is an automorphic or categorical representation. Useful archive contrasts: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), and [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).

## Summed initial-component upper bound (conditional on the dynamic no-cross-before-extinction lemma)
The later peer argument proves that internal peeling with NO original component extinguished retains exactly the separate compressed paths, even when endpoints move. Combined with the positive deficit identity, fusion gives an explicit bound summing ALL these proper partial matchings, not only one majority-balanced or minimal-residue layer. We state the deduction conditional on those two dynamic results rather than independently asserting their physical proof.

Let E be the set of even initial paths. For each path p and k internally matched pairs, with p-2k unmatched sites, the number B(p,k) of partial planar matchings where no chord encloses an unmatched site is binom(p,k)-binom(p,k-1). Proof by Dyck prefix with unmatched openings: scan names from left to right, treating each paired arc as a matched parenthesis and each unmatched name as an unmatched opening. Valid prefixes have k closes and p-k opens; the ballot reflection count is the difference of binomials. Conversely any nonnegative prefix gives one such partial matching. The same multiplicities occur in the elementary character identity chi_1(z)^p=sum_k B(p,k) chi_(p-2k)(z), by repeated multiplication with chi_1.

Every choice of independent such partial matchings leaving positive residual size in EVERY component is executable in the internal subsystem. Under the dynamic lemma its actual residual legal list is exactly (p_i-2k_i)_i. Sum their R-contributions. The FULL sum, now allowing some residual sizes zero, equals C_m by the fusion formula and the character product chi_1^(2m). The no-extinction subtotal is a lower bound on C_m-F, hence

    F <= sum_(empty != J subset E) (-1)^(|J|+1) (prod_(i in J) C_(p_i/2)) C_(m-sum_(i in J) p_i/2).

Indeed the right side is precisely the omitted subtotal: inclusion-exclusion over components with zero residual size, using their B(p_i,p_i/2)=C_(p_i/2) and chi_0=1. This is a nonnegative count, namely the number of auxiliary noncrossing perfect matchings on the 2m ordered names in which at least one original component is internally completely matched. (The factorization also follows by a fresh independent Dyck prefix calculation.) It is an initial-only upper bound that includes every endpoint-preserving and endpoint-moving no-extinction layer simultaneously. In particular it gives zero when all components are odd; for exactly two even paths it gives their Catalan product, which is attainable by internal peeling. With several odd/even components the bound is still only a ceiling, because extinction and subsequent named fusion matter. This upper bound does not publish or modify any peer manuscript; it is the elementary character consequence of the stated dynamic hypotheses.
