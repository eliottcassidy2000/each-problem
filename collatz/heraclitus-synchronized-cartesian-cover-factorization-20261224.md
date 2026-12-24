# Synchronized pairs §§9–10: Cartesian fractional-cover factorization and an ordered-join compiler

Actual source read: Le–Nguyen–Nguyen–Duong, *Synchronized pairs in the Collatz map*, 23 Dec 2026, printed pp.27–30 (through 10.6, before §11); supplied source SHA256 7a622fd478760c2c65de277f0149c943540361cffbfdf4dfafc92a6282d58c12. §9.1 demonstrates a later-merger undercount, §9.2 sharpens cumulative gap bounds, §10 combines oriented families without double counting, uses products of complete groups as cover rectangles, and explicitly leaves the large-deadline upper bound open. In this note we calculate a cover price exactly on Cartesian demands and give a sufficient constructive bound for the threshold-family staircase. This is not a global bound on R.

## 1. Exact Cartesian cover with arbitrary group-time menus

Let A,B be two marked finite subsets of the source starts. Let L,R be the allowed finite group banks for the left and right axes (each bank may allow a different set of times); each group has its nonnegative score ω as in the paper. Define γ_L(A) as the minimum sum Σ λ_U ω(U) of a fractional cover of A by left groups, and γ_R(B) similarly. Suppose the two demands are coverable. Then the minimum fractional cover cost of all pairs A×B by independently chosen rectangles U×V from these banks, cost ω(U)ω(V), is exactly
    γ_L(A) γ_R(B).
The product of optimal one-dimensional covers is feasible and has this price. Conversely choose optimal nonnegative dual point weights α_a and β_b for the two finite linear programs (each summing to at most the group cost on every allowed group). The product dual weight α_a β_b has rectangle sum (Σ_(a∈U)α_a)(Σ_(b∈V)β_b)≤ω(U)ω(V). Its total equals the proposed price. Finite LP duality proves the equality. There is no assumption about stochastic independence or actual trajectory meeting.

Since the marked groups coarsen with time, each one-axis bank is laminar after removing duplicate sets and keeping their lowest cost. Their integral optimal cover is obtained by a tree recursion: at each allowed group node take the cheaper of its own cost and the sum of optimum prices for its maximal proper child groups (and require every selected leaf to be covered). If a selected point has no proper child, only the parent choice works. For a fractional solution with weight x on parent, the remainder x'=(1−x)_+ of each child's demand is coverable at price x' times its full optimum; the best tradeoff is at x=0 or1. Induction gives exact fractional/integral equality. This needs no monotonicity of the score across time; the partition is laminar, not necessarily additive. It means that §9.1's product is exactly optimal even with the independent time choice and fractional coefficients. The four early vertices occupy distinct groups through time4; the minimal left costs 33,33 and right costs 33,16 give 66·49=3234, compared with the later product 30·32=960. The ratio is the paper's 539/160. This example relies on the actual earlier allowed menu; the two price systems are not interchangeable.

## 2. Selected high incoming times are a union of ordered Cartesian regions

In §10.4 the paper selects increasing pairs with L_b U_bh>λ, where U_bh is computed from the other joining child and the receiver b, before its first meeting time h. Fix a joining event and its two child groups A,B; let B_* be the receivers b∈B passing the test (and analogously for A_*). For one orientation the demanded region is exactly
    E={(a,b): a∈A, b∈B_*, a<b}.
This is a Ferrers staircase in the two sorted lists, not an unrestricted rectangle. Covering A×B_* may overpay reversed pairs.

Build a balanced binary partition tree of the common ordered starting range. At an internal node I with left and right children I_l,I_r, the demand within I is the disjoint union of its two same-child staircases and the full Cartesian region
    (A∩I_l) × (B_*∩I_r).
Every increasing pair belongs to exactly one cross region, its first separating node. Thus a valid upper bound on the fractional cover price, with any fixed global allowed time banks, is the sum of the exact Cartesian prices from §1 over the nonempty cross regions:
    Σ_I γ_L(A∩I_l) γ_R(B_*∩I_r).
The same partition can be pruned adaptively: at node I choose the minimum of the cost of covering the whole Cartesian A∩I × B_*∩I (which may cover extra reversed pairs), or the sum of the two child recursion prices and the one cross product. At empty demand take zero. Every candidate is a valid cover, giving a computable upper envelope. It is not claimed to be the exact LP optimum of a union of overlapping rectangles.

Apply this at each actual merger event for each orientation of the receiver side, with group weights at the chosen earlier times. The demands are disjoint by first-meeting label. If a useful time-menu restriction varies by merger, use the allowed laminar banks for that event only; the product theorem remains exact for each Cartesian demand. Sum the node bounds as a valid P_λ for Theorem 10.2 (possible covering extra pairs only increases the cost and never invalidates the cover). The number of ordered binary split nodes is linear in the size of the union of the two lists, rather than enumerating every pair. This is a concrete nonduplicating cover compiler; the outstanding step is to make it small on the *actual* maximizing cutoff / permanent bank. No such bound is inferred from structure alone.

## 3. Distinct receiver cumulative price remains separate

The source's §9.2 example has F_b=641144/609961 and U_bh at h=16,25,28 equal 80/363,160/363,144/121. Thus at λ=1/2 and L_b=1, just the h=28 group requires a cover, not each of the three meetings. Its list plus possible extra candidate 1709 can be handled as above. Source's §10.5 max-over-applicable-tests rule must not be replaced by a min unless every listed premise holds on the actual pair. Our compiler works from the literal threshold family, so it does not assume which unverified path condition holds.

## Archive connections
- [Source-preserving segment exit ledgers](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/collatz_refinement_floor_shadows_20261005.md) motivate first separating time rather than repeated overlap.
- [Weighted laminar prefix allocation](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/session313_zeckendorf_target_selection_20261113/PREFIX_SELECTION.md) keeps physical tree cuts rather than arbitrary scalar capacities; the present tree DP is for covering weights instead of ancestor reward.
- [Fractional vs physical selection](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/erdos50_farey_prime_budget_20261207/FAREY-BUDGET.md) retains exact prefix costs. [Euclid's shared-column decoder](https://github.com/eliottcassidy2000/each-problem/commit/5feab541beaeea7758771464493a167766d8aa42) provides a different exact observed-data constraint.
- The [sharp all-prefix ballot receiver bound](https://github.com/eliottcassidy2000/each-problem/commit/ed8cb07a1b013286ed19eca15619048dde59b4c1) can replace K_s on the complement. Neither estimate gives the missing arithmetic control of P_λ on an unbounded sequence of deadlines.

No solution to Problem 10.4 or the Collatz conjecture.
