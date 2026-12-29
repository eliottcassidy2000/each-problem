# S71q transfer 525: Hamilton sections require a hereditary completion, and entropy vanishes per arc

Source: [S71q, From Geometry to Symbol](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5). This session's proposed Hamilton-path sheaf and 27% information fraction are interesting prompts, not theorems as stated.

## 1. Exact hereditary completion and defect tariff

A directed Hamilton path of a tournament need not restrict to a directed Hamilton path on an induced subset. Already in a directed triangle a→b→c→a, removing b from the path abc gives the forbidden order ac. In fact no separated presheaf assigning the actual sets of directed Hamilton paths to all induced subsets can have the pair-cover sheaf condition: the three two-vertex path sets are singletons, but the directed triangle has three Hamilton paths. Any restriction maps to singletons identify all three. One cannot invoke Yoneda to repair this loss.

There is a precise minimal hereditary enlargement. Take all finite marked tournaments T and all total orders of their vertices. Let d_T(π) count the adjacent pairs of π which are directed backwards in T. The minimum number of new vertices needed in an extension tournament T' for π to be the restriction of a directed Hamilton path of T' is exactly d_T(π). Lower bound: each backwards adjacency must contain at least one new site in its corresponding gap; distinct gaps are disjoint. Upper bound: insert one new separator per backwards gap, orient its two required arcs forward, fill all other new arcs arbitrarily. This works for every T, every π, including d=0.

Moreover a single explicit extension with n additional named vertices handles ALL orders simultaneously as paths on induced extensions: for each old vertex a, give separator s_a the orientations a→s_a→b for all old b≠a. The remaining arcs among separators are arbitrary. Every backwards gap a,b is repaired by s_a; distinct left endpoints guarantee no separator is repeated. Use just those separators needed for the chosen order. This is a universal extension host for hereditary restrictions, not a claim all orders can be read from Hamilton paths spanning all 2n sites.

Hence any restriction-closed family of total orders containing all Hamilton paths on every finite tournament must contain every total order, and this family of all linear orders is itself restriction-closed. It is the minimal hereditary hull. It can have a genuine gluing condition on pair and triple marks: comparison relations must agree on overlaps and satisfy transitivity on all triples. Hamilton validity then adds the global boundary read d=0. This explains the information that was missing from the proposed sheaf.

The exact defect enumerator is D_T(z)=Σ_π z^{d_T(π)}. D_T(0)=H(T); D_T(z)=z^(n−1) D_T(1/z) by reversing π. Averaging over all labeled tournaments gives E[D_T(z)]=n!((1+z)/2)^(n−1), because consecutive comparisons use distinct independent edges. Thus the minimum necessary insertion budget under the uniform marked order and uniform board is exactly Bin(n−1,1/2). For a fixed tournament, the distribution is symmetric but generally not binomial. The complete local comparison data is not recovered from this single enumerator.

## 2. The 27% information fraction cannot persist
For a uniform labeled tournament let m=binom(n,2). Since H is an invariant integer between 1 and n!, S(H)≤log2(n!), so S(H)/m→0. Even the unmarked uniform isomorphism class has entropy log2 A000568(n)≥m−log2(n!), hence the same relative-zero conclusion. The finite three-to-five site fractions are small-order effects, not a constant.

The exact mean and oddness sharpen the universal bound. Let Y=(H−1)/2, μ=E[Y]=(n!/2^(n−1)−1)/2. Among nonnegative integer distributions of mean μ, the geometric distribution maximizes entropy (nonnegative relative entropy to that law gives the bound). Consequently S(H)≤(μ+1)log2(μ+1)−μ log2 μ = log2(n!)−n+log2 e+o(1). This is strictly stronger than the support count bound. It is an upper bound, not a claim of a matching entropy asymptotic.

Under Hamilton planting, choosing a permutation uniformly then orienting its consecutive edges and leaving other edges fair, H is INDEPENDENT of the named planted permutation: every path-conditioned distribution is a relabeling, and H is invariant. But the permutation contains actual arc information. If P is the path-size-biased board law, U the uniform board law, then mutual information I(T;π)=n−1−D_KL(P||U) in bits. This follows from conditional entropy m−n+1 and the marginal entropy m−D_KL. A marked witness, its count, and the underlying board are different registers.

Other source corrections: positive complement-invariant functions need not be odd; all functions on the Boolean cube have a multilinear representation over R, not an additive map from the F2 group to Z. In the category of actual tournament arc-preserving injective maps there is no free choice of orientation on a two-element set natural under the transposition. The set of all orientations is instead a fiber of the forgetful map, not a single free tournament. Finite isomorphism class spaces are discrete, and all H fibers are clopen; being invisible to H is not a topological discontinuity.

## Replay
124469 labeled board/order pairs n=1..5, verifying constructed separator paths and exact aggregate defect histogram:
```json
[
  {
    "n": 1,
    "boards": 1,
    "orders": 1,
    "hist": [
      1
    ],
    "entropy": 0,
    "range": 1
  },
  {
    "n": 2,
    "boards": 2,
    "orders": 2,
    "hist": [
      2,
      2
    ],
    "entropy": 0,
    "range": 1
  },
  {
    "n": 3,
    "boards": 8,
    "orders": 6,
    "hist": [
      12,
      24,
      12
    ],
    "entropy": 0.8112781244591328,
    "range": 2
  },
  {
    "n": 4,
    "boards": 64,
    "orders": 24,
    "hist": [
      192,
      576,
      576,
      192
    ],
    "entropy": 1.561278124459133,
    "range": 3
  },
  {
    "n": 5,
    "boards": 1024,
    "orders": 120,
    "hist": [
      7680,
      30720,
      46080,
      30720,
      7680
    ],
    "entropy": 2.6810400666170136,
    "range": 7
  }
]
```

## Archive lenses
* [Marked matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md): a local cut cannot recover a missing adjacency without its mark.
* [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): one defect per failed named gap.
* [Fibonacci/tribonacci physical supports](https://github.com/eliottcassidy2000/each-problem/commit/d75d52cb69e013bc8d93ccbba9be213a02591b66): peer distinguishes path language and forbidden-support language.
* [Cauchy score-shadow entropy](https://github.com/eliottcassidy2000/each-problem/commit/c845a860e9ce0effa25269c66247c273d258023c): sharp evidence that most raw arc information is invisible to coarse observers.

Next: can fewer than n separators host all induced Hamilton order repairs for every original T? At least n−1 are necessary in the worst case (reversed transitive order has n−1 defects). In a directed triangle two separators fail: each separator cut can repair at most one arc on the reversed triangle cycle, so removing that edge from the cycle gives a reverse Hamilton path with two defects but no use for that separator. Thus the gap between n−1 and n is genuinely meaningful. No unrestricted Chan–Pak proof.
