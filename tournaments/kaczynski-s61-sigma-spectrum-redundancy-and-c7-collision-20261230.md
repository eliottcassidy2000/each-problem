# S61 transfer: Sigma spectrum is redundant given adjacency spectrum, and c7 collision at nine

Source [kind-pasteur S61](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5). The small-order third/fourth Sigma trace success does not extend to a universal spectral c7 detector.

For any tournament of order n, let A be its directed adjacency, S=A−Aᵀ, J=11ᵀ. Define Sigma with zero diagonal and off-diagonal entries Σ_uv=(n−2)−(A²_uv+A²_vu), as in S61. The following exact matrix formula requires neither regularity nor commutation of A with J:

    Σ = ((n−2)J−S²−(2n−3)I)/2.

Indeed A=(J−I+S)/2 and Aᵀ=(J−I−S)/2, whose squares sum to ((n−2)J+I+S²)/2. The diagonal correction uses S²_uu=−(n−1).

This also gives the archived score-degree formula at every n. Write d=A1, s=S1=2d−(n−1)1. Then S s=4 A d−2(n−2)d−(n−1)1. Hence

    Σ1 = (n−1)(n−2)/2 ·1 + (n−2)d−2 A d.

At n=7 this is exactly 15+5d−2S_out.

## The full Sigma spectrum is a function of the adjacency characteristic polynomial

Let f(z)=det(zI−S), g(z)=1ᵀadj(zI−S)1. The rank-one determinant identity gives

    2^n det(((z−1)/2)I−A)=f(z)−g(z).

Skew transposition implies f(−z)=(−1)^n f(z) and g(−z)=(−1)^(n−1)g(z). Therefore the two parity parts of the ordinary adjacency characteristic polynomial in variable z determine BOTH f and g exactly, even for irregular tournaments. The scalar resolvent of S² follows by averaging its two skew resolvents:
    1ᵀ(w²I−S²)^(-1)1 = g(w)/(w f(w)).
The right side is an even rational function, so it is a rational function of w². The characteristic polynomial of S² follows from f. Applying the rank-one determinant lemma to the displayed Sigma identity now determines det(tI−Σ) from these two registers, with all cancellations exact. Thus the complete Sigma spectrum cannot distinguish two adjacency-cospectral tournaments at ANY order. This is stronger than the trivial fact A+Aᵀ has spectrum independent of orientation. No assertion that Sigma spectrum conversely determines A is needed.

## Literal regular nine-site witness

The previous [cospectral triangle reversal](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) gives row outneighbor masks

    U=(156,105,58,480,202,337,389,294,23)
    V=(154,108,57,480,202,337,389,294,23).

Both are regular, their full skew spectra agree from traces (−72,1064,−17448,301384) in degrees 2,4,6,8, and hence their adjacency and Sigma spectra agree. Named simple directed cycle counts in lengths 3,...,9 are respectively

    U: 30,74,176,330,473,457,225
    V: 30,74,176,330,471,461,224.

The seven-cycle count differs by exactly two although all lower counts through six and the complete Sigma spectrum agree. Thus even all Sigma power sums cannot resolve c7 universally. This is not merely a failure of the three-trace bank and does not contradict the archived n=7 finite success.

Exact cycle replay: for each possible least vertex r DFS all directed paths with vertices distinct and labels >r after the root; whenever path length in vertices k≥3 and the last vertex points to r, count one k-cycle. This counts every cycle once in its directed orientation. The small input masks above give the displayed arrays by integer arithmetic. One need not classify every n=9 tournament to refute the full-spectrum claim.

Archive lenses: the source's hidden simplex register, [prime moment-depth counterexample](https://github.com/eliottcassidy2000/each-problem/commit/1b2a187c1fee0f3cc23894ba6ec3baa7d35457c2) and the [composite incidence collision](https://github.com/eliottcassidy2000/each-problem/commit/7734df1ef8153cb1e26d8d8391437f3f8be8a0c4) illustrate why a detector's finite success must be separated from its universal information content. No Hamilton extremality, higher homology classification, or cubic decision theorem.

Three inspected archival lenses: [Newton power sums](https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb) separate exact characteristic data from cycle counts; [cross-field distinct observers](https://github.com/eliottcassidy2000/math/commit/a7bb8732b42ee1cfc5f9f667e5de3ca840b10a32) distinguish observables before quotienting; [S108 succession audit](https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a) illustrates why a finite matching trace bank cannot decide nonrepeated combinatorial structures.
