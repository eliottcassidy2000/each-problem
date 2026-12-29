# Prime card gluing: unequal stars are sufficient

Continue [the rigid overlap bound](https://github.com/eliottcassidy2000/each-problem/commit/29a2339b61614e3b1b14172abd1744b41305e72a). Let C, C+a, and C+b all be prime tournaments, with |C|≥3. For either orientation of a–b their glue is prime if and only if the two orientation stars on C are different.

For any proper nontrivial module M of the glue, intersection with an induced card is a module in that card. If M contains C, any remaining endpoint distinguishes C (its star cannot be constant because its card is prime); hence M cannot contain C. Otherwise M meets C in at most one vertex by primality of C. If it also contains an endpoint and an old vertex, it meets the corresponding prime card in a forbidden two-element module. So its only possible nontrivial form is {a,b}, which is a module exactly when the stars agree.

## A concrete module-free collision

Use the order-eight card with out-neighbor bitmasks (positions zero-based)
(84,225,138,19,102,141,44,89).
It is prime and rigid. Deleting, respectively, 5, 6 or 7 gives the same prime rigid overlap, with coordinate orders
(6,1,4,0,3,2,7), (0,1,3,7,2,4,5), (2,0,5,6,1,3,4).
The corresponding orientation stars are 0001111, 0010101, 0101011. Thus all six unequal ordered choices yield prime order-nine completions with the same two unmarked card classes and the same critical edge a→b. They are pairwise different even modulo converse.

For exact replay, the canonical code of a board is obtained by listing permutations sorted by nondecreasing outdegree, and minimizing the binary word A[p_i,p_j] over pairs j=1,…,n−1 and i=0,…,j−1 in that order. The overlap has code 83345 with a unique minimizing permutation. In lexicographic order (5,6),(5,7),(6,5),(6,7),(7,5),(7,6), the smaller of each glue's code and its converse code is
(312054162,2587233161,152660130,307553761,373035913,307851557).
Primality of a small card can independently be checked by enumerating proper subsets M of size at least two and rejecting M if every outside vertex beats either all or none of M. This finite collision does not establish a quadratic family with prime overlaps.
