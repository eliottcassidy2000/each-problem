# The three-flip Smith observer asymptotically has quarter rank

Let V be the characteristic-two space of unlabeled tournaments on n vertices, N=A000568(n), d=Σ_e(1+F_e), and q=Σ_(e<f)(1+F_e)(1+F_f), descended with literal flip multiplicities. Then

    rank_V(dq) = N/4 − O(N n^(−1/6+o(1))).

In particular the exact valuation-one Smith entries of the physical flip Laplacian are asymptotically N/4, and the same holds for every even integral shift. The [first even Smith layer](https://github.com/eliottcassidy2000/each-problem/commit/54e4244c19fbb38eae188815f481ec52d0cc502c) identifies this rank with the three-flip observer. The [wreath contraction](https://github.com/eliottcassidy2000/each-problem/commit/e2c74b90d60763cf35124d2376c24948e7ee82b2) gives K=im d=ker d of dimension N/2. Since q²=0, rank(q|K)≤N/4. The claim is the matching asymptotic lower bound.

## 1. A stable ordered score anchor on almost all classes

Choose k=√(log n)+O(1) with k≡2 or 3 mod4, so m=binom(k,2) is odd. Call a tournament good if each gap among its top k+1 sorted outdegrees exceeds 4k+10. Then the ordered top k vertices are a canonical mark, unchanged by arbitrary reorientation of their internal edges and up to two further flips. Indeed internal changes alter a marked score by at most k−1, and the two further flips change each score by at most two.

The fraction of bad unlabeled classes is n^(−1/6+o(1)) or less. First take a uniform labeled tournament and cut the scores at T=(n−1)/2+√(5n log n/12), rounded to an integer. A binomial score exceeds this cutoff with probability n^(−5/6+o(1)) by Stirling and the binomial tail: the point mass at this deviation is n^(−1/2−5/6+o(1)), and a window of √n/log n successive points above the cutoff gives the matching exponential-order lower bound. The expected number of such scores is n^(1/6+o(1)). Two different exceedance indicators have nonpositive covariance: condition on their mutual arc, after which the remaining score sums are independent, and flipping that arc exchanges their two conditional success probabilities. Chebyshev thus bounds the probability of fewer than k+1 exceedances by n^(−1/6+o(1)).

For any pair, condition on its shared arc again. The probability that both scores exceed T and are within 4k+10 is bounded by the product of one upper-tail bound with O(k) times the largest point probability at or above T−O(k). This is n^(−1/2−10/6+o(1)) per pair; a union bound costs n^(−1/6+o(1)) overall. This proves the labeled estimate. For passage to classes the asymmetric classes have the same orbit size n!, and symmetric classes are exponentially negligible by the nonidentity orbit bound in the [signed Burnside index calculation](https://github.com/eliottcassidy2000/each-problem/commit/75c4e3771d80f00fdbe6526dbd426a2a0c8f41b7). More explicitly, a symmetric orbit with automorphism group of size a>1 contributes 1−1/a≥1/2 to the nonidentity normalized fixed-point sum. Thus the labeled estimate transfers with the same error exponent.

## 2. Exact local operators before forgetting the anchor

Let W be the orbit space with an ordered k-vertex mark and π:W→V the forgetful map. W factors as the labeled orientation cube of the m anchor edges times the orbit space of all other edges, since the groups fixing the marked vertices pointwise do not act on anchor edges. On the internal cube identify 1+F_i with multiplication by X_i in F₂[X_1,…,X_m]/(X_i²). Call the internal parts d_1 and q_1, the external parts d_2 and q_2; then d=d_1+d_2 and q=q_1+q_2+d_1d_2.

Put Z_i=X_i+X_m for i<m. As m is odd, d_1 is a separate basis variable alongside these Z_i, and q_1=Σ_(i<j<m) Z_i Z_j. The associated alternating coefficient matrix has all off-diagonal entries one. It is nonsingular because m−1 is even: a kernel vector must be its coordinate sum times the all-ones vector, and therefore zero. An invertible linear change of Z variables accordingly writes q_1 as Σ_(i=1)^r A_i B_i with r=(m−1)/2.

Multiplication by A_i B_i on its two-variable four-dimensional exterior algebra has a paired summand 1→A_iB_i and a two-dimensional homology summand spanned by A_i,B_i. Tensoring these complexes, multiplication by q_1 on the Z algebra has a homology projection of rank 2^r out of 4^r. In particular choose a homotopy h and projection p there with h q_1+q_1 h=1−p. Extend both by identity on the separate d_1 variable and on all external coordinates. The extended maps on W satisfy exactly

    hd+dh=0,      hq+qh=1−p,

since h commutes with every external operator and with d_1, and hence with d_1 d_2. On each marked external fiber the rank proportion of p is 2^(−r).

## 3. Quotient errors cost only their support

Choose a linear section s:V→W by sending a good class to its canonical ordered score anchor and making any basis choice on bad classes. Set H=πhs and P=πps. For a good basis state, s intertwines both d and q, because these operations use flips of at most two edges and preserve its mark. Since π always intertwines them, the errors

    R_d=Hd+dH,     R_q=Hq+qH−(1−P)

vanish on every good basis state. Each therefore has rank at most b, the number of bad classes.

Also rank P≤N·2^(−r)+b. To see this, a marked external fiber meeting the good section has 2^m internal completions. For *all* those completions the ordered top k remains unique and equals its prescribed mark. Therefore their unmarked images are distinct, even across different such external fibers: any isomorphism must preserve the ordered top k and hence the external fiber. There are at most N/2^m such fibers. Each contributes at most 2^m·2^(−r) to rank on the good sources, and the remaining b sources add at most b.

Let ρ be any projection onto K=ker d, and put H_K=ρH restricted to K. For x∈K, dHx=R_dx. Thus the component of H(K) outside K has dimension at most b. The commutator of ρ with q vanishes on K since q preserves K. Compressing the second identity to K now shows that

    rank(1_K − (H_K q|K + q|K H_K)) ≤ rank P + 2b.

Indeed one error is the compressed R_q, and the other is the commutator of ρ with q applied to H(K). Therefore 2 rank(q|K)≥dim K−rank P−2b. As k=√(log n)+O(1), 2^(−r)=n^(−log(2)/4+o(1)), where log denotes the natural logarithm. Since log(2)/4>1/6, the stated estimate follows.

This asymptotically answers the quarter-rank question. It does not assert exact quarter rank at finite n, an all-order formula for individual higher Smith entries, or the same result for a simple rather than weighted flip quotient. Together with the total-index asymptotic, it implies that half of the even factors have valuation one asymptotically, and the remaining even factors have conditional mean valuation tending to seven.

Atlas input: [local edits versus reads](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/local-update-global-read). Here the unstable marked read contributes low rank, not a claim about every board. Three archive lenses: [fault-tolerant query support](https://github.com/eliottcassidy2000/math/commit/9654fd82e2cd7ccfd5dd7f7b355672e414e33a9e) keeps track of which flips can change the read; [Paley Gram rank](https://github.com/eliottcassidy2000/math/commit/5da04749db499a7712b547de8225ed4d217f6945) illustrates replacing a large rank problem by a named smaller basis; [simplex-cuboid doubling](https://github.com/eliottcassidy2000/math/commit/4e696c02fc2433095ae27afd9e245d004376d7f5) retains the internal/external factorization rather than treating those data as independent on an unmarked board.
