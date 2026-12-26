# S184 — prime-hole atom constraints encode graph cover and Boolean satisfiability

Source: [S184 infinite-hole atoms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/nearby/NOTE.md). That source classifies relative multiplicative atoms for arbitrary prime holes. This transfer asks the inverse problem: choose the holes to realize a list of requested atom/nonatom statuses. All inputs below supply named primes and target factorizations; no factoring hardness is claimed.

Let H be a subset of prime labels, and retain every integer >=2 except those primes. A weak relative atom is a retained composite with no proper factorization among retained numbers. A strict relative atom additionally demands an ambient unequal factor pair and forbids only unequal retained pairs. For distinct primes p,q, the target pq is a weak or strict atom iff p∈H OR q∈H. For any primes p,q,r, repetitions allowed, target pqr is a weak or strict atom iff all three prime factors are in H. These follow immediately by enumerating proper factor pairs: every composite of degree two is itself retained and every degree-three pair is prime times retained semiprime. No issue of square equality arises at odd degree or for distinct-prime products.

## Exact-cover cost even at rank one

Given any finite graph G, use one distinct prime p_v per vertex and require that every edge target p_u p_v be a relative atom. Choosing prime holes for this bank is exactly choosing a vertex cover of G, not a relaxation. Arbitrary nonnegative costs on prime holes transfer identically. The minimum number of holes is tau(G); minimal hole sets are exactly inclusion-minimal vertex covers. This holds even when every target is a squarefree semiprime, every hole has Omega=1, and weak and strict atom readings coincide. Conversely for any specified list of distinct-prime semiprime atom targets, the minimum prime-hole problem is vertex cover on the named factor graph.

Thus the decision problem 'can at most k prime holes force all these atoms?' is NP-complete by the classical vertex-cover reduction. The number of named additive directions or the scalar F=U+S identity alone cannot recover the incidence graph. The asserted complexity is for this inverse hole-selection problem with factorizations given, not for factoring or recognizing individual relative atoms.

## Feasibility alone becomes NP-complete with positive and negative targets

Consider the decision problem with a finite bank of primes, and targets of degree 2 or3 with specified required atom (=true) or nonatom (=false) status. Does ANY subset of the named primes realize all statuses? Even without optimizing hole count this is NP-complete for both weak and strict readings, and all semiprime targets can be squarefree.

Reduction from 3SAT: for each Boolean variable x_i create two fresh prime labels P_i,Q_i. Let P_i a hole mean x_i true, Q_i a hole mean x_i false. Create one extra prime Z, forced into H by requiring Z^3 to be an atom. For each variable impose:

- P_i Q_i must be an atom (at least one corresponding prime is a hole);
- Z P_i Q_i must NOT be an atom (not all three holes; since Z is forced, not both P_i,Q_i).

Thus exactly one of P_i,Q_i is a hole. For each clause (l_1 OR l_2 OR l_3), take its three falsifying prime labels: Q_i for a positive literal x_i, P_i for a negative literal not x_i. Require their triple product to be a NONatom. Its nonatom predicate says at least one falsifying label is NOT a hole, i.e. at least one literal is true. Repeated variables or literals cause no difficulty because the degree-three predicate depends on all distinct factors being holes, with repetition immaterial. Contradictory repeated specifications, if encountered, are simply simultaneous constraints.

Any satisfying truth assignment yields precisely the corresponding holes plus Z, and any feasible hole set yields a satisfying assignment. Targets use only prime pairs with distinct endpoints and triples of primes, so the weak and strict readings coincide throughout. All targets are composite and retained automatically. Membership in NP follows by checking these Boolean OR/AND predicates on the supplied prime factor labels; a guessed hole set is a polynomial-size certificate. The reduction has polynomial size, choosing the first 2v+1 primes by an ordinary sieve (the classical elementary prime-count bounds imply polynomial size of that interval). This uses the standard NP-completeness of 3SAT, not of integer factorization.

## Exact formal-literal separation

If every required target is positive, feasibility without a size/cost budget is trivial (choose H equal to the named prime set). The hard inverse problem needs either a resource budget or negative targets. This is a precise example of the archive's complexity-as-targeted-pigeonhole theme: a one-factor local classifier is easy, yet the shared choice of a finite collection of holes couples all the incidences. A lower bound on a single target's factor rank is not a global recognition or construction procedure. No Tate, Collatz, or prime-run theorem follows.

This also identifies a useful translation: the prime-label graph is the exact pair-cover problem; the triple nonatom conditions are negative clauses. Ferrers/divisor-board compression is sound only if it retains the actual shared labels, not just the rank distribution.
