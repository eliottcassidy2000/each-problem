# KP S27b: asymptotically perfect imaginary anti-correlation, and a non-Gaussian residual

Source [kind-pasteur Mar7 S27b](https://github.com/eliottcassidy2000/math/commit/34404b0ebd644ea9ada40decd39066954fa54c3b), reports correlation Corr(H,|W(i/2)|)≈−0.845 at order9. The exact limit is −1 in uniform random labelled tournaments. We quantify its first correction and show what remains when the leading opposite wedges are added.

For n≥3 and uniform independently oriented tournament, put
Y=2^(n−1)H_T(1/2)/n!,
Z=2^(n−1)i^(-(n−1)) H_T(i/2)/n!.
Both Y,Z are real; Y positive, Z signed after removing the fixed phase, E Y=E Z=1. Write the Walsh decomposition Y=1+Σ_(k>=1) Y_(2k) in the independent skew signs X_ij=2A_ij−1. The even-path-forest coefficient theorem implies no odd degrees. Homogeneity in r and the skew entries gives exactly
Z=1+Σ_(k>=1)(−1)^k Y_(2k).
Thus normalized imaginary evaluation changes ONLY the sign of alternating even Walsh grades, not their amplitude. This is an exact orthogonal involution on the distributional observer, not an arc flip or tournament isomorphism.

## Correlation formula and first correction

Write V_(2k)=E Y_(2k)^2. Orthogonality yields Var Y=Var Z=Σ V_(2k), and Cov(Y,Z)=Σ (−1)^k V_(2k).
The wedge count gives V2=2(n−2)/(n(n−1)). At degree4 the only supports are single four-edge paths and two vertex-disjoint wedges. Counting actual named supports gives respective energies 2(n−4)/(n)_4 and 2(n−4)(n−5)/(n)_4, where (n)_4=n(n−1)(n−2)(n−3). Hence V4=2(n−4)²/(n)_4 (out-of-range supports zero), as also follows from the central factorial recursion. In particular V2~2/n, V4~2/n². All higher grades have total O(n^-3) by the exact forest estimate below.
Therefore
Corr(Y,Z)=−1+2 V4/(ΣV)+O(n^-2)=−1+2/n+O(n^-2).
The same expansion holds for Corr(H,|W(i/2)|)=Corr(Y,|Z|), because the absolute value only changes a sign-tail with superpolynomially small L² mass, as shown below. This proves the limiting version of the archive's finite negative correlation.

## Exact variance tail

For degree2k set f=n−2k. Each free forest component has odd vertex size; singleton contributes z, nontrivial odd block contributes 2z^ell in the squared coefficient EGF (half as many undirected path orderings, multiplied by the squared orientation factor4). Thus for k>=1
V_(2k) = f!/n! [z^(2k)] ((1+z²)/(1−z²))^f.
This is a direct sum over actual Walsh supports, not an estimate. For 2k<=n/2, bound f!/n!<=(2/n)^(2k); the coefficient is <=binom(2f+k−1,k)<=(2n)^k/k! by coefficientwise majorization of the ratio by (1−z²)^(-2). Thus V_(2k)<=(8/n)^k/k!. For 2k>n/2, evaluate the positive coefficient bound at z=1/2: it is <=2^(2k)(5/3)^f, whereas f!/n! <=(n/2)^(-floor(n/2)). Summation gives a superpolynomially small tail. Hence for every fixed K, Σ_(k>=K) V_(2k)=O_K(n^-K).

For absolute-value loss, write Z=1+L+R with L the sum of grades k<K and R the higher tail. Standard Rademacher hypercontractivity for a polynomial of fixed Fourier degree d gives ||L||_(2p)<=(2p−1)^(d/2)||L||_2, for fixed p>=1. Here d≤2K−2 and ||L||_2=O(n^-1/2), so E|L|^(2p)=O_(p,K)(n^-p), while E R²=O_K(n^-K). On Z<0 with |L|<=1/2, -Z<=|R|; otherwise -Z<=|L|+|R|. It follows that E(|Z|−Z)²=O(n^-p+n^-K) for any fixed p,K (choose each arbitrarily large). Thus using |Z| in the covariance/variance changes the first correction by o(n^-2). This argument relies on bounded Fourier degree, not a normal tail approximation at the extreme endpoint.

## Second-scale residual is centered chi-square, not another independent Gaussian

The leading grade Y2 equals a_n sum over all named two-edge wedges of their signed edge products, a_n=2/[n(n−1)]. Its CLT gives sqrt(n)Y2⇒G~N(0,2), by the paired-wedge moment argument from S5/S54. The second grade Y4 is asymptotically one-half the centered square of Y2 on the finer n-scale:
n[Y4−(Y2²−V2)/2]→0 in L².
Proof: in Y2², identical wedges give precisely V2. Pairs of vertex-disjoint wedges give a² times2, so the half-square coefficient is a²=4/(n)_2². The exact Y4 coefficient for such supports is4/(n)_4; their relative difference O(1/n) times L² norm O(1/n) vanishes after multiplying n. Single four-edge paths in Y4 have energy O(n^-3), also negligible.
The remaining distinct wedge pairs overlap vertices. If they share no edge, they use <=5 vertices and produce four distinct skew variables; O(n^5) supports with bounded multiplicity contribute L² squared O(n^5 a_n^4)=O(n^-3). If they share an edge, the product has two remaining skew variables. If those two edges are disjoint there are at most four possible shared connectors; if incident there are O(n) possible shared connectors. There are O(n^4) disjoint supports and O(n^3) incident supports; squared-coefficient totals are respectively O(n^-4) and O(n^-3). This covers every remaining case. Hence the estimate holds.
Finally Y+Z−2=2Y4+2Σ_(k>=4 even)Y_(2k), and the latter tail is O_L²(n^-2). Therefore jointly
sqrt(n)(Y−1,Z−1) ⇒ (G,−G),
n(Y+Z−2) ⇒ G²−2.
Equivalently the residual after cancellation is 2(chi-square_1−1), not normal. The same limit survives use of |Z|, by the sign-tail estimate. This is an unmarked complement to the named non-Gaussian anchor contrasts of rotation313, and it resolves the precise second-scale information lost by the two anti-correlated first readings.

Roots KP S27b imaginary correlation, S319 defect transform, S299 path-forest Walsh norm, S313 marked contrast. Peer [first two Walsh energies and Hamilton CLT](https://github.com/eliottcassidy2000/each-problem/commit/6d992f63a3c8633ed50912dc0ab47bb1cc2279a3) and [third-order variance correction](https://github.com/eliottcassidy2000/each-problem/blob/aa84c5f312499a45e5c88a27c7e2c061b6e9d6cb/research-index/math-transfer-0128-0130-named-hamilton-third-order-variance.md) provide complementary named and full-cube controls. This is a uniform random-tournament law, not a maximizer characterization nor a pointwise Hamilton-coverage theorem.
