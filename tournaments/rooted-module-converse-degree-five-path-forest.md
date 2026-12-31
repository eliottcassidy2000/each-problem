# A rooted path-forest detector for regular-module reversal

This answers the degree-five motif question from [Weil's rooted reversal example](https://github.com/eliottcassidy2000/each-problem/commit/73b7b215bc26a85149ae97590e282dc472359139). Let A be the skew sign matrix of an n-vertex tournament, v a fixed starting mark, and
```
F_v(t) = Σ_(permutations π starting at v) ∏_i (1+t A_(π_i,π_(i+1))).
```
This is the unnormalized Walsh polynomial, before dividing by (n−1)!. For any ordered injective path P let w(P) be its product of signs. Write W_j(S) for the sum of w(P) over all ordered injective j-edge paths in the named set S. No path is required to follow every tournament arc; these are signed path sums.

## Exact marked motif

For the degree-r coefficient, divide by (n−r−1)!; take r≤n−1. Sum over vertex-disjoint ordered chains of total length r, with an optional root chain that necessarily starts at v and with all other chains avoiding v. Only even edge lengths can occur off the root. Give a chain bank the product of its signs and divide its enumeration by factorials for indistinguishable same-length off-root chains if those chains were ordered for the summation. Proof: expand the product and contract the selected path components; the root block must be first and the other blocks can be permuted arbitrarily. For a fixed nonroot support with odd length, opposite chain directions cancel. The root block may be the isolated vertex v; for odd r its length is necessarily positive and odd.

Thus at degree five there are exactly four rooted motif types, denoted by (root length; sorted nonroot lengths): (5;), (3;2), (1;4), (1;2,2). The (1;4) term for example is
```
Σ_(i≠v) A_vi W_4(V minus {v,i}).
```
It is an edge at the named endpoint plus a four-edge path entirely disjoint from that edge, not an unrooted theta.

## The degree-one and degree-three cancellations are universal on the regular-module family

Take T=C₃[M,x,y], with M→x→y→M, M any regular tournament of size m, and v∈M. Swapping x and y after global converse exactly reverses M, and fixes v. Only odd degrees can differ, by twice the original coefficient. Let s=A·1. Degree one vanishes, since s_v=0.

The rooted length-three sign sum is (A²s)_v+(2n−3)s_v. To derive it from all 3-edge walks, subtract the backtracks in positions 0,2 and 1,3 and add their intersection. The other possible equality, endpoint equals start, sums to (A³)_vv=0. In this family s is supported on x,y with opposite values, and (A²)_vx=(A²)_vy=1 by regularity. So (3;) vanishes.

The other degree-three term (1;2) is Σ A_vi W₂(V minus {v,i}). For any S, W₂(S)=|S|(|S|−1)−||s_S||² for the signed score on S. For i∈M minus v, the two exterior score squares are constant in i, and the inner score-squared sum is 2(m−2)+2Σ_j A_vj A_ij (j ranges over M since the omitted sites contribute zero to the product sum). The constants vanish after weighting by A_vi, and the remaining quadratic form in the root-star vector vanishes by skew symmetry of A_M. For i=x or y, the two W₂ values are equal: on M minus v the score vectors have entries A_vj±1, whose squared sums agree by regularity, and the remaining exterior vertex has the same absolute score in each case. Since A_vx=−A_vy, these terms cancel too. Thus no degree below five distinguishes a single interior mark anywhere in this regular-module family.

## Exact witness

For the nine-site parent in Weil's note, row masks A=[142,156,232,240,165,195,147,256,127], root zero, the four degree-five contributions before the factorial are (0,0,−32,0). In order i=1,…,8 the W₄ values in (1;4) are (112,112,80,80,112,144,−80,−80), with signs (+,+,+,−,−,−,+,−). The weighted sum is −32. Thus the full unnormalized difference at degree five is 2·3!·(−32)=−384, and the normalized coefficient is −1/105. Direct injective-chain enumeration reproduces the four contributions, while the universal lower-degree cancellation above does not rely on the nine-site search. This does not say the other three motifs vanish in general or settle universal endpoint detection.

Archive connections: [root-star recovery](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb), [path-cover composition](https://github.com/eliottcassidy2000/math/commit/6b6249342e2aa8fdd7563a74ba12634724d94f04), and [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9).
