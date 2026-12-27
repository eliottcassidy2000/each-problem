# The odd-middle binary read distance is k+1 for every k>=3

Here are the four remaining small orders of the [large-order proof](./odd-middle-binary-distance-exact-from-eight.md). Together with [the exact k=3 replay](https://github.com/eliottcassidy2000/each-problem/commit/7685d6ea003919536ff66e21d75eeeec98726827), they settle the unsigned binary read distance at every k. The exceptions are k=1 (distance 1) and k=2 (distance 2). The single-bit toggle provides the k+1 upper bound. Write m=k+1 and use z,y,B,U as in the large-order proof.

## Strict containment at k=5,6,7

The [strict-case concentration lemma](./odd-middle-k-or-k-plus-one-distance-proof.md) gives |y_T|<=3 and L_T<=3 if supp(z) is in U and |B|<=k. From the inverse each nonzero input has at least two centers equal or adjacent to it, since ceil(k(k-2)/(3(k-1)))=2. Summing these incidences gives v=|supp z|<=2k.

Write a>=b for the two input sign counts, exchanging signs if necessary. Since sum y=m sum z and |sum y|<=3k, we have a-b<=2. Let w be the number of opposite-sign pairs with no common output neighbor, equivalently nonadjacent pairs in the Johnson graph J(2k+1,k). We have
    3k >= ||y||_1 >= (a+b)m - 2(ab-w).
At v<=3 the private-neighbor bound already gives at least k+1 nonzero outputs. For 4<=v<=2k, the displayed inequality and a-b<=2 leave only these possible triples (a,b,upper bound on w):
    k=5: (5,4,0), (5,5,2), (6,4,1)
    k=6: (6,5,0), (6,6,3), (7,5,2)
    k=7: (7,6,0), (7,7,3), (8,6,2).
This table follows directly by letting b run from ceil((v-2)/2) through floor(v/2).

In each row at least b-w>=3 of the smaller shore are adjacent to every one of the a>=5 larger-shore sites. Any two of those fully adjacent sites must themselves be Johnson-adjacent: two distinct nonadjacent Johnson vertices have at most four common neighbors (distance two gives four by choosing one element from each unmatched pair; greater distance gives zero). The fully adjacent sites therefore form a clique. A Johnson clique with at least three vertices is in a star (all contain a fixed k-1 set) or a top (all lie inside a fixed k+1 set): check any initial adjacent pair, and note that a genuinely new star member and a genuinely new top member are not adjacent. A vertex outside the corresponding star or top sees at most two of its members, by the two free elements available in the star case and complementation in the top case. All a sites must belong to the same star/top. Every remaining smaller-shore site has at least a-w>=3 larger-shore neighbors, so also belongs to it. But the combined size a+b is greater than k+2, the larger of the star/top capacities. Contradiction.

## Strict containment at k=4

The second-layer concentration counting still applies verbatim at k=4: the l=2 and l=k-1 cases are distinct. If some T has L_T=3, the upper bound (4-h)L_T<=4(s-1-h) forces s=4 and h=0. All three other centers must be of type l=2 to cover 12 cells. Each can cover a 2-by-2 rectangle of cells indexed by i and u, with two distinct possible i and two distinct possible u. Those three rectangles must tile the 3-by-4 board without overlap: each of the three i rows lies in exactly two of the rectangles, so their row pairs form a triangle on the three rows. Each pair of rectangles therefore meets in a row, requiring its two u-column sets to be disjoint. Three pairwise disjoint 2-sets among four columns are impossible. Hence L_T<=2 for every T.

Now |y_T|<=2 and the inverse bound implies c_S>=2 at every nonzero input: if c_S<=1, its value has absolute value at most (2/5)(1+3/4)<1. Summing incidences gives v<=3s/2<=6. The signed pair cancellation bound gives ||y||_1>=5v-v^2/2>8 for 3<=v<=6, contrary to ||y||_1<=2s<=8. For v<=2 the private-neighbor bound again suffices.

## Saturated reads at k=4,5,6,7

Use the column-and-anchor proof from the large-order note. All columns have one or two mentions, there is at most one doubled column, and type A anchors and columns are distinct. (For k=4 the two unmentioned-center sets for distinct doubles could be disjoint, but the following direct argument avoids needing that intersection.) No doubled column can be mentioned by two A centers: their common neighbor lies outside S and hence cannot be a center, so it would have at least two equal-sign saturated contributions. No doubled column can have two A centers among its unmentioned group, as those would share an anchor. For k>=6 the original proof excludes double columns. For k=5 at most one double is already established; if one occurs the common-anchor group of three requires both type B centers in that group, leaving two A centers to mention that double, impossible.

For k=4, suppose two different columns are doubled. Their unmentioned groups each have two centers at a common anchor, and if they intersect then the groups coincide: the mentioned centers cannot use the unmentioned anchor. Coincidence would force the two same-omitted-pair B centers contradiction from the large-order proof. If the groups are disjoint, every one of the four centers mentions exactly one of those columns. Counting mentions gives three B centers and one A center. In the unmentioned group containing two B centers (same anchor), those centers both mention the opposite doubled column, and share k-1 sites: the anchor plus two remaining V elements when their other omitted columns differ. Their common neighbor has intersection k-1 with S, so can only be a type A center, and its equal-coordinate inverse contribution has the same sign as b_B. This contradicts |z|<=1 at that common neighbor. Thus there cannot be two double columns (and three would mean all four centers are B and the identical argument for any doubled pair, intersecting or disjoint, applies).

If there is no double, the large-order fractional inverse test works unchanged for k>=4. If there is exactly one at k=4, it is mentioned by one A and one B: two A were excluded, and two B would leave two same-anchor A in the unmentioned group. After permuting S={0,1,2,3} and V={4,5,6,7,8}, the unique possible configuration is
    A0={1,2,3,4}, A1={0,2,3,5},
    B0={2,5,7,8}, B1={1,4,5,6}.
Indeed the double is column 4, the unmentioned centers A1 and B1 share anchor 1, the mentioned anchors 0 and 2 are distinct and different from it, and the four remaining mentions are at distinct columns. Now R={0,1,2,4} has intersections (3,2,1,2) with the four centers. For even k all saturated signs b_T are -σ. The exact inverse gives z_R=-σ(-1/4+1/6-1/4+1/6)=σ/6, impossible.

The proof is about distinguishability under whole read erasures and lies in the exact unsigned binary sum code, not an inverse-distance assertion for arbitrary real noise.
