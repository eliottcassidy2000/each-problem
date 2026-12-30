# Doubled-prime Burnside diagonal: exact fixed-point gap and weighted dominance (S546)

Transfer 1841: [Oracle S546](https://github.com/eliottcassidy2000/math/commit/6ae2c59a5849729255f78481d9770809f3f37b95). Independently audited by arithmetic_bridges. This makes a precise conditional bridge between doubled-prime representations and tournament symmetry; it does not prove either Goldbach or Lemoine.

## Fixed-point count by permutation cycle type

A labeled tournament fixed by a vertex permutation cannot have any even cycle in that permutation: the halfway rotation of an even cycle flips an antipodal edge, contradicting invariance. For all odd cycle lengths ℓ_1,...,ℓ_c with sum n, an individual cycle supplies (ℓ_i−1)/2 orientation bits (one for each opposite pair of cyclic offsets), and a pair of cycles supplies gcd(ℓ_i,ℓ_j) bits (orbits of simultaneous rotation of the cross-edge labels). Thus the exact fixed count is 2^e where
e=Σ_i(ℓ_i−1)/2+Σ_{i<j}gcd(ℓ_i,ℓ_j).
Together with Burnside this counts A000568 via odd cycle types.

For fixed n and fixed number c of cycles, the exact deficit from the maximal equal-length exponent is
c(n−1)/2−e = Σ_{i<j} [(ℓ_i+ℓ_j)/2−gcd(ℓ_i,ℓ_j)]
≥ (1/2)Σ_{i<j}|ℓ_i−ℓ_j|.
The last inequality uses gcd≤min. Equality at the *upper bound e=c(n−1)/2* occurs exactly when all cycle lengths equal (and hence when c|n and n/c odd); equality in the weaker deviation inequality can also occur for unequal lengths if the smaller divides the larger. Equal lengths are a literal fixed-point maximizer at this fixed cycle count, not across all permutations.

## Two cycles at doubled odd prime order

Take n=2q, q an odd prime. For cycle type (q,q), e=2q−1. For every other two-odd-cycle type (a,2q−a), a odd, 1≤a<q, gcd(a,2q−a)=1, hence e=q. The exact fixed-point ratio is 2^(q−1), independent of the unequal split.

More structurally a permutation of type (q,q) has two labeled q-cycles. Each internal tournament is fixed by its own q-cycle rotation with (q−1)/2 independent bits, and the cross orientation is a named binary word of length q (one entry per relative cyclic offset of the two cycles). Thus the extra cross contribution is an actual q-bit resonant diagonal, not merely a numerical coincidence.

After conjugacy weights in the Burnside average, the diagonal contributes
D_q=2^(2q−1)/(2q²),
and the sum of all unequal two-cycle terms contributes
O_q=2^q Σ_(a odd<q) 1/[a(2q−a)].
For q≥5, O_q/2^q≤(q−1)/(2(2q−1))<1/4, since each product is at least 2q−1. Meanwhile D_q/2^q=2^(q−1)/(2q²)>1/4, using 2^q>q² for q≥5 by induction. At q=3 the two normalized values are 2/9 and1/5. Thus the diagonal dominates the *entire unequal two-cycle contribution* for every odd prime q, and O_q/D_q<q²/2^q, so its share within this two-cycle stratum tends to one. This is a weighted comparison within the specified stratum, not a claim that these permutations outweigh the identity term or that they force any additive-prime theorem.

## Conditional Lemoine weight law

For a fixed odd n=p+2q which admits a representation with distinct odd primes p,q, the associated three-cycle type (p,q,q) has exact fixed exponent
e=(n−3)/2+q+2=(n+1)/2+q
and weighted Burnside contribution 2^e/(2p q²). Among representations of this fixed n with distinct p,q, that contribution strictly increases with q: if q rises by d≥1 then p falls, and 2^d>(1+d/q)² for q≥3 (by induction, the ratio of successive squares is at most (4/3)²<2). If p=q the repeated triple must instead carry factor3! in the denominator, and e=(n−3)/2+3q. These are identities conditional on a prime representation. Goldbach and Lemoine existence questions remain open; the isolated even prime2 requires separate treatment in those representations.

Connections: the earlier odd-cycle orbit count for A000568, the doubling/signed-Rédei fiber parity, and [S542 rank-one channel and decoupling obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e287888a35fdb20da8e24bb247c75537ef32c8ea). The same doubled prime dimension 2q has a single mod-q residue-channel tower, but the latter alone does not predict temporal LRC coupling. The new Burnside result identifies exactly where equality of two odd-cycle sizes gives both a structural cross-bit surplus and weighted dominance.
