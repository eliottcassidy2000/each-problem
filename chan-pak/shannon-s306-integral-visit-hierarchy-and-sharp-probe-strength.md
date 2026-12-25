# Integral visit hierarchy and sharp detector strength

Transfer S306, 2026-12-25. [Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session306_relative_isolators_20261113/RELATIVE.md) proves normalized path-cover observational equivalence over the rationals with exterior budget m. The following strengthens it to an exact integral row lattice, and computes the maximum coefficient of the deepest new register when the exterior is minimal or one site larger.

## Integral theorem

Write J=floor(m/2)+1 and a_j(Q) for the number of spanning skeletons with j separated visits to a uniform substituted root block, so H(Q[v←B])=Σ a_j F_j(B). In every skeleton freely permute its j−1 **named** nonempty internal excursions, keeping prefix and suffix fixed. Each excursion starts at an out-neighbor of v and ends at an in-neighbor. The group S_(j−1) acts freely, therefore (j−1)! divides every a_j(Q), in every context, not just the cyclic probes. There is no dependence on characteristic.

For each r=0,...,J−1, construct Q_r with 2r exterior vertices, r on each shore O,I, and cross-return graph exactly one perfect matching: orient O_i→I_i, all off-diagonal arcs I_i→O_j, with arbitrary transitive orders inside both shores. The vertex v beats O and loses to I. For r>0 this is strong, since v→O_i→I_i→v goes through every exterior vertex. At deepest possible r+1 visits, all r excursions must use exactly two exterior vertices and no prefix or suffix is possible. Thus a_(r+1)=r!, the number of ordered uses of the one matching. No larger coordinate is present. Q_0 is a single vertex (a_1=1).

Consequently their row matrix after dividing column j by (j−1)! is integral lower unit-triangular, so these J physical contexts generate exactly the full context lattice
L_m = ⊕_(j=1)^J (j−1)! Z e_j.
This is also the Smith diagonal (factorials divide successively). The rational rank from S306 remains J, but an integer modular read has factorial loss: all context counts of two blocks agree modulo M iff (j−1)!(F_j(B)−F_j(B'))≡0 mod M for each j≤J. For normalized responses use a common denominator, or work modulo primes coprime to F_1 of both blocks. If instead U_j=F_j/j! counts unordered nonempty covers, the integral detector lattice in U-coordinates has Smith factors j!(j−1)!. This is an exact observer-kernel statement, not a claim that arbitrary integer coordinate differences are physically realizable.

At prime p, the number of independent raw F-coordinate linear directions surviving reduction is min(J,p); for U it is min(J,p−1). The first absent raw-F direction is j=p+1 even with unlimited extra context sites, since all rows have the same factorial divisibility. Over p^e the residual modulus in raw direction j is p^{max(0,e−v_p((j−1)!))}, with v_p given by Legendre's formula. This answers the integral version of the visit hierarchy without relying on the cyclic probes' square-factorial diagonal.

## Maximum signal at equal small cost

For m=2r minimal exterior, a_(r+1)=r!·M_r(G), where G is the return bipartite graph O→I, M_r the perfect-matching count (zero unless both shores have r vertices). Maximal coefficient (r!)² occurs exactly at complete crossing for r≥1. The one-matching probe minimizes the nonzero coefficient while complete crossing maximizes the absolute signal if lower registers already agree.

For m=2r+1 (r≥1), both shores must have at least r vertices or the deepest coordinate is zero. Suppose |O|=r+1, |I|=r. Every skeleton of r+1 visits uses r disjoint crossing edges; each interior excursion has length 2 or exactly one has length 3. Let M range over matchings of size r, x its unique unused out-neighbor. The actual contiguous crossing edges of the skeleton uniquely identify M. The spare x can appear after the final root slot, or immediately before a matched out-endpoint u with x→u (then the three-vertex excursion is x,u,I_partner). It cannot be in the prefix (does not beat v), or after an in-neighbor inside the excursion (would not end in I). Thus
a_(r+1) = r! Σ_M (1+d^+_O(x)).
The converse case |I|=r+1 uses 1+d^-_I(x), with prefix instead of suffix. For fixed leftover x at most r! matchings exist, and Σ_x (1+d^+(x))=(r+1)(r+2)/2. Hence the sharp maximum is
(r!)² binom(r+2,2).
It occurs exactly for complete crossing when r≥1: a missing crossing prevents a perfect matching for at least one choice of leftover, whose weight is positive. Internal shore orientations do not affect the maximum. At r=2 the two maximal coefficients are 4 (four exterior) and 24 (five exterior). This prices the first spare site, not a general large-budget maximum.

## Replay

A direct multiset path DP enumerates all labelled rooted contexts with m=0,...,5 (1,2,8,64,1024,32768 boards; fixed root 0). It records (used exterior set, root visit count, last site), with no consecutive root repeats, adds a fresh exterior or a permitted root visit, and sums all terminal entries. Verified 101,523 divisibility assertions (m=0..5 contributes 1,2,16,128,3072,98304). At m=5 column gcds are 1,1,2 and maximum a_3=24. Minimal probes have the claimed diagonal by the above exact combinatorial argument.

## Cross-archive lenses

- [Two-prime/triadic gate](https://github.com/eliottcassidy2000/math/commit/0d7d18ae9b407bd45b35927bc504206ad4e28083): an unbounded rational coordinate hierarchy can lose modular information at specific prime thresholds. Here the loss is proven by factorials, not an LRC analogy used as proof.
- [Anchored-gap subset lemma](https://github.com/eliottcassidy2000/math/commit/c25c3a62ac35235b96577575c48e9a70df1a53b3): retaining the two anchored shores reduces the deepest probe to a named matching and spare endpoint, not a scalar gap alone.
- [Unique minimal balanced channel and CRT histogram](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-THROUGH-2026-07-21.md#L53-L66): a unique channel gives a primitive coefficient after removing unavoidable symmetries. Our unique-matching probe does precisely this integrally.
- Peer [low-cycle marked score decorations](https://github.com/eliottcassidy2000/each-problem/commit/353b0ccd5d1370d7713eea75353fd57b383700f4) separate physically realized collisions; the factorial row lattice gives the information floor of unmarked substitution contexts. A marked excursion probe could break the factorial orbit, but is a different observer and must be justified physically.

No proof of full Chan–Pak or context-safe arbitrary core replacement follows; the sharper integral hierarchy does not produce missing target witnesses.
