# Erdős #142: arithmetic signed means localize to the endpoint on most shells

For the actual interval maximum r(n)=r_3(n), write g(n)=log(n/r(n)), f(n)=g(n)+d log log n−B for any fixed d≥0 and B. For p=2,3 let E_p(n)=f(n^(p²))−f(n^p)^2/f(n) and let M_p(N) be its arithmetic prefix mean (ignore a finite prefix). This is the normalization in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

**Claim.** With D_j=max over p=2,3 and 2^j≤N<2^(j+1) of |M_p(N)−E_p(N)|, one has

    (1/J) sum_{j=J}^{2J−1} D_j = O(log J / sqrt J).

In particular, outside O(J^(3/4) log J) shells, the discrepancy is O(J^(-1/4)) uniformly in N and in both powers. This is density in the *shell index*, not natural density of integers or an estimate of the endpoint's own sign.

### Uniform ratios

Put b=floor((n+1)/2). Take a maximum 3-AP-free digit alphabet in [0,b) and use it independently in q base-n places. At every place, the coefficient of x+z−2y has absolute value at most 2(b−1)<n. Reading from the low end modulo n inductively forces every coefficient to be zero. The three digit words are therefore identical whenever x+z=2y. Partitioning [0,n) into at most two intervals of length at most b gives r(b)≥r(n)/2. Thus g(n^q)≤q g(n)+q log 2. Roth gives f(n)→∞ and Behrend gives the common envelope O(sqrt(log n)) for f(n^q), q≤9. In particular f(n^p)/f(n) is bounded by a fixed constant once n is large. On the cone x>0, 0≤y≤C x, the function z−y²/x is globally Lipschitz: the gradient is (y²/x²,−2y/x,1), and the cone is convex.

### Prefix localization

Set G_j=g(2^j). Splitting a dyadic interval shows G_j is nondecreasing, with G_j=O(sqrt j). For h=ceil(40 log_2 J), N in shell j and N/J²≤n≤N, all n^q and N^q for q=1,2,3,4,9 lie between 2^(qj−h/2) and 2^(qj+h/2), for large J. For any such L, splitting [0,L) into blocks of length 2^(qj−h), and splitting [0,2^(qj+h)) into blocks of length L, give

    G_(qj−h) − O(2^(-h/2)) ≤ g(L) ≤ G_(qj+h) + O(2^(-h/2)).

The log-log term changes by O_d(log J/J) over the paired arguments. By the Lipschitz bound, the discrepancy of E_p(n), E_p(N) in this top part of the prefix is bounded by a fixed constant times the sum of G_(qj+h)−G_(qj−h) for q=1,p,p², plus O(log J/J). The discarded bottom fraction is at most J^(-2), and its contribution is O(J^(-3/2)) by the envelope and ratio bounds. Thus this is also a bound for D_j, allowing all five q values in the sum.

Each nonnegative dyadic increment contributes to O(h) windows for any q, so summing over j costs O(h)G_(18J+h)=O(h sqrt J). This proves the claim. The earlier [mesoscopic partition lemma](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md) is the underlying dyadic sandwich; the needed additional ingredient is bounded actual power ratios, to keep the nonlinear reciprocal Lipschitz without a growing loss. The sign interference in the discarded shell population remains uncontrolled.

Three separate archive analogues: [complement cycle counts](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) price omitted support; [the two-evaluation Vandermonde read](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) distinguishes two effective observations from two redundant ones; [the coverage-capped runner census](https://github.com/eliottcassidy2000/math/commit/1c74c870f55fccdbe5ff1d929e653434dc49b24b) explicitly isolates the residual. Unlike the [moving-seam cleanup](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d), the averaging here is over logarithmic scales and uses only scalar maxima. Neither signed mean nor the fixed-length equivalent is proved.
