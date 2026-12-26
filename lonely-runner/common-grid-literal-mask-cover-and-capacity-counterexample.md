# Exact literal-mask covers on a shared runner grid

This strengthens the [shared-phase capacity test](https://github.com/eliottcassidy2000/each-problem/commit/db72282cec25db5d7bedb685747b93b6265c84c3) without enumerating simultaneous residue tuples. It is an exact decision on one marked grid for prescribed orders, not an unrestricted Lonely Runner result and not a claim that a cited surviving full-bank row has been removed.

## One-grid antichain compiler

For owner i with order m_i dividing c, form its literal bad mask B_i(u) on the finite marked grid F, for each u modulo m_i q satisfying gcd(u,m_i)=1. Use the closed bad bands of the capacity test. Identify equal masks and discard any mask strictly contained in another available to that owner. This is safe for cover existence on this grid, not for identifying the physical residue or joining additional denominators. Initialize A={F} and in each owner step update
```
A <- inclusion-minimal{ R \ B : R in A, B an allowed mask for the current owner }.
```
Empty is attained iff a literal cover exists. Proof: the actual uncovered sets after each owner give the raw transition. If R⊆S then R\B⊆S\B at every future step, so a smaller residual always dominates S, independent of subsequent bank choice. Each retained state has a real choice history. Backpointers recover a full witness. An equivalent DFS on (i,R) can cut states when R is not contained in the union of remaining masks, or when |R| exceeds the sum of remaining capacities. Bitset work before dominance is at most 2^|F| times the sum of bank sizes; antichain maintenance is extra. The search depends on distinct residual masks, not the product of six period lengths.

For several grids at once, concatenate their distinct marked physical points first and for each owner build the compatible masks using one u modulo m_i lcm(q_1,...,q_j). For the intermediate case where future grids are imposed later, store the surviving residue's projection onto the gcd of processed modulus and future combined modulus alongside the mask. Use dominance only within equal projected classes. Generalized CRT proves those shared coordinates are exactly the compatibility condition, and all gcd(u,m_i)=1 restrictions descend. Dropping a witness merely because its local support is contained can give the wrong answer across grids.

## Capacity 18, nine points, but seven owners necessary

Take c=3, q=7, anchors B={1,2,3,4,5,6}, and orders m_i=3 for all outside owners. The good numerators are A={1,2,3}: every ab is nonzero mod 7 and 1/7>2/25. Thus the marked points y/(cq) have
```
Y={1,2,3,8,9,10,15,16,17},   cq=21.
```
This is exactly one representative of each opposite pair of residues modulo 21 not divisible by 7. The bad test is u·y≡0,±1 (mod 21), because floor(2·21/25)=1. An allowed u is prime to 3. If it is also prime to 7, zero cannot occur and exactly one of the nine representatives hits ±1. The six nonmultiples of 3 are each individually attainable by selecting its inverse. If 7|u, hitting ±1 is impossible and zero holds exactly on the three points divisible by 3. Therefore the mask antichain consists of **one common triple and six distinct singleton masks**. Six owners have total capacity 18 (each can select the triple), but any cover requires the triple and one owner for each singleton, hence exactly seven owners. The exact maximum with six is eight. The statement permits any positive integer phases and even coincident choices, so it remains a valid grid-level obstruction with distinct speeds. Seven owner residues may be lifted to distinct positive speeds by adding their allowed periods; this does not by itself produce a full-window covering.

This directly exhibits what the [multistate score flow](https://github.com/eliottcassidy2000/each-problem/commit/042ea55cc0fd1ccfa946cbf79998e9514d8922dc) does not supply: a mask is an indivisible owner's joint incidence choice, not an integer token that can be split between endpoints. The [shared-witness feedback atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/1eacd50e730b96f810feb095360343e6b1be9f39) likewise distinguishes coherent witness identity from repeated marginal counts.

Three lenses: [transverse Hamilton packing](https://github.com/eliottcassidy2000/math/commit/2c032257528a85226d9a31520ec7d6a3498a917e) counts path states by actual used subsets; [Mondrian noisy clock support](https://github.com/eliottcassidy2000/math/commit/3245602b2cd6e601eb1fc21242a1ae09a856a19f) separates a shared integer's support from product marginals; [two-rung Fermat square-test dependence](https://github.com/eliottcassidy2000/math/commit/ad2159659151cf8c5de4d7f661a7f74eae35f1a8) keeps the common phase in a joint test rather than optimizing each marginal separately.
