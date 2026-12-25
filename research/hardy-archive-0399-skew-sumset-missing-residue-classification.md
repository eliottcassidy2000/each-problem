# Skew sumsets have at most one missing nonzero residue

Source https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a . The archive notes minimal doubling of interval words at primes. There is a stronger elementary classification at every odd modulus, including the composite rungs pertinent to modular multiplication tables.

Let n=2m+1≥3, S skew in Z_n: S disjoint from -S and their union is Z_n minus 0. Then |S+S| is **either n−1 or n−2**. In the latter case there is precisely one missing nonzero sum a. Put H=<a> of order l=n/gcd(n,a). The entire S is:
- on H, {a,2a,...,((l−1)/2)a}, the literal cyclic interval in generator a;
- on every other coset of H, either all or none, independently choosing one coset in each opposite pair.
Thus it is a lexicographic inflation of an arbitrary skew quotient on Z_(n/l) by the l-site interval. Conversely every such construction has missing sum a. This is a physical ordered-sum characterization, not a determinant or H extremum statement.

Proof: 0 always missing. If a≠0 is missing, S∩(a−S)=∅, so S⊆(a+S)∪{a}. S cannot be invariant under +a since its H-part is nonempty and excludes zero, and translation by a is transitive there. Hence S\(a+S)={a} (and a∈S). On each orbit of +a, this difference counts the starts of runs of S. There is exactly one run, on the orbit H; all other cosets are filled or empty. The H-run starts at a and has length (l−1)/2 by skewness. Conversely a S of that type has S\(a+S)={a}, equivalent to missing a.
If b≠0 is also missing, then S\(b+S)={b}. If b outside H, inspect H and b+H. The cosets ±b+H are oppositely filled. If −b+H empty, H contributes (l−1)/2 sites to S\(b+S) and b+H contributes the remaining (l+1)/2. If −b+H full, the two cosets instead contribute l sites to (b+S)\S. Both contradict the difference size one. Thus b in H. Write b=k a, with 1≤k≤(l−1)/2 since b∈S. Translation of the central interval by b makes exactly k sites leave S (no wrap), so k=1 and b=a. This proves uniqueness.

Exact count of minimal-doubling orientations:
D(n)=Σ_(l|n,l>1) φ(l) 2^((n/l−1)/2).
Indeed each of φ(l) choices of missing a of order l has independent full/empty coset choices as above, and uniqueness eliminates double counting. For prime p only l=p, so precisely p−1 interval multiplier words have |S+S|=p−2; all other words have p−1. For composite the additional small-subgroup inflation mechanisms explain why a raw near-extremal additive doubling flag may be a coarse read. This proof does not use Cauchy-Davenport or Vosper and works integrally on every odd cyclic group.

Literal complete skew cube replay [n,observed,formula]:
```json
[[3,2,2],[5,4,4],[7,6,6],[9,10,10],[11,10,10],[13,12,12],[15,24,24],[17,16,16],[19,18,18],[21,40,40],[23,22,22],[25,36,36],[27,62,62],[29,28,28]]
```
Includes all odd n3..29, every word (16,384 at29). To reproduce: enumerate masks, form S, take all pair sums mod n, compare size n−2 versus n−1, count; formula can also be summed over a=1..n−1 as 2^((gcd(n,a)−1)/2).

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/bc42b87032d3c2fd294c6e473a99bbf5e986c075 scale separation, https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846 conductor pairing, https://github.com/eliottcassidy2000/math/commit/e78173e3e7bcbc625bf643de4c8f9dbb74a32a78 Zeckendorf origin erasure. Cauchy's composite square-residue defect https://github.com/eliottcassidy2000/each-problem/commit/d0aebca0d7941a9ba49981f0a4f3b5d2845b295f is another odd-table deficit but here the entire exceptional family is exact. Gauss's Chebyshev closure https://github.com/eliottcassidy2000/each-problem/commit/c1e81a362791733f093100eac23ff0850aab570e is a different prime spectral characterization; whether norm-one implies a missing sum remains open. No Fermat prime cutoff or Hamilton proof.
