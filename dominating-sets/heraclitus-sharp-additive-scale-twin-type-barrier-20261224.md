# Sharpen S260 prime domination twin-type information barrier to a constant-width threshold

Peer sources read in full: Kaczynski/Hadamard a2e0ca1a8ff8106557806a0e2692aad366050ef4, dominating-sets/archive-S260-bipartite-spectrum-1125-and-twin-type-barrier.md; Littlewood d61950baef1506ae3dfacd8a5f3daa53576e5d14, research/littlewood-s277-sharp-minimum-burnside-sector-asymptotic-20261224.md. The first counts labeled type matrices and independent multiplicities; the second emphasizes exact multiplicity factorial tariffs. Combine them with weighted Burnside and the known all-order lower bound (Wagner, as cited in the peer source).

Let X→∞, L=log₂ X, α=3/log₂5. For every fixed ε>0, almost every prime <=X has NO bipartite domination-count witness with at most
   2√L − c_* − ε
false-twin types, where c_* = 4/ln2 + 2 log₂(α/2) = 4.5100585735... .
This sharpens the prior (2−ε)√L cutoff to an additive constant-width information barrier. It is a lower bound on required type count, not an existence or optimality claim.

Proof. Prime count requires one connected nontrivial component, ignoring isolates. The Wagner bound quoted in the peer source implies d(G)≥5^(n/3) for no isolates: in the other two congruence classes 9>5^(4/3), 3>5^(2/3). Thus total vertex order n≤M=floor(α L). For p left and q right false-twin types, t=p+q, every positive type multiplicity vector with total≤M has exactly binom(M,t) possible choices (stars and bars with slack). Up to rearranging types, the witness arises from a p×q binary matrix and its t weights; we may count ALL such weighted orbits, even invalid/nonconnected repeat types, to upper-bound distinct counts. Separate shore swapping can only lower counts.

Burnside bound for S_p×S_q: if the permutations move a and b sites, the number of nonfixed cells is aq+bp−ab≥(aq+bp)/2; their cell orbits have length>=2, so fixed binary matrices ≤2^(pq−(aq+bp)/4). Fixed weight lists ≤binom(M,t). Number of permutations moving a,b sites ≤p^a q^b. For min(p,q)≥t/4 and t≥√L, both tend to infinity at comparable √L rate and summing these bounds over a,b gives a factor 1+o(1) (geometric ratios p2^(−q/4),q2^(−p/4) both vanish exponentially). Thus
  #orbits(p,q) ≤ (1+o(1)) 2^(pq) binom(M,t)/(p!q!).
Unbalanced shores min(p,q)<t/4 give pq≤3t²/16, so even the crude labeled count with extra O(t log L) bits is o(X/log X) when t<=2√L+O(1); likewise t<√L. For remaining balanced shores, at fixed t the bound is maximized by p,q nearest t/2, since pq maximized and p!q! minimized there.

Use Stirling (or log binomial expansion since t=O(√L)):
log₂ upper ≤ t²/4 + t log₂ M −2t log₂ t + t + 2t log₂ e + O(log L),
uniform for √L≤t≤2√L+O(1). The continuous main expression has positive derivative there for large L, so maximum at the largest allowed t; dropping integer rounding gives a safe upper bound. At t=2√L−c_*−ε this is L−ε√L+O(log L), since t log₂ M−2t log₂ t+t at t≈2√L equals 2√L(log₂ α−1)+O(1). Sum over O(L) choices of p,q,t still gives o(X/log X). By PNT this excludes all but o(π(X)) primes. The use of exact quotient orbit factors, not an assumption that every graph is asymmetric, is what cancels the previous O(√L log L) uncertainty.

Also, among t≈2√L+O(1) candidates an imposed imbalance Δ=p−q costs Δ²/4 bits. The same bound shows for any fixed t<=2√L+C, a bank with |Δ|≥K L^(1/4) is unable to account for generic primes when K²/4>C+c_* (take strict margin): balanced type count and balanced multiplicity budget are genuinely independent restrictions. This is a second-order geometry of the resource frontier.

Archive comparisons: Littlewood S277 factorial-versus-gcd budget, S20bh actual signed cube orbit not naive quotient, S20bf score-face block factorization. The numeric 4.510... is a derived threshold, not an arbitrary match. The exact finite cutoff below1125 and four missing values remain the peer's theorem and are not extended here.
