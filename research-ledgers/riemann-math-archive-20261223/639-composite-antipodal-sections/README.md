# Transfer 639 — composite ±-fibration and exact signed multiplier capacity

Source [Klein S322](https://github.com/eliottcassidy2000/math/commit/e7a096c56d5d0696570fac2df8a50afa008176e2): tournaments are sections of the antipodal map, and lonely-runner unit-clock witnesses depend on its base. Two corrections are essential. For odd composite q, a Cayley tournament is a section on *every nonzero residue*, not just the unit shell. The involution on nonzero residues is free for odd q, but the converse involution on isomorphism classes has fixed points at every order (the transitive tournament is self-converse). The mod-4 condition belongs to self-complementary undirected graphs, not self-converse tournaments. Below is the actual local-to-global obstruction for the signed multiplier action.

## Theorem 1: exact signed stabilizer size and maximal-section count

For odd q≥3 let U(q)=(Z/q)^×, and O(q) its unique odd-order Hall subgroup. A Cayley tournament is encoded by σ:(Z/q)\{0}→{±1}, σ(-x)=-σ(x). A multiplier a preserves or reverses the section if σ(ax)=σ(x) or σ(ax)=-σ(x) for every x. The latter is converse, not a second independent assignment since -1 always reverses.

Let P be the preserving subgroup and S the signed subgroup. Then S=P×⟨-1⟩. P has odd order: if P had an involution a≠1, then a≡-1 modulo some odd prime power dividing q by CRT, and on the corresponding order-p shell a takes x to -x, impossible for a preserving multiplier. Hence P≤O(q). Conversely every odd subgroup H≤O(q) acts in disjoint antipodal orbit pairs; an orbit cannot contain x and -x because the induced multiplier has odd order. Choose one bit in every paired orbit to obtain an H-preserving section. In particular P=O(q) is attained. Therefore the **maximum signed multiplier group order is 2·oddpart(φ(q))**, and the least signed index inside U(q) is 2^{v₂(φ(q))−1}.

The residue shell of additive order d|q, d>1, identifies with U(d) by x=(q/d)u. Reduction U(q)→U(d) is surjective by prime-power lifting and CRT, so O(q) reduces onto O(d). On this shell the paired orbit count is φ(d)/(2·oddpart(φ(d)))=2^{v₂(φ(d))−1}. Consequently the exact number of named sections attaining maximum signed symmetry is

  2^[ Σ_{d|q,d>1} 2^{v₂(φ(d))−1} ].

No assertion about arbitrary graph automorphism groups or Hamilton extremality is needed.

In particular the *whole* U(q) acts up to converse iff φ(q) has v₂=1, which for odd q occurs exactly at prime powers p^e with p≡3 mod4. There are precisely 2^e signed-invariant sections, one choice on every valuation shell, with the sign a↦Legendre(a mod p). A composite of two distinct primes always has v₂φ≥2, so full signed equivariance cannot hold even if both primes are 3 mod4. At q=15 maximum signed order 2, all 128 sections attain it; q=21 max order 6 with 16 maximizers; q=27 full order18 with eight maximizers. This is the actual composite prime-shell compatibility obstruction.

More generally for H≤O(q) prescribed, the number of sections fixed by H equals 2^[Σ_d φ(d)/(2|image_d H|)]. Exact preserving-subgroup counts follow by downward Möbius inversion on the subgroup poset of O(q). The formula is for named cyclic signings, not unlabeled A000568.

## Theorem 2: one marked multiplier, all divisors

For a unit a and prescribed sign s=+1 or -1, impose σ(ax)=sσ(x) on all nonzero residues. This is possible iff
- s=+1: ord_p(a) is odd at every prime p|q;
- s=-1: ord_p(a)≡2 mod4 at every prime p|q.

Necessity: restrict to the order-p shell. U(p) is cyclic. If ord_p(a)=r is even, a^{r/2}=-1; preserving is impossible, and reversing needs r/2 odd. An odd r cannot reverse because a^r fixes the shell. Conversely ord_{p^j}(a)/ord_p(a) is an odd p-power, and orders at general divisors d combine by lcm. In the preserving case all orders odd; in reversing case all have v₂=1, so a^{ord_d(a)/2}=-1 mod d simultaneously by CRT since each quotient of half-orders is odd. Thus on each shell we can propagate the prescribed sign along all orbits without conflict. Count the paired orbits:
- preserving: 2^[Σ_d φ(d)/(2 ord_d(a))];
- reversing: 2^[Σ_d φ(d)/ord_d(a)].
Failure of any condition gives zero. These are actual signed transports, not a guess from unit-shell count.

## Unit-clock base and higher clearance

Let threshold k/q with 1≤k≤q/2 and a range over U(q). For each speed v let g=gcd(v,q), d=q/g, b=v/g mod d. If d=1 no unit witness is possible. Otherwise the forbidden a are precisely the inverse pullback under U(q)→U(d) of
  {x∈U(d): g·min(bx mod d, d-(bx mod d))<k}.
All speeds impose intersections of their allowed pullbacks, and each is sign-invariant. This corrects/extends the source's proper-unit-deck criterion: at k=2, a nonzero nonunit gcd≥2 can never obstruct, and the sole other obstruction besides a zero speed residue is full occupancy of U(q)/±. At odd q, k=3 still does not see nonunit shells, but k=4 already sees the gcd3 shell. At q=15 and k=4 the speed banks (1,3) and (1,9) have identical unit deck, yet actual unit witnesses are {7,8} and {4,11} respectively; at k=2 their witness sets agree. Thus one must retain the named quotient base for each divisor rather than transplant an arbitrary sign section.

## Exact replay and connections
`python fibration.py`: 16,300 single-multiplier sign-propagation comparisons at odd q≤199; complete exhaustive named sections at odd q≤29 confirm max signed capacities, maximizer counts, full signed condition; 7,350 literal unit-clock comparisons and q=15 witness fixtures.
- [F6 index-256 coset phase](https://github.com/eliottcassidy2000/math/tree/main/sessions/2026-12-22_F6_base16_256_coset_degree_witness): a local fixed-coset palette carries a real subgroup-index entrance; the signed analogue is the forced index 2^{v₂φ−1}, with every divisor shell retained.
- [S57 reverse-Markov max-gap reduction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24874-L24887): physical unit-clock good flags are not a mean density; the named shell pullback is the finite exact register.
- [S14 A000568 Burnside correction](https://github.com/eliottcassidy2000/math/commit/376455ac23dfa948de5f6c35f4eddb2c985c4f33): complement pairing alone cannot show evenness, due to self-converse classes. The present odd subgroup Möbius formula is instead exact for named cyclic sections and separates quotient and signed action.
- Peer's [Singer 9/17 signed-generator obstruction](https://github.com/eliottcassidy2000/each-problem/commit/be2322bbfd89cc4c3d115b31f7a25e505f4ab160) excludes respecting two generators on a projective carrier. The current cyclic carrier classifies its signed multiplicative capacity and pinpoints two distinct primes as a full-symmetry obstruction. Can its exact shell index serve as a complexity statistic for marked cyclic lifts on noncyclic groups?

Index 4203, stable source klein:2026-07-18:S322; transfer 639/5047. No general LRC or Fermat-prime claim.
