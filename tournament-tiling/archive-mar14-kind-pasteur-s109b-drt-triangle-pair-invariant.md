# An exact triangle-packing invariant of every doubly regular tournament

Source: [March 14 S109b](https://github.com/eliottcassidy2000/math/commit/565beccad284cb3320fd68ff6934aaea7e7f26d1) asks what the twofold seven-point design can prove about H. Here is a consequence valid for every doubly regular tournament, irrespective of isomorphism or extremality.

Let n=4t+3, with outdegree 2t+1 and exactly t common outneighbors for each pair. For an arc a→b, a cycle a→b→c→a requires c to be an outneighbor of b and not of a. Hence there are t+1 completions. Write λ=t+1, r=(n−1)λ/2 and B=binom(n,2)λ/3. The directed triangles form a simple 2-(n,3,λ) design, each vertex in r triangles and each pair in λ. The number of unordered pairs of vertex-disjoint directed triangles is exactly

    binom(B,2) − n binom(r,2) + binom(n,2) binom(λ,2).

Indeed subtract all intersections by their common vertices, then restore one copy for pairs sharing two vertices. They cannot share three unless identical. At orders 7, 11 and 19 the counts are 7, 495, 23370 respectively. These are the coefficients of z²u⁶ in the marked coverage register Z(z,u) from S106i. They are not the z² coefficients of the full packing polynomial, which can involve longer odd cycles. This explains which Hamilton information the design determines and where the proposed maximality argument must seek genuinely new structure.

Roots S97 the two Paley Fano systems, S106c arc-versus-vertex conflict, S106i coverage inversion. Shannon S304 likewise isolates a physical preserved part and then locates what the extra interface must supply.
