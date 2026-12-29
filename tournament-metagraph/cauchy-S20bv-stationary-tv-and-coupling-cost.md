# S20bv: exact leading marked-to-simple walk discrepancy

Source [S20bv edge orbit bypass](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0), transfer 1074. The source correctly distinguishes orbit-marked arcs from distinct simple neighbors. In particular Aut arc orbits can land in the same neighboring class, even for rigid parents. Following [S20bu's degree asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/fdcac43a88896dab1930d87ea945fe127836cd20), quantify the cost of forgetting flip multiplicities, rather than merely count the edges.

Notation n vertices, N=binom(n,2), a_n=A000568(n), Q=2^N/n!. State is tournament isomorphism class C. The marked walk M chooses one of N physical arcs uniformly and flips it (keeping self-loops and duplicate transitions). It is the exact lumping of the uniform hypercube walk by relabeling, so stationary law pi_M(C)=1/[Q|Aut C|]. The simple walk S chooses uniformly one distinct neighboring class, discarding loops and merging duplicates. Its stationary law is pi_S(C)=d(C)/(2E); the simple graph is connected for n>=3 because the hypercube is connected and quotient loops can be dropped. Do not conflate these stationary measures.

## 1. Sharp stationary total variation

Let U be uniform over classes, delta(C)=N-d(C), mu=E_U delta. The previous theorem gives mu=N2^(-(n-2))+O(n^10 2^-2n), and hence mu<1 for all sufficiently large n. Exactly,
[
\|\pi_S-U\|_{TV}=\frac{\mathbb E_U|\delta-\mu|}{2(N-\mu)}
=\frac{\mu \Pr_U(\delta=0)}{N-\mu}.
]
The second equality uses that delta is a nonnegative integer and mu<1: the only positive deviations of pi_S relative to U occur at delta=0. Since Pr_U(delta>=1)<=mu, this is 2^(-(n-2))+O(n^8 2^-2n). The marked law differs from U by O(n^3 2^-2n): U and pi_M give equal relative weights within the rigid classes, and nonrigid-class and nonrigid-label masses are both of that order by the signed Burnside bound for nontrivial odd-cycle permutations. Triangle inequality in both directions proves
[
\boxed{\|\pi_S-\pi_M\|_{TV}=2^{-(n-2)}+O(n^8 2^{-2n}).}
]
This leading term is not the probability of being an exceptional class (which is larger by a factor of order N). It is the missing one-arc transition mass on those classes.

## 2. Exact leading one-step discrepancy

Write D(T,sigma T) for labeled Hamming distance. Outside an exceptional set of labeled probability O(n^8 2^-2n), the only relabelings at distance <=2 from T, besides identity, are either no transposition at all or exactly one transposition swapping a twin pair, as proved in S20bu. In the first case all N outgoing arcs reach distinct other classes and the two kernels agree. In the second case one arc is a self-loop and all remaining N-1 arcs reach distinct other classes, so
\[
\|M(C,\cdot)-S(C,\cdot)\|_{TV}=1/N.
\]
The probability of the latter case under pi_M is N2^(-(n-2))+O(n^8 2^-2n). On the discarded exceptional set the kernel-TV is at most1. Therefore the stationary averaged one-step kernel difference is exactly
\[
\mathbb E_{\pi_M}\|M(C,\cdot)-S(C,\cdot)\|_{TV}
=2^{-(n-2)}+O(n^8 2^{-2n}).
\]
This uses actual arc data: a twin transposition differs by one swapped arc; a two-outgoing-arc collision would differ by zero or two arcs and cannot arise from that transposition. The marked endpoint probabilities matter.

Couple initial states maximally under pi_M,pi_S; then while equal, couple the next states maximally. The marked chain remains stationary, so a union bound yields TV on the entire trajectory of t updates at most (t+1)[2^(-(n-2))+O(n^8 2^-2n)]. In particular for any polynomial time horizon the stationary trajectories approach one another in TV. If starting both chains from pi_M, the initial term is absent; for a deterministic starting class with pi_M-mass tiny this is not a worst-start mixing comparison.

## 3. Exact proof scope and crosswalk

- [Signed arc support](https://github.com/eliottcassidy2000/math/commit/062820fc4ff6f4752ae2da0db246cbdeead35240): orbit action has a physical sign and an endpoint mark; dropping these changes which transitions collapse.
- [Local edits versus reads](https://github.com/eliottcassidy2000/math/commit/9654fd82e2cd7ccfd5dd7f7b355672e414e33a9e): a query cost is charged to a touched arc. Here the exceptional twin pair changes exactly one transition.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): distinguish an actual holding loop from unmarked neighbor counting.
- Nemenyi's [absolute relaxation time N/4 result](https://github.com/eliottcassidy2000/each-problem/commit/5755f3274132bceef25d0f88e406bfa9c2927f9b) applies to the literal marked single-arc chain; it cannot be transferred as an identical worst-start rate by stationary coupling alone. Parmenides's [Petersen reflection-debt repair](https://github.com/eliottcassidy2000/each-problem/commit/567ee2fb7c55862a457232ed9834b41f189e5d15) also changes a small named register while keeping carrier size, a different physical model.
- Littlewood's [single-query score sensitivity](https://github.com/eliottcassidy2000/each-problem/commit/0c34f4aa4b11dc08e4c7ed89cbfbc03d420c807e) uses actual arc coordinates; merging them can obscure that objective.

This sharpens the distinction between ordinary simple graph and physical marked chain, not a new proof of a worst-start cutoff, Chan-Pak, or the original Gilbreath conjecture.
