# Pair-simple long-gap matchings from the compression independence bound

Use the [long-gap quotient hypergraph](https://github.com/eliottcassidy2000/each-problem/commit/17f187516f3186007f4cfd058d8bb3228f5f5acf) on a literal AP-free carrier A⊂[0,N), s=|A|. Its edges are x<y<z for which the quotient coordinates floor(x/q) form an AP of step at least J. The independence bound is b₀=r₃(q)J r₃(ceil(N/(qJ))). The earlier [robust round theorem](https://github.com/eliottcassidy2000/each-problem/commit/e1d2efae162677d27400385e481c155e5ac8794f) forbids repetition of triples, but does not forbid reuse of their paired endpoints.

Given any graph F of forbidden physical pairs, choose any maximal matching of hyperedges containing no F pair. Let B be the unmatched sites, b=|B|. Then
```
b ≤ (1+Δ(F[B])) b₀;
b² ≤ b₀ · (b+2|E(F[B])|).
```
Indeed any F-independent subset of B must be independent in the hypergraph: an eligible edge there would extend the matching. In a uniform random order of B take those sites that precede every one of their F-neighbors. They are independent and have expected size Σ_{x∈B} 1/(1+d_F(x)). Their size is bounded by b₀ for every order. Bound the expectation below by b/(1+Δ) or use Cauchy–Schwarz to obtain the second inequality. The result controls the graph on the unmatched sites, rather than just the global degree cap; for example if only E pairs are forbidden globally then b≤(b₀+sqrt(b₀²+8b₀E))/2.

## Growing family of pair-disjoint rounds

After t prior rounds, forbid every pair that has occurred in a triple in any of those rounds. Each vertex has accumulated at most 2t forbidden partners, since each round is a matching. Thus every next maximal round leaves ≤(2t+1)b₀ sites. On good shells with qJ≤2^(h/2−2) and q→∞, b₀/s≤(1+o(1))r₃(q)/q→0, giving t=o(q/r₃(q)) near-perfect rounds in which **no physical pair is ever used twice**. Each triple retains the physical gap lower bound q(J−1)+1 and nonzero defect ≤2(q−1). Allowing triple reuse is not needed and does not affect this conclusion.

Finite replay swept every AP-free carrier through N=14, 2≤q≤min(N,5), J=1,2,3, with a seeded forbidden-pair bank. Both deterministic inequalities passed in all 56,643 comparisons, including 37,324 with nonempty F. Ordinary coloring gives the first inequality but only the local density calculation gives the second.

The rounds can use different signed defects and do not settle concentration at one named seam. Both signed means and the fixed-length asymptotic remain open in the [dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
