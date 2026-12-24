# Prime-square pointwise filtration with sharp fresh-period Hamming distance

Source: [all-period prime-square pointwise filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_period_prime_square_filtration/README.md). The archive counts eligible words but does not price how far a word of a genuinely new period must be from every shorter-period word. The following recurrence gives that price for arbitrary p, depth, and choice of pointwise section.

Write T=p^h, N=T/p. On the period-T cycle let C(T,k)=ker Δ^k over F_p, 1≤k≤T; for prime-square lift and degree d use k=min(T,d+1−T+T/p) as in the archival theorem. Let D(T,k) be minimum nonzero Hamming weight, E(T,k) the minimum weight outside the subspace of period dividing N (infinity if empty). Then D(1,1)=1, E(1,1)=∞. For T>1 write k−1=qN+s−1, 0≤q≤p−1, 1≤s≤N. The exact laws are

- q=0: D(T,k)=pD(N,s), E(T,k)=∞.
- q≥1: D(T,k)=min((p−q)D(N,s),p−q+1).
- q=1: E(T,k)=(p−1)D(N,s).
- q≥2: E(T,k)=min((p−q)D(N,s),p−q+1).

These also give the minimum Hamming distance of a fresh period-T word to the entire old-period subspace (including the anchor-zero subspace for the prime-square section). Hamming distance only compares equality of residues, so pointwise representatives do not matter.

## Proof
The Newton basis binom(n,j), j=0,..,k−1, spans C(T,k) by the finite difference identity. On n=r+cN, Lucas gives binom(n,j)=binom(c,a)binom(r,b) for j=aN+b, 0≤r<N,0≤c<p. This is an exact lexicographic tensor decomposition: f(r,c)=Σ_{a=0}^q binom(c,a)g_a(r), with g_q∈C(N,s), and every lower g_a arbitrary on the N sites.

If the last coefficient is nonzero, on each site in its support the c-polynomial has at least p−q nonzero values. Achieve the product bound by choosing a minimum-weight g_q and multiplying by a degree-q polynomial in c with q distinct roots and leading Newton coefficient one. If the top coefficient vanishes and q≥1, the same argument for highest nonzero a≤q−1 gives at least p−q+1, attained at one r by a degree-(q−1) polynomial with q−1 roots. When q=0 the entire word is a p-fold repetition. Fresh period requires some a≥1; thus q=1 permits only the first branch, and q≥2 permits both. Periods divide T, hence not dividing N is exactly primitive period T.

Subtracting any period-N word cannot change the positive-a coefficients, so a fresh word remains fresh under subtraction and stays in C(T,k) whenever k≥N (the range relevant to new periods). Its distance from the old subspace is therefore ≥E, and equality follows by choosing a minimum fresh word and the zero old word. For an anchored section, shift that word cyclically so a zero lies at index zero: all attaining fresh constructions have a zero since their weights are <T. The shift preserves kernel and period and equality. Lifting via a section then preserves Hamming distances without requiring additive closure modulo p².

## Physical consequence
At first fresh degree d=T the kernel dimension is N+1; q=1,s=1, so E=(p−1)N. A new p-adic register cannot be produced by a sparse local edit even though the counting bank grows by just one dimension. At p=3,T=9,d=9 a fresh word differs from every old period-three word at ≥6 of 9 positions, while an arbitrary nonzero word can have weight 3. At p=2,T=16,d=16 fresh distance is 8, versus 2 in the whole kernel. This is a separation of genuine period birth from scalar degree.

Full finite controls (all nonzero words, unanchored, compared for every dimension): [{"p":2,"T":16,"min":[16,8,8,4,4,4,4,2,2,2,2,2,2,2,2,1],"fresh":[null,null,null,null,null,null,null,null,8,4,4,2,2,2,2,1]},{"p":3,"T":9,"min":[9,6,3,3,3,2,2,2,1],"fresh":[null,null,null,6,4,2,2,2,1]},{"p":5,"T":5,"min":[5,4,3,2,1],"fresh":[null,4,3,2,1]}]. Enumerate all p^T−1 nonzero words, compute least positive d with Δ^d f=0 by cyclic difference mod p, test f(n+N)=f(n), and take cumulative minimum weight through k. Total 88,341 nonzero words (65,535+19,682+3,124). Anchor follows by the shift proof, not by sampling. No pi-specific supply or global phase restriction.

Connections: [Lucas/Kummer valuations](https://github.com/eliottcassidy2000/math/commit/a67038bf27d23f2c65f3e8ef87e4ec8084c3d5e8) give the digit split; [second fresh ternary digit](https://github.com/eliottcassidy2000/math/commit/0b533933b35e4c00b87fdfa3bfcad12170294271) distinguishes growth from genuine orbit birth; [period-four guard carrier](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2) motivates the old-period distance rather than the ordinary code minimum. The peer's [degree-seven four-step radix fence](https://github.com/eliottcassidy2000/each-problem/commit/15749d9496664e8ed701e5f40389cf552acf644d) preserves actual primary coordinates, similarly avoiding aliases between modulus and period.
