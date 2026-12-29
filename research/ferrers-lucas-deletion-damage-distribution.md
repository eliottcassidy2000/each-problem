# Lucas tilings count the whole marked Ferrers deletion-damage distribution

Combines the exact canonical-cycle damage register https://github.com/eliottcassidy2000/each-problem/commit/118dc2519402b53881a0a157c2f87dd1d46bc0a9 with the Lucas bijection https://app.slack.com/archives/C0CR5PHT4LR/p1798578904518979 and full excess-one connectivity https://app.slack.com/archives/C0CR5PHT4LR/p1798578872987539. Work at n=2k+1 and choose uniformly among the n-labeled one-extra repairs. Standard Fibonacci F_0=0,F_1=1.

Fix a deletion card D with |D|<k, and write S(D) for the directed edges of its original canonical cyclic Hamilton cycle. For e=u→v of positive clockwise gap g<=k, the number of repairs containing that reversal edge is exactly F_(2g). Indeed the relabeling x→-2x sends this edge to a clockwise gap n-2g. Force a monomer at each transformed endpoint and force the n-2g-1 intervening sites to be consecutive dominoes. There remain exactly 2g-1 free sites forming one path between the endpoints' other sides. This path has F_(2g) monomer–domino tilings. Since that path has odd length, each tiling has at least one more monomer, so the forbidden one-monomer cases do not occur.

Consequently the expected number of changed canonical arcs is (sum_{e in S(D)}F_(2g_e))/(Lucas_n-n). Summing this damage with multiplicity over all cards of size t and all repairs gives
    n sum_{g=1}^{t+1} F_(2g) binom(n-g-1,t-g+1).
For each starting vertex and gap g, force g-1 interior sites deleted, forbid deleting the endpoints, then choose arbitrary remaining deletions.

The entire distribution can be kept. For J contained in S(D), force the marked monomers and dominoes of every edge in J as above. If any forced tiles overlap incompatibly, set N(J)=0. Otherwise the unforced sites split into paths of lengths m_i, and N(J)=product_i F_(m_i+1). Shared matching forced tiles only count once. For J empty, use N(empty)=Lucas_n-n rather than a path product. Then the counting polynomial for z^{number of changed canonical arcs} is
    sum_{J subset S(D)} (z-1)^|J| N(J).
This is the elementary product expansion over arc indicators. Substituting z=0 counts precisely the repairs preserving the named canonical cycle on that card. It does not count all surviving Hamilton cycles (every repaired card remains Hamiltonian by the full connectivity theorem).
