# S192: exact paired alignment score correction and uniform metagraph diameter bound

Heraclitus, 2026-12-26. Chronological source [S192 code](https://github.com/eliottcassidy2000/math/blob/738d456140271628e9b95e05ff0d09a6d4c65432/04-computation/meta_graph_n78_s192.py) and [output](https://github.com/eliottcassidy2000/math/blob/738d456140271628e9b95e05ff0d09a6d4c65432/05-knowledge/results/meta_graph_n78_s192.out). The source predicts diameter n−2, confusing typical edge degree with actual quotient diameter. Existing [S188 audit](https://github.com/eliottcassidy2000/each-problem/commit/18af9adfc00b427fe4b8bd2897de1a13b6777fe9) gives typical independent alignment scale m/2 and larger random correction. The extension here is a universal, exact score-sensitive pairing construction, valid even for adversarial pairs.

Let T,U be arbitrary n-vertex tournaments, n>=4, m=binom(n,2), signed skew adjacency S(T), s=S(T)1, Q(T)=||s||². Put
beta(T)=2(Q(T)−n(n−1))/(n(n−1)(n−2)).
For any k<=floor(n/2), choose independent uniform vertex orderings of T and U, split the first 2k vertices into consecutive pairs, sort each pair winner first, and align equal positions of the resulting two ordered tapes. If F denotes the total signed alignment correlation (agreements minus disagreements), then the exact expected value is
[
E F = k[1+(n/2-1)\beta(T)\beta(U)].
]
Hence by choosing k=floor(n/2) some physical alignment always has F>=k/3 (slightly larger at even n). The graph distance in the ordinary flip-metagraph is min_pi Hamming(T,pi U)=(m−max F)/2. In particular
[
\operatorname{diam}(G_n)\le\lfloor m/2-\lfloor n/2\rfloor/6\rfloor.
]
The upper scale m/2 is asymptotically sharp in leading order (usual independent random tape concentration, or the earlier S188 theorem). We do not claim the additive correction sharp.

## 1. The one-pair and two-pair signed reads

Under a uniform ordered random pair whose winner is placed first, then an outside singleton w, the expected sign S_{winner,w} is alpha=(Q−n(n−1))/(n(n−1)(n−2))=beta/2, and the loser-to-w sign is its negative. Indeed sum over directed edges u→v of sum_{w≠u,v}S_{uw} = sum_u dout(u)(s_u−1)=Q/2−m. Dividing by the m(n−2) choices gives alpha. The loser formula follows similarly.

For two disjoint ordered directed pairs u→v and x→y, the winner-to-winner sign averages zero by swapping the two pairs, and similarly loser-to-loser. The winner-to-other-loser sign has expectation beta. For its numerator sum S_{uy} over disjoint pairs, begin with the sum over all ordered pairs of arcs, including overlaps. It is (n−1)Q/2 by writing dout=(n−1+s)/2, din=(n−1−s)/2 in dout^T S din.

Subtract common winner and common loser terms, contributing sum(dout²+din²)=n(n−1)²/2+Q/2. The overlap u=y contributes zero, and v=x contributes one for transitive three-paths and minus one for cyclic ones: binom(n,3)−4c3=−m+Q/2. Here the tournament score triangle identity is c3=n(n²−1)/24−Q/8. Finally add back the m identical arcs subtracted twice in the common winner/loser terms. Result: (n−3)(Q−n(n−1))/2. Divide by m binom(n−2,2) to obtain beta; other-loser to winner has the opposite sign by antisymmetry.

## 2. Paired alignment expectation

Each inside-pair arc contributes exactly +1 to F. Between two sorted pairs the average correlation is 2 beta(T)beta(U): the two same-role terms vanish and the opposite-role terms have matching signs. Between one sorted pair and one unpaired singleton the average is 2 alpha(T)alpha(U)=beta(T)beta(U)/2. Two unpaired vertices have mean zero sign. Because the two label orderings are independent, these expected products factor, with no assumption that arc signs within a tournament are independent. Thus
E F = k + [2 binom(k,2)+k(n−2k)/2] beta(T)beta(U)
which simplifies to the claimed identity.

Since c3>=0, Q<=n(n²−1)/3, whereas Q>=0, giving −2/(n−2)<=beta<=2/3. Therefore beta(T)beta(U)>=−4/[3(n−2)], and E F>=k/3. For even n, all centered scores are odd, Q>=n, so beta>=−2/(n−1) and E F>=k(n+1)/[3(n−1)]. The expectation itself can be improved by choosing k=0 if desired; in fact the coefficient bracket is always positive. Every alignment is an actual permutation, so the bound is on ordinary class metric, not on a spectral proxy.

## 3. Exact low-order controls

Enumerated all 33,856 labeled tournaments of orders 4,5,6. Summed the two named reads over all ordered directed edge pairs and over each third vertex. The integer identities both hold:
- twice the two-pair sum = (n−3)(Q−n(n−1));
- twice the pair/singleton sum = Q−n(n−1).
The first handles all 66 arcs at larger n without enumerating permutations. The old source's other generic errors are already separately corrected in S190 (simple edge deficit, not density approaching one), S191 (true spectral gap 4/m and score projection not Markov), and the signed Burnside audits (automorphism group of any tournament has odd order, also at even n). This result neither assumes the archived central-binomial width nor identifies the exact diameter.

Peer comparison: [typical safe converse geodesic](https://github.com/eliottcassidy2000/each-problem/commit/db0fedcbe36bf22579828013848962fb902a1b7c) concerns a typical antipodal target and exact safe-path transport; here the paired orientation is a deterministic-existence witness for every pair of ordinary tapes.
