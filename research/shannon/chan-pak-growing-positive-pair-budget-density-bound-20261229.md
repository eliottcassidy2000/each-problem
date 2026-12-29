# Growing pair-budget obstruction for dense Hamilton height coverage
2026-12-29 — consequence strengthening the [all-fixed-positive-pair core theorem](https://github.com/eliottcassidy2000/each-problem/commit/e9067f724fa60e2fbcc06a350c691f019dca60fa).

For X≥2, K≥1, let N(X,K) count distinct positive heights I(T,b)≤X for which some tournament has 1≤α₂≤K (fixed b≥2). Then uniformly
```
log₂(N(X,K)+1) ≤ 18√2 K^(3/2)+O(K+√K log(2+log₂ X)+log(K+1)).
```
This improves the immediate enumeration of all 6K-vertex core tournaments, whose raw exponent would be quadratic in K.

Proof: every core U has ≤6K vertices and at most c−1≤√(2K) varying transitive interval sizes. Moreover take a maximum packing of disjoint directed triangles inside U, with t triangles. Since each two of them give a distinct α₂ pair, binom(t,2)≤K, so t≤1+√(2K). Their union F, size f=3t, hits every other directed triangle by maximality, hence U−F is transitive. Encode the unlabeled core by labelling F arbitrarily and ordering the remaining N−f vertices in their unique transitive order. No automorphism or labelling counts are needed for the upper bound: specifying cross arcs and internal F arcs specifies the whole board. There are at most
```
2^[f(N−f)+binom(f,2)] ≤ 2^[f N] ≤ 2^[18 K(1+√(2K))]
```
codes for given N,f, with only O(K²) options for (N,f). Orientation-change order of the c canonical clusters contributes at most c!; simultaneous changes can be modeled by zero intervals. Any active interval size for a height≤X lies in [0,1+log₂X], and inactive intervals can be removed without affecting height. Therefore multiply by at most c!(2+log₂X)^(c−1). Taking logs, absorbing c! into O(K), and allowing the empty code proves the inequality. The proof does not need a uniform algorithm to enumerate all valid cores.

In particular for any fixed δ<(18√2)^(-2/3), setting K=floor(δ(log₂ X)^(2/3)) yields N(X,K)=o(X): the leading log exponent is strictly below 1, and all remaining terms are o(log X). Thus every attempt to obtain positive-density coverage from *positive* pair budgets must grow the allowed budget at least on the (log X)^(2/3) scale in this precise sense. The α₂=0 layer is excluded from this theorem; no inference that the union of all α₂ strata has low density is warranted.

Three archive connections: [three disjoint support patterns](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a), [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76). The transitive complement of a maximal packing gives a concrete compression, not merely a scalar pair-count histogram. Complements the [α₂=3 complete finite census](https://github.com/eliottcassidy2000/each-problem/commit/008cd7927d95041e12221a0038bf3b6adc81627f).
