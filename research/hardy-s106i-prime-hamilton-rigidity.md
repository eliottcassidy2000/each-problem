# S106i — Prime memory and symmetry have an exact restriction

Source [S106i](https://github.com/eliottcassidy2000/math/commit/107b4da447b1ed4c7694c767e5770968d5fe71a0) uses the metaphor of prime factorization as memory, symmetry and parity as different organs. The following is a literal bridge from the prime factors of a Hamilton count to tournament symmetry.

For every nonempty tournament T the automorphism group acts freely on the ordered Hamilton paths: an automorphism fixing such a path fixes every named vertex. Consequently |Aut(T)| divides H(T). Suppose a prime p divides |Aut(T)|. By Cauchy's theorem there is an automorphism of order p, and an orbit of exactly p vertices. The induced tournament on that orbit is cyclic under this p-cycle, so p is odd and its connection set in Z/p has (p−1)/2 nonzero offsets. Each offset is a generator, and following that fixed step gives p different ordered Hamilton paths (one per start). Different offsets give disjoint path sets. Therefore the induced tournament has at least p(p−1)/2 paths.

Any Hamilton path on an induced subset can be extended to a Hamilton path of the whole tournament with a deterministic insertion rule, one missing named vertex at a time. Inserting a vertex is possible before the first vertex, after the last, or at the first interior transition from an old vertex pointing to it to it pointing to the next old vertex. Deleting the newly inserted vertices recovers the input path; hence the extension is injective. It follows that
`p | |Aut(T)| => H(T) ≥ p(p−1)/2`.
This is an actual size barrier for prime divisors of the symmetry group, not just divisibility. A prime factor p of H with p(p−1)>2H cannot occur in the automorphism order.

**Corollary:** if H(T)=p is prime ≥5 then T is rigid. Otherwise |Aut(T)|=p by the free action, contradicting p(p−1)/2>p. In particular every attainable prime Hamilton-number fiber ≥5 has labeled count exactly n! times its unlabeled count, at every order. This contrasts with H=3, where the sole nontrivial SCC is the directed triangle and the group has order three. All statements apply only to numbers actually attained; they do not assert prime-count coverage or prove new forbidden values.

For composite H having a large prime divisor, the same bound eliminates that divisor from the possible automorphism order. This gives a literal prime-coordinate constraint complementary to the fixed-H eventual polynomial from S106d. It is also a structural reason to distinguish the Burnside weighting of isomorphism classes from merely grouping counts by prime-vector “essence.”
