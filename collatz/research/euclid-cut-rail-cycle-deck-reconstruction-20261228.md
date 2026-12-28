# When a cut-cycle spectrum forgets its rail composition

Conversation pass 28 / chunk 3. The finite mathematical object is an interval with positive step a, and the distinction between cutting the circle and closing it with a seam. This is a purely finite model, not a physical dynamical-system or Bott periodicity argument.

Let N=qa+h, 1≤a≤N, 0≤h<a, q≥1, and s=a−h. On 0,…,N−1 put an edge i→i+a when it stays in range. There are a disjoint rails, h of length q+1 and s of length q (length counts vertices). A seam permutation connects every tail to the head of one rail. Closing with literal modular addition gives the permutation r→r−N mod a on rail labels, but all bijective closures are allowed in the following reconstruction question.

Every physical cycle in a closure has a composition (x,y), numbers of short and long rails, of physical length L=qx+(q+1)y. A **profile** is the multiset of these ordered pairs. A **deck** is the multiset of physical cycle lengths. Labels and cyclic order within a composition are deliberately not part of this observer.

## Sharp injectivity theorem

The map from feasible profiles to decks fails to be injective iff
h≥q, s≥q+1, a≥2q+2.
In particular the original 8-site 3-step chart has (q,h,s)=(2,2,1) and is profile-identifiable for every closure. The first odd-step dyadic chart exhibiting ambiguity is 8 sites with step 5, not step 3: (q,h,s)=(1,3,2). The common deck (2,2,4) has profiles
  {(0,1),(0,1),(2,1)} and {(2,0),(0,1),(0,2)}.
No claim that the literal modular-addition closure realizes both; it is a deterministic single cycle for coprime a,N.

Proof: two compositions of the same length differ by integer multiples of (q+1,−q). If two profiles yield the same deck, match their cycles by length. Since both total the same (s,h), the coefficient changes sum to zero. If any change is nonzero, one positive and one negative change occur. In the first profile the involved, distinct cycles consume at least q long rails and q+1 short rails respectively. Therefore both inequalities are necessary. If a=2q+1, those cycles exhaust all rails, and their compositions must be precisely (0,q) and (q+1,0), exchanged by the alternative profile; the multiset is unchanged. Thus a≥2q+2 is also necessary.

Conversely take a group of q long rails (weight q(q+1)) and a group of q+1 short rails (same weight), and reserve at least one extra rail of either type. Append that extra rail to just one group, then exchange the base groups between the two cycles. The two cycle weights are unchanged, distinct from one another, and the compositions differ. The other rails may close individually. This proves sufficiency.

All feasible composition multisets are realizable: choose named short and long rails for each pair, arrange them cyclically, and connect the tails accordingly.

## Exact ambiguity bank for each deck

For a given physical length L, put r=L mod q, 0≤r<q. Its candidate long-counts are exactly
y=r+qt,  0≤t≤c_L=floor((floor(L/(q+1))−r)/q),
and x=(L−(q+1)y)/q. If c_L<0 the deck is impossible.
If length L occurs m_L times then its unordered t-values are nondecreasing multisets from 0,…,c_L. Their sum-generating polynomial is the Gaussian binomial [m_L+c_L choose m_L]_z (partitions inside the m_L×c_L rectangle). Hence the **number of distinct feasible profiles** is the coefficient of z^T in
  Π_L [m_L+c_L choose m_L]_z,
where T=(h−Σ_L m_L r_L)/q. A noninteger or negative T gives zero. Provided the physical deck sums to N, the short-count sum is automatically s when the long-count sum is h. This is a complete unmarked composition reconstruction bank, not only a sufficient bound.

For actual named seam permutations, a specific profile with multiplicities m_(x,y) has exactly
 s! h! Π_(x,y) [ ((x+y−1)!/(x! y!))^m_(x,y) / m_(x,y)! ]
realizations, by choosing labeled rails, forgetting permutations of identical groups, and arranging every group cyclically. Therefore exact posterior weights under uniform independent choice of a bijective closure need not be uniform across compatible profiles.

Distinct marked seam permutations are not identified merely by a deck. Even in the injective composition regime, the names and cyclic orders within a profile can remain unknown. The literal modular addition closure is fixed by its affine rule, so the ambiguity is about unknown repair permutations, not about ordinary modular arithmetic.

## Verification

Enumerated 224824 feasible composition multisets in 728 charts with 1≤a≤13, 0≤h<a, 1≤q≤8. Grouped by sorted physical length lists, all agree with the exact ambiguity threshold. Replay by lexicographic recursion on nonzero pairs (x,y), x≤s,y≤h, subtracting the pair from the remaining counts and allowing repetitions of the previous type.

## Archive lenses

- [Three 9/8 rails and square-sum bridge](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/collatz-rotated-9-over-8-rails-square-sum-three-bridge.md): actual arithmetic joins are named; the present finite seam model distinguishes repair from the underlying rail.
- [Three signed table seams](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/heraclitus_collatz_same_start_all_three_signed_seams_exact_rungs.md): simultaneous signs constrain one physical seed, unlike arbitrary seam permutations.
- [Joint clean Hall cut-cycle reconstruction](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/cauchy-crypto153-joint-clean-hall-cut-cycle-reconstruction.md): investigates a different exact alias after retaining named cut marks. Here we classify unmarked aliases from rail-length arithmetic.
- Peer [marked ternary vortex orbit law](https://github.com/eliottcassidy2000/each-problem/commit/63242d7169fefb186cb9a977aa2b11ece500b868): orbit lengths and the actual valuation labels need separate observers. Here composition can be recovered from the full length deck only at the stated threshold.

The open physical issue is imposing the specific arithmetic admissibility constraints (e.g. actual signed multiplication-table seams or stopping rules) on the freely chosen return permutation. This result does not prove or disprove Collatz, degree-57 Moore graphs, or any assertion in empirical developmental theory.
