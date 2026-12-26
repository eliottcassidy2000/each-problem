# S58 transfer 441 — exact rank-one debt census, all-modulus colored fibers

Sources: [historical S58](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5751-L5795), [LRCWeightedDeepCensus](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCWeightedDeepCensus.lean), [color fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCOverlapColorFibers.lean), [aligned resonance](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCAlignedResonance.lean), [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCOverlapReflection.lean). S58 identifies zero-color witness gluing and the exact weighted census as distinct sockets. Here the former closes as an exact gcd/height formula and the entire rank-one debt compresses to a positive divisor sum. This also gives a smaller all-q counterexample to the weighted supplier, **not** to LRC.

## 1. Every color fiber at every modulus

Take any nonempty named support of positive integer magnitudes v_i, h=gcd(v_i), a_i=v_i/h, M=max v_i. Use strict bad radius rho=1/14 and let n_i be the unique integer witness when bad. The color D_ij=v_i n_j−v_j n_i is a skew integer array; prescribe all its entries.

**Integral lift criterion.** Necessary and sufficient for an integral n with the prescribed colors is that h divides each D_ij, and scaled colors W_ij=D_ij/h obey

    a_i W_jk−a_j W_ik+a_k W_ij=0  for all triples.

Indeed choose any integer Bezout row z with sum z_i a_i=1. Then n^0_j=sum z_i W_ij gives a_i n^0_j−a_j n^0_i=W_ij by summing the triangle relations. All other lifts differ by k a for k∈Z: proportional differences are integral multiples of the primitive vector by Bezout. In particular a connected zero-color graph glues the whole support to one common projective witness n=k a. More generally partial colors on a connected graph integrate through a spanning tree using the exact slope differences D_ij/(v_i v_j), then must satisfy every cycle consistency and the full integer criterion. No assumption about a seven-stalk's physical multiplicity is needed for this local statement.

**Realizable fiber.** For the chosen n^0 form the open interval

    l=max_i (n^0_i−rho)/a_i,    r=min_i (n^0_i+rho)/a_i.

If r≤l the fiber is empty. Otherwise all bad occurrences are exactly h t modulo 1 in (l,r) modulo 1. Its width is at most 2rho/max a_i<1. At t=p/q set g=gcd(h,q), Q=q/g. The reduced circle grid is Q points with multiplicity g, so the number of nonzero original multipliers in this color fiber is

    g [ceil(Qr)−floor(Ql)−1] − 1[D is identically zero].

Here subtracting the one omitted multiplier p=0 is necessary precisely for the zero array; any integer phase h t makes all witnesses proportional. Width<1 allows counting integer lifts even at a circular seam without double counting. Reflection q−p negates the entire array and gives the partner interval (−r,−l) modulo 1. The bound g ceil(Q(r−l)) includes the archived short-window bound g when q≤7 min(v_i), but the exact formula holds also beyond that window.

In particular the all-zero color fiber on any support S has

    A(S;q)=g(2 ceil(h Q/(14M))−1)−1,  g=gcd(h,q), Q=q/g.

This is exact for every q≥1. When h q≤14 M it collapses to g−1, giving the archived resonance lemma without an unproved gluing assumption. The continuous aligned mass is h/(7M), as is the normalized nonzero-grid mass at every clean ruler q=1+k*14*lcm(v_i). Negative v can be handled by sign-normalizing their nearest witnesses.

## 2. The entire rank-one part of weighted B5 debt

At a physical phase p, partition the c bad runners by their common slope n_i/v_i, with nonempty class sizes s_j. Write B(c)=choose(c−1,5) for c≥1, B(0)=0. The amount of debt internal to rank-one classes is

    R(p)=sum_j B(s_j).

It is at most B(c): choose one root in each class and one global root from among them; the internal five-subsets of nonroot vertices inject disjointly into the global five-subsets. The leftover is nonnegative mixed debt.

There is an exact all-q identity, not a bound:

    R_q = sum_{p=1}^{q−1} R(p)
        = sum_{k=6}^{n} (−1)^k sum_{|S|=k} A(S;q).

This follows from sum_{k=6}^s (−1)^k choose(s,k)=choose(s−1,5). In particular no need to enumerate rooted seven stalks at all for the rank-one payment. Put T6(p)=choose(c,6)−sum_j choose(s_j,6), the number of six-sets using more than one slope class. Then for c>0

    0 ≤ B(c)−R(p) ≤ (6/c) T6(p).

Use B(c)=6 choose(c,6)/c and B(s)=6 choose(s,6)/s≥6 choose(s,6)/c. Additionally whenever there is more than one slope class, T6(p)≥ B(c), since the largest possible sum of within-class choose(s,6) is choose(c−1,6) (convex increments). Equality occurs for the partition (c−1,1) at c≥6. These are eventwise counts, not an assumption that the mixed events can be paid by independently reused color occurrences.

## 3. Positive divisor compression (no subset bank)

Order the v nondecreasingly, breaking equal-speed ties by index. For each last index j with M=v_j and divisor d|M define m(j,d)=#{i<j : d|v_i}. Let F_{q,M}(e) be the number of nonzero grid multipliers in radius 1/(14M) of the grid of centers k/e (for e|M), namely

    F_{q,M}(e)=gcd(e,q)[2 ceil(e(q/gcd(e,q))/(14M))−1]−1.

The Möbius difference C_{q,M}(d)=sum_{e|d} μ(d/e)F_{q,M}(e) is NONNEGATIVE: it counts centers of exact reduced denominator d, by the partition of the e-grid into divisors and disjoint radius-arcs (all centers lie on the M-grid). Thus one can compute recursively by subtracting smaller divisor counts, without enumerating q.

