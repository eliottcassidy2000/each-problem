# Moving-core windows cover every fixed odd residue class but have zero density

Source: [math Session 231](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/README.md). Consider only its raw protected intervals W_k={D_k−2j:0≤j≤k}, not the larger union of binary-context placements.

At any modulus m the odd values in W_k step by 2 and repeat with period m/gcd(m,2). Therefore every individual W_k with k+1≥m/gcd(m,2) hits every residue compatible with oddness. Its per-class counts differ from (k+1)/(m/gcd(m,2)) by less than one. This is uniform across the eligible classes and requires no analysis of the starting point D_k. In particular every fixed finite collection of compatible odd congruences is hit by all sufficiently late intervals, using the modulus equal to the least common multiple. There is no claim of a uniform growing-modulus law beyond this explicit bound.

In the integers these same intervals are sparse. The archived formula has D_k = c·4096^k + O(k+1), with c=245051264/24843>0. Consecutive windows are disjoint from some fixed k on, since D_(k+1)−2(k+1)−D_k tends to infinity exponentially. A height X therefore includes all windows up to log_(4096) X+O(1), apart from O(1) windows at the boundary. Summing their exact widths k+1 and allowing at most O(log X) boundary values gives

    #{n≤X : n belongs to some W_k}
      = (log_(4096) X)^2/2 + O(log X).

The same growth holds for the companion bare windows separately. Thus unbounded unit width and eventual coverage at every fixed modulus coexist with a precise zero-density support. A successful placement theorem must control leading magnitude as well as congruences; neither another fixed modulus nor a width-only argument can supply that. This does not bound Session231's complete binary-context language, whose absorption result is a separate theorem.
