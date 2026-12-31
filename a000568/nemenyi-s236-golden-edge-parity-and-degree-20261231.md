# Transfer 1418 — golden-edge parity and asymptotic degree

Actual [S236 code, output and taxonomy](https://github.com/eliottcassidy2000/math/commit/4f611d977a35356b0530456902a45fbb2661cf44). A golden edge joins distinct self-converse tournament classes by one flip preserving the sorted score sequence. The archive finds three at order five and six and asks whether this persists. It does not: the absolute count grows, with radically different normalized odd/even laws.

Write S_n for the number of self-converse ordinary classes; these are singletons also in the converse merge. Let m=floor(n/2), M=binom(n,2). Generic class-uniform self-converse charts from [S222](https://github.com/eliottcassidy2000/each-problem/commit/acb0dadf31a47307db7111cda9d09a1692f6b6bd) have exactly m blue edges at each vertex, the flips of the paired sites of the unique anti-involution. All other flips leave SC, and there is no loop or extra parallel identification. The exceptional SC class fraction and corresponding failure probability for uniform labelled anti-involution charts are exp(−Omega(n)), including stabilizer weighting.

## Sharp even/odd law

For a physical edge u→v, score preservation holds iff outdeg(u)=outdeg(v)+1: these are the two changed entries, so equality of sorted multisets forces them to swap. This also proves exact equality of directed triangle counts since c3=binom(n,3)−sum_v binom(outdeg(v),2). Beware converse-merged arbitrary representatives: scores of nonself-converse classes are only well-defined up to reversal and replacement d→n−1−d; on SC no ambiguity occurs.

For an anti-involution paired edge, endpoints' scores sum to n−1. At odd n their difference is even, so none of the m generic blue edges is golden. Hence the total number of golden edges is O(M S_n exp(−c n)) at odd order.

For even n=2m, orient each pair from its winner to its loser. The signed score outdeg−indeg of the winner has the form 1+sum of n−2 independent fair signs. This follows from the physical edge-orbits of the fixed involution: the two edges from the winner to each other pair use independent bits, and their paired signs determine all edges at the loser. The event golden is exactly that the sum equals zero. Therefore in the uniform anti-involution model the golden degree D is a sum of m indicators with marginal
p=binom(2m−2,m−1)/2^(2m−2).

For two different pair winners, write their shared 2x2 shore signs as x=A_(u_i,u_j), y=A_(u_i,v_j), independently fair. Their contributions are x+y and −x+y, so exactly one of the two is ±2, the other zero. All remaining terms in both winners' scores are independent, each a sum of 2m−4 signs. Set a=binom(2m−4,m−2)/2^(2m−4) and b=binom(2m−4,m−1)/2^(2m−4) (m>=2). Then p=(a+b)/2, P(two golden)=ab, cov=−(a−b)^2/4. In particular
E D=mp,
Var D=mp(1−p)−m(m−1)(a−b)^2/4.
Since b/a=(m−2)/(m−1), the negative term is O(1/m). The class-uniform actual golden degree differs in each of these bounded polynomial moments by at most a polynomial times exp(−c n), by the good-chart and stabilizer-weighted exception estimates above. Thus D/(mp)→1 in probability and the even-order golden edge count is asymptotic to
(m/2)*p*S_n ~ S_n sqrt(n)/(2 sqrt(2 pi)).
Only a fraction p~sqrt(2/(pi n)) of blue edges are golden even at even order, and a vanishing exponentially small fraction at odd order. Absolute count is not constant.

## Unbounded exceptional golden family at odd order

For both n0=5 and n0=6 the three archived golden edges are independently reproduced by canonical permutation census. A witness at n0=5 has masks 8 and 10, and at n0=6 masks 144 and145, with lexicographically ordered unordered pairs as low-to-high binary bits (1 means forward). Their sorted scores are (1,1,2,3,3) and (1,2,2,3,3,4) respectively. For each golden core pair C,C' and every tournament A of order k, take the ordinal joins A→C→A^op and A→C'→A^op. These are self-converse, have the same sorted scores and differ by the same named flip within the core. Both endpoints determine the first k-site board and central n0-site board up to ordinary isomorphism: SCCs of an ordinal join are the concatenated SCCs, so the marked sizes select unique consecutive unions of SCCs. Distinct cores and A therefore give distinct edges, proving at least 3 a(k) golden edges at n=n0+2k, where a(k) is A000568. In particular odd-order golden edges are not absent; they arise in exceptional chart strata and their absolute number is unbounded despite their exponentially small proportion.

## TEAL correction

If a physical flip changes arc u-v, deleting u or v produces literally identical named cards, not deleting the other n−2 vertices as the old text claims. Thus every metagraph edge shares an (n−1)-card, already at n=3 (source code did not even compute the n=2 card bank there). More generally deleting any r-set that contains u or v gives equal cards, at least binom(n,r)−binom(n−2,r) literal r-deletion matches, counting duplicate cards with their marks. This is a necessary shared-parent criterion; it does not make the unmarked fiber intersection graph equal to the flip metagraph. The full card deck in the merged graph must itself be read modulo converse.

## Exact replay

Uniform fixed-involution charts n=3..8, sorted degree tested directly for each paired flip. Columns n, chart count, sum D, sum D(D−1):
3,4,0,0;
4,16,16,0;
5,64,0,0;
6,512,576,384;
7,4096,0,0;
8,65536,81920,73728.
Total 70,228 charts. The moments above agree exactly. In the entire ordinary labelled orientation cube at n5,n6 (33,792 boards), direct canonical isomorphism and converse checking independently recovers 3 golden edges at each order and the masks above.

Cross-structure: [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [signed anti-orbit rank](https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670), and [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) retain the named transport and separate a rare fraction from growing absolute counts. [Sharp balanced cut theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/edadb6fd7414f074bea3f27dd97c5f49f3d17e89) concerns a different invariant edge statistic. The present theorem is for score-neutral SC edges, not all Hamilton-neutral flips or Chan–Pak.
