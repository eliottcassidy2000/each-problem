# Transfer 1056 — Paley length-seven correction, all orders
Source: [S92j](https://github.com/eliottcassidy2000/math/commit/d3ff5eaf623399c99dcdfd38b1a81c7924fa030a).
For Paley tournament on prime p≡3 mod4 (arcs by quadratic-residue differences), denote c_j individual simple directed cycles modulo cyclic rotation. The eigenvalues of the adjacency are h=(p−1)/2 and (−1±i√p)/2 each h times, by the quadratic Gauss sum. No simple directed cycle has length below 3.

Thus c₃=p(p²−1)/24, c₄=p(p−1)(p+1)(p−3)/64, c₅=p(p−1)(p+1)(p−2)(p−3)/160. For lengths 3,4,5 every closed walk is simple, so these follow by expanding tr(A^j)/j. For c₇ use the exact overlap correction
c₇ = ((p−1)^7+(p−1)(−1+21p−35p²+7p³))/896 − (12 c₃ c₄/p −18 c₃ c₄/N +2c₄),
where N=p(p−1)/2.

Proof: det(I−zA) counts disjoint cycle sets with signs (−1)^number; expand −log det through degree seven. The only overlapping contribution at degree seven is a directed triangle and a directed quadrangle whose supports intersect; the disjoint contributions cancel. Thus tr(A⁷)/7=c₇+O₃₄. The affine Paley symmetry (translations and square multipliers) is transitive both on vertices and unordered pairs. Inclusion–exclusion over common sites gives O₃₄=p(3c₃/p)(4c₄/p)−N(3c₃/N)(6c₄/N)+2c₄. A directed four-cycle contains exactly two directed triangles on its four sites: each of its two diagonals determines precisely one of them. This proves the formula without discarding multiply intersecting pairs.

Similarly the number d₂ of disjoint unordered triangle pairs is binom(c₃,2)−p binom(3c₃/p,2)+N binom(3c₃/N,2), by inclusion–exclusion on intersections of size one and two. At p=7 these yield c₃=14,c₄=21,c₅=42,c₇=24,d₂=7. The true P(z)=1+80z+7z², and P(2)=189, matching the archived Hamilton count. For p>7 there are additional longer cycle and larger packing terms; this does not prove Hamilton extremality. The exact named overlap correction is the difference between closed-walk spectra and simple-cycle data.
