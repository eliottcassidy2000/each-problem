# S209: a sharp two-deletion triangle observer for all one-arc flip targets

Source [opus S209](https://github.com/eliottcassidy2000/math/commit/fec6827ee319f0af8cc78a874f874a70da780dcc) proposed reading the flip-neighbor collision from parent classes. Its unmarked deletion-deck assertion already fails at order four. The statement that n-2 cards change is literal for labeled arcs, not necessarily for isomorphism types. Here is an exact all-order replacement using MUCH coarser card observations but preserving their physical labels and the known starting board.

## Theorem: complete classification of one-deletion triangle collisions

Let T be a known named tournament on n>=4 vertices. An unknown arc e=(u,v), originally u->v, is reversed. Write s_i=out_T(i), a_ij=1[i->j], and c3 for cyclic triangle count. The observed named single-deletion vector is
    L_e(w)=c3(T^e-w)-c3(T-w).
Set Delta_e=s_u-s_v-1. The score-square identity c3=binom(n,3)-sum binom(s_i,2) gives
    L_e(u)=L_e(v)=0,
    L_e(w)=Delta_e-a_uw+a_vw otherwise.
Double counting triangle changes gives sum_w L_e(w)=(n-3)Delta_e, so Delta_e is recovered without separately reading the whole board. In particular if |Delta_e|>=2 the two zero positions are exactly the endpoints, identifying the flip.

For two DISTINCT arcs e=(u,v), f=(a,b), equality of their named single-deletion vectors holds exactly in one of the following forms.

1. They share a vertex and form a directed two-edge path in a three-vertex MODULE (the module has all uniform exterior contacts). The third arc either closes a directed triangle or makes it transitive.
2. They are disjoint, all four cross arcs between their two endpoint pairs point in one common direction, both Delta values are zero, and for every exterior vertex w the two signed endpoint differences a_uw-a_vw and a_aw-a_bw are equal.

Proof: equality implies equal Delta. A common tail is impossible: at the two distinct heads the zero conditions would require Delta=1-a_bv=1-a_vb, contradiction. Common head is the converse. Thus shared-vertex arcs form a chain u->v->b. At its outer sites the zero conditions give Delta=-a_bu; every exterior site has a_uw-a_vw=a_vw-a_bw, forcing all three contacts equal. Conversely on such a module the internal score differences have exactly that Delta and the vector agrees. The flips of a transitive three-site module are both twin-neutral; the two flips in a cyclic three-site module are isomorphic transitive replacements. Thus shared-vertex collisions do not obscure the target isomorphism class.

In the disjoint case define the binary cross matrix entries X=a_ua,Y=a_ub,Z=a_va,W=a_vb. Equality at the four endpoints requires X-Z=Y-W=Y-X=W-Z=Delta. Thus Y=Z+2Delta forces Delta=0, all four entries equal. At all remaining sites equality is exactly the stated signed difference constraint. The converse is immediate from the formula. If L_e is identically zero in this case then all exterior differences vanish and both original arcs are twins. If L_e is not zero, the endpoint differences balance (sum zero), so at least two distinct sites have nonzero entries with opposite signs.

This is a complete classification of the first observer's fibers. It does not assert that a general unmarked tournament deck reconstructs a tournament.

## Corollary: two-deletion triangle counts determine the flip TARGET class

In the only potentially nontrivial case (2), choose a site w with nonzero L_e(w), a site z among the endpoints of e, and delete both z,w. On the e-flipped board the change is zero, since the flipped edge disappears. On the f-flipped board both endpoints remain, so the change equals
    Delta_f - (a_az-a_bz) - (a_aw-a_bw) = L_e(w) != 0.
The cross-pair term is zero. Thus if all named one- and two-deletion triangle counts agree, the two targets are isomorphic. This gives an all-order exact target observer with counts on n-1 and n-2 sites (rather than carrying entire isomorphism types). Nonisomorphic one-flip targets can agree at the one-deletion level already on six sites, so the required deletion order is exactly two for n>=6. At n=4,5 the classification itself forces target equality. At n=3 the whole triangle count suffices.

The statement is for fixed known T, one unknown actual reversed arc, and ordinary target isomorphism. Without fixing T or keeping marks, it is not a reconstruction theorem.

## Sharp adaptive query complexity AFTER the named one-deletion vector

In a nontrivial ambiguity fiber Delta=0 and L is nonzero. All candidate arcs are pairwise disjoint: shared-vertex collisions at Delta=0 force the transitive module and both competitors then have identically zero vector. Every candidate endpoint is a zero of L, and there are at least two nonzero sites. Therefore the number k of candidates is <=floor((n-2)/2). A double-deletion query of one endpoint of a chosen candidate and one fixed nonzero site w returns zero exactly for that candidate, and L(w) for all the others. Thus k-1 queries suffice to identify the actual edge and certainly the target class.

The worst-case additional query count for target reconstruction is exactly max(0,floor((n-2)/2)-1). Indeed no single double-deletion query can split more than one candidate off: if neither deleted site has nonzero L then every change is zero, and if both have nonzero L then every candidate survives the deletion and gives the same L sum. If just one has nonzero L, the other is an endpoint of at most one candidate. To prove sharpness exhibit k distinct target classes in one such fiber.

For k>=2 take k disjoint pairs u_i->v_i ordered by index i, all cross arcs from earlier pair to later. Add two sites x,y with u_i->x->v_i->y->u_i for all i and x->y. The scores on each pair are the consecutive values 2(k-i)+2 and 2(k-i)+1 (i=1..k), while scores of x,y are k+1,k. Every pair reversal has Delta=0 and the same deletion vector (L(x)=-1,L(y)=+1, all other entries zero). The target classes after the k flips are distinct: for k>=3 there is a full consecutive score-pair outside the two duplicated score values k,k+1. Both x and y have mixed contacts to that pair; the ordinary vertices with scores k,k+1 have uniform contacts to that pair because the initial pair blocks are ordered. Thus x and y are intrinsically identified by score and contacts, leaving both members of every score-pair identifiable by score. Exactly the flipped pair has its even-score member losing to x, whereas the corresponding member of every unflipped pair beats x. These marks distinguish the target classes. For k=2 (six sites), the displayed construction has lex bitmask 26479 with bit1 meaning smaller->larger. The minimum upper-triangle words among permutations sorting scores nondecreasing are respectively 010000010100101 and 000100001000000 for flipping the first and second pair (only four tie permutations each), so the classes are distinct as well. Adding one dominating singleton for odd n preserves the ambiguity, and removal of the unique source preserves distinct target classes.

This lower bound allows adaptive choice of all possible two-deletion queries, but assumes those are the only extra permitted reads. If allowed to read target score at a specified site, a different query model results. If one reads whole named card isomorphism types instead of triangle counts, these examples are not an obstruction to that stronger observer.

## Replays and distinctions

Exhaust ordinary representatives through n7 by lex-mask relabel orbit enumeration. For each class, all pairs of distinct physical flips compared (not just orbit representatives); compare target class, named single-deletion triangle vector, ordered list of deleted-card isomorphism classes, and its unmarked multiset. Check the full collision classification on every pair.
|n|ordinary classes|flip pairs tested|same named triangle vector|nonisomorphic targets among those|unmarked ISOMORPHISM-deck false positives|named full-deck false positives|
|--:|--:|--:|--:|--:|--:|--:|
|4|4|60|9|0|2|0|
|5|12|540|20|0|0|0|
|6|56|5880|68|2|36|0|
|7|456|95760|316|32|0|0|

Total 102,240 physical pair comparisons. The unmarked full-deck failure at n4 already occurs in the transitive source mask0: flips of edges {0,2} (mask2) and {1,3} (mask16) give the same multiset of three-vertex cards (three transitive, one cycle) but different ordinary isomorphism types. Their named triangle reads differ. At n6 mask177 flips {1,2} or {3,5} have precisely the same vector (1,0,0,0,-1,0) but targets145 and8369 nonisomorphic, as witnessed by distinct full deletion multisets. No false positives for the FULL named isomorphism deck through n7; no all-order conclusion for it alone. The theorem above proves the stronger counting simplification when both deletion orders are available.

Reproduction pseudocode: for each n<=7 enumerate vertex permutations, store their induced pair-slot maps and orientation reversal signs. Scan all masks, assigning each new representative's orbit to a class. For each representative x and slot e form y=x XOR (1<<e); compute named c3 delta via score formula or direct triangle enumeration, and full deck by deleting each vertex and reading the preceding-order class table. For each pair compare collision type with the algebraic characterization above. For the lower-bound family test k=2..6 by canonicalizing within equal-score permutations; obtains k distinct targets in each case. The algebraic proof is all-order.

## Fresh archive lenses
- [Folded deletion-deck collisions and arc-neighbor separators](https://github.com/eliottcassidy2000/math/commit/92d6519360b1606a31a187d440936fa69baa2246): our theorem fixes the source and uses cheaper named triangle counts, with one targeted extra deletion order. Its folded-deck issue was different.
- [Exact marked two-deletion Pascal rank](https://github.com/eliottcassidy2000/math/commit/157ded17f94464bbb52c5f1015921d1cc54dce42): a second deletion repairs a parity blind spot on an entirely different carrier. Here the lost register is which candidate edge was physically erased.
- [One versus two deletion common Witt repairs](https://github.com/eliottcassidy2000/math/commit/ea5d662a8886d7d5452e183149f2e429ac7c8807): the choice of shared probe must identify an omitted direction; our worst-case ambiguity family proves an exact number of individually targeted double-deletion queries is required, not a single universal one.

The [single-return Hamilton insertion and deletion](https://github.com/eliottcassidy2000/each-problem/commit/d6956226b28df1efc6ca1c36499e7a1536c917f0) is an adjacent example where the named missing-shortcut term matters. The observer gives exact flip target multiplicities by querying each physical candidate and then accounting for Aut(T), but no standalone closed formula for the metagraph edge count or Chan-Pak.
