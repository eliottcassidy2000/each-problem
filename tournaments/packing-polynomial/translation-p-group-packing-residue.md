# A modular +1 identity on an actual tournament

Archive: [S18g](https://github.com/eliottcassidy2000/math/commit/5ceb7ff8d2d9b44b9e7131cff88b3aa94fcbcc88). The archive compares the empty cycle packing in Rédei's identity to the trivial summand of moonshine. A precise new arithmetic version is available without identifying the two theories.

**Theorem.** Let G be any finite abelian group of odd prime-power order N=p^a, a>=1, and T any Cayley tournament defined by a skew connection set D (one from each nonzero antipodal pair). Let P_T(z)=sum over collections of vertex-disjoint simple directed odd cycles of length >=3 of z^{number of cycles}, with empty collection included. Then
[
P_T(z) \equiv 1-2^{-1}z^{N/p}\pmod p.
]
In particular this entire polynomial residue is independent of the choice of D, not merely its evaluation P_T(2)=H(T).

Proof: G acts on the finite set of packings by translation, preserving number of cycles. Every non-singleton orbit has size divisible by p. A nonempty G-fixed packing covers all vertices by transitivity. Its directed successor is a permutation f commuting with every translation, hence f(x)=x+d, for one d in D. Conversely each d in D produces exactly this fixed packing, with N/ord(d) cycles, all of odd length >=3. Therefore modulo p, P_T(z)=1+sum_{j=1}^a (|G[p^j]|-|G[p^{j-1}]|)/2 z^{N/p^j}. For j>=2 both cardinalities are divisible by p; for j=1 the coefficient is -1/2. This proves the formula. No Fourier diagonalization or assumption of cyclic G is needed.

At z=2, Fermat's little theorem gives 2^{p^{a-1}}=2 mod p, so the residue vanishes, consistent with the free translation action on Hamilton paths. The polynomial result is stronger: all cycle-packing coefficients other than degree N/p vanish modulo p, apart from the constant 1. For example cyclic order 9, P(z)=1+z^3 mod3 for every skew connection set. For G=(Z/3)^2 the same holds although its translation cycle decomposition differs.

The fixed-packing argument is a physical orbit calculation, not moonshine. It parallels the recent [physical edge orbit census](https://github.com/eliottcassidy2000/each-problem/commit/99d2106f74cfeb5b08eb99188d2b13092dd835b4): quotient the actual named combinatorial objects before treating their numerical counts. The empty packing is the surviving constant, not a proof of a common cusp.

Scope: a finite abelian p-group, not general tournament order or a Chan–Pak claim.