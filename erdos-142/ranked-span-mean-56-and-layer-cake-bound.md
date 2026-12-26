# Erdős #142: packing the affine strips and lowering the ranked-span ceiling

This extends [the stationary ranked-gap optimizer](https://github.com/eliottcassidy2000/each-problem/commit/2aedd87140179a7c4cc0a4ab64442da576c4214b). Let L_j be the minimum sum of j nonnegative integer gaps with no two adjacent equal-length blocks of equal sum. Set σ=lim L_j/j and B_j=σj−L_j. The results below concern this packing mechanism, not an equivalent for r₃(n).

## 1. Integrate the strip bound rather than choosing one cutoff

Write R=r₃(N), J={1≤j≤N:B_j≤b}, and m=|J| for b≥0. In the stationary optimizer let X_j be the first j gaps' sum, and set D_j=X_j−σj. Then E D_j=0 and D_j≥−b for j in J. By [Weil's affine-strip lemma](https://github.com/eliottcassidy2000/each-problem/commit/e29eec35b54ec7ab742fdea7b1e64b0236717b46), every half-open interval of width 1/2 contains at most R of the D_j, for every realization. Indeed, three equally spaced indices in a strip would give an integral second difference of absolute value strictly less than 1, contrary to additive-square avoidance.

Fill the strips starting at −b from bottom to top. For m=qR+s, 0≤s<R, this gives the exact capacity bound
```
bm = E sum_(j in J) (D_j+b) ≥ R q(q−1)/4 + qs/2
   ≥ m(m/R−1)/4.
```
So m≤(4b+1)R. This replaces the prior one-cut coefficient 6+4√2 by 4. In particular the jth-smallest B value among the first N satisfies B_(j)≥max(0,j/R−1)/4, and summing (or integrating the increasing lower bound) gives sum_(j≤N) B_j≥(N−R)^2/(8R). These are unconditional given the stationary optimizer from the cited note. They do not give small-deficit scarcity at every named index.

## 2. A mean-56 trial word from a recent preprint

Use the additive-square avoidance conclusion of Chunqing Liu and Chuyu Liu, [An Additive-Square-Free Word on Five Integers of Diameter 124, Theorem 1.1 and Sections 2–3](https://hexagonmath.org/pdf/2612.06613v1). The deduction here is independent arithmetic on their construction; it does not independently certify their avoidance theorem.

The source substitution has length 153 and image digit sum 702+45a for source letter a. Its mean is 702/(153−45)=13/2. On any aligned level-k image of a the centered sum is (a−13/2)45^k. Decompose any interval of m source letters into aligned blocks, taking at most 2·153 blocks per level. This gives uniform discrepancy O(m^β), β=log(45)/log(153). Small blocks at the ends do not accumulate beyond that geometric sum.

In their row chart Q₀(15n+b)=162n+18P(n)+f₀(b,x_n), where P is the source prefix sum and f₀ takes only finitely many values. Thus Q₀ grows at 279/15 per row, with uniform interval error O(m^β) over m rows. Row length is 82+Q₀(i+1)−Q₀(i), so its mean is 503/5. The row weight before shifting the labels down by 1 is 6923: direct arithmetic on the row template finds 82 groups and total weight 6923, with each bracket and its short replacement of equal weight.

The shifted word therefore has mean 34112/503. Reflect its alphabet by u↦124−u, preserving additive-square avoidance because the compared lengths are equal. Its mean becomes 28260/503≈56.182903. Since the rows are uniformly bounded in length and every complete row has weight 6923 before the shift, the uniform O(m^β) control passes from row intervals to arbitrary output intervals, losing only bounded terminal fragments. Consequently
```
L_m ≤ (28260/503)m + O(m^β),     σ ≤ 28260/503.
```
In the separated rank-(n−1) packing inequality r₃((n−1)n+L_(n−1))≤(n−1)r₃(n), the endpoint's displacement from n² is at most (55.182903+o(1))n, using the preprint. It cannot give a multiplicatively widened square window by itself. Neither signed mean nor the fixed-length asymptotic follows.

Archive comparisons: [multiaffine Ferrers corners](https://github.com/eliottcassidy2000/math/commit/5e0c77c88288e6e5ac1979f668bc3ac76dd07e3c) keep the joint cost of one actual admissible corner rather than mixing optima; the [Pell octant chord](https://github.com/eliottcassidy2000/math/commit/d928023fbfe7e53a33c2b85615c899f39cd79278) is another case where summing a boundary ledger retains a term lost by a cutoff; the [rainbow octahedral bank](https://github.com/eliottcassidy2000/math/commit/0db9e0f59e231527c71a8ef7bbf9e135ed3e899e) distinguishes uniform capacity from its attained numerical gap. Here the capacity is valid on each sample, so we can optimize the filled strips before taking expectations.
