# Transfer 5350–5352: the linear entropy correction for equal transitive blocks

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5352-L5354).

- [S26 one-apex audit](https://github.com/eliottcassidy2000/math/commit/2887ba544e10e5f7067cd41a26618ba7ab0cb9ac): incidence direction must be literal. The balanced walk count below is built from the actual directed arcs, not an unoriented adjacency matrix.
- [S27 restricted chart spectrum](https://github.com/eliottcassidy2000/math/commit/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff): finite strong-core clocks can give exact range restrictions without describing all tournaments. The later [audit note](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-3362-from-kind-pasteur-2026-11-13-kind-pasteur-2026-11-13-s27s2.md) corrects the omissions and warns that closure under ordinal sums was not available.
- [S27/S28 exact Q-fiber pairing](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-3362-from-kind-pasteur-2026-11-13-kind-pasteur-2026-11-13-s27s2.md): matching coarse observables need not identify classes. Here all regular templates of one size share the equal-block linear correction, not necessarily their counts or even their polynomial factors.

## Theorem

Fix a regular tournament T on q≥3 labels, with degree d=(q−1)/2. Let H_m count Hamilton paths after replacing each type by a transitive block of m vertices, and put z=log(1+1/d), N=qm. Then

    log H_m = q log(m!) − N log z + O_T(log m)
            = N log N − N[1+log(qz)] + O_T(log N).

This provides the first template-directional linear term on the equal-block ray; the [fixed-template parameter volume result](https://github.com/eliottcassidy2000/each-problem/commit/450f9f40c65ff8cdaba71bb3866342721fdc41a4) controls the whole size simplex through its universal loglog term, which is a different statement.

**Upper bound.** For each directed run word w of length ℓ let k_i be its number of occurrences of type i. Its contribution is the product of k_i! S(m,k_i), because allocation of labels to its named nonempty runs then fixes their transitive order. Using
m! [x^m](e^x−1)^k=k!S(m,k)
and nonnegative coefficients, this contribution is at most (m!)^q z^(−N) d^(−ℓ). There are exactly q d^(ℓ−1) directed words of length ℓ. Only ℓ≤N is possible, so H_m≤(qN/d)(m!)^q z^(−N).

**Balanced words for the lower bound.** A regular tournament is strong: a source SCC with a nonempty exterior would give the source side a strictly greater average score than the remaining side. For k divisible by d, prescribe k/d copies of each oriented arc and traverse an Euler tour. From a chosen root, fix a directed in-arborescence; at each nonroot vertex reserve one final outgoing letter pointing to its parent. The remaining outgoing letters can be independently arranged in multiset orders. Following the lists cannot stop away from the root by balance; if it stops at the root with an unused arc, a vertex having unused outgoing letters has its last-exit arc unused, and balance of the unused graph propagates an unused outgoing letter toward the root along the tree, contradiction. Thus all these arrangements give distinct tours. Dropping the final duplicate root yields a literal word with k visits per type. Their number is at least

    d^(−q+1) [k! / ((k/d)!)^d]^q = d^(qk) k^(−O_T(1)).

**Nonempty allocation.** Let Y be the positive Poisson variable with P(Y=j)=z^j/[j!(e^z−1)]. Its mean μ=ze^z/(e^z−1)>1. Pick k a multiple of d nearest to m/μ, so m−kμ=O_T(1). The coefficient identity gives

    k! S(m,k)=m! z^(−m)d^(−k) P(Y_1+…+Y_k=m).

The last probability is Θ_T(k^−1/2). For completeness, its Fourier integral has an aperiodic characteristic function, bounded in modulus away from one off any neighborhood of zero since every positive integer has positive probability. Near zero its centered logarithm is −Var(Y)t²/2+O(t³). After t=u/√k the integral converges to a positive Gaussian integral by the quadratic modulus bound. A bounded offset m−kμ does not change the limit. Thus the d factors cancel the balanced word count and yield the lower bound (m!)^q z^(−N) m^(−O_T(1)). Taking logarithms gives the theorem.

For C3 this gives the explicit linear loss coefficient 1+log(3 log 2) after N log N. This does not identify the full coefficient off the equal ray, does not recover the polynomial prefactor, and says nothing about absolute Chan–Pak target coverage. The word construction uses no endpoint constraints, unlike the recent fixed-endpoint obstructions.
