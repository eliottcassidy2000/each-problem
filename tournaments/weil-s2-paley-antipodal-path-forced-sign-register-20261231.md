# Paley endpoint Hamilton-path parity through a forced-sign half tournament

Transfer 769, wrapped index 1, kind-pasteur 2026-03-05 S2. [Mathematical receipt](https://github.com/eliottcassidy2000/math/commit/fa056c059cf32a7dc00df61436eb14949fde6b74); [administrative same-session receipt](https://github.com/eliottcassidy2000/math/commit/4e6262b79bcfefd44b506c19ccc8ecd0463f9d98). S2 refuted the conjectured H(T11)=4455 by exact H=95095=55*1729. Here the half-size signed register is an exact parity observer, not a closed formula for H(T_p).

Let p=3 mod4 prime, m=(p-1)/2 and Paley edges x->y when chi(y-x)=+1. Fix endpoints a,-a with midpoint zero, a nonzero. On Hamilton paths between those endpoints the map reverse the order and negate each vertex is a literal involution, since negation reverses every arc. Its fixed paths are exactly
 (a=v_1,v_2,...,v_m,0,-v_m,...,-v_2,-a),
where v_i chooses one signed representative from each antipodal pair. Choose the quadratic residues u as positive representatives of the pairs {u,-u} (possible because -1 is nonsquare).

**Forced-sign compiler.** For two distinct positive representatives u,v, put A=1[chi(v-u)=1], B=1[chi(-v-u)=1]. The matrix of legal arcs from signed u to signed v is
 [[A,B],[1-B,1-A]].
If A=B it forces the sign of u alone (positive iff A=1). If A!=B it forces the sign of v alone (positive iff A=1). Thus *every* adjacent pair order imposes one unary sign constraint and no joint sign constraint. This is the rank-one property of the 2x2 matrix, valid over the integers. For each ordering of all m antipodal pairs starting at the marked pair of a, add the fixed initial sign and the final sign (negative: -u->0). If a pair receives conflicting signs there are no fixed paths for that order; otherwise there are precisely 2^f, where f is the number of unconstrained pairs. Sum those weights to obtain the exact fixed-path count F(a). The ordinary endpoint Hamilton-path count H(a,-a) satisfies H(a,-a)=F(a) mod 2 by the involution.

**Literal quotient tournament and parity peak.** Mark the pair-to-pair edge toward the pair whose sign is forced. This direction is independent of the order in which the pairs are visited: reversing an arc transposes the complementary 2x2 matrix and flips the required sign. The arrow from pair u to pair v occurs iff chi(u^2-v^2)=-1 iff chi(v^2-u^2)=1. Thus the auxiliary tournament on squared representatives is exactly the Paley subtournament induced on the QR shore. Squaring is a bijection there because m is odd.

An ordering contributes odd weight iff the constraints are consistent and f=0. Label its successive pair arrows R (toward next) or L (toward prior). Since interior pairs need at least one incoming mark, the string cannot contain LR. So the parity-relevant orders are precisely the two inward directed paths to one peak, including the cases with an empty shore, subject to the signed consistency test. There are m+1 sign constraints for m variables, so the one repeated forced site is exactly the peak (possibly an endpoint); all other sites are forced once. It suffices to test the two prescriptions there. No claim that a scalar unmarked pair-graph orientation alone resolves that sign.

Controls:
| p | F(+1) | F(-1) | H(1,-1) | H(-1,1) | H(T_p)/[p*m] |
|---|---:|---:|---:|---:|---:|
|3|0|1|0|1|1|
|7|2|1|8|1|9|
|11|20|17|628|1101|1729|
|19|32282|31391|3040229428|3817640437|6857869865|

The half-word forced-sign compiler was compared against direct signed half-path DFS for each p, and the last two columns against independent full path subset DP from vertex 0 (translate endpoints). All counts are exact integers; for p<=19 even the upper bound 18! on a fixed-start count lies below the exact Float64 integer ceiling 2^53. H(T19)=1,172,695,746,915. This is a replay of finite Hamilton counts, not a priority claim.

Replay recurrence: for each pair order with the first pair fixed, maintain an array of m marks in {0,+1,-1}. Set start to sign(a), last to -1. For consecutive indices i,j, compute A,B as above, impose sign 2A-1 on i if A=B, else on j, reject conflicts. Add 2^(#zero marks). Direct independent DFS visits a legal representative of each unused pair and finally checks the arc to zero. Full path DP starts at 0 and extends only by unused vertices along arcs; the endpoint count for +1 to -1 translates to 0 to p-2, and -1 to +1 to 0 to 2. Square-multiplier automorphisms imply the sum of those two counts is H(T_p)/(p*m) as the two differences belong to opposite residue classes.

Three archive lenses: [binary tournament cycle signed path correction](https://github.com/eliottcassidy2000/math/commit/5993964f0820e7072f449c5a8ab862bb2970f85d), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), and [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). The [affine triple-deletion orbits](https://github.com/eliottcassidy2000/each-problem/commit/cf7ef59d6221dfc9b78ce50d5971463591dcb916) retain a different half-size symmetry register, while the previous complementary-skew deck loses the forced signs altogether.

Open: the tables suggest F(+1) even and F(-1) odd for these four primes, but the proof gives only a precise signed peak reduction, not a universal endpoint parity law. No general Hamilton-path formula or Chan-Pak solution follows.
