# S323: optimal prime resources for arbitrary divisibility guard closure

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/GUARD_CLOSURE_AND_HALTING.md) represents every finite intersection-closed applicability family by squarefree denominators, using one prime for each closed set. We determine the exact minimum number of physical primes for both squarefree and general denominators, and the exact least total valuation cost.

Let C be a finite family of subsets of [m], closed under intersections and containing [m]. It is a closure system. Define I(C) to be the set of proper meet-irreducible members: a proper closed set I is meet-irreducible iff I=A∩B with A,B closed implies I=A or I=B. Order I(C) by inclusion. We seek denominators d_i≥1 whose exact attainable applicability sets {i:d_i|n}, n≥1, equal C.

**Theorem.**
- With all d_i squarefree, the least number of distinct primes used anywhere is |I(C)|.
- With arbitrary positive integer denominators, the least number of distinct primes is the width of I(C) (its largest antichain).
- The least sum over primes of their maximal exponent in any d_i is |I(C)|.
- The least total sum of all prime valuations Σ_i Σ_p v_p(d_i) is Σ_(I∈I(C)) (m−|I|).
The last two bounds are attained simultaneously with the minimum number of distinct primes. Empty I(C) is allowed: all denominators equal 1.

## 1. Every denominator bank is a chain-of-cuts representation

For each used prime p set a_p=max_i v_p(d_i), and consider the proper cuts
C_(p,t)={i:v_p(d_i)≤t}, 0≤t<a_p.
Each is a member of C: take n with p-valuation exactly t and maximal valuations at the other used primes. For fixed p they form an increasing chain, possibly with repetitions. Every actual applicability set is an intersection of these cuts (choose the cut corresponding to each prime's valuation in n, or the full set if ≥a_p). Conversely every intersection of cuts is attainable: select the minimum threshold for each chosen prime and the maximal exponent for the rest. Thus C is exactly their intersection closure.

In any finite intersection system, every closed member is an intersection of meet-irreducibles containing it (the full set is the empty intersection). Induct downward from the full set: a proper closed set not meet-irreducible splits into two strictly larger closed sets, and recurse. Moreover EVERY generating list of closed sets under intersection must contain every meet-irreducible: otherwise its expression as a finite intersection of generators would violate meet-irreducibility by repeated binary application. Hence each I∈I(C) occurs among the C_(p,t).

This immediately proves lower bounds: one squarefree prime provides one cut; in a general bank each prime provides only one inclusion chain and hence at most one member of any antichain. There are Σ_p a_p threshold slots in total, so this number is at least |I(C)|. Finally
Σ_i v_p(d_i)=Σ_(t=0)^(a_p−1) (m−|C_(p,t)|),
by counting each exponent through its own successive levels. Every meet-irreducible cut thus forces the stated valuation contribution; extra or repeated cuts cannot reduce it.

## 2. Sharp construction

For squarefree denominators use one prime per proper meet-irreducible I and include it in d_i exactly when i∉I. The resulting cuts generate C, by the preceding argument.

For general denominators partition the meet-irreducible poset into its minimum possible number of chains, exactly its width by Dilworth's theorem. For each chain
I_0 ⊊ I_1 ⊊ ⋯ ⊊ I_(l−1),
take one distinct prime p and set v_p(d_i) to the least t with i∈I_t, or l when i is in none. The p-threshold cuts are exactly I_0,…,I_(l−1), with max exponent l because the final set is proper. Consequently the family of cuts is exactly I(C), with no extras or repeats. All four resource bounds follow simultaneously in their respective regimes. Computing a minimum chain partition from the explicitly given closure system can be done by the standard bipartite matching construction on its comparability relation.

This describes the exact physical denominator resources and exposes a tradeoff: packing nested guard cuts into powers of the same prime saves distinct primes, but does not reduce total threshold slots or total exponent sum. Minimizing numerical denominators (rather than exponent counts) would also depend on which prime is assigned to which chain, and is not claimed here.

## Examples and scope

- If every subset is closed, the meet-irreducibles are the m co-singletons, forming an antichain. Exactly m distinct primes are required even allowing large exponents. This recovers the independent prime guards.
- If the nontrivial proper closed sets form a single chain of length l and together with the top are all closed members, every proper one is meet-irreducible. The squarefree cost is l distinct primes, while arbitrary denominators use just one prime with maximum exponent l. The same number of threshold levels remains.
- A powerset lattice restricted by guard implications can have exponentially many closed sets while substantially fewer meet-irreducibles; one-prime-per-closed-set is therefore generally wasteful even before powers are allowed.

These are exact optimal native applicability resources, not a compiler for arbitrary dynamical transitions. The FRACTRAN numerators, cyclic priority, physical update and termination behavior are additional data. In particular the compression does not transport the source's halting equivalences to ordinary Collatz or assert a halting encoding in automorphism towers.

## Cross-index
- [S129 prime-game grading](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S129.md): independent guard states and weighted clock increments are distinct resources.
- [S185 ordered-context barriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S185.md): sharing one prime works precisely along nested states, not across incomparable ones.
- [S285 compatible state fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S285.md): the proper incidence set, not its count, determines a safe merge.
- [Lagrange's finite-prefix Boolean precision price](https://github.com/eliottcassidy2000/each-problem/commit/1a522bc62fa4e0e5b70164cd97cc061ba5cca07d) and subsequent degree observation distinguish one large register from many small reads. Here the exact trade is meet-irreducible count versus poset width; no simulation claim.
