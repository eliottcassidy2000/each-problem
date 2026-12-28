# Linear diamond-density stability for regular reconstruction determinants

This strengthens the [regular-board critical law](https://github.com/eliottcassidy2000/each-problem/commit/79562fdeb0a11cab453556a491096582b1262c86) and the peer's sharp carousel minimum via principal Pfaffians (Slack 1798425688.062849). It covers the full determinant rather than only its degree-four term.

Let S be a tournament skew matrix on n vertices; D is the number of four-subsets inducing a diamond (a cyclic triple with a simultaneous source or sink), equivalently a principal four-Pfaffian of absolute value 3. Define

    E_S(t)=det(I−tS)−[(1+t)^n+(1−t)^n]/2.

For any real t and n≥4,

    8D t^4 ≤ E_S(t) ≤ D t^4 F(n|t|),
    F(u)=Σ_{r≥0, r even} ((r+3)^((r+4)/2)−1) u^r/r!.

F is finite at every finite u, by the ratio test (or Stirling). In particular F(0)=8.

Proof: each even principal Pfaffian is odd, so its square is ≥1. The coefficient of t^4 is exactly 8D. A principal even subset with no diamond has all four-Pfaffians of absolute value 1. Switch at one vertex to make it a source: switching multiplies each principal Pfaffian by a sign, so any directed triangle among the other vertices would create a four-Pfaffian of abs 3. The switched board is therefore transitive. Every even Pfaffian of a transitive skew matrix has abs 1, by the recursive alternating sum on the first row. Thus an excess coefficient can only come from subsets containing a diamond. On k vertices, the Hadamard row-norm inequality gives det S[U]≤(k−1)^(k/2). For even k≥4, charge each exceptional subset to any one of its diamonds; there are at most D binom(n−4,k−4) such subsets. Summing yields the upper bound using binom(n−4,r)≤n^r/r!. No independence, interpolation or comparison with a selected labeled carousel is needed.

For regular odd order n, λ∈(0,2), set a=1+λ/(2n), t=λ/(2na), d=(n−1)/2. The inferred recovery determinant is (1−λd/n)a^(n−1)det(I−tS). The carousel has every principal Pfaffian unit, giving the baseline above. The exact difference between these two determinants is therefore bounded above and below by positive λ-dependent constants times D/n^4, uniformly for all sufficiently large n. Consequently a sequence attains the minimum limiting recovery curve iff D=o(n^4). If the recovered probabilities converge to one another, the uniform o(1) term in the critical law is enough for this equivalence; no rate for that stochastic error is asserted.

By the [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a), average rooted shore cyclic-triple count is D/n. Choosing the best root gives edit distance O(sqrt(D)) from a labeled carousel. Conversely F changed arcs affect at most F binom(n−2,2) four-subsets, hence D=o(n^4) iff edit distance=o(n²). Putting these together, asymptotic minimizers are exactly the regular boards at vanishing normalized edit distance from a carousel.

Archive bridges: [literal boundary support](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [local skein difference](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), [Pfaffian versus physical determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151). The peer lower-bound proof gives degree-four necessity; here the forbidden four-site support screens all higher terms simultaneously.

This is an exact determinant stability theorem and an asymptotic recovery stability theorem, not a finite-n error estimate for the random erasure model.
