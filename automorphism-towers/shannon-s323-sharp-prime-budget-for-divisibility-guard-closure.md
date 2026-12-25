# S323: sharp prime and exponent budget of finite divisibility guard closures

**Theorem.** Let C be any finite intersection-closed family of subsets of a marked rule set I, containing I. Let P be its poset of proper meet-irreducible closed sets (ordered by inclusion). The minimum number of distinct prime registers in a divisibility realization of C is exactly width(P). If denominators must be squarefree the minimum is |P|. With unrestricted exponents the minimum sum of the maximal exponents per prime in the denominator bank is also |P|; it can be attained simultaneously with the minimum number of primes. A uniform cap E on each prime's exponent makes the exact prime minimum the minimum number of inclusion chains of length at most E partitioning P.

This strengthens the [S323 guard closure representation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/GUARD_CLOSURE_AND_HALTING.md), whose squarefree construction uses one prime per closed set. This is a theorem about exact physical rule applicability, not an encoding of undecidable ordinary tournament membership or ordinary Collatz.

## 1. Meet-irreducibles are the necessary marks

A proper closed set M is meet-irreducible if M=X∩Y with X,Y closed implies M=X or M=Y. Since the family is finite this is equivalent to having a unique immediate strict upper cover. Every closed set is an intersection of meet-irreducibles above it: if proper and not meet-irreducible, split it into an intersection of two strictly larger closed sets, and induct upwards. The top is the empty intersection.

Take any bank of reduced positive denominators d_i and let C_{p,t}={i:v_p(d_i)≤t}. Each threshold set is attainable: choose an integer with exactly valuation t at p, and sufficiently high valuations at all the other guard primes. Every applicability set is an intersection of the threshold sets at its input's prime valuations. Thus any meet-irreducible M must occur literally as one of these thresholds: by induction on the number of factors, a finite intersection equaling M must have a factor already equal to M.

For each prime p the proper threshold sets form an inclusion chain; the number of distinct proper thresholds is at most E_p=max_i v_p(d_i) (exponents t=0,...,E_p−1). Therefore the prime registers cover P by chains. They need at least width(P) by the antichain bound. Also Σ E_p≥|P|. Squarefree banks have E_p≤1, giving ≥|P| distinct primes. If E_p≤E then each chain has length at most E. A chain cover can be made a partition by assigning each member to one of the chains containing it.

## 2. Exact optimal constructor

By Dilworth's chain partition theorem, partition P into width(P) chains. More generally take any partition into chains, with lengths l_p (all nonempty), and assign a distinct prime p to each. For its chain C_1⊂...⊂C_l, set the exponent in d_i to the least j−1 such that i∈C_j; if i∉C_l set it to l. The proper thresholds of that prime are precisely C_1,...,C_l in order, and its maximal exponent is l, because C_l is proper. Now multiply the prime powers over chains to obtain the denominators. The attainable sets are all intersections of such thresholds, hence exactly C, including all marked rule identities. This meets the lower bounds simultaneously. Singleton chains give squarefree optimality, and chains of length at most E give the capped form. The empty meet-irreducible poset is the trivial C={I}, realized by every denominator 1 and zero primes.

A direct finite algorithm to find a minimum unconstrained chain partition uses maximum bipartite matching on two copies of P with an arc u_L→v_R whenever u<v. The matching selects successor links into vertex-disjoint chains (strict inclusion excludes cycles), and maximum cardinality gives |P|−|matching| chains. This is polynomial in the listed closed-family size. For a capped chain length the theorem gives the exact optimization problem, without claiming a polynomial algorithm for that additional restriction.

Example: a complete chain ∅⊂{1}⊂...⊂I with |I|=m needs m primes if squarefree, but one prime with exponents 1,...,m (in reverse index order if one reverses the chain labels as needed). The full Boolean family has meet-irreducibles I\{i}, an antichain of m, so no compression is possible. At the opposite extreme an arbitrary antichain of marks cannot be merged by higher valuations of one prime.

## 3. Consequences for native priority and halting scope

The construction preserves the complete list of applicability sets, so any given tournament priority's conflict-free property, exposed-choice digraph, and shielding tests are unchanged. It need not preserve the chosen fraction's numerical multiplier or the next input. No simulation, halting equivalence, or proof of ordinary Collatz follows from this guard compression. The [peer's affine dyadic fuel barrier](https://github.com/eliottcassidy2000/each-problem/commit/f20d515aa969f1f3b20713b223f0bdb638095161) is a helpful contrast: here primes are reused along actual chains without deleting threshold information; a dynamical reset would still need a separately verified budget.

Exact replay: every intersection-closed family containing top on ground sets of size 1,2,3,4 (respectively 2,7,61,2480 families) was reconstructed from its meet-irreducibles partitioned by bipartite matching. Maximum required prime count at these sizes was 1,2,3,6; maximum squarefree prime count 1,2,4,7. The two maxima need not occur on the same family. The proof is all finite ground-set sizes independently of the census.

## 4. Cross-links

* [Forbidden-set Hamilton theorem](https://github.com/eliottcassidy2000/math/commit/dc31f274f501d54b9e99f24658aa9a494c1b459d): keep the literal forbidden mark even when the total count can be compressed. Here each irreducible threshold must literally occur.
* [Hodge-cycle lifting carrier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45147): a carrier map must retain actual incidence rather than only rank. Our finite chain decomposition preserves the entire closure family; it is not a Hodge argument.
* [Two-variable folded identity](https://github.com/eliottcassidy2000/math/commit/37b0476dc86dfdee9b867386037374298e0beccd): combine shared coordinate layers rather than summing their individual costs.
* The [noisy wedge query graph](https://github.com/eliottcassidy2000/each-problem/commit/a10dd9d5ab8771ab25f50a0d421cdeda7a037790) also separates rank/independence from the physical register count. The [equal-clock CRT native gate](https://github.com/eliottcassidy2000/each-problem/commit/418b19a3005518c18efbcf87b71b63e8847b0731) retains actual arithmetic admissibility; chaining closure thresholds does not establish that next-state gate.

The preceding S322 dyadic atom fence also occurs in this archived S323 paired-end carry (the new work in our S322 was the exact span-41 census, not novelty of the modulo-four obstruction). By the inherited absolute inverse and our bounded-span census, the entire one-apex-only reservoir grammar at divisor D<2^43+1 needs just factors 5 and 19: the next not-excluded active span after 41 is 45, whose extreme inversion alone forces H>=2^43+1. This finite target-dependent rigidity does not assume that no larger dyadic atom exists.

Pinned chronological source S323 7aa86d85a019c1b5744e217af7c38e608234b470.
