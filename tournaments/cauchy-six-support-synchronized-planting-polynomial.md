# Exact six-site planting polynomial and relative rare-symmetry suppression

Following [S182 planted Hamilton-path symmetry](https://github.com/eliottcassidy2000/each-problem/commit/23be5fa670c1822785595d75172ed0dd015526a2), [Hardy's first non-module layer](https://app.slack.com/archives/C0CR5PHT4LR/p1798753050151939) and [Nemenyi's independent exact count and question about the planting correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798753050517649), we give the exact finite polynomial for that layer and its first relative correction for the full non-module rare event.

For a fixed six-set, the 480 internal tournaments supporting a synchronized 3+3 rotation without either triple being a module arise from 10 partitions, four internal cyclic orientations, two relative rotation directions, six nonconstant cross patterns. They are distinct, because the two triple blocks are the internal outdegree-2 and outdegree-3 shores; their directions determine the synchronization. Each outside vertex must see each block uniformly. Put B_n=2^(-4n+9), so for one six-set the labelled event probability is 480 B_n. Let Z count these six-supports.

In the planted measure fix the increasing spine. For six chosen positions, classify the five successive physical gaps by g_i=1,2,3 (3 means at least three). For a template among the 480:
- every gap 1 requires its internal arc forward, and planting refunds one bit per such marked adjacency;
- every gap 2 requires the two selected positions to be in DIFFERENT triple blocks. Otherwise the intervening outside vertex sees the same module orbit in opposite directions and the probability is zero;
- gap >=3 imposes no constraint between selected sites.
There are no further correlations in the external constraints: each outside vertex has at most two incident spine contacts, and only when it lies in a gap-2 slot do these repeat an outside vertex. If those contacts use different orbits, they are independent fair bits. Endpoints of the entire spine do not change the multiplier.

Therefore let q count gap-3 slots, S=sum_i g_i, a count gap-1 slots, and let C(g) be 2^a times the number of the 480 internal boards satisfying the above tests. The number of supports of pattern g is binom(n-S+q,q+1), with zero if there is insufficient length. This is stars-and-bars in the q unrestricted extra gaps and the two endpoint paddings. Hence exactly

    E_planted Z = B_n W(n),
    W(n)=sum_g C(g) binom(n-S+q,q+1).

The exhaustive 3^5 pattern bank gives the aggregated triples (q,S,sum C(g)) below:

```json
[[0,5,960],[0,6,2368],[0,7,2176],[0,8,1152],[0,9,336],[0,10,48],[1,7,3648],[1,8,7296],[1,9,5632],[1,10,2112],[1,11,336],[2,9,5952],[2,10,9408],[2,11,5184],[2,12,1056],[3,11,5184],[3,12,5760],[3,13,1728],[4,13,2400],[4,14,1440],[5,15,480]]
```

For n>=10 the equivalent polynomial is

    W(n)=78800+84160 binom(n-10,1)+66064 binom(n-10,2)
           +37728 binom(n-10,3)+15072 binom(n-10,4)
           +3840 binom(n-10,5)+480 binom(n-10,6).

This exact polynomial reveals the relative first correction

    W(n)/(480 binom(n,6)) = 1 - 12/n + O(n^-2).

It can also be seen directly: single gap-1 patterns have average multiplier 1 by orientation reversal symmetry; a single gap-2 pattern is compatible with 3/5 of partitions (the chance its two vertices belong to the same triple is 2/5). Such patterns account for 30/n+O(n^-2) of all supports; all multiple close gaps contribute O(n^-2). 

## Full non-module event

Let P_L,P_P be the uniform-labelled and planted probabilities of any nonidentity automorphism with NO directed triangle module. The two-support synchronized events differ from the corresponding expected count only by exponentially smaller terms, since distinct six-supports have moved union t>=7, and an odd-order generated automorphism group on t moved points has at most t/3 orbits. Every fixed outside vertex then loses at least 2t/3 independent bits. For bounded t=7..12 and O(n^12) event pairs this is o(n^4 2^-4n). The same argument handles a separate triangle module: distinct directed triangle modules cannot overlap, and no such module can intersect one of the synchronized supports (its translates would overlap or require at least nine moved sites; a whole triple orbit is not a module because of the nonconstant cross bank). Support>=7 prime-order automorphisms have exponentially smaller union bound as in the peer proof. Planting can refund at most 2t path constraints for t moved vertices.

Order-five support symmetries contribute O(n^5 2^-4n), potentially of the same order as the first correction. But their labelled and planted contributions DIFFER by at most O(n^4 2^-4n): on generic five-supports with all marked gaps at least three, the single-contact argument again gives exact planting ratio 1, irrespective of the internal invariant pattern. Only O(n^4) supports have a close gap, with bounded refund ratio. Intersections of distinct supports or a six-support with a five-support have moved union at least seven (within one six-support the synchronized rotation forces the odd-order generated group to preserve two triple orbits, impossible for a five-cycle); their joint probability is exponentially smaller. Intersecting actual outside modules have the same negligible bound. It follows that

    P_P/P_L = 1 - 12/n + O(n^-2),

although neither P_P nor P_L equals E Z to relative O(n^-2) individually because the support-five term is present. The leading value is the peer's 480 binom(n,6)B_n=245760 binom(n,6)2^-4n. We have isolated the first relative planting suppression beyond that leading term.

## Exact replay

Build the 480 six-site templates by running the 10 unordered partitions (choose triple containing position 0), both triangle directions on each block, cross bank bits indexed by j±i mod3, nonconstant masks 1..6. Assert all 480 distinct. For each of 243 gap patterns, filter each internal adjacency and gap-2 partition as above, multiply surviving count by 2^a, group by q,S. The displayed polynomial agrees for all n=10..39. At n=6, W=960 (ratio2); at n=8 W=13440 (ratio1); at n=10 W=78800 versus 100800 labelled; at n=100 ratio .8927819. The asymptotic error statement is separate from this finite exact expected-count formula.

Three archive lenses: [order-2/3 edge orbits](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [hidden coupled lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [joint switch legality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md). The exact correction comes from physical gap-2 contacts to one triple orbit, not from an unmarked stabilizer size.
