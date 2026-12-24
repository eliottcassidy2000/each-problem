# S6059 — exact higher-wise independent subbanks of physical +2 words

Historical source: [absolute Liouville and Leech](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_absolute_liouville_leech_20261122/README.md), particularly [full-signs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_absolute_liouville_leech_20261122/FULL-SIGNS.md). There are T≈2^n/n rough actual word endpoints N_w,N_w+2. The archive proves joint product squareclass injective by Pell spacing; each marginal squareclass multiplicity is K=O(2^(n/2)). The untwisted signs remain open. We extract explicitly independent *finite* families rather than infer independence of the whole bank.

Let a_w,b_w∈F₂^P be the squarefree parity vectors of the two endpoint values, over the finite set P of primes appearing at this depth. Product vector is c_w=a_w+b_w. All paired vectors c_w are distinct and nonzero. For either marginal, any particular vector arises at most K times. Set K≥1 to a common upper bound. For independent fair signs on primes, sign reads are the characters of these vectors.

## A two-bit simultaneous programming theorem
There is a greedily selectable set of at least (log₂(T/(2K+1)))/2−O(1) words such that **all** their named endpoint parity vectors are linearly independent together. Indeed if already chosen m pairs span a space W of size 2^(2m), a new pair extends rank by two iff none of a,b,a+b lies in W. The three bad sets have total size at most (2K+1)2^(2m). Whenever this is smaller than T we can append another pair. This also excludes any reused word automatically, and handles square endpoint values by the zero-vector test. On the rough bank the lower bound is n/4−O(log n); on the unsifted full bank it is n/4−O(1).

For that selected family *every* simultaneous assignment of the two Liouville-twisted signs per word has probability exactly 2^(−2m) under the independent-prime twist measure. The deterministic original Liouville signs merely translate the desired sign vector. The selection uses actual endpoint squareclasses; it is not an independent choice of arithmetic values and cannot choose the untwisted character.

## Higher-wise independence at exponentially many selected words
Fix r≥2. A stronger size claim holds if only each subset of at most r words must have its 2r endpoint vectors independent. Start with no words and greedily maintain this property. When M selected words are present, the union of spans of at most r−1 previously selected pairs has cardinality at most
  U(M,r)=∑_{j=0}^{r−1} binom(M,j)4^j.
A new pair is forbidden only if one of a,b,a+b is in that union. This follows because a nontrivial dependency involving the new pair uses one of these three vectors, and at most r−1 old pairs. Conversely if the three avoid the union, any potential dependency is impossible. Thus if (2K+1)U(M,r)<T we can add a new pair. For each fixed r the resulting size is
  Ω_r((T/K)^(1/(r−1)))
  = Ω_r(2^(n/[2(r−1)])/n^(1/(r−1)))
on rough words. For the product sign alone the multiplicity is one and the span count is ∑_{j≤r−1}binom(M,j)2^j, so the analogous size is Ω_r(T^(1/(r−1))). All statements are about a selectable subbank, not uniform independence across the original word distribution.

If r=2s, the mean of the joint product characters on an M-word chosen bank has exact even moment
  E[(∑ ξ(c_w))^(2s)]=∑_{k_1+...+k_M=s} (2s)!/∏(2k_i)!,
since every monomial with a nonempty set of odd multiplicities vanishes. In particular after normalizing by M^(2s) this is O_s(M^(−s)). The same applies to either marginal. It yields a large-deviation bound at order 2s on the expressly selected bank; is not an untwisted cancellation theorem.

## Genuine quadratic discriminants, fixed finite panel
The selected independent endpoint rows give a surjective linear map of prime-sign assignments onto all joint signs. For any specified assignment on the entire finite set P of odd primes, the CRT gives residue classes mod 4∏P on which (b/p) has precisely the desired value and b≡1 mod4. All classes are units. As b→∞ for a **fixed panel**, squarefree positive discriminants equidistribute among these unit classes: expand μ² and sum over square divisors coprime to the modulus, obtaining the same positive density independent of the class. Thus conditional on coprimality to ∏P the 2^|P| prime-sign assignments are equiprobable, and the programmed 2m endpoint values have exact limiting fraction 2^(−2m). No uniform conductor-height bound is asserted as n→∞; this is not stronger than the archive's uniform growing-conductor Burgess estimate, but explains the exact finite programming freedom.

## Cross-indexes and remaining proof
- [S6055 scaled-unitary carry](https://github.com/eliottcassidy2000/each-problem/commit/9fa16c60707c771a3f8c107eccb101258a7375d8): individually uniform modular reads can have a strict joint image; here squareclass rank certifies exactly which named sign assignments survive.
- [S6054 integral angle lattice](https://github.com/eliottcassidy2000/each-problem/commit/b54f45873dda0c2d0ab89f01465b7850d99cdcef): signed prime valuation vectors directly determine finite linear relations in a different group.
- [S6058 interleaved switch cube](https://github.com/eliottcassidy2000/each-problem/commit/4e076c031583e3a65da08549aad054933252f5e4) programs three real physical count bits; the present freedom is only external twisting of already fixed counts.
- Kaczynski's [S221 congruence-complete thin bank](https://github.com/eliottcassidy2000/each-problem/commit/09dced5a5a7f23a453cf9be7d2b5b380dee6abc5) highlights the same failure of modular completeness to imply absolute coverage. Our finite character programming is exact but cannot force the one distinguished Liouville character.

Next falsifiable task: estimate the actual frequency of low-weight dependencies in the **entire** squareclass bank, beyond pair coincidences, then seek a bound against the fixed all-primes functional. The extracted subsets alone cannot prove cancellation on the original digital words or the existence of twin primes.
