# All-order skew-matching cycle classification and rarity of ambiguity (S240)

Source [THM-5101](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5101-paley-design-skew-matching-fibres-and-induced-path-actions.md) defines skew matchings and exactly enumerates Paley 7,11,19 fibres. New universal enumeration for a fixed matching difference permutation and random labelled tournament ambiguity. No Paley-specific fibre extrapolation.

Let T be a labelled tournament with adjacency A_{ij}. Its out-neighborhoods are distinct (for i->j, j belongs to row i but not row j). Work with the transpose incidence convention: assign incoming-neighborhood column pi(j) to label j, for a permutation pi. Compatibility means A_{i,pi(i)}=0 and A_{i,pi(j)}+A_{j,pi(i)}=1 for i!=j. This is precisely the skew matching condition for in-neighborhoods; transpose converts to the out-neighborhood version without changing the count.

**Exact classification.** For fixed pi of cycle lengths l_1,...,l_r, the number of T for which this is compatible is ZERO if any l_i even, and otherwise
2^{sum_{i<j} gcd(l_i,l_j)}.
More precisely, every pi-cycle is forced to be the alternating carousel in its named cyclic order, and between two cycles the binary arc matrix is constant on the sum of their two cyclic indices modulo the gcd of lengths. Each gcd-class is freely selectable.

Proof: on a cycle index cyclically with pi(i)=i+1. Diagonal condition gives A_{i,i+1}=0; the distinct-label condition with j=i+1 gives A_{i,i+2}=1 (for length>=3). In general where j!=pi(i), compatibility and antisymmetry give A_{i,pi(j)}=A_{pi(i),j}. For internal offset d>=3, d<l, this means A_{i,i+d}=A_{i+1,i+d-1}, reducing offset by2. Hence odd offsets have 0 and even offsets 1. If l even this contradicts antisymmetry (l=2 already diagonal contradiction); if odd it is consistent for all constraints, including wraparound. Singletons trivial. For different cycles, the matrix condition M_{u,v+1}=M_{u+1,v} makes it constant on orbits of translation (u,v)->(u+1,v-1) on Z_l x Z_m, exactly gcd(l,m) orbits identified by u+v mod gcd(l,m). Choose each bit freely; opposite orientation determined by transpose. These rules satisfy all compatibility equations. QED.

Therefore mean size of the matching fibre of a uniform random labelled tournament of order n is
E F(T)=2^-C(n,2) sum_(lambda odd partition n) (n!/z_lambda) 2^{sum_{i<j} gcd(l_i,l_j)}.
Here z_lambda=prod length^multiplicity multiplicity!, like Davis's A000568 Burnside formula, but each internal cycle orientation is forced rather than allowing 2^((l-1)/2) choices. This is an **exact different weighting**, not the same sequence. Controls: all 153 permutations over orders1..5 and all labelled T at each order, 124,469 permutation/board compatibility checks, zero discrepancies.

## Sharp asymptotic rarity

As n tends to infinity,
E[F(T)-1] ~ P(F(T)>1) ~ 2*C(n,3)*2^(-(2n-3)).
Proof: identity matching always compatible. Permutations moving exactly3 vertices are 3-cycles, count 2*C(n,3), each has probability 2^(-(2n-3)) by the formula. Every other nonidentity compatible pi has k>=5 moved names, with at most k/3 moved cycles r_m. Its orientation-bit loss relative to generic T is at least (k-r_m)(n-k/2): cross moved/fixed costs exactly (k-r_m)(n-k), within moved costs at least binom(k,2)-(r_m-1)k/2=k(k-r_m)/2. Thus at least (2k/3)(n-k/2). There are at most n^k choices; for 5<=k<=n/2, sum <=sum_(k>=5) (n 2^-n/2)^k, negligible compared with leading n³2^-2n. For k>n/2 use loss>=kn/3, yielding an even smaller remainder.

For a 3-cycle to be compatible, its three labels form a cyclic triangle module: every outside name sees them uniformly. Exactly ONE of the two rotations works on a cyclic triangle. Probability of that module on a named triple is (1/4)^(n-2), matching the above sum. Distinct cyclic triangle modules are disjoint: if intersection two, the outside third vertex of one sees two of its own triangle uniformly; if intersection one, the shared vertex has one in- and one out-neighbor in each triangle, forcing nonuniform incidence to the other module. Two disjoint cyclic modules have probability 2^(-(4n-12)) (four internal bits lost, eight cross bits, four per other vertex); summing over O(n^6) pairs is negligible. Bonferroni yields probability of at least one such module asymptotic to its expected count. Upper bound by expected total extra matchings proves the stated asymptotic. This gives an actual rarity law, not merely expectation.

Historical roots: S240 Paley matching restoration, S239 Davis marked cycle strata, S232 automorphism transport. Parmenides's cospectral templates illustrate why a coarse design need not determine its marked matching; here the ambiguity law is exactly Eulerian cycle-index geometry before averaging. The finite exceptionally large Paley fibres do not contradict rarity under unweighted labelled random boards.
