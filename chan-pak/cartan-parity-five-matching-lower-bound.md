# Five physical matchings are necessary for the even Cartan zero-pattern read

In the [polarized Cartan matching observer](https://github.com/eliottcassidy2000/each-problem/commit/8f6335d33f2bd1052aa5dfaf47852a2aea5188b9), retain only whether each mixed two-pair coefficient is zero. Its two sign characters' product is the sign around the rectangle of four cross edges, up to a fixed convention. This note concerns the entire **zero-pattern** of a physical matching: keeping the sign of a nonzero coefficient can provide extra information and is not covered by the lower bound.

Let n=2m≥6. Over F₂ use V=F₂^n, H=ker(sum:V→F₂), and encode edge character vectors in Λ²V. The edge-boundary map sends e_i∧e_j to e_i+e_j; its kernel is Λ²H (the wedge formula gives zero on H, and dimensions agree). The further requirement of even total edge count is ker ℓ in Λ²H, where ℓ(u∧v)=u·v. This is the full dual space W to the switching/converse quotient: orthogonality to each vertex star means zero boundary, and orthogonality to global reversal means even total edge count.

Let b be the all-ones vector. Because n is even, b is in H and spans the radical of the dot product restricted to H. Thus ℓ descends to Λ²(H/<b>), is nonzero there, and the image of W has dimension binom(n−2,2)−1. For a perfect matching M, let U_M be the span of its pair sums e_i+e_j. The rectangle characters are exactly the generators of Λ²U_M. In particular b belongs to U_M for every M, so its image in Λ²(H/<b>) has dimension binom(m−1,2). Four matchings span at most 4 binom(m−1,2) projected directions. This falls short of the required dimension by m−2. Therefore at least five physical matchings are necessary (even if chosen adaptively using their zero patterns, since on any transcript the selected linear observations have deficient rank).

## Exact finite witnesses

Each line below lists the five matchings as consecutive pairs in the displayed permutations. Form every rectangle incidence mask and use binary elimination. The resulting ranks are n(n−3)/2, the full dimension of W.

```
n=6, rank 9
13 52 40; 05 41 23; 23 45 10; 01 24 35; 13 45 02
n=8, rank 20
14 36 50 72; 01 24 53 67; 12 35 46 70; 02 61 73 45; 17 05 24 36
n=10, rank 35
30 15 42 79 86; 04 29 68 57 13; 12 45 39 78 06; 21 85 36 57 09; 13 65 90 42 78
```

An exploratory exact-rank search also attained full rank with five matchings at n=12,14,16,18,20,24,30,40; no all-even-order five-matching construction is proved here. The obstruction does not cover odd n, where the unmatched site changes the common direction, nor the signed full coefficients.
