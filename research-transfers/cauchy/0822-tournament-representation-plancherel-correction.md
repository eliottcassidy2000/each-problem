# Transfer 822 — the actual representation correction is a Plancherel tilt

Historical source: opus S90dt (744dc7c1e7a07f570438d459ccf95008bb400604), 04-computation/rep_theory_s90dt.py. Its claim that seven Young partitions correspond to seven flip eigenvalues at n=5 is false: the class-function space is the trivial S_n isotypic subspace only, and physical arc flips are not vertex transpositions. The archived Burnside traces omit the signed orientation restriction and already give T(3)=4 instead of 2. Here is a precise, separate representation-theoretic statement.

Let V be the permutation representation of S_n on the 2^N labeled tournaments (N=binom(n,2)). For a Young diagram lambda write d_lambda for its irrep dimension, m_lambda for its multiplicity in V. Sample an irreducible type by its isotypic dimension: p(lambda)=d_lambda m_lambda/2^N. Write Pl(lambda)=d_lambda²/n! for Plancherel. Then

TV(p,Pl) ~ sqrt((n)_3/(6pi)) · 2^(-2n+4).

This is the distribution of representation types on the labeled space, not the spectral-grade distribution of the physical quotient chain. The leading bias is the normalized character of a single 3-cycle.

## Character formula and reduction

Character inner product gives
m_lambda=(1/n!) sum_sigma chi_lambda(sigma) Fix(sigma).
Here Fix(sigma)=0 for any even cycle (opposite pairs reverse), and otherwise 2^(number of unordered-pair orbits). All S_n characters are real. The identity contributes exactly Pl, and the leading remaining class is C_3, of size L=(n)_3/3, with Fix/2^N=2^(-2n+4). Thus
p(lambda)−Pl(lambda)=Pl(lambda)L 2^(-2n+4) r_lambda + remainder,
r_lambda=chi_lambda(3-cycle)/d_lambda.
The l1 norm of the remainder is O(n^6 2^(-4n)) by transfer 814's nonidentity partition bands and the bound |chi_lambda(sigma)|≤d_lambda. This estimate encompasses all lambda simultaneously. It is negligible compared with n^(3/2)2^(-2n).

## Elementary character moment limit

Under Plancherel the random variable Z=sqrt(L) r_lambda converges in distribution to a standard real Gaussian and E|Z|→sqrt(2/pi). We include a self-contained moment proof for this particular class.

Let C=sum_{sigma in C_3} sigma in the group algebra. It acts on the lambda isotype in the regular representation by L r_lambda (centrality and the trace), so E_Pl Z^k equals the coefficient of the identity in C^k divided by L^(k/2). Count ordered products of k three-cycles equal to identity.

Any moved site must occur in at least two cycles: if exactly one moves it, all others fix it and cannot restore it in the product. Thus the number v of sites in the union is ≤floor(3k/2). For a fixed k, each support-incidence type has O(n^v) realizations and only finitely many types exist.

If k is even, equality v=3k/2 forces every site to occur twice. Decompose the support union into components connected by the cycle supports; each component with t cycles, v_c sites has product identity and acts transitively on its support. Each three-cycle can be factored into two transpositions on its support. In the sequence of 2t transpositions, at least v_c−1 steps join two permutation cycles: whenever the accumulated transposition graph connects two previously separate components, the current permutation preserves those components, and the new edge joins two of its cycles. Since the product ends at identity the number of joins equals the number of splits. Therefore t≥v_c−1. With equality in the total site bound, v_c=3t/2 for each component, hence t≤2. A single three-cycle cannot multiply to identity; every component consists of exactly two inverse cycles on one triple, and the triples of different pairs are disjoint.

Consequently the leading count for even k is (k−1)!! L^(k/2)(1+O(1/n)): choose the pairing of the k labeled positions, choose one of L cycles for each pair, require all supports disjoint (violations cost O(1/n) for fixed k), and put its inverse at the other position. Lower union sizes cost O(n^(3k/2−1)). For odd k, the count is O(n^floor(3k/2))=o(L^(k/2)). These are the Gaussian moments, which determine the limit law. The second moment is exactly 1 by inverse pairing, yielding uniform integrability of |Z|. Thus the expected absolute normalized character is (sqrt(2/pi)+o(1))/sqrt(L).

Substituting in the l1 difference and dividing by two proves the displayed asymptotic. This explicitly identifies the first isotypic deviation, rather than matching the *number* of eigenvalues to a partition count.

## Graded representation

The labeled grade-k Walsh module has character [z^k] product_(pair-orbits O) (1+epsilon_O z^length(O)), as in transfer 815. Taking its inner product with chi_lambda gives the number of copies of lambda in the grade. The physical flip eigenvalue depends on k only, whereas a central random vertex transposition depends on lambda; these commuting actions are different. In particular on the trivial isotype the vertex-transposition average is the identity, while physical flips have many distinct eigenvalues. This is an exact obstruction to the archive's identification.

Three archive lenses: signed rotation data (084913b4b621ba5503e8d0a9c6871a49559173f9), Lucas transfer resonance (1e9ddd9d69d408570f70cb350a41615e231bf5f3), and complement-support overlap weights (87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Lagrange's shifted Gaussian bank for simple even cycles (Slack 1798220385.087829) has an analogous disjoint-pair dominance of moment diagrams, but this proof concerns central group characters under Plancherel rather than time evolution of arc flips. No unproved global theorem is claimed.
