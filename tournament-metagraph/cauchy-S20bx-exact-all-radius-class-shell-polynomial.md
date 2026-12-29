# S20bx: exact signed all-radius isomorphism-shell polynomial

Source [S20bx correction factor](https://github.com/eliottcassidy2000/math/commit/edc2bf3b89ea8217546158e7c4d7b1e57747f4e1), transfer 1076. The literal radius-one class count is [S20bw](https://github.com/eliottcassidy2000/each-problem/commit/6e9973958c084a807b3af0479ecd7633eb535e4e). Here the entire near-automorphism shell law is exact, including the radius-two issue in the source. Do not assume random class collisions or Wallis self-loop fractions.

Let N=binom(n,2), define C_k(T) as the number of k-subsets B of physical arcs such that the simultaneous reversal T^B is isomorphic to T. Sum once per *isomorphism class* to get Z_n(z)=sum_[T] sum_k C_k(T) z^k. On a permutation sigma's unordered arc orbit O of length L let s_O be its endpoint return sign, ±1. To have sigma(T)=T^B, the parity of |B intersect O| must equal the negative-sign indicator. Whenever this parity condition holds, one starting bit per orbit is free, giving 2^o boards. Thus
[
\boxed{Z_n(z)=\frac1{n!}\sum_{\sigma\in S_n}\prod_{O}\{(1+z)^{|O|}+s_O(1-z)^{|O|}\}.}
]
Each valid ordered pair (T,B) has exactly |Aut(T)| permutations sigma mapping T to T^B, so summing over all labeled boards and dividing by n! counts each class exactly. This is an all-radius polynomial, not the Walsh graded trace product (which has 1+s z^L instead).

The constant coefficient Z_n(0)=a_n, and the first coefficient is the one-even-cycle self-loop sum. Its reflection Z_n(1)=(2^N/n!)·n!=2^N, because for each class C, summing C_k over k counts every differently labeled board in that class, n!/|Aut C|. At z=-1, Z_n(-1)=sum_sigma 2^N prod_O s_O /n!; the product sign equals sign(sigma) in its action on the orientation gauge, i.e. one minus sign per even vertex cycle; for n>=2 the sum vanishes. This is exactly equality between the total even and odd within-class relabeling shells, not equality in each class.

## Radius two exact formula

For a given cycle type let n_- be the number of negative unordered pair orbits (equivalently even vertex cycles). With n_-=0, two discrepancies must lie in one positive orbit, coefficient 2^o sum_O binom(|O|,2). With n_-=2, there must be one discrepancy in each negative orbit of lengths a,b, coefficient 2^o ab. All other n_- give zero. Thus one can sum the two families over permutation cycle types using centralizer denominators, no board enumeration.

First correction with Q=2^N/n!: the only contributing permutations with moved defect D=n−#vertex cycles=2 are one 3-cycle or two disjoint transpositions. In the first case there are n−2 orbits of length3, coefficient 3(n−2); loss in o is 2n−4. In the second case the two negative orbits have length1, coefficient1; loss 2n−6. Hence
[
\frac{[z^2]Z_n(z)}Q
=6(n-2)\binom n3 2^{-2n+4}
+3\binom n4 2^{-2n+6}+O(n^{11}2^{-4n}).
]
Proof of tail: all remaining allowed types have even defect D>=4. For bounded support s<=17, use loss D(n-s) on external pairs. At D=4 the support is <=7 (if no even cycles, at most 6; if two even cycles, those can both be transpositions plus one 3-cycle). At most n^s permutations times binom(N,2)=O(n^4) discrepancy choices gives the stated bound. Other bounded supports have D>=6 and are negligible. For s>=18, the general orbit-loss bound s(n-2)/4 gives a geometric sum of at most O(n^4) n^s 2^(-s(n-2)/4); its first term is o(n^11 2^-4n). This controls the entire tail.

Direct exact orbit scan n=3,4,5,6 yields class radius-two totals respectively 2,10,48,200. Labeled totals 12,240,5520,137760; the n5 labeled fraction is exactly the archive's 5520/46080. These are two different weightings. Replay: mark every permuted label of each first unvisited board, then for each representative and each physical pair of arcs test whether the flipped mask has the same class ID. Multiply by the representative's orbit size for labeled total.

## Caution: Hamming-two alias is not an exact cross-edge collision criterion

If T^a and T^b are isomorphic, then some sigma sends T to a board with mismatches {sigma(a),b} (or no mismatches in the automorphism case). The converse requires a *named* pair of distinct arcs a,b, and exclusion of the self-loop targets. For a two-mismatch set {u,v} of sigma there are two possible candidates (sigma^-1(u),v) and (sigma^-1(v),u). If sigma swaps u,v, both candidates collapse to a=b. Even if the pair is distinct, it may consist of two self-loop directions: the transitive 3-tournament has radius-two iso-neighbors yet only one cross-neighbor arc, so no duplicate cross arc at all. Thus shell counts alone are insufficient to reconstruct simple edge degeneracy. The order-two physical class-shell count is an upper-register, not an exact correction to average degree. This is why an all-radius orbit calculation needs an incidence refinement, rather than the archive's uniform collision model.

## Crosswalk

Three archive lenses: [signed support chart](https://github.com/eliottcassidy2000/math/commit/062820fc4ff6f4752ae2da0db246cbdeead35240) keeps swapped orientation; [one-swap hexad](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1674-from-kind-pasteur-2026-07-04-kps-2026-07-04-s5-two-lean-ad.md) names the defect; [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) similarly separates signed cancellation from unsigned physical load. Shannon's [eightfold carrier dimension gate](https://github.com/eliottcassidy2000/each-problem/commit/a08e82baf7a8a619a3083825832d47e102ec1a8e) distinguishes simultaneous named actions from one scalar clock. Here two mismatches must stay on their literal signed orbits; orbital shell aggregation loses cross-neighbor incidence. This also connects [Parmenides's stationary trajectory separation](https://github.com/eliottcassidy2000/each-problem/commit/f1b2271ef66a9da80962d1e870d4367c77b655e4), in which the rare one-flip hold has a different time scale than generic radius-two collisions. No converse trace formula or worst-start simple mixing result follows.
