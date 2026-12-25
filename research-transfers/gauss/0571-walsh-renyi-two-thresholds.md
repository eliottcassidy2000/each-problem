# Transfer 571 — exact Fibonacci Rényi clock and two distinct entropy thresholds

Source [S107f](https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5) formally proposes the erroneous all-degree energy formula but correctly notes concentration at degree two. That concentration alone does not determine spectral entropy. We use the corrected bank.

Let p_S be the fraction of the total nonconstant Fourier energy carried by a *named* support S of the uniform tournament Hamilton count. Write V=Var H/(EH)²=2/n+O(n^−3), m=binom(n,2). For a union of c even paths of total length 2k, p_S=4^c/[(n)_{2k}² V], and its number of possible labelled supports is (n)_{2k+c} binom(k−1,c−1)/(2^c c!). Thus the exact Rényi power sum M_α=Σ_S p_S^α for α>0 is
V^−α Σ_{k≥1} (n)_{2k}^{1−2α} Σ_{c≥1} binom(n−2k,c)binom(k−1,c−1)2^{(2α−1)c}.
The entropy is H_α=log M_α/(1−α) for α≠1, with usual Shannon limit at α=1. Use natural logarithms.

## Exact Fibonacci identity at α=1/2
At α=1/2 all powers of falling factorials and two-sign weights cancel. By Vandermonde, the inner sum becomes binom(n−k−1,k). Summing k≥1 gives Fibonacci F_n−1 (F₀=0,F₁=1), since the standard binomial tiling identity Σ_{k≥0}binom(n−1−k,k)=F_n. Therefore
M_(1/2)=(F_n−1)/sqrt(V),
H_(1/2)=2n log φ+log n−log 10+o(1), φ=(1+sqrt(5))/2.
This is a literal Fibonacci–Hamilton spectral bridge, not a numerical echo between isolated sequence terms.

## A second threshold at α=3/4 and the intervening regime
The full asymptotic regimes are:
- 0<α<1/2: H_α∼[(1−2α)/(1−α)] n log n;
- α=1/2: exact formula above;
- 1/2<α<3/4: H_α∼2^(2α−1) n^(3−4α)/(1−α);
- α=3/4: H_α=3 log n−3 log2+4 log(exp(sqrt(2))−1)+o(1);
- α>3/4, including Shannon α=1: H_α=3 log n−log2+o(1).
Thus the near-total degree-two energy does not suppress all positive Rényi orders. Both phase changes retain the literal support names.

### Proof of the asymptotics
For α<1/2 the expression in the inner sum and the number of k terms are bounded by exp(O_α(n)), because both binomials are bounded by powers of two and k,c≤n. Also (n)_{2k}≤n^n. For a matching lower exponential-in-n-log-n bound take k=floor((n−1)/2) and c=1 (so (n)_{2k}=n!/(1! or 2!)), giving log M_α=(1−2α)n log n+O_α(n).

For α>1/2 let β=3−4α and a=2^(2α−1)n^β, and omit the factor V^−α for now. For each k let B_k be the corresponding summand. The all-wedge summand c=k has leading scale b_k=a^k/k!. For k=o(n) with 3k≤n,
b_k exp(−C_α k²/n)≤B_k≤b_k exp(C_α k²/n).
Indeed (n)_{2k}/n^(2k) and (n−2k)_k/n^k lie between exp(−C k²/n) and 1 when k≤n/4. For deficit j=k−c, bounding the falling factorial by n^c and binom(k−1,j)≤k^j/j! gives relative upper bound (C_α k²/n)^j/j! against b_k, apart from the common factorial prefactor error. Sum over j. A global weaker bound B_k≤b_k exp(C'_α k) holds for all k≤(n−1)/2 by (n)_{2k}≥(n/e)^(2k) (geometric mean of the largest 2k factors is at least that of all n factors), and the same deficit estimate exp(C k²/n)≤exp(Ck/2). Constants depend only on α.

For 0<β<1, a→∞ but a=o(n). The terms up to La for any fixed L large lie between the exponential-series terms with exp(±o(a)) error, hence log Σ B_k≤a+o(a) in that region. The single term k=round(a) gives the matching lower bound by Stirling. For k>La use the global bound b_k exp(C'k); choosing L sufficiently large makes its tail exponentially small in a (the term ratio is <1/2 and the first term decays exponentially). Thus log Σ B_k∼a, and log V^−α=O(log n) is negligible.

For β=0, the global bound is summable in k independent of n, so dominated convergence gives Σ B_k→Σ_{k≥1}(sqrt(2))^k/k!=exp(sqrt(2))−1. Since V^−3/4∼(n/2)^3/4, the entropy at the threshold follows.

For β<0 the global bound gives the k≥2 tail O(a²), whereas k=1 is asymptotic to a. The resulting M_α is asymptotic to W^(1−α), W=n binom(n−1,2) being the number of wedges: the total mass at level two tends to 1, uniformly spread across W names. This yields the claimed entropy for α>3/4, α≠1. At α=1 the upper bound on −log p_S is O(k log n+log n), and the total higher-shell energy-weighted expectation of k is O(1/n) by the factorial energy bound divided by V. Thus their Shannon contribution is O(log n/n); the wedge contribution is log W+o(1).

## Connections
[Partition bridge](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a) gives the exact binomial transform; [fast crystallizer](https://github.com/eliottcassidy2000/math/commit/45e81f1ea1cfd74f0bc3c9fa96d0f58baaab09a2) cautions that concentrating one norm need not suppress the whole tail; [checkerboard compression](https://github.com/eliottcassidy2000/math/commit/d54c9768a196760d81e849bf96835461fb5f32b7) motivates checking several entropy orders. Unlike the peer's [interval spectral half-order threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), this is over named Fourier supports of the Hamilton count on all labelled boards, with a second threshold at 3/4 arising from the physical wedge size. No deterministic Hamilton maximum, fixed-board entropy or Chan–Pak conclusion is asserted.
