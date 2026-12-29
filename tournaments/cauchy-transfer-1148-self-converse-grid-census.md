# Every self-converse class has a symmetric Hamilton chart; its asymptotic census — transfer 1148

Source opus:2026-03-22:S183, math commit 6b4e23170f7a6de6fe439a9da410205e91b7aeaf. The physical antipodal flip pairs and one-arc reversal graph have incompatible blue definitions. Here we determine what grid symmetry actually covers, including the class census distinct from its tape counts.

Let n=2m or 2m+1 (m≥1), and T be a self-converse tournament. Its automorphisms form an odd-order group A. The group of automorphisms and anti-automorphisms is an index-two extension of A; by Sylow it has an element of order two outside A. Thus T has an anti-involution τ. Any such involution has at most one fixed vertex (two fixed points would force their edge to reverse itself), hence exactly m paired vertices and, for odd n, one fixed pivot. All anti-involutions of a given T are conjugate under A: Sylow conjugacy gives a conjugator in the full extension, and multiplying by a fixed involution if needed makes it preserving.

## Every self-converse class admits a literal grid-symmetric tiling

For odd n, choose from each τ-pair the unique vertex beating the fixed pivot z; the other loses to z by anti-equivariance. The induced tournament on these m selected representatives has a Hamilton path u₁→…→u_m. Then

    u₁,…,u_m,z,τ(u_m),…,τ(u₁)

is a Hamilton path in the whole tournament, reversed by τ. For even n, choose from each pair the vertex beating its own mate. Again choose any Hamilton path on the selected representatives. The completed order u₁,…,u_m,τ(u_m),…,τ(u₁) is directed, with its central seam supplied by the chosen last representative. Thus every self-converse isomorphism class has at least one pinned Hamilton chart on which transpose reflection is literal reversal of the path labels (and anti-symmetry of all arcs). Conversely such a chart is visibly self-converse.

This proves equality of the class set represented by grid-symmetric tapes with the self-converse classes; it does not identify their multiplicities. Physical blue antipodal matching edges may have repeated class endpoints or merge to one simple edge after quotienting. The number of grid-symmetric tapes is 2^(m(m−1)) at n=2m and 2^(m²) at n=2m+1, by direct coordinate orbit count (transfer 1129). Their antipodal pair count is half for n≥3, irrespective of loops in the quotient; at n=2 there is a single empty tape fixed by complement. Blue one-arc flips are a different construction.

## Exact weighted census and asymptotic SC class count
Fix one physical involution τ with m pairs and optional fixed pivot. Its centralizer B in S_n has size 2^m m!. The space X of labeled orientations for which τ is anti has 2^a points, a=(M+m)/2, M=binom(n,2), since exactly m pair coordinates are fixed (with endpoints exchanged) and the other unordered pairs form two-cycles. Thus a=m² at even n and a=m(m+1) at odd n. Orbits X/B are precisely the self-converse classes: the above conjugacy of anti-involutions under actual automorphisms ensures no extra splitting for a class. Orbit–stabilizer yields the exact identity

    Σ_(self-converse classes [T]) 1/|C_A(τ)| = 2^a/(2^m m!).

Moreover the uniform class count itself satisfies

    #SC(n) ~ 2^a/(2^m m!)   (m→∞).

Proof by Burnside on X: any σ∈B fixing T has odd order, since an actual tournament automorphism has odd order. Its induced permutation on the m τ-pairs has odd cycles. If it fixes a pair setwise it must fix both vertices individually, because swapping them would have even order on that pair. If it permutes k pairs nontrivially, then k≥3 and the pair-level permutation moves exactly N=binom(m,2)−binom(m−k,2)=k(2m−k−1)/2 unordered pairs of τ-pairs (odd cycle lengths exclude 2-swaps). Between two distinct τ-pairs the τ-anti condition leaves two independent free orientation bits. In any moving orbit of unordered pair-pairs, the σ-invariance constraints determine all variables from at most two bits, regardless of how σ swaps the internal coordinates. Each such orbit has length ≥3, so the fraction of fixed boards is at most 2^(-(4/3)N). The other variables can only impose more constraints. There are at most m^k·2^k possible σ moving k pairs (choose permutation and possible internal flips; fixed pairs cannot flip). Hence the total nonidentity Burnside contribution, normalized by 2^a, is at most

    Σ_(k=3..m) (2m)^k · 2^(-(2/3)k(2m−k−1)) = o(1),

as the exponent ≥(2/3)k(m−1), and the bound is a convergent geometric tail tending to zero. This gives the asymptotic. It also shows that the centralizer stabilizer on a typical fixed-τ board is trivial; it is not a claim that the whole automorphism group is necessarily trivial.

A related exact marked mean: there are 2^m m! complete orders reversed by the fixed τ (choose the order of pairs and representative of each, with the pivot centered if odd). Each is a Hamilton path on a uniform board in X with probability 2^(−m): its first-half adjacent edges and central seam impose m independent free-bit equations. Thus the expected number of τ-symmetric Hamilton paths is m!. This explains why grid tape multiplicities are not uniform across SC classes. It is an exact bridge between the marked orientation chart and the centralizer-orbit census, not an assertion of Hamilton extremality.
