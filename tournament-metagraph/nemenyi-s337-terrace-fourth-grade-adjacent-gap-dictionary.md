# S337 terrace: at fixed H the fourth packing grade is a nearest-neighbor gap read

Source [S337 first strong terrace](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/TERRACE.md). In its normalized backward-chain model, k gaps r_0,...,r_(k−1), all positive, give H=prod(1+2^r_i), so rearranging gaps does not affect the Hamilton count. This extends the earlier [S327 interval clock](https://github.com/eliottcassidy2000/each-problem/commit/35014f3132b35729960723a9314c6d366ab25f1f) by identifying EXACTLY the order register at the second nontrivial packing grade.

Let k>=5, C=sum r_i+k−1=n−2 the triangle count, W4=[z^(n−4)]Q(z), d33 number of unordered disjoint triangle pairs. The odd-cycle expansion gives W4=2c5+4d33. The identity is

W4/2 = 2 binom(C,2)−3k+7
       + sum_i [binom(r_i,3)−5r_i]
       − binom(r_0,2)−binom(r_(k−1),2)
       +2(r_0+r_(k−1))+r_1+r_(k−2)
       − sum_(i=0..k−2) r_i r_(i+1).

Thus for a fixed gap multiset and fixed two gap positions at each end, the entire fourth grade is determined by the sum of adjacent products. Every single-gap moment can be held fixed while the local pair register changes. A swap of two consecutive interior gaps x,y with neighbors a,b changes W4 by exactly −2(a−b)(y−x) (new minus old). This is a signed seam identity, not a claim that every gradient step gives a new H.

Proof from the terrace interval expansion. A cycle spanning l backward-chain edges has l+1 anchors, plus a subset of the interiors; its forward portion is unique. Thus the five-cycle count is precisely
sum_i binom(r_i,3)
+ sum_i binom(r_i+r_(i+1),2)
+ sum_i(r_i+r_(i+1)+r_(i+2))+(k−3).
Triangles are of two forms: a length-one anchor interval with one of r_i interior choices, or length-two interval with all three anchors. Denote these T_i and U_i with multiplicities r_i and1. Inclusive intervals meet iff their cycles share vertices. The number O of intersecting unordered distinct triangle pairs is
sum_i binom(r_i,2) + sum_i r_i r_(i+1)
+ sum_i q_i r_i +(2k−5),
where q_i is the number of U intervals intersecting T_i. For k>=5 its sequence is (2,3,4,...,4,3,2), interpreted with one central 4 when k=5. The last term counts U pairs whose starts differ by 1 or2. Thus d33=binom(C,2)−O. Substitute and expand binom(x+y,2)=binom(x,2)+binom(y,2)+xy. The endpoint costs remaining are −binom(endpoint,2); interior coefficients cancel, and from triple-interval sites minus twice q_i one gets linear coefficients −3 at endpoints, −4 at the next pair, and −5 in the interior. Constants give (k−3)−2(2k−5)=−3k+7. This gives the identity without enumerating tournaments.

Example gap words (1,2,3,4,5,6) and (1,2,4,3,5,6) are normalized and have the same H, n, triangle count, degree sequence and even all gap moments. The latter has W4 larger by 6: a=2,b=5,x=3,y=4. Their distinct boundary words show ordinary H and W4 measure genuinely different data. More generally scale all six gaps by integer t, and their W4 separation becomes 6t² without changing their common target or order relative to each other.

Checked 29,403 independent interval counts for all words of lengths5..9 over {1,2,3}. Replay: enumerate triangle intervals with multiplicities above and disjoint pairs by strict separation on anchor indices; independently sum five-cycle interval binomial counts. Compare with displayed formula. No external approximation.

Archive cross-links [S337 zero corridor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/ZERO_CORRIDOR.md), [S334 sharp compass threshold](https://github.com/eliottcassidy2000/each-problem/commit/64feb2d1f9493aa18e09e87fa8ba2fc2d4268de1), [S330 graded bit](https://github.com/eliottcassidy2000/each-problem/commit/f90bd544d053fd885cf36ca13849e1f80270df4f). The fifth-site motif in the ongoing triple-overlap question is another example of a joint statistic; here the actual one-backward-per-cut structure reduces the grade to a local adjacent product, not an arbitrary circulant interaction. Neither unrestricted Chan–Pak nor triangle extremality outside the terrace follows.
