# One-port repair obstruction for neutral tournament memory seeds

For an n-vertex tournament A define the marked port profile P_v(s,b) as the number of ordered path covers with s nonempty slots, in which the slot containing the fixed vertex v has endpoint status b: neither endpoint, first only, last only, or singleton (both). This records s and endpoint status, but not lengths. By exchange of ordered slot labels, the count for any prescribed run index is P_v(s,b)/s.

If tournament substitution has uniform cross arcs except that all nonuniform cross arcs touch a single chosen port in each block at the block end, then complete profiles P_v are sufficient to preserve the unprobed whole path-slot polynomial under swapping a block for another with identical P_v. Indeed expand each slot into maximal same-block runs. Choose the run containing v, its endpoint flags, or its interior status. Every cross constraint depends only on the marked endpoint flags (ordinary endpoints have uniform arcs); the internal ordered covers factor. A specified ordered run index divides the unrestricted counts by s. Local equality is sufficient for arbitrary such contexts. It is NOT claimed necessary for a particular correlated perturbation, and does not by itself guarantee the perturbed tournament is prime. The marked read head would need separate refined data.

The five-site neutral pair A=(16,1,3,7,14), B=(20,1,2,7,14), rows as outgoing adjacency bitsets, has equal unmarked slot profiles but no port v of A and w of B with equal full marked profiles, even allowing converse (interchange first/last flags). For instance at matched vertex 0, unmarked s=2 totals agree at66, but endpoint-status vectors are (24,14,26,2) versus (28,18,18,2). This excludes a direct universal one-port argument using these seeds; actual sparse repairs may have cancellations.

## Independent census of prime labelled seeds

Among all 2^10 five-site tournaments, 2,160 triples (A,B,v) with A mask less than B mask, one changed arc, and full same-port equality occur, but zero have both A,B prime. Among all 2^15 six-site tournaments, 10,320 are prime (no nontrivial homogeneous subset), and no pair of prime tournaments differing in exactly one arc has equal full profile at the same port. This is a finite census, not a general obstruction.

Exact algorithm: for every subset S compute H(S), start_v(S), end_v(S) by the ordinary endpoint Hamilton DP on S. Let C(S,k) count ordered nonempty k-slot covers of S, with C(empty,0)=1 and recurrence C(S,k)=sum_{nonempty T subset S} H(T) C(S-T,k-1). Put R_b(T)=1 for singleton status when T={v}; for first-only and last-only subtract this singleton indicator from start_v(T), end_v(T), respectively; neither=H(T)-other three counts. Then

    P_v(s,b)=s sum_{T containing v} R_b(T) C(V-T,s-1).

Check primeness by iterating all proper subsets of size at least two: a homogeneous set must be entirely beaten or entirely beat each outside vertex. Exhaustive one-arc comparison uses mask pairs differing in one unset bit. All arithmetic in the census is exact integer (six-site maxima fit 32 bits).

## Context

The [substitution run observer](https://github.com/eliottcassidy2000/each-problem/commit/9b3c23295aca830ef0a36d398bfc870f76157f6c) requires endpoints when paths cross named module boundaries. The old [S172 strong memory source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/spectrum/NOTE.md) and the [carousel construction](https://github.com/eliottcassidy2000/each-problem/commit/1aee4659484a4de6dbe83a3b5703512ecace94fe) preserve the unmarked slot profile while leaving fine modules. The new test identifies precisely a stronger sufficient observer and a finite failure of the most economical prime-seed search. A multiport cancellation or larger prime seed remains open. No claim of intrinsic computation.
