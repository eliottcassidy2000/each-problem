# Overlapping absolute-difference flags: the exact cycle obstruction

The [one-pair lower-cut theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a13c48c045e1e5bcd3abf5a25ddcc9bc62944e12/sources/fermat-lower-input-carry-and-absolute-difference.md) requires disjoint pairs for its bank transfer. Overlap destroys that hypothesis even if each pair separately looks safe. This note isolates a different question: which binary pools are identically blind on an explicitly marked lower carrier, and how many marked pair faces remove that obstruction?

## Axes and selected pair faces

Take a finite simple graph G=(V,E). A vertex holds a digit x_v from {0,…,n−1}; the output on edge uv is 1[|x_u−x_v|≥t], with 1≤t<n. A pool is an F₂-linear combination of these outputs. The initial lower carrier consists of all boards with at most one nonzero coordinate.

On this carrier the output is either zero or the star incidence vector of the one occupied vertex. Hence the span is exactly the cut space of G and the space of identically blind pools is its binary cycle space. The claim is about the span, not that every cut occurs as a single output on the axes.

For F⊆E, enlarge the carrier by allowing arbitrary digits on the two ends of each edge of F, with all other digits zero. This union of axes and pair faces remains lower. Except in the binary case (n,t)=(2,1), the space of pools still blind is exactly the cycle space of (V,E\F), embedded by zeros on F. In particular a full bank is distinguished iff the unupgraded edges form a forest, and the minimum number of pair faces is |E|−|V|+components(G). It suffices to upgrade the complement of a spanning forest. The dimension of the entire output span is |F|+|V|−components(V,E\F).

**Proof.** Write g(a)=1[a≥t]. A board supported on u,v gives g(a) times the star at u, plus g(b) times the star at v, plus an additional vector on edge uv with coefficient

    1[|a−b|≥t] + g(a)+g(b) mod 2.

All other edges are single-axis reads. For t≥2 take (a,b)=(t,1), where the mixed coefficient is 1. For t=1,n≥3 take (a,b)=(1,2), again giving 1. Thus each upgraded face adds exactly its unit vector modulo the cut space, and taking the orthogonal complement gives the cycle formula. One actual new board per upgraded face already suffices for the span if no lower-closure requirement is imposed. No smaller arbitrary set of new boards could raise rank by the full initial deficiency. In the binary case even the full cube gives only cuts, since the edge read is exactly XOR of its endpoints.

**Sparse alphabet version.** For any common finite ordered alphabet of nonnegative values containing zero and at least one value ≥t, write A₀ for its values below t and A₁ for the other values. A pair face is ineffective exactly if diam(A₁)<t and every cross-gap between A₀ and A₁ is at least t. Indeed this is exactly the condition that the threshold function equal g(a) XOR g(b) on all marked pairs. So merely adding more digit values need not lift the binary obstruction.

Checked the rank formula in 119608 exact graph/subset/threshold cases through five named vertices.

## Where this applies, and where it does not

- In an actual odd-prime window, the parity of (p_j−p_i)/2 on any comparison edge is literally XOR of the endpoint residue bits mod 4. Adding increasingly many comparisons around a cycle cannot give an independent parity read. The [actual endpoint fence](https://github.com/eliottcassidy2000/math/blob/c01e9212c67046d1a9409625cb479dad25ce0832/research/weil_selector_lower_input_cut_carry_odds_and_prime_endpoint_barrier_20261215.md) is a path-endpoint constraint of the same kind. Integer threshold magnitudes are different outputs; no marked pair face of this finite model has been realized by a prime window here.
- Pair faces restore linear span, not detection probability under every lower weight. On the lower carrier supported only on the common vertex of a path of two edges, both nontrivial edge flags are equal and their XOR is blind. This holds even at digit heights where each disjoint pair meets the one-pair criterion.
- In the [signed first-return box](https://github.com/eliottcassidy2000/absolute-shtuka/blob/63c1438ffed6321043c722941ee4dc3032d86239/notes/project11-first-return-box-mixed-characteristic-matching-cost.md), vertex switching produces exactly the cut space of allowed edge flips; the invariant signs on cycles are its orthogonal complement. Here that same binary pairing appears as *blind reads* before any coefficient is formed. The cycle count gives the exact number of independent deviations from vertex switching needed to expose all cycle channels, not a guarantee that a leading coefficient becomes nonzero.
