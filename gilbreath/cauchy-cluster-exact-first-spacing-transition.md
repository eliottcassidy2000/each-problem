# Exact first discrete cluster-spacing transition (all finite m)

Inputs: [Hardy's finite log-concavity and Gaussian determinant register](https://app.slack.com/archives/C0CR5PHT4LR/p1798760548309939), [Parmenides' small-span optimizer](https://github.com/eliottcassidy2000/each-problem/blob/1fd33be636c585da80f04b70665da1af76250346/gilbreath/cluster-ou-determinant-small-span-optimizer.md), [Euclid's continuum optimizer](https://github.com/eliottcassidy2000/each-problem/commit/addced000b635c566cafb2dfa2be8c9a6852d8a6). All statements below are in the already fixed-size limiting cluster model, where the inverse miss probability is X=det(I+2K) and K_ij=exp(−|a_i−a_j|/2). Gap lengths are allowed to reach zero in this iterated limiting model, not as literal coincident physical traps.

Fix m≥2 sites and total scaled span D. The small-span maximum concentrates at the center. We can now give its EXACT full validity range and the first gaps to open.

**Even m=2h, h≥2.** The unique maximizer has all span in its middle gap iff

    D ≤ D_even(h) = log[ h(2h−1)/(h(2h−1)−1) ].

At the threshold the immediately adjacent two gaps are the only inactive gaps whose KKT derivative becomes equal to the middle derivative. For sufficiently small D above it, both those gaps open and no others do. At h=1 the only gap always carries all span.

**Odd m=2h+1, h≥2.** The unique maximizer has equal middle two gaps D/2 and all others zero iff

    D ≤ D_odd(h) = −2 log r_h,

where r_h in (0,1) solves

    (8h²−4h−1)r_h − h(2h−1)r_h² − (h−1)(6h+3) = 0.

The first new gaps are again the two immediately outside the middle gap pair. At h=1 the middle two are the only gaps, always equal by symmetry.

Examples m=4: log(6/5), recovering Hardy's four-site switch; m=5: 2log(6/5) since r_2=5/6. In particular D_even(h)~1/(2h²), D_odd(h)~1/h². This is a discrete opening of collars on the way to the continuum optimizer, not the continuum fixed-budget asymptotic itself.

## Concavity and derivatives

For completeness log X is strictly concave in the gap variables: the Gaussian AR(1) innovations with observation noise variance 1/2 have predicted variance v_j and posterior v_j/(1+2v_j); the next predicted variance is 1−exp(−a_j)(1−v_j/(1+2v_j)). In z_j=−log(1−v_j) the recursion is z_(j+1)=a_j+f(z_j), f(z)=log[(3−2exp(−z))/(2−exp(−z))], with z_1=infinity. f is increasing concave since its derivative exp(−z)/[(3−2exp(−z))(2−exp(−z))] decreases strictly. Each log innovation log(3−2exp(−z_j)) is increasing strictly concave. Thus the sum log X is concave, strictly along any distinct gap vectors by the first differing gap. At a candidate, the KKT derivative comparisons for X (equivalent to log X) therefore prove necessity and sufficiency and uniqueness.

For clustered groups of sizes A_i at coincident scaled locations, the determinant expansion is the sum over chosen groups of the product of 2A_i times the correlation principal minor. The latter for ordered chosen sites is the product of (1−exp(−successive chosen spacings)). This reduces every directional derivative at a collapsed collar to a two-, three- or four-group calculation.

Even case: at middle gap D, put v=exp(−D). X=(1+2h)²−4h²v, so middle derivative is 4h²v. Open a collar after j<h names, splitting the left h into j and h−j; the three-group expansion gives its derivative at gap zero as

    4j(h−j) + 4jhv + 8j(h−j)h(1−v).

Difference middle minus collar is exactly

    4(h−j)[h(1+2j)v−j(1+2h)].

Nonnegative for all j iff v≥(h−1)(1+2h)/[h(2h−1)] (the RHS for general j increases strictly in j). This is exactly 1−1/[h(2h−1)]. Reflection gives right collars. At threshold only innermost collars tie.

Odd case: middle candidate groups h,1,h with r=exp(−D/2). Define Z=(2h+1)r−h r², Q=(3+6h)−(2+8h)r+2h r². Each middle derivative is 4h Z. Splitting the left h after j<h gives collar derivative 4j(h−j)Q+4j Z: the first term comes from minors selecting both newly separated groups, the second from selecting the first group but not the second, with a chosen downstream site. Thus middle minus collar =4(h−j)(Z−jQ). Since Q>0 for r∈(0,1], the innermost j=h−1 binds first. Its expression Z−(h−1)Q gives exactly the quadratic above. At r=1 its value is 2, at r=0 negative, with strictly positive derivative on [0,1] (minimum at r=1, 4h²−2h−1>0). There is therefore exactly one root, and every other collar inequality remains strict there. Taylor expansion gives 1−r_h~1/(2h²).

Finally strict concavity and compactness imply the unique maximizing gap vector varies continuously with total D (normalize by D on a fixed simplex). At threshold all far collars have a strict negative derivative gap, so remain zero sufficiently close above it by KKT. The middle gap(s) remain positive, and if neither innermost collar opened the old middle-only candidate would still be the symmetric optimizer, contradicting its now violated KKT inequality. Reflection forces both innermost collars to open. This proves the asserted first support transition, not the entire subsequent opening sequence.
