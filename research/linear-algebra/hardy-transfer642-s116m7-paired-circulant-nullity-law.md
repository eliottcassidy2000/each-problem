# Transfer 642: exact joint nullity law for scalar shifts of a circulant

Pinned S116m7 source [session start](https://github.com/eliottcassidy2000/math/commit/1baf8ab20b2e546404908e74bd056f3eea397f2f) records only metadata (no mathematical theorem in its diff). Its recorded start commit [3f169c51](https://github.com/eliottcassidy2000/math/commit/3f169c51e9ab00def2ed5bbb060ff131e976b86b) contains an adjacent circulant/Walsh discussion. We develop only the underlying abstract finite-field linear algebra on uniform toy matrices, not the security-related extrapolations in that note. In particular, a blanket decomposition into p independent eigenspaces at characteristic p is false when the cyclic dimension has repeated-root primary blocks.

Let q be a prime power and let f be uniform among polynomials of degree <m in F_q[x]. Write

    x^m−1=Π_i h_i^e_i,  d_i=deg h_i

with distinct monic irreducible h_i. The m-by-m circulant C_f is multiplication by f in F_q[x]/(x^m−1), up to orientation convention. For a finite set A of distinct scalar shifts a∈F_q, write D_a=nullity(C_f+aI).

**Theorem.** The joint distribution of all D_a is the coefficient law of

    Π_i [ 1−|A|q^(−d_i)
         + Σ_(a∈A) {Σ_(k=1..e_i−1) (q^(−d_i k)−q^(−d_i(k+1))) z_a^(d_i k)
                    + q^(−d_i e_i) z_a^(d_i e_i)} ].

Proof: CRT makes the primary components independent and uniform. At one primary component h^e the truncated valuation of f+a contributes d min(e,v_h(f+a)), by the multiplication kernel. If a≠b, no h can divide both f+a and f+b (their difference is the nonzero field scalar a−b). Thus at most one named scalar shift has nonzero nullity on that primary component. For each a, probability valuation ≥k is q^(−dk) for 1≤k≤e, giving the displayed exact polynomial including the disjoint zero mass. No semisimplicity or splitting-field basis is assumed.

This yields a strict negative covariance between any two distinct scalar-shift nullities:

    μ_i=d_i Σ_(k=1..e_i) q^(−d_i k),
    E D_a=Σ_i μ_i,
    Cov(D_a,D_b)=−Σ_i μ_i².

Indeed their product at a single component is identically zero, and different primaries are independent. In particular, at m=p^r in characteristic p there is just one primary factor x−1 with e=m; exactly one shift in the FULL F_q bank has positive nullity, and the marked height of that shift is the truncated geometric law. For arbitrary m the probability all shifts are invertible is Π_i (1−|A|q^(−d_i)), which can be zero: for example over F2, taking A={0,1}, the linear primary x−1 alone prevents simultaneous invertibility. The distinct-factor probabilities do not justify independent shifts.

Exact replay: all circulant first rows over F2 for m≤8, F3 for m≤7, F5 for m≤5 (20 dimension-field pairs, 7,694 boards), compute ranks for C and C+I by modular Gaussian elimination and compare all joint-nullity histogram bins to the primary-polynomial formula; every bin matched. This replay is only for small prime fields; proof works for all q.

Three archive mechanisms: the [source primary metadata](https://github.com/eliottcassidy2000/math/commit/3f169c51e9ab00def2ed5bbb060ff131e976b86b), [circulant torsion shift decomposition](https://github.com/eliottcassidy2000/math/commit/472a3d41570bc6079c1cd7b13bc35f96602eec11), and [row/column proof rank](https://github.com/eliottcassidy2000/math/commit/252a61208178cffc28037e90fd169f245d210cf5). Weil's [0/1 marked ports](https://github.com/eliottcassidy2000/each-problem/commit/cd9b176311bcfe8b4d1445e6e7e8f92d52) motivate pricing both exceptional scalars jointly rather than as independent data. This is an elementary algebraic distribution law for uniform circulants, not tournament skew-constrained ensembles or a security claim. Next mathematical test: determine the law in the much smaller subspace with f(x)=f(x^{-1}) and compare which primary registers remain independent.
