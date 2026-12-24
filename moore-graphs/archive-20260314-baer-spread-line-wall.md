# Baer spread: each ambient line has one heavy block

Source: [S71k](https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada).

Inside E=F_(q^6) take K=F_(q²), L=F_(q³). Multiplicative cosets cL* K* partition E*/K*, the points of PG(2,q²). Each is a Baer subplane: an F_q-basis of L is also a K-basis of E because the coprime field degrees give linear disjointness. Each block has q²+q+1 points, and there are q²−q+1 blocks.

An ambient projective line is a two-dimensional K-subspace W. In each block its intersection corresponds to cL∩W, an F_q-space of dimension at least one (dimensions three plus four in dimension six), and at most two (three independent L-basis vectors cannot lie in W). So every line meets each block in 1 or q+1 points. Since it has q²+1 points, precisely one block is heavy, with q+1 points; all others are singletons. The same conclusion holds for any partition into Baer subplanes. Conversely each interior line of a block extends uniquely to an ambient line by taking the K-span, so these records identify the heavy block and its internal line without double counts.

At q=2 the arrays of block intersections are permuted copies of (3,1,1). Frobenius alone is not an explanation of tournament Walsh parity; the actual finite-geometric mechanism here consists of the field-coset partition and dimension bounds on every named line.
