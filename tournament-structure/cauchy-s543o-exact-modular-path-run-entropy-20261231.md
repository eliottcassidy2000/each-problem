# S543o: exact modular run compiler and the boundary of Hamilton entropy additivity

[Actual source S543o](https://github.com/eliottcassidy2000/math/commit/83484e5097d04dc6f13a4e936a4eea3374e7347f) asserts log H is additive over disjoint modules. Its examples are ordinal sums, where the claim is correct; disjoint strong modules in general can interleave their runs. The exact missing register yields a characterization.

## Exact composition theorem
Let Q be a tournament on r vertices and T=Q[T_1,...,T_r] its substitution by nonempty named tournaments. Denote Hamilton path counts by H, with H(empty)=1. For each factor T_i define A_i(k) as the number of ordered collections of k nonempty directed paths partitioning its vertices, i.e.

A_i(k)=sum_{ordered disjoint partitions S_1,...,S_k of V(T_i), all nonempty} product_j H(T_i[S_j]).

Let W_Q(k_1,...,k_r) count literal words on the quotient vertices with letter i appearing k_i times, no adjacent equal letters, every consecutive quotient arc forward. Then

H(T)=sum_{1<=k_i<=|T_i|} W_Q(k_1,...,k_r) product_i A_i(k_i).

Proof. Compress a Hamilton path into its maximal same-module runs. Quotient arc legality depends only on consecutive letters; the ordered paths assigned to each module partition precisely its vertices. Conversely every legal quotient word and every such independent path bank expands uniquely to a Hamilton path, with the indicated runs maximal. This is a bijection, so no missing multiplicity or inclusion-exclusion.

In particular the one-run term is H(Q) product_i H(T_i). Since every induced tournament has a Hamilton path, A_i(k)>0 for every 1<=k<=|T_i|. It follows that equality with the one-run term occurs iff there is no extra quotient word in the allowed run-count box.

## Exact characterization of when additivity holds
The SCC condensation of Q is a transitive order. A directed quotient word cannot return to an earlier SCC. Thus a singleton SCC can never repeat its vertex and if every nonsingleton T_i lies at a singleton SCC of Q, every quotient word is forced to use each letter once (the other modules have size one).

Conversely suppose a quotient vertex i belongs to a nontrivial strong component C and |T_i|>=2. By the standard Hamilton-cycle theorem for strong tournaments (Camion), C has a directed Hamilton cycle. Start its directed cycle word at i, traverse all C vertices and repeat i to close the word. Use any directed Hamilton path in each other SCC of Q, and concatenate in condensation order. This is a legal quotient word with k_i=2 and every other k_j=1, so there is a strictly positive extra term. Hence

H(T)=H(Q) product_i H(T_i)
iff every quotient vertex having a nonsingleton factor is in a singleton strongly connected component of Q.

Equivalently log H is ordinarily additive on an ordinal decomposition (H(Q)=1 for a transitive quotient), while for a general modular decomposition it has a nonnegative run-interleaving correction in addition to the quotient contribution. If every factor is a singleton, the quotient itself contributes log H(Q). One must not double-count nested modules as the original prose does.

Smallest explicit failure: Q=C3 with module sizes (2,1,1), the size-two module transitive. H(Q)=3, all H(T_i)=1. The extra word A B C A has two distinct assignments of the singletons in A, so H(T)=3+2=5. Source's disjoint ordinal examples do not test this case. This is a structural formula for any fixed modular tree, not an assertion that arbitrary modules cannot interleave.

## Scope of a Hamilton entropy maximum
The assertion that the regular polygon always maximizes H among general tournaments is false: as the independently reviewed [regular-shell fugacity comparison](https://github.com/eliottcassidy2000/proven-conjectures/commit/3ef7b746ab61d4c879ee8977ac048f11457b93ad) records, Paley7 has H=189 while the carousel has H=175. That counterexample does not rule out a maximum restricted to circular half-turn realizations, which is a different class. Additionally a uniform cyclic-diagram entropy cannot decide observer loneliness without its named mark. The exact relative observer bar in S540o makes that information explicit.

Archive lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [named cycle supports](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391). Nemenyi's [actual ordinal-cut long-edge jump](https://github.com/eliottcassidy2000/each-problem/commit/26ac35ed2bcffc88e57b4c3a742448ca39584592) likewise requires named two-run factors; ours generalizes the run register to arbitrary substituted quotient words. No unrestricted Hamilton spectrum or Lonely Runner proof.
