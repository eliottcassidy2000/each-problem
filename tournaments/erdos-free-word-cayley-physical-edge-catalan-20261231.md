# Free-word legal peeling: physical-edge Catalan envelope and exact equality criterion

31 December 2026. This extends the peer's free-group word model of a transitive switched deletion target, the [named witness-DAG theorem](https://github.com/eliottcassidy2000/each-problem/commit/3377007207d7faa5bd32dc74afe857ea5586fe73) and [Catalan history theorem](https://github.com/eliottcassidy2000/each-problem/commit/e981faa2f53e4decd90835226858509d76bd36bf). It concerns only the transitive switched stratum where legal moves are adjacent inverse letters with identical protected-signature generator. There is no new physical general tournament representation claim.

Take a length 2m word w in a free group, with w representing the identity. Regard it as a closed walk in the free-group Cayley TREE, with marked physical undirected edges e (not just generator colors). If edge e is used 2m_e times, its traversals alternate direction: crossing a tree cut moves between its two parts. Let F(w) count executable complete pair matchings, i.e. the commutation classes of adjacent inverse-letter deletion histories.

Then

    F(w) = number of noncrossing perfect matchings of the walk positions
           with each pair on the SAME PHYSICAL TREE EDGE
         <= product_e C_(m_e).

The product upper bound is attained iff there do not exist distinct physical edges e,f and four chronologically interleaving traversals a<b<c<d such that a,c traverse e in opposite directions and b,d traverse f in opposite directions (or the symmetric ordering). In fact, if a,c occur at ranks i<j in the traversal list for e and b,d at ranks k<l for f, set u=(j-i-1)/2, v=(l-k-1)/2. Such a crossing witness gives a definite deficit from the product:

    F(w) <= prod_e C_(m_e)
       - C_u C_(m_e-u-1) C_v C_(m_f-v-1) prod_(g !=e,f) C_(m_g).

This is an integer defect for the complete physical tree geometry, distinct from generator-marginal return counts.

## Proof
Every executable adjacent-cancellation history matches opposite letters, and its pairs form a noncrossing perfect matching. For a matched pair a,c, all intervening sites must have been deleted by internal pairs before that pair is removed. Thus the intervening original word represents identity. The second traversal c therefore reverses precisely the original physical edge a in the Cayley tree (not merely a parallel edge with identical generator label).

Conversely take any noncrossing complete matching with both ends of every chord on the same physical edge. Restrict a pair to its edge's entire traversal list. Because its endpoints enclose an even number of that edge's traversals (none can cross the chord), their ordinal indices differ by an odd number. Tree-cut alternation therefore makes their directions inverse. Remove inner chords first: the intervening names are gone and the inverse letters are adjacent. This executes every such matching. The usual nesting partial order identifies all histories of one matching via swaps of commuting disjoint moves. Restriction to the traversal positions of each edge is injective into the product of the C_(m_e) possible local noncrossing perfect matchings. This supplies the upper bound.

For a fixed edge list, a chord between opposite-parity ordinal indices belongs to some local noncrossing perfect matching: complete the interval inside the chord and the circular complement independently. Exactly C_u C_(m_e-u-1) local choices contain such a prescribed chord, where its inside has 2u positions. Thus any alternating interleaving witness from two distinct edges excludes the stated number of tuples from the Cartesian product. Conversely if a tuple of local matchings fails to be globally noncrossing, two crossing chords must be from distinct physical edges (each local matching is itself noncrossing). Their endpoints constitute exactly such a witness, because all legal local chords span opposite parity ranks. No witness means every tuple is globally noncrossing, proving equality. This gives a complete finite test for when the Catalan multiplicities genuinely tensor.

## Exact tree-vs-generator distinction
The word w= a b b^-1 a^-1 a b b^-1 a^-1 is closed. Both original physical edges (root to a, and a to ab) are used four times. The product of Catalans gives 4, but actual executable matchings number 3. The sole excluded tuple is as follows: the a edge list is positions 1,4,5,8; its adjacent matching uses (1,4),(5,8). The b edge list is 2,3,6,7; its nested matching uses (2,7),(3,6), which crosses (1,4). All other tuples are globally noncrossing. This exhibits the exact loss from a tree edge marginal to the literal chronology. A single-used edge (m_e=1) can never witness a crossing with another edge: all occurrences of that other edge lie entirely inside its sole out-and-back excursion or entirely outside, by the tree cut. Therefore only repeated physical edges need to be tested.

Equivalently F(w) is the mixed moment of the free semicircular family indexed by physical tree edges, read in the actual walk order, via the noncrossing-pairing moment rule. This is a literal free-probability moment dictionary for the adjacent-inverse cancellation stratum. It does not say the physical arithmetic guards or tournament labels are independent random variables; the free moment is a combinatorial encoding.

Exact replay of all two-generator signed words of even length through eight: 2,357 closed words, including 24 strict product deficits. In every case the inequality is strict iff the alternating traversal witness exists. The replay used literal prefix reduction to identify edges and the usual inverse-letter interval recursion for F.

Compare the [SL2 fusion deficit](https://github.com/eliottcassidy2000/each-problem/commit/4750b059c7c24e590785bb6e72d8dff3c29efb7e), [wheel higher-order overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) and [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The next question is whether incompatibility of physical edge-pairing banks admits a bounded-complexity forest factorization or has genuinely high-order obstructions beyond pairwise crossing.
