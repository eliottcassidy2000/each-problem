# An exact named partition function for all A-root orthogonality graphs

Archive [S18z](https://github.com/eliottcassidy2000/math/commit/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4) correctly retains Petersen = A4 root orthogonality graph. The following is an all-order exact weighted extension, valid also when some roots are omitted.

Let E be any subset of unordered pairs of [n], and take positive roots e_i-e_j, i<j, indexed by E. Distinct roots are orthogonal iff their pairs are disjoint. So the root orthogonality graph is the disjointness graph of E. Give each edge a formal variable z_e. The multivariate independence enumerator is
[
I=1+\sum_{e\in E}z_e+\sum_{v}\left(\prod_{e\ni v}(1+z_e)-1-\sum_{e\ni v}z_e\right)+\sum_{\{a,b,c\}:ab,bc,ca\in E}z_{ab}z_{bc}z_{ca}.
]
Proof: independent sets in the disjointness graph are pairwise intersecting edge families. Every family of at least two distinct edges sharing a common vertex is counted at exactly that vertex. If there is no common vertex, pick two edges ab,ac; any edge meeting both without containing a must be bc. Every edge meeting all three of ab,ac,bc is one of those three. Thus the only remaining families consist of literal triangles. The formula records each set exactly once, over every coefficient ring, without any spectral diagonalization.

For complete K_n with common z:
[
I(K(n,2),z)=1+\binom n2 z+n[(1+z)^{n-1}-1-(n-1)z]+\binom n3 z^3.
]
In particular Petersen has I=1+10z+30z²+30z³+5z⁴, I(2)=461. For n>=5, maximum independent sets are exactly the n vertex stars (n-1 roots each); at n=4 the additional four triangle families tie the stars. This is the actual 4->5 rigidity transition of A-root orthogonality, despite the numerical parallels to Moore degrees or Fermat primes. At n=3 the entire three-edge triangle is independent.

For arbitrary E one recovers the full triangle-support contribution by subtracting its star products, so keeping named weights is stronger than merely taking the numerical activity z. The [six-mark Petersen kernel](https://github.com/eliottcassidy2000/each-problem/commit/16f0e7bda5e18d3d5d9f9deeab15270731ece540) and the Baer pencil reconstruction likewise distinguish a named support from an unmarked statistic. This is a root/contact graph identity, not a tournament Hamilton-path formula.