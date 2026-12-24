# Opus 2026-10-14 S33: all prime-power multiplier stabilizer inventories and Fermat anomaly rate

Chronological index 4810. [Audited S33](https://github.com/eliottcassidy2000/math/commit/83bac831b138c007bca47154d80fb9e314093145) connects prime Fermat rigidity and the Wieferich orbit jump at p². We give the complete marked multiplier-stabilizer distribution on every odd prime power, not a solution of the sixth Fermat-prime problem and not a full automorphism classification for composite circulants.

Let N=p^e, circulant connection set S choose exactly one of each pair {x,−x} of nonzero residues. The multiplier group G=(Z/N)^× is cyclic of order phi(N). Its stabilizer of S cannot have even order (would contain −1). For each odd divisor d of phi(N), write d=b p^a with b|p−1, 0<=a<=e−1. Let G_d be the unique subgroup of order d. On valuation layer corresponding to units mod p^j, reduction of G_d has order b p^max(0,a−e+j), hence action free with that orbit length. Every orbit has odd cardinality and comes in a distinct negative partner (no element of G_d can send a nonzero residue to its negative in any layer). Thus fixed connection sets number F(d)=2^E(d), where

E(d) = sum_(j=1)^e phi(p^j)/(2 b p^max(0,a−e+j))
     = [p^(e-a)−1 + a(p−1)p^(e-a−1)]/(2b).

The exact count with stabilizer size d is N_d=sum_(d|h|oddpart(phi(N))) mu(h/d) F(h), by divisor Möbius inversion. The number of marked multiplier orbits of that stabilizer type is d N_d/phi(N). This last count does not identify possible non-affine isomorphisms when e>1.

## Fermat-prime powers: sharp probability of genuinely nontrivial multiplier support
If p−1 is a power of two, the odd subgroup lattice is a chain of p-powers. For e>=2, nontrivial stabilizer iff invariant under the unique order-p subgroup. Exactly 2^E(p) such labelled choices, fraction
2^[-(p−1)^2 p^(e−2)/2].
For 1<=a<e−1, N_(p^a)=2^E(p^a)−2^E(p^(a+1)), with top N_(p^(e−1))=2^E(p^(e−1)). All choices outside the order-p fixed set have trivial multiplier stabilizer. This is an explicit sharp rare-anomaly law on prime powers of ANY Fermat prime, including a hypothetical sixth.

If p−1 has an odd prime divisor ell, its least such ell dominates the p-symmetry layer as e grows: E(ell)~p^e/(2ell), while E(p)~(2p−1)p^(e−2)/2. Since ell<=(p−1)/2, 1/ell>(2p−1)/p², so the leading rare stabilizer is the smallest odd prime factor of p−1, not p. Subgroups of larger odd order have strictly smaller fixed sets. This is a clean distinction between an ordinary prime and a Fermat prime along the prime-power tower.

## Literal census
All 64,382 connection sets for (p,e)=(3,1),(3,2),(3,3),(5,1),(5,2),(7,1),(11,1),(13,1),(17,1),(19,1),(23,1),(29,1),(31,1), with all odd-order unit multipliers explicitly tested. For 27 exact nontrivial inventories N_3=120,N_9=8 and N_1=8064; for 25 N_5=16,N_1=4080; for 31 N_3=30,N_5=6,N_15=2,N_1=32730. All exact inversion formulas matched. At prime order the earlier Akin/Alspach theorem identifies full stabilizer; composite-order claims here deliberately do not.

Contrast [the prime-power collector barrier of S32 in each-problem](https://github.com/eliottcassidy2000/math/commit/508c47d3f1ccc58b9c5149eb681e3de28f18879f): the doubling order controls available residue digits, while this count depends on odd subgroup valuations independently of whether 2 generates them. The peer [prime-power section-word filtration](https://github.com/eliottcassidy2000/each-problem/commit/5f84f6be2b158748b3819d3ba1aadc3f5a0d2ead) also illustrates why closing only one depth does not identify the full tower. No new Fermat primality observation follows.
