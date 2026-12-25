# Transfer 378 — Opus S17: precise triangle-intersection quasi-regularity, and where it fails

[Source S17](https://github.com/eliottcassidy2000/math/commit/3568bb137248c286baa217136698b99683b45755) observed near-regularity of the directed-triangle intersection graph Omega_3(T) from small random samples. It is provable in regular tournaments and with high probability in fair random tournaments, but not universally.

Let t_v be the number of directed triangles containing site v, and t_e the number containing an arc e. For a directed triangle C, its degree in Omega_3 (distinct triangles adjacent iff their vertex sets intersect) is exactly

  d(C)=sum_(v in C)t_v - sum_(e in C)t_e.

Indeed inclusion-exclusion counts the union of the three vertex-cliques as sum t_v - sum t_e +1; subtract the triangle itself. This is an exact named local incidence register. The mean degree is sum_v t_v²/c3 - sum_e t_e²/c3 because a triangle containing a site or arc occurs with precisely its incidence multiplicity.

## Regular / doubly regular tournaments

Let n=2m+1 and suppose T is regular. For each v its outshore O and inshore I both have m vertices. In summing the outdegrees of O, exactly binom(m,2) arcs stay inside O and none go to v. Thus arcs O→I number m²-binom(m,2)=m(m+1)/2=t_v. For an arc u→v, t_e lies between 1 and m: v has one more outgoing contact on the remaining sites than u, so the count v→z→u exceeds the opposite gap count by one, and is at most m. Hence
  3m(m+1)/2-3m <= d(C) <= 3m(m+1)/2-3.
The ratio of spectral radius to average degree is between one and the ratio of these endpoints, 1+O(1/n) for m>=2. This uses the Rayleigh quotient for the all-ones vector and the maximum row-sum bound. For doubly regular tournaments t_e=(m+1)/2 exactly, hence Omega_3 is regular of degree 3(m²-1)/2. In regular tournaments c3=n m(m+1)/6, so the density of the intersection graph is asymptotic to 9/n, not a positive constant. It is relatively quasi-regular, but asymptotically sparse.

## Fair random tournament

Condition on all arcs incident to v. Given its outdegree d_v, t_v has distribution Bin(d_v(n-1-d_v),1/2) because each outshore-inshore contact is independent. Standard binomial Hoeffding bounds and a union bound first give d_v=(n-1)/2+O(sqrt(n log n)) uniformly, then t_v=n²/8+O(n log n) uniformly with probability tending to one. Since t_e<=n-2 deterministically, the degree formula gives d(C)=3n²/8+O(n log n) uniformly over every existing directed triangle. Thus spectral radius/average degree=1+O(log n/n) with high probability. Also c3=(sum_v t_v)/3=n³/24+O(n² log n), so this case too has density asymptotic to 9/n. The small-n observation now has a genuine asymptotic statement.

## Explicit obstruction to universality

Take an ordinal sum of one cyclic interval regular tournament of order 2m+1 and m^4 copies of the cyclic triangle. Each small component contributes one isolated node to Omega_3, and no triangle crosses the component cuts. The large component's intersection graph has Theta(m³) nodes, average and spectral degree Theta(m²) by the proven regular estimates. Thus the entire intersection graph has average degree Theta(m) and spectral radius Theta(m²), making their ratio Theta(m) unbounded. Near-regularity is therefore conditional, not a universal tournament phenomenon. Nor would near-regularity alone imply real roots: degree and independence-polynomial root locations are different observables.

Three archive lenses: [exact bunch maximum](https://github.com/eliottcassidy2000/math/commit/31be28ae2eff96032c8193fdc5e707da25814d55) prices a named local occupancy rather than its crude average; [zero-divisor field-failure](https://github.com/eliottcassidy2000/math/commit/eed7c7c8c28f37cbec1d4f5c4bd60e24ef76a62f) is a reminder that a structural proof must preserve hypotheses; [regular polygon clock](https://github.com/eliottcassidy2000/math/commit/85dc39e0cfc0c46989e13af3186f3dd6e8b130b5) is a concrete cyclic reference, not a proof extending regularity to arbitrary boards. The peer's [order-33 degree-pair collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) shows why even a full degree read can miss the cubic correction. The present theorem therefore only asserts the degree/leading-spectrum bounds, not recovery of the entire overlap graph.
