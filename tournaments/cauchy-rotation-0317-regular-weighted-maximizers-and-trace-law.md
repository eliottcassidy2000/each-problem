# S26: exact trace coefficients and a uniform weighted-regular maximizer theorem

Historical [opus Mar6 S26](https://github.com/eliottcassidy2000/math/commit/1f64fdc46fcaab6e5060c0cedade65d08bb344e3) asks for the constant in tr(c_(n-3)) and top coefficient universality. It also contains the nonregular scalar C3-cone example (which is outside the complete regular-nine census in rotation316). Position-uniformity alone does not force the signed adjacency register to vanish, as [rotation288](https://github.com/eliottcassidy2000/each-problem/commit/91dbf97e034114c1181344090edee2cdaa11e90c) already disproves using a vertex-transitive order21 example. Here we derive the closed regular and nonregular coefficient formulas and a NEW uniform weighted maximizing result.

Let n odd, let S_ij=+/-1/2 be the skew part of a tournament T, and define H_T(r)=sum over all vertex orders of products of r+S_ij on successive directed entries, so H_T(1/2)=ordinary H. Use s=2S1 (signed score vector), t=(2S)s, u=||s||², w=||t||². For odd n the transfer trace equals H_T(r) by the diagonal signed path mixture; its coefficients are therefore the H polynomial coefficients below. Write C3=b.

## Exact top three trace strata

The odd-block coefficient formula [rotation293](https://github.com/eliottcassidy2000/each-problem/commit/84882150e0c8a836a0d08e2399d5185104ed6ed5) gives leading coefficient n!, and second coefficient
[r^(n−3)] H_T(r)=(n−2)![2b−binom(n,3)/2]=(n!−(n−2)!u)/4.
This identifies the archived constant exactly as −(n−2)! binom(n,3)/2. At n3,5,7 it is −1/2,−30,−2100. The second expression follows from b=[n(n²−1)−3u]/24. In particular its maximum at given odd n is n!/4 exactly at regular tournaments.

For n≥5, the fourth skew coefficient has the following explicit score-iterate form:
[r^(n−5)] H_T(r)/(n−4)! =
 n(n−1)(n−3)(n−5)/32
 + [u² +2(−n²+9n−13)u−||s^(componentwise 2)−2t||²+2w]/32.
Proof: rotation293 expresses this normalized coefficient as
binom(n,5)−binom(n−2,3)b+2(C5+2D)+binom(n,3)binom(n−3,3)/8,
where D counts disjoint directed triangle pairs. Insert [rotation279's all-tournament cancellation](https://github.com/eliottcassidy2000/each-problem/commit/c18797ea6749e6ce89332e754bc43b19a23ea1f1), with incident triangle counts r_i=(n²−1−s_i²+2t_i)/8. Since Σ t_i=−u and Σs_i=0, expanding Σr_i² gives
n(n²−1)²/64−3(n²−1)u/32+(Σs_i⁴)/64+w/16−(Σ s_i² t_i)/16.
Substitute b=n(n²−1)/24−u/8, collect the displayed expression. Its regular constant factors as stated. Hence on EVERY regular odd order n,
[r^(n−5)] H_T(r)=n! (n−5)/(32(n−2)).
E.g. n5:0, n7:63, n9:6480, n11:831600. This resolves the archive's top-three coefficient pattern at all orders. At n7 even the coefficient of r² is constant in the regular sector; only the constant term varies. No universality is claimed for sixth and subsequent strata. This also provides an exact formula in terms of two named score iterates for nonregular boards, not merely a triangle count.

## NEW: every maximizer of H_T(r) is regular when r>=n (n odd>=3)

This is NOT the ordinary r=1/2 maximization conjecture. It is a uniform quantitative weighted regime, avoiding any brute-force extremizer or unspecified sufficiently large threshold.

First show any T can be made regular by at most u/4 edge reversals. If a site a has outdegree above (n−1)/2 and b below, transfer one win from a to b: if a→b reverse that arc. Otherwise some two-edge path a→v→b exists; if not, b would beat every outneighbor of a in addition to a, contrary to its lower score. Reverse both path edges, changing only degrees of a,b by −1,+1. Repeat, requiring Σ|s|/4 transfers each costing ≤2 arc reversals. Since even signed scores satisfy s_i²≥2|s_i|, total reversals ≤Σ|s|/2≤u/4.

For skew degree2k, only selected edge-position sets consisting of even runs survive the reversal cancellation. There are binom(n−1−k,k) such sets: pair the positions of each even run into dominoes, i.e. k disjoint length-two intervals along n−1 positions. For a fixed set of 2k selected positions and any one unordered flipped edge, at most 4k(n−2)! permutations place that edge in a selected position (2 orientations ×2k positions). Each such product changes by absolute value 2/4^k. Thus one flip changes coefficient [r^(n−1−2k)] by at most
8k(n−2)! binom(n−1−k,k)/4^k.
If T' is a regularization of T, the leading term cancels and coefficient of r^(n−3) gains exactly (n−2)!u/4. All subsequent coefficient losses are at most the per-flip bound times u/4. Relative to the positive leading gain at r>0, the absolute subsequent loss is bounded by
Σ_(k≥2) 8k binom(n−1−k,k)/(4^k r^(2k−2))
 <= 8 r² x(e^x−1)=2n(e^x−1), x=n/(4r²).
For r>=n and n>=3 this is <= (n²/(2r²)) exp(1/(4n)) <1. So H_T'(r)>H_T(r) whenever u>0. Regular tournaments exist at odd order (cyclic interval orientation), so every maximizer in the stated regime is regular. No restriction on SCC or SC is needed.

This is an explicit separation between generic weighted extremality (score variance dominates) and the actual Hamilton path height r=1/2 (lower-order interference is too expensive for this bound). It also identifies exactly which coefficient resources a proof at r=1/2 must improve. Roots S26 trace audit, S293 named path blocks, S279 two-step score cancellation, S315 signed cut deformation. Peer [observer shape correction](https://github.com/eliottcassidy2000/each-problem/blob/30ffb76de9634692ea6f3134ae79e8444e2296b8/research-index/math-transfer-0134-0136-three-degree-interior-observer.md) likewise isolates leading degree data from finer geometric wiring. No ordinary maximizer conjecture, Chan–Pak, or other open problem solved.
