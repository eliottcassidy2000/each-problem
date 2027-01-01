# Mixed Fourier conductor graph: a sharp quartic budget for weighted footprints

This is a finite odd-cyclic analogue of a coherent joint observer. It concerns nonnegative integer-valued footprints, not a lower bound for 0/1 supports or an arithmetic reciprocity result.

Let the underlying cyclic group have odd order n, and let D be the set of nonzero Fourier conductors greater than 1 of an integer-valued footprint. If two footprints agree at frequency zero and on each nonzero conductor's primitive diagonal cubic, their conductor-d coefficients differ by a translation phase j_d mod d. Indeed rational coefficients transport by Galois conjugation; the ratio h obeys σ_{−2}(h)=h^(−2), hence h is a root of unity by iteration. In the odd cyclotomic field it is ±ζ_d^j, and the equation excludes the minus sign. Zero diagonal marks identify vanished conductors.

For d,e∈D with g=gcd(d,e)>1 a mixed quartic can test j_d≡j_e mod g: take two primitive exponent residues at conductor d summing to d/g and two at e summing to −e/g. Each unit-pair decomposition exists by CRT, avoiding just 0 and the target sum modulo each odd prime.

## Exact graph criterion

A selected set of pair links enforces global translation for arbitrary conductor phases iff, for every prime power p^a dividing a conductor, the graph induced on {d∈D:p^a|d} is connected (a singleton requires nothing). Along a path one transports equality modulo p^a, and this criterion gives all pairwise gcd compatibilities, sufficient by generalized CRT. Conversely take a disconnected induced graph at p^a and change the p-coordinate of j_d by p^(a−1) on one induced component, leaving every other prime coordinate zero. Tests to the remainder can see at most p^(a−1), and within the induced graph no selected edge leaves that component. The entire label assignment is not globally a translate. This also shows why just testing connectivity over p instead of all p-power thresholds is insufficient.

Every such bad phase assignment can occur for nonnegative integer footprints: let c_d(x)=Σ_{u unit mod d} exp(2πi u x/d) be the integral Ramanujan sum, inflated to the group of order n. Use F(x)=B+Σ_d c_d(x) and G(x)=B+Σ_d c_d(x−j_d), for B>Σ_d φ(d). Their frequency supports and conductor phases are exactly as required, and they agree in total mass. One can see integrality also by Möbius inversion on divisor indicators.

## Quadratic lower bound, even for arbitrary single quartic monomials

Choose L≥5 and distinct odd primes p_ij for each unordered pair of labels i,j. Put n=∏_{i<j}p_ij and d_i=∏_{j≠i}p_ij. Each p_ij occurs in exactly two supported conductors, so its induced graph forces the edge ij. All L(L−1)/2 pair links are necessary and sufficient.

More generally consider any translation-invariant monomial of degree at most four in Fourier coefficients, with conjugates allowed (equivalent to negating a frequency). Its frequencies must sum to zero. Ignore vanished terms and any factors at frequency zero. A mixed monomial with a conductor i occurring just once cannot be invariant: choose a label k outside those used by the monomial, possible because L≥5. The p_ik-coordinate receives a nonzero contribution from that lone factor and none from any other. All genuine mixed invariants of degree at most four therefore use exactly two occurrences of each of two conductors. Such a quartic reads only j_i−j_j modulo their common prime and cannot constrain any other phase coordinate. Thus even all cubic monomials fail on this weighted family, and fewer than L(L−1)/2 individual quartic monomials cannot replace the pair bank. This is a lower bound for individual monomial marks, not arbitrary aggregates of them.
