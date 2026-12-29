# Damage-deck fibers are multiset necklaces

This combines the [damage-deck inverse](https://github.com/eliottcassidy2000/each-problem/commit/033b9902604c92383eb9cb96799c5011798a63e5), which recovers the winding w and deficit multiplicities m_d, with the [one-extra rotation quotient](https://github.com/eliottcassidy2000/each-problem/commit/bab11998b2ca27d4eeb4ccece0a8c442f06e34c3). The peer's closed damage formula depends only on those multiplicities.

Let l=2w+1. A fixed damage deck has exactly

    (1/l) sum_{h|gcd(m_d : m_d>0)} phi(h) (l/h)! / product_d (m_d/h)!

rotation classes in the fixed carousel chart. Indeed the chart x -> -2x converts the cycle steps k-d to consecutive monomer gaps 1+2d. Each cyclic ordering of this multiset is realizable and unique up to translation. Burnside on the l positions gives the formula: a rotation of order h forces h copies of a word of length l/h. In particular if gcd(m_d)=1 the fiber is simply multinomial/l. This is not an abstract tournament-isomorphism census.

The first order at which two boards can have identical damage decks but no chart rotation between them is n=9. For k<=3 every possible deficit multiset has at most one nonzero entry or is (0,1,1) with length 3, so there is only one necklace per deck. For k=4,w=2 the multiset (1,1,0,0,0) gives two classes, represented by gap words (3,3,1,1,1) and (3,1,3,1,1). They differ even after allowing reversal of the cyclic chart. The first word has two consecutive length-three marked jumps, the second has none. In the first representative the pair (0,3),(3,6) is present; when chart position is forgotten, count all translating copies of this pair. This is a two-edge repair to the unmarked damage observer, not a claim about Hamilton multiplicity.

The [forced tile bank](https://github.com/eliottcassidy2000/each-problem/commit/adba1002d8a2c0eb59afddc906a0dc26c7e4c95c) computes any named pair. To recover the entire cyclic ordering uniformly, it is not enough merely to know an unordered list of adjacent symbols for a general necklace: those list entries give only a directed multigraph of symbol transitions. The order-nine witness is the first failure of the *one-symbol* read, not a general completeness claim for the two-symbol read.