Group the alternating support sum by its maximum labeled index and expand F_{q,M}(gcd(S)) into these C values. A subset of k−1 earlier indices with each divisible by d contributes choose(m,k−1). The alternating tail sums to choose(m−1,4) for m≥5 and zero otherwise. Exactly:

    R_q = sum_j sum_{d|v_j, m(j,d)≥5}
                     C_{q,v_j}(d) choose(m(j,d)−1,4).

On the exact clean grid the normalized C is phi(d)/(7M); hence the rank-one continuous debt is the **positive divisor sum**

    R = (1/7) sum_j (1/v_j)
                   sum_{d|v_j, m(j,d)≥5} phi(d) choose(m(j,d)−1,4).

This works also with repeated magnitudes and arbitrary integer sizes. It is an actual divisor algorithm, not a polynomial-time factoring claim. Nothing forces the remaining mixed debt to be small.

## 4. A simpler, smaller counterexample to positive-B5 supply

For the nine-core U=[1,...,9], only d=1 appears in the divisor formula. Its normalized rank-one debt is 3349/3528≈0.949263; the rank-one part alone already exceeds the good measure of ANY bank containing this core (even the universal single-runner safe measure is only 6/7). Its actual safe measure is 1597/8820, with 20 positive components and two isolated points at 3/14 and 11/14. Thus the clean-grid B5 is strictly negative regardless of the four outsiders.

More is true on every modulus after scaling. Let L(Q) be the live count of U on p=1,...,Q−1 and R(Q) the exact rank-one debt. Then

    R(Q)=sum_{j=6}^9 choose(j−2,4)(2 ceil(Q/(14j))−2)
    L(Q)≤ (1597/8820) Q+22
    R(Q)≥ (3349/3528) Q−112.

Hence L(Q)−R(Q)≤134−4517 Q/5880, nonpositive at Q≥175. Exact check of Q=1,...,174 gives 97 positive-gap moduli, maximum Q=112, largest gap 26 at Q=84. This is a rank-one-only proof of the old [transfer 433 obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3732abcfaf0bb1d1a890a1c856cec7a777f10353).

Scale U by G=product of all primes ≤109, the 45-digit integer 279734996817854936178276161872067809674997230. For q arbitrary set d=gcd(G,q), Q=q/d. The full grid scaling gives L_scaled=d L(Q) and R_scaled=d R(Q)+56(d−1), since the omitted zero phase has all nine witnesses in one aligned class, debt choose(8,5)=56. If d≥2, L_scaled−R_scaled≤56−30d<0. If d=1, any positive-gap Q≤112 would have some prime factor ≤109, impossible. Thus B5≤L_scaled−R_scaled≤0 everywhere. In the rank-one-only criterion the radical of G must contain every prime ≤109: each prime 11,...,109 itself is a positive-gap modulus; for 2,3,5,7 use Q=32,27,25,49. This minimality is only for the nine-core rank-debt argument, not global minimality for all possible B5 counterexamples.

As before append 10G+1,11G+1,12G+1,13G+1. Every input predicate in the pinned supplier checked at transfer 433 remains true. Covering is now proved by noting that every 2≤m≤14 divides some iG (i∈[1,9]): 4,8,9,12 need only i=2,4,3,2 respectively, while all other m already divide G. Primitivity, pair comparability, gap, no ten common divisible speeds, affine dissociation, top-pair ChainDenseCore entry and the direct 1/10 witness are unchanged. Appending runners cannot increase B5. This smaller 45-digit squarefree scale replaces the 73-digit lcm scale, and refutes the actual same-input weighted census supply because its premise R_total<live would force B5>0. The implication from that predicate remains valid.

## Replay and crosslinks

4,228 exact color-fiber comparisons (including arbitrary invalid banks), 228,247 aligned subset terms, 12,998 physical multiplier events, and 300 divisor-compression checks compared with the literal subset expansion. The finite core proof is reproducible:

```python
from math import comb,ceil
from fractions import Fraction as F
V=range(1,10)
def live(q):
    return sum(all(14*min(v*p%q,(-v*p)%q)>=q for v in V)
               for p in range(1,q))
def rank(q):
    return sum(comb(j-2,4)*(2*ceil(F(q,14*j))-2) for j in range(6,10))
gap={q:live(q)-rank(q) for q in range(1,175)}
assert max(gap.values())==26 and gap[84]==26
assert sum(x>0 for x in gap.values())==97
assert max(q for q,x in gap.items() if x>0)==112
```

- [Triangle capacity saturation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/triangle-capacity-saturation/archive-notes.md), [exact book bridge](https://github.com/eliottcassidy2000/math/commit/203fbbe921ef5aae0e3ec9688469e90e455a1518): a marked class pays only its own internal debt; mixed six-sets must not be spent again as aligned certificates.
- The [split Smith precision swap](https://github.com/eliottcassidy2000/math/commit/6b787a729ef7dded8e9a03f636600b3ef43c9a2c) in the [eight atlas](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md) separates local cyclic precision from whole-bank recovery. Bezout gluing is the rank-one version with a primitive vector, not an identification of cyclic order eight with runner count.
- [Proper-coset spread](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md), [hyperplane register](https://github.com/eliottcassidy2000/math/commit/17375d56c50f9501b06fc29b6ae8ad20a6cd24e2): the reduced-denominator centers partition incidence into disjoint exact fibers, parallel to counting outside a common seam exactly once.
- [Peer's bounded-core five-slot repair](https://github.com/eliottcassidy2000/each-problem/commit/963805253d62a88872845e8a29224579399e5f0b) retains small-denominator centers and actual outsiders. Our rank-one cost uses all divisor axes exactly; the peer's geometric support cut additionally constrains the mixed part on bounded cores.

The remaining question is a real mixed-color witness supplier or a replacement of fifth truncation. None of these exact debt accounts proves unrestricted LRC.
