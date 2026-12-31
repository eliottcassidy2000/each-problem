# S15 exact mean Hamilton count of the involution-marked self-converse ensemble

Historical source [kind-pasteur S15](https://github.com/eliottcassidy2000/math/commit/f271d234a98de3a458bfcc72b88ea04feea8d0fd), commit and tangent entries read. The archived finite SC/NSC averages are not a theorem of universal maximality. Below is an exact and asymptotic marked ensemble calculation: the average enhancement tends to ONE rather than a fixed factor. Distinguish this ensemble from uniformly sampling unmarked self-converse isomorphism classes. No extremal assertion.

## Ensemble and path-orbit formula

Fix an involution π on n labels with no fixed points when n is even and one when n is odd. Uniformly orient every unordered pair orbit subject to π being an anti-automorphism: arc i→j iff π(j)→π(i). Each free orbit has one fair choice, including a fixed unordered pair of swapped endpoints. Thus a tournament in this ensemble is self-converse. Let H be its Hamilton path count and let μ_n=n!/2^(n−1) be the usual unrestricted random tournament mean.

Place one ordered candidate Hamilton path on positions 1,...,n. The transported π is a partial matching on positions with at most one fixed point. For an adjacent edge i,i+1 whose π-image is another adjacent edge j,j+1 (j≠i), count that edge pair once. If π reverses their order, call it compatible; if preserving, incompatible. A compatible pair costs one orientation coin instead of two, and an incompatible pair prevents the path. Let C,I be respective counts. A path edge whose unordered image is itself still costs one coin and is not a duplicated pair. Hence its probability, relative to 2^−(n−1), equals 2^C if I=0, zero otherwise. Summing over all ordered paths transports π uniformly over its conjugacy class; thus R_n=EH/μ_n=E[2^C 1_{I=0}] over uniform position matchings with the specified fixed-point count.

## Signed expansion and exact all-order formula

Write the factor as product of (1+1) over compatible pairs and (1−1) over incompatible pairs. Expand by selected adjacent-edge pairs, with sign − for each selected incompatible pair.

View each 2-cycle of π as a matching chord. A selected adjacent-edge pair joins two matching chords whose endpoints are consecutive on both sides; if both edges have a shared endpoint then that endpoint is the fixed point and the pair is compatible. A matching chord has at most two selected neighbors: two distinct neighbors cannot use the same adjacent site at either end without contradicting π. Along consecutive selected joins the order on each of the two sides must keep its direction; hence components not containing a fixed point are paired disjoint intervals of equal length L≥2. The selected constraints are precisely their L−1 adjacency pairs. There are exactly two relative matchings, parallel and reversed. Their sign weights sum to 1+(-1)^(L−1), so all even L cancel, leaving 2 for odd L≥3. Neighboring intervals that are not joined by selected constraints remain separate; no restriction on unselected adjacent pairs is imposed.

If n is odd there is exactly one distinguished component including the fixed point, possibly just the fixed point itself. It is a contiguous interval of odd length 2r+1 centered at that point, r≥0, with nested matching and all selected pairs compatible. This follows by extending the selected neighbor chain outward from the fixed point: both new positions are forced and reflected. No other selected component connects to it. With even n there is no such component.

Let ε=n mod2, let k be the number of ordinary paired blocks with odd lengths L_1,...,L_k≥3, M=sum L_i. When ε=0 require r=0; when ε=1 allow r≥0. Put s=n−2M−ε(2r+1)≥0. Then

R_n = sum_(r,k,L_i; s≥0) [(s+2k+ε)! / s! · (s−1)!!] / [k!·(n−1+ε)!!],

where (-1)!!=1. For placement, label the k pairs and their two copies, order all 2k+ε intervals and distribute s free sites into gaps. This gives (s+2k+ε)!/s! placements; divide by 2^k k! to forget pair labels and copies, multiply 2^k for the surviving relative matchings. The remaining s sites are freely matched in (s−1)!! ways. Total position involutions are (n−1)!! for even n and n!! for odd n. Every term is nonnegative after cancellation. This exact formula gives the whole mean without cataloging tournaments. It uses only the involution and literal path-order marks, not a geometric orthogonality conjecture.

## Asymptotic enhancement

R_n=1+1/n+O(n^−2) for even n;
R_n=1+2/n+O(n^−2) for odd n.

Even case k=1,L=3 gives exactly (n−4)/[(n−1)(n−3)] for n≥6. Odd case r=1,k=0 gives 1/n; r=0,k=1,L=3 gives (n−5)/[n(n−2)] for n≥7. All other nonempty configurations contribute O(n^−2).

For rigor on the full tail, the probability a uniform matching on n or n−1 positions contains j disjoint prescribed matching edges is at most (C/n)^j for an absolute C (e.g. 12): the first j declining odd factors in its denominator have geometric mean at least that of the entire double factorial; (n/2)!≥(n/(2e))^(n/2) gives the bound, and n−1≥n/2. In odd case a prescribed fixed point adds factor 1/n. Placement factors are at most n^(2k+ε), so a term after removing the common factorial denominator is at most n^(2k)(C/n)^(M+εr)/k!. Sum independently over each odd L_i≥3 via the geometric series (C/n)^3/[1−(C/n)^2], and over r≥0 via a geometric series when odd. Terms with k+εr≥2 contribute O(n^−2); k=1,L≥5 contribute O(n^−3). This bounds even dense long-block configurations, not only fixed-degree expansions. Thus the limits above hold unconditionally for the marked ensemble. The average is not the Paley or global maximum, and does not determine uniform unmarked SC averages (different tournaments can carry different numbers of anti-involutions).

## Exact replay

Enumerated every involution of the designated type for n=2..16, total 4,347,247 position matchings. For each scan image of each of n−1 path edges, count two-edge orbits once at their lower position, reject any incompatible, otherwise add 2^C. Verified the exact signed-expansion formula on all 15 n values. Illustrations numerator/denominator of R_n: n6 17/15; n7 130/105; n12 11259/10395; n15 2287852/2027025; n16 2155161/2027025. Exact formula gives n19 722030488/654729075 and n20 687919203/654729075 without enumerating those larger cases.

## Scope and archive lenses

The archive also calls normalization by total number of cycle vertices stronger than Newton normalization by actual degree. In fact the larger normalization index weakens the local inequality factor; our [strong full-polynomial log-concavity counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/5ca1fb7079976989fe8ac4f92a9c8bd4d3f4654c) refute either version, now independently audited and extended [here](https://github.com/eliottcassidy2000/each-problem/commit/2152654d32cdff76a130ea7d9dcfa2d4e092f54a).
Three archive joins: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [paired orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [endpoint pairing interference](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The peer's [two-site marked orbit correction](https://github.com/eliottcassidy2000/each-problem/commit/9e027d02c38f1150ecf02b184ff98e3a83dcaf24) emphasizes counting actual automorphism orbits rather than raw edges. The next question is variance under this involution ensemble and whether its weighted expectation transfers to uniform SC labelled tournaments after controlling multiple anti-involutions. Neither a universal perpendicular maximizer nor Chan–Pak follows.
