# Good moduli localize congruent-batch nonintegrality to one progression

Take disjoint 3-AP-free A,B with B⊂x+D Z, where D is odd. Remove the forced old completions of pairs from B and use the [ordinary-residue blocker template](https://github.com/eliottcassidy2000/each-problem/commit/a1662ed2535ad05c75d8435f7e2b1e8c125d81dc) with doubling and reflection. Write F for the already forced deletion charge (or count in the unit case).

## Classification of moduli good simultaneously on all nonzero residues
The nonzero part of the entire template is bipartite iff
```
v₂(ord_p 2) = 1  for every prime p dividing D.
```
Necessity follows by restricting to residues of additive order p. The unit group modulo the odd prime p is cyclic, so if the order of 2 is odd its doubling cycle is odd, and if the order is even then −1 is precisely the halfway power. Bipartiteness with reflection requires the halfway exponent to be odd.

For sufficiency, every order modulo p^a differs from the order modulo p by a power of p, because the reduction kernel has p-power order. For any m|D, m>1, the local orders are 2t_i with all t_i odd. Put T=lcm(t_i). Then T odd and 2^T=−1 modulo every local factor, hence modulo m; the full order is 2T. On the H-orbit whose elements have additive order m, the full color is exponent parity in the orbit of 2: both doubling and reflection change it. Thus the nonzero template is bipartite. The condition includes every odd D supported on primes p≡3 mod8: Euler's criterion forces 2^( (p−1)/2 )=−1, and (p−1)/2 is odd. For these primes a direct color is the Legendre symbol of the first nonzero local digit, retaining the least p whose prime-power component is nonzero; multiplication by 2 and −1 change exactly that color. We checked all 256 odd D≤511 against explicit bipartiteness of the nonzero template; exactly 50 passed, including D=1 vacuously.

## Matching certificate at actual maxima
Since D is odd, the zero residue fiber cannot touch the other fibers: 2r=0 implies r=0, as does −r=0. The zero fiber consists of the old sites in x+D Z itself. Its exact blocker's minimum cover is the original insertion-repair problem on that single rescaled progression. Off the zero fiber, weighted vertex cover is one min-cut. For unit weights the exact nonforced cost is
```
τ(G)=ν(G_off)+τ(G_core),
```
by König's theorem. Thus an actual extremal A in an interval of N integer positions, when the batch is inserted in an ambient interval whose extremal increase is Δ, must have a literal matching of size at least
```
max(0, |B|−F−τ(G_core)−Δ)
 ≥ max(0, |B|−F−r₃(ceil(N/D))−Δ).
```
If there is no surviving old point in the residue of the batch, this is exactly the matching lower bound |B|−F−Δ; no fractional ambiguity remains. For arbitrary weights the full cover LP integrality gap is at most half the total surviving old weight in the zero fiber, and more sharply half the weight of its 1/2 variables in any optimal half-integral LP solution: round those up only in the core, and use an integral optimum of the off-core LP. For a modulus with a good divisor P one may apply the same result modulo P, with B still congruent and the larger core x+P Z.

This is a progression-specific necessary condition for every actual extremizer and every prescribed congruent batch in these moduli. It neither constructs an improving batch nor proves either signed mean of the [fixed-length asymptotic criterion](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

Archive parallels: [relation-type harmonic failure](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25776-L25785) warns against retaining just one prime-local read; here composition across all divisors is proved. [Active-owner normal fan](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46584-L46593) motivates isolating the actual core that can carry nonintegrality. [Named disjoint-position identity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68172-L68181) suggests keeping a physical matching rather than adding overlapping pair witnesses.
