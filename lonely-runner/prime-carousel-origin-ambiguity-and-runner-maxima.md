# Lonely Runner is exactly an origin-ambiguity bound on prime carousel data

This answers the origin issue in the [homometric danger collision](https://github.com/eliottcassidy2000/each-problem/commit/c15bed3cdebf929838d50b02eff34b20047b810c). Even an exact observer that reconstructs the complete sign necklace cannot determine the physical danger maximum after removing the marked zero. One absolute first moment supplies the missing phase, and the worst unmarked ambiguity is exactly equivalent to Lonely Runner.

For k>=1 and an odd prime p>k+1, let S be a size-(k+1) subset of Z/p. For each a in S, subtract a modulo p, use the representatives 0,...,p-1, and remove 0; call the resulting positive-speed set U_a. Let M(U)=max_t min_(v in U)||vt||. Write Delta(S)=max_a M(U_a)-min_a M(U_a), and let delta_k be the infimum of M over all sets of k distinct positive integer speeds. Then

    sup_(odd primes p, |S|=k+1) Delta(S) = 1/2 - delta_k.

In particular the k-speed Lonely Runner lower bound is equivalent to the upper bound Delta(S)<=1/2-1/(k+1) for every such prime chart. One may replace the supremum on the left by the supremum of the error between the two specific anchors 0 and max S on charts made entirely of even representatives. No general conjecture is proved by this equivalence.

Proof. Each anchor chart supplies k distinct positive speeds, so its maximum is at least delta_k and at most 1/2. For the reverse inequality, start with *any* k-speed set U, choose an odd prime p>2 max U and let S={0} union 2U. Anchor 0 retains the doubled speeds and hence the same M. Anchor 2 max U wraps every other point to a positive odd speed, so t=1/2 gives M=1/2. This constructs an ambiguity exactly 1/2-M(U) for that pair of anchors. Take the supremum.

For the specific necklace S={0,2,4,...,2k} in any odd prime chart p>2k, these two anchors have exactly 1/(k+1) and 1/2. The first value is attained at t=1/[2(k+1)] and is an upper bound from the shortest gap among the k+1 phases 0,2t,...,2kt. In particular for k=2 the spread 1/6 is sharp at every odd prime p>=5: the elementary two-speed bound is 1/2 when primitive speeds a,b are both odd and otherwise 1/2-1/[2(a+b)]>=1/3. To see it, asking for both norms >=1/2-epsilon asks for intersection of an a-window centered at (m+1/2)/a and a b-window centered at (n+1/2)/b. The exact test is |b(m+1/2)-a(n+1/2)|<=(a+b)epsilon for some integers m,n; coprimality makes the minimum respectively 0 and 1/2. At p=5 the third anchor of {0,2,4} gives speeds 2,3 and maximum 2/5, so all three possible anchors already give different answers.

## The one extra mark

Keep the weight k+1 and the signed [primitive midpoint bispectrum](https://github.com/eliottcassidy2000/each-problem/commit/741890a266dab791afe5e9a719047f823e2780eb), which recover the necklace. Now also read the absolute speed sum modulo p for the actual anchored chart:

    J_a = sum_(u in U_a) u mod p = sum_(s in S) s - (k+1)a mod p.

Since k+1<p, these residues identify the rotation uniquely. (If k+1=p the physical anchored set is already determined.) The result determines the whole danger profile, not just the maximum, without treating wraparound as an additive shift on integer speeds. On a composite chart the same read leaves precisely the shifts in the kernel of multiplication by k+1, intersected with the actual allowable anchors and quotiented by any stabilizer of the necklace. No translation-invariant refinement, including the entire triple deck, can replace this absolute coordinate in general.

The archive's [extreme carry example](https://github.com/eliottcassidy2000/math/commit/790618efb34eaeb0382f673d9c057b57c298634d) is another case where relative correlations lose a physical endpoint; its [off-multiple common-phase chart](https://github.com/eliottcassidy2000/math/commit/8220b8771007c298a1da414377d0a6e65fd1192f) tracks the shared origin rather than factoring across shifts. The [Tutte witness grid](https://github.com/eliottcassidy2000/math/commit/5d82403d0bf6f73edd955fd2bfd7830f18531968) is a concrete reminder that the chosen phase, not merely a spectral invariant, determines a runner observation.