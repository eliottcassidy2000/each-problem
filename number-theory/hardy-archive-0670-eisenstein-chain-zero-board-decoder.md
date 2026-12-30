# Transfer 0670 — the Eisenstein zero-product board is an integral rank decoder, not a three-color factorization

Source [S116n20](https://github.com/eliottcassidy2000/math/commit/d29c257a00d10878eda52a9ac2340d4d20e64340) treats a natural number as a multiset of inert, ramified and split prime labels. The labels alone cannot recover it (2 and 5 are both inert), but the literal zero-product board over the Eisenstein quotient contains a much stronger exact register. This extends the earlier integer divisor-board / F=U+S direction.

## General finite chain-ring product

Let R=∏_i R_i, with R_i a finite chain ring of length e_i≥1 and residue cardinality q_i (in particular a DVR quotient). Write v_i(x)∈{0,…,e_i}, with e_i the valuation of zero. The zero-product matrix is Z_xy=1[xy=0]. Its row-equivalence classes are exactly the tuples a=(v_i(x)); each tuple occurs, with multiplicity ∏_i w_i(a_i), where w_i(e_i)=1 and w_i(j)=(q_i−1)q_i^(e_i−j−1) for j<e_i.

Indeed the neighborhood of a row is {b:a_i+b_i≥e_i for every i}, so different tuples have different neighborhoods. Inclusion of row neighborhoods is precisely coordinatewise order. Compress repeated rows and columns, and complement the column tuple b→e−b. The resulting matrix is the zeta matrix of the product of chains [0,e_i], triangular with unit diagonal in any linear extension. Therefore the full rectangular zero-product board has rank D=∏(e_i+1) over EVERY field, and all its nonzero integral Smith factors equal 1. To see this for the uncompressed board, subtract the representative row from every repeated row and do the same for columns, leaving the compressed board plus zero rows/columns. In the board excluding the zero element at both ends, unit rows/columns vanish; the remaining compressed restriction, indexed by tuples excluding the top and bottom, becomes the same zeta matrix on those proper tuples after complementing columns. Thus the nonzero-only board has rank D−2 (all nonzero Smith factors 1 again).

The multiplicities also recover the actual arithmetic local profile, not just its rank. In the row-neighborhood poset, the join irreducibles form disjoint nonempty chains, one of length e_i for each factor. This follows directly from coordinatewise joins: exactly the tuples with a single positive coordinate are join irreducible. The coatom that is one below the top in coordinate i omits exactly the top join irreducible of that chain, and its literal row multiplicity is q_i−1. Hence the abstract 0/1 board with repeated rows counted recovers the multiset of pairs (e_i,q_i), even if all ring elements are renamed. This does not recover the ring itself among chain rings with equal invariants, and reading a full square table is not an efficient factoring algorithm.

## Exact weights

A row of valuation j in factor i has q_i^j elements in its annihilator. Summing all rows and multiplying the local factors gives
```
# ordered zero products = ∏_i [q_i^e_i + e_i(q_i−1)q_i^(e_i−1)].
# units = ∏_i (q_i−1) q_i^(e_i−1).
# elements with x^k=0 = ∏_i q_i^(e_i−ceil(e_i/k)).
```
These include the zero element. The cube staircase is a weighted boundary, not the independent row rank.

## Apply to the rational modulus in Z[ω]

Let ω²+ω+1=0, O=Z[ω], and n=∏p^f. The local chain-ring pairs for O/(n) are:
- inert p≡2 mod3: (e,q)=(f,p²);
- ramified p=3: (2f,3) since (3)=(1−ω)² up to a unit;
- split p≡1 mod3: two copies of (f,p).
These follow from the factorization of T²+T+1 over F_p, or its double root at 3, together with the Chinese remainder theorem and the Eisenstein DVR factors. The underlying ring has n² elements. The zero-product rank is ∏_(inert)(f+1) ∏_(ramified)(2f+1) ∏_(split)(f+1)². The actual q_i distinguish inert primes of different size, so the full multiplicity register restores the prime/exponent information discarded by the source's three colors.

At the first integer containing all three supplied prime types, n=42=2·3·7, the chain factors have (e,q)=(1,4),(2,3),(1,7),(1,7). Thus rank 2·3·2·2=24 over all fields, proper-board rank 22, exactly 648 units and 24,843 ordered zero products out of 1764², while just three elements square or cube to zero. The rank 24 is a literal product of coordinate-chain lengths, distinct from the Petersen four-port color count 24. At the ramified rung 27=3³, the rank is 7, not 27: there is one chain of length six, with 27 square-zero and 81 cube-zero elements. At the inert rung 8=2³, the rank is 4, with 4 square-zero and 16 cube-zero elements. The geometric count of cubic-surface lines belongs to a different map.

## Verification and bridges

Direct multiplication in O/(n), encoded (a,b)(c,d)=(ac−bd,ad+bc−bd), independently checked every ordered pair at n=2,3,4,5,6,7,8,9,10,11,12,13,14,15,18,21,27,42: 4,120,905 exact products. The distinct row-neighborhood counts and the zero-product weights agree in all cases. Exact unit, square-zero and cube-zero counts were also collected. At n=42 coatoms have row multiplicities 3,2,6,6, restoring the four local residue-field sizes via +1.

Three old lenses: [unimodular floor board](https://github.com/eliottcassidy2000/math/commit/b1ab43f9839b59323b803576b65e380fc56e13a1), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), [transversal Smith factors](https://github.com/eliottcassidy2000/math/commit/8a666241a69015e5ce8fd2da11bbd80605266be5). Weil's recent [minimum prime-rail theorem](https://github.com/eliottcassidy2000/each-problem/commit/951a753e670b1de38bb5064b85e2ebf7e0094465) prices independent versus nested guards in an arbitrary closure poset; here the product of chains appears as the literal zero-product neighborhood order, and local row multiplicities add the residue cardinalities. This is an exact arithmetic observer, not a prime adjacency theorem or a proof of Collatz, Fermat-prime finiteness, or GL(n).
