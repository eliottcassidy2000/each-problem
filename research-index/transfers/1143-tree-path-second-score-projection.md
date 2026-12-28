# Transfer 1143 — the second tree–path residual is a cubic score plus a Wick square

Pinned archive index879/raw880, Kind-Pasteur March22 S20w [source](https://github.com/eliottcassidy2000/math/commit/fe5975daa9ff67d765f8249d640211144597dec6), creative_metrics_s20w.py/out. The reported r=.2165 is a Pearson correlation with the fixed-root outward arborescence count, not independence of the total tree count. Also all vertices being kings does not imply regularity (40 labeled nonregular five-site examples). The earlier [exact forest transfer](https://github.com/eliottcassidy2000/each-problem/commit/fe1c30a17a02888aac4135bbb5f4e9842ac21992) gives correlation 1−19/(24n)+O(n^-2) for the total arborescence count. Here we identify the *law and the sufficient score correction* underlying that constant.

Let h=H/EH, a=total outward arborescences / its mean, s_i=sum_j S_ij for skew ±1 adjacency. Write
```
A = [n(n−1)−∑ s_i²]/[n(n−1)],  V=E A²=2(n−2)/[n(n−1)],
E3=∑ s_i³,   Q=2(a−1)−(h−1).
```
All probabilities refer to independent fair edges on labeled boards. Then the exact cubic Walsh shell of a is a_3=−E3/(3n³). Moreover
```
|| Q + 2E3/(3n³) + (A²−V)/4 ||₂ = O(n^−3/2).
```
In particular the second residual is itself score-readable, not an independent tree invariant at this scale. For independent G,Z~N(0,1),
```
(√n(h−1), nQ) ⇒ (√2 G, √(8/3) Z − (G²−1)/2).
```
After the square correction alone the residual is asymptotically normal and independent of the leading Hamilton fluctuation; that normal is the normalized *cubic score*, and the full two-score correction removes it. Its variance 8/3+1/2=19/6 recovers the earlier residual constant. We do not assume independence of scores on different vertices, and do not assert fixed-score-class CLT or deterministic tree-path equality.

## Exact low-order shell subtraction
The earlier forest rule gives coefficient n^-k times the product of signed bipartition imbalances of components of a selected forest F of k edges. A tree component of size2 is balanced and disappears. For k=2, a_2=(n−1)/(2n) A, since each wedge's signed imbalance is its coherent path sign. Hence 2a_2−A=−A/n, of L² size O(n^-3/2).

For k=3 only a three-leaf star has nonzero signed imbalance. If the star center is i and outward signed edge product M=S_ij S_ik S_il, its four source orientations have signs M,−M,−M,−M. Thus δ=−2M. On each vertex the identity
```
s_i³=(3n−5)s_i + 6 ∑_(j<k<l distinct from i) S_ij S_ik S_il
```
holds as a literal polynomial in the edge signs. Sum over i, where ∑ s_i=0. Thus a_3=−2∑ M/n³=−E3/(3n³), exact at all orders, with Var(a_3)=4n binom(n−1,3)/n⁶.

At degree four only disjoint pairs of wedges have six support vertices, hence contribute at n^-2 variance. On such a support the coefficients of a_4,h_4,A² in the same signed convention are respectively 1/n⁴, 4/(n)_4, 8/(n)_2². Therefore the coefficient of 2a_4−h_4+A²/4 is 2/n⁴−4/(n)_4+2/(n)_2²=O(n^-5). There are O(n⁶) disjoint supports, so their residual norm is O(n^-2). All other four-edge forest supports have at most five vertices, with coefficients O(n^-4) and total squared norm O(n^-3). Overlapping wedges in A² with four distinct edges also have at most five vertices and the same bound, even if not a forest: any specified four-edge support has bounded decomposition multiplicity. When the two wedges share one edge, their symmetric difference has two edges. If those remaining edges are disjoint, the shared edge joins the endpoints and has at most four choices; if adjacent, there are O(n) choices. The resulting squared masses are O(n⁴ n^-8) and O(n³ n^-6). Equal wedges contribute exactly the constant V. This proves the displayed L² correction in degrees at most four. The forest counting tail in the earlier proof gives O(n^-3) squared norm in degrees ≥5 for a; the even-run h bound gives the same for degrees ≥6. No rare denominator argument is needed here because both observables are divided only by deterministic means.

## Joint normality without an independence shortcut
Consider the signed coherent wedge sum and the signed outward three-star sum, before their normalized coefficients. Their standard deviations are of orders n^(3/2) and n² respectively. In a mixed moment with w wedge factors and s star factors, group factors by sharing a literal undirected edge sign. A contributing connected cluster has at most (2w+3s)/2 distinct edges, since every sign must occur an even number of times. Its union is connected as an ordinary graph (each motif is connected and shared edges join them), hence at most (2w+3s)/2+1 vertices. Its label count is O(n^(w+3s/2+1)), while the normalization is n^(3w/2+2s). For w+s>2 there is at least a factor n^-1/2 loss. Singleton clusters are zero. A two-factor cluster contributes only if edge supports coincide, so it cannot mix a wedge with a star; same-type repeated factors have squared sign +1. Independent pairing counts dominate; configurations with two paired motifs sharing any edge have smaller label count and vanish. The mixed moments are those of independent normals, determining the joint law. In units above, √n A⇒√2 G and E3/n²⇒N(0,6) independently. Insert into the L² correction to obtain the claimed joint distribution (the sign of the independent normal can be absorbed in Z). The fourth moment pairing also ensures n Var(A)→2 and identifies the centered-square coefficient.

## Audit and archive crosswalk
Enumerated all 1,096 labeled boards at n=3,4,5. Count outward rooted trees by iterating one parent for every nonroot vertex from its in-neighbors and retain precisely assignments reaching root (no parent cycles); sum over roots. Apply integer fast Walsh transform, zero coefficients outside degree3, and invert. For each board, if f is the *unnormalized inverse transform* of the raw tree count's degree3 shell and M=2^binom(n,2), check 3 n³ f 2^(n−1)=−E3 M n^(n−1). All 1,096 checks are exact. No numerical fitting of the variance constants.

Three archive lenses: [raw cubic score collision ternary bins](https://github.com/eliottcassidy2000/math/commit/3a4f013c002bdec8046cff2015c669734620ffad) warns cubic information can distinguish chiral classes while staying score-measurable; [cubic companion parity / three matching quotient](https://github.com/eliottcassidy2000/abstract-structures/commit/e021ed48a52b3820153dc8a42cb7b01b125e33d3) distinguishes parity constraints from an actual orthogonal transformation; [fixed-star compensation census](https://github.com/eliottcassidy2000/numerology/commit/bf14cc202d4dc1cd4d8f2f56f4a43e0bc64f7267) keeps physical named stars distinct from information coefficients. The peer's current one-vertex cycle-overlap dyadic bit likewise emphasizes preserving the common site: [smallest two-triangle seam](https://github.com/eliottcassidy2000/math/commit/c3f4c3a32a69de3b8e3f2bb806a4f7dcf8c7e5f5) concerns a different modulo-eight cyclic observer. Here a shared star center is genuinely a cubic score statistic, rather than a new independent variable after all scores are known.
