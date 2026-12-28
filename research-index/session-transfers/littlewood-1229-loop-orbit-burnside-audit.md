# Transfer 1229 — true loop orbits versus simple class edges

Source: [Kind-Pasteur March 23 S20dg](https://github.com/eliottcassidy2000/math/commit/245e39926b66d536be2d9f7160a915fc022b690b), with the [archived Burnside implementation](https://github.com/eliottcassidy2000/math/blob/b21ac137bd04695574f6c3253e88a603f8789e62/04-computation/burnside_large_n_s20dg.py). The claimed SL_orbits(9)=47,889 is not the number of true unoriented single-flip self-loop orbits. In fact the latter is rigorously between 54,256 and 54,592 without enumerating n=9 tournaments.

## Physical marked flip vs. quotient edge

Let T_n be the number of isomorphism classes of (tournament, marked unordered vertex pair), with the current tournament retained. Reverse the marked arc. This involution commutes with relabeling, so its quotient has (T_n+F_n)/2 orbits, where F_n counts flags fixed by this involution on the isomorphism-class set.

A flag is fixed exactly if its two endpoints have identical orientations toward every other vertex (a true twin pair). To prove necessity, an isomorphism g mapping the board to its marked flip and preserving the mark must exchange the endpoints, since preserving them cannot reverse the marked arc. All other orientations are carried unchanged. Any other even vertex cycle would produce a reversing antipodal edge orbit with no flipped edge, impossible. Thus all other cycles have odd length. For any outside vertex v choose its odd cycle length l; g^l fixes v and swaps the marked endpoints while all edges toward v are transported without a flip. Hence they have identical orientation toward v. Conversely the transposition of a true twin pair performs the marked flip. Contract the pair to a single marked vertex and retain the remainder: this is a bijection between fixed flags and rooted tournaments of order n−1. In particular F_n=R_(n−1), the rooted class count.

By ordinary Burnside, for odd cycle partitions λ of n, let k_1(λ) be the count of fixed points, z_λ the centralizer size, and Q_λ the unordered-edge orbit count. Then
T_n=Σ 2^Q binom(k_1,2)/z, R_n=Σ 2^Q k_1/z.
Thus the exact all-order unoriented marked-edge count is (T_n+R_(n−1))/2, not T_n/2+(n−2)! in general. The old formula first fails at n=7. It also does not give the simple metagraph edge count on removing loop orbits: parallel edge orbits must be identified separately.

## Exact small-order replay

For each n≤7 construct all permutations of n labels. Enumerate masks of the binom(n,2) arcs; for the first unclassified mask assign its complete relabeling orbit a class number, recording automorphisms. For each class representative, visit one arc per automorphism orbit. Classify its flipped mask by the stored class array. Count directed flag loops L, true twin flag orbits F, simple distinct inter-class pairs, and inter-class marked-edge multiorbits (T−L)/2. The reversal involution gives the unoriented loops (L+F)/2. This replay visits every labeled mask and every flagged arc orbit, not merely one Hamiltonian spine.

|n|classes|T|L|F|unoriented loops|nonloop multiedges|simple edges|parallel excess|max multiplicity|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|3|2|4|2|2|2|1|1|0|1|
|4|4|16|6|4|5|5|5|0|1|
|5|12|88|16|12|14|36|30|6|3|
|6|56|704|58|48|53|323|290|33|4|
|7|456|8912|324|296|310|4294|4086|208|4|

Consequently the reported 20 and 86 are already inflated at n=5,6 by parallel edge identifications; at n=7 the formula also misses 28 edge orbits. The reported 490 =310+208−28. They can be interpreted as differences against a simple edge count, not literal loop orbits.

## A second exact Burnside statistic, bounding the unsolved remainder

Let W_n=Σ_[T] (# literal arc positions e in one representative with T^e ≅ T), retaining the multiplicity within each automorphism orbit. Count triples (T,e,g) with labeled T and g(T)=T^e. Each loop arc has exactly |Aut(T)| witnesses; dividing by n! produces W_n. For any fixed permutation g, traversing each unordered pair orbit carries the orientation around the orbit with a single error at e. Consistency holds iff the orbit returns swapping endpoints exactly when it contains e. A vertex permutation with an even cycle has exactly one such swapping edge orbit per even cycle (its antipodal pairs); odd cycles have none. Thus g must have exactly one even cycle, of length 2r, all other cycles odd. The distinguished error can be any of its r antipodal edges, and for any such choice orientations are independent per unordered-edge orbit. Therefore
W_n=Σ_(λ exactly one even cycle 2r) r·2^Q_λ/z_λ.
In particular this is an exact finite partition formula. Its r=1 summand is precisely R_(n−1) (direct comparison with the odd partition formula for the contracted pair and marked root); it measures witnessed transitions, not the raw number of loop orbits. As every automorphism orbit has at least one member, F≤L≤W. So
R_(n−1) ≤ SL_true(n) ≤ floor((W_n+R_(n−1))/2).

|n|R_(n−1)|W_n|upper bound|
|---:|---:|---:|---:|
|3|2|2|2|
|4|4|6|5|
|5|12|16|14|
|6|48|60|54|
|7|296|328|312|
|8|3040|3160|3100|
|9|54256|54928|54592|
|10|1716608|1722992|1719800|
|11|97213472|97323552|97268512|
|12|9937755904|9941203552|9939479728|
|13|1849103423168|1849298084096|1849200753632|
|14|631027551238656|631047433809344|631037492524000|
|15|397616229914793600|397619928514258944|397618079214526272|
|16|465313769910614218240|465315032005596062592|465314400958105140416|

At n=9 there are already 54,256 fixed twin flags, each a distinct unoriented self-loop, more than the archived 47,889. W_9=54,928, components by r=1,2,3,4 are 54,256,592,64,16. The unresolved residue of actual non-twin loop orbits is at most 336. The total genuine unoriented marked-edge count is 3,450,728, whereas the archived formula gives 3,428,640. This audits the claimed derived sequence independently of any OEIS claim. The exact non-twin loop census at n≥8 remains open in this transfer; it is a small residual of an explicit finite partition formula and should not be confused with the much larger parallel-edge excess.

The archived self-converse constants at n≥9 also require the [correct twisted Burnside calculation](https://github.com/eliottcassidy2000/each-problem/commit/6715a4ca17cb914d9d6a15c88f9bcbff160033b7). Distinguish the ordinary g orbit constraints in this note from the converse twist of that one. Compare the [named flip damage law](https://github.com/eliottcassidy2000/each-problem/commit/353a390ac34566ac1e9cbc322f0e4f945a099bf9) and [fixed-spine class edges](https://github.com/eliottcassidy2000/each-problem/commit/1ad32bb1b862ab09ab0e19cae7c56b3acc3f9128).
