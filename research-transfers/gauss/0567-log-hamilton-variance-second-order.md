# Transfer 567 — logarithmic Hamilton variance also vanishes, with exact second-order terms

Source [S107b](https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302) suggests logarithmic variance grows even though relative variance decays. For the uniform labelled random tournament this is false. Put h=EH=n!/2^(n−1), X=H/h, Z=X−1. Then
**E log X=−1/n−5/(3n²)+O(n^−5/2),**
**Var(log H)=Var(log X)=2/n+6/n²+O(n^−5/2).**
The logarithm is natural. These statements concern random tournaments rather than extremizers, and distinguish concentration from a large maximum.

## Fourth moment and rare-board guard
The [exact energy formula](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives E Z²=2/n+O(n^−3); the absence of an n^−2 term also follows from the peer's second signed-overlap correction. The [skew transfer](https://github.com/eliottcassidy2000/each-problem/commit/e864ac8bc42ad91ea2938cfc5c43c4a2df831ae7) gives E Z³=4/n²+O(n^−5/2).

We independently bound the fourth moment. Write P=Z₂ as a sum of signed quadratic arc-variable products of magnitude 2/(n)_2. Their support graph is the line graph of K_n; it has O(n³) edges, maximum degree 2(n−2), and adjacency matrix B_abs. Its number of closed four-walks is tr B_abs⁴≤||B_abs||² tr B_abs²=O(n⁵). In the fourth expansion, a product can have nonzero mean only when every arc variable has even multiplicity. The doubled-edge pairings give 3(EP²)², except for their O(n³) repeated-four-times overcount. The only other pattern is a 4-cycle of four distinct quadratic supports, bounded by the walk count. Since each product coefficient is O(n^−8), this gives EP⁴=3(EP²)²+O(n^−3)=12/n²+O(n^−3).
For every fixed p≥2, Bonami–Beckner hypercontractivity and the uniform level energy E_{2k}≤(4/n)^k/k! imply
||Z_{2k}||_p ≤ (p−1)^k sqrt(E_{2k}),
||Z||_p=O_p(n^−1/2), ||Z−P||_p=O_p(n^−1).
Hölder then gives E Z⁴=12/n²+O(n^−5/2).

It is essential to guard the logarithm near zero. Rédei implies H≥1 and trivially H≤n!, so |log X|≤O(n log n). By the p=12 moment bound, P(|Z|>1/2)=O(n^−6). The contribution of that bad event to the log or its square is O(n^−4 log²n), smaller than n^−5/2. Its contribution to any Taylor moment of degree ≤4 is also O(n^−6), by |Z|^r≤2^(12−r)|Z|^12 on the bad event. Hence the usual Taylor series valid on |Z|≤1/2 may safely be integrated through order four, with error bounded by E|Z|⁵=O(n^−5/2). Merely invoking convergence of Z in probability would not justify this step.

## Coefficients
E log X = −EZ²/2+EZ³/3−EZ⁴/4+O(n^−5/2), using EZ=0. Substitute the moment coefficients: −1/n+(4/3−3)/n² gives the first formula. Similarly (log(1+Z))² = Z²−Z³+(11/12)Z⁴+O(|Z|⁵); its expectation is 2/n+(−4+11)/n²+O(n^−5/2). Subtract (E log X)²=1/n²+O(n^−3) to obtain 2/n+6/n². Thus the log and relative variances have the same leading scale but distinct second-order coefficients (6 versus 0); even though rare high-count boards can be significant in extremal problems, they do not sustain the archived claim for the random ensemble.

## Connections
[Ray transport margin census](https://github.com/eliottcassidy2000/math/commit/27f7cd0fb92446121999b43221f10744b87ee058) motivates an explicit exceptional-event guard; [structured versus sparse resonance dichotomy](https://github.com/eliottcassidy2000/math/commit/848941c3badb9e76a535b4a44037541e8404f447) parallels separating paired contributions from four-cycles; [reflection as torus monodromy](https://github.com/eliottcassidy2000/math/commit/8075b0c4cd77e79378c79c9a34d21743dc392c1b) preserves the local coordinate before applying a nonlinear change. Euler's second signed-overlap correction independently establishes the exact cancellation of the n^−2 term in the unlogged variance; the log change reintroduces a nonzero term through the cubic and quartic moments. No deterministic maximum or fixed-score class theorem follows.
