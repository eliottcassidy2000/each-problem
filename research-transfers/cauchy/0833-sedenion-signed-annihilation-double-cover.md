# Transfer 833 — the signed sedenion annihilation graph is an octahedral double cover

Historical source: opus S90ee (35abc80955cfd7ae41f5b200c352114bdc92afe7); its checkpoint has only state metadata, and its message associates 15 imaginary sedenion dimensions and phi(15)=8 with loss of division. The actual incidence structure of the first two-term zero divisors provides a more meaningful bridge to signed graphs, octahedra and parity covers.

Use the real Cayley–Dickson algebra with product (a,b)(c,d)=(ac−conj(d)b, da+b conj(c)), basis e_0=1 and e_i e_j=s(i,j)e_(i xor j). Consider two-term *imaginary* axes e_i+epsilon e_j, 0<i<j<D, epsilon=±1, modulo overall sign, with D the algebra dimension. Join two axes if their product is zero. This graph is undirected: nonoverlapping imaginary supports anticommute, as follows directly from the basis recursion; equal supports cannot multiply to zero.

## Exact two-term criterion and signed lift

Nonzero coefficients in the four products have basis indices i xor k, i xor l, j xor k, j xor l. If i xor j != k xor l, these four indices are all distinct, hence cancellation is impossible. Thus a zero product lies in one fixed XOR channel delta=i xor j. Within that channel, for distinct supports (i,j),(k,l), there are two resulting basis indices and the product vanishes iff
s(i,k)s(j,l)s(i,l)s(j,k)=+1
and the second signs obey epsilon eta=−s(i,k)s(j,l).
So each eligible unordered support pair supplies a perfect matching between the two sign choices. The full signed graph is the two-sheeted lift of a base support graph, with edge sign gamma=−s(i,k)s(j,l). This literal rectangle law works in every Cayley–Dickson dimension and gives an exact audit tool without interpreting an integer equality as division.

## Sedenion (D=16) exact structure

At delta=1,...,8 the graph has no edges. At each delta=9,...,15 there are seven supports, exactly one isolated, and the other six form K_(2,2,2), the octahedral graph. Every one of its eight triangular faces has sign product −1. These statements follow by the finite sign-table replay below; each channel requires only 21 support-pair tests.

Since every triangle has negative product, the edge signs become all-negative after a vertex sign switching: compare to the all-negative signing and use that the triangular faces generate the cycle space of the octahedron (equivalently boundaries of the eight triangular faces of a sphere). The resulting 2-lift is therefore the canonical bipartite double cover of K_(2,2,2). This is not a disjoint union of two copies of the octahedron; the negative face holonomy matters. The cover is connected because its base is connected and has odd cycles. Its spectrum is 4,−4 (once each), 2,−2 (twice each) and 0 (six times), since the octahedron spectrum is 4,−2,−2,0,0,0.

Thus the nonisolated graph decomposes into seven identical connected 12-site four-regular components. There are exactly 84 active signed axes, 168 unordered annihilating pairs (336 ordered), and 126 isolated signed axes among the total 210. The 84 axes are *not* 84 distinct unsigned supports: there are 42 active supports. At D=8 there are no two-term imaginary annihilation pairs, as expected from norm multiplicativity. The zero-divisor onset is a signed graph phenomenon, not the death of all formal group laws at imaginary dimension 15.

## Reproducible finite certificate

Use the following recursive signs. For D=1 sign is +1. Let h=D/2 and c(j)=+1 if j=0, else −1. With i,j<h use s_h(i,j); with i<h≤j use s_h(j−h,i); with j<h≤i use c(j)s_h(i−h,j); with i,j≥h use −c(j−h)s_h(j−h,i−h). This is obtained directly by multiplying the two basis halves in the displayed Cayley–Dickson convention.

For each delta=1..D−1 list pairs (i,i xor delta) with 0<i<i xor delta<D. For each distinct pair of supports compute the rectangle test and gamma. Report isolated supports, degrees, and sign products of all triangles. At D=16 the per-channel ordered signed annihilation counts are 0 on delta 1..8, and 48 on every delta 9..15; every active support has degree four and all eight triangles negative. The test additionally gives 5040 total ordered pairs at D=32 with signed-axis degree histogram 0:342, 4:168, 8:168, 12:252, and 52080 at D=64. These latter rows are finite exact censuses, not extrapolated dimension formulas.

Three archive lenses: octonion transport and signed-unit observer (S167/S168 in chronological transfer history), parity-split resonance (MSG-2227, 1b10419581589c2b2b4ab81a743302a7d2143979), and named Fano resolution (SESSION-LOG lines 63675–63683 at 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f). Compare Euler's actual dual-field collision (8822124e335c38c31bde998931738e674f411b26 in each-problem): signed sheets can survive or vanish differently under projection. Here the octahedral base loses all information about negative face holonomy unless its edge signs are retained. No division-algebra classification or global conjecture is claimed.
