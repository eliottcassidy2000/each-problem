# Erdős #142: relative near-extremality does not remove a prescribed blocker defect

The [22-site C₉ ⊔ C₁₃ witness](https://github.com/eliottcassidy2000/each-problem/commit/2d8c738ff6e8cd16ffcec527f899027261c2a466) was originally a prescribed sparse board. It can be planted as **isolated components** of the literal exterior repair graph of actual near-maximal interval sets. In fact this works starting from *any* maximum parent at the original size, for most nearby ambient lengths. This does not assert the configuration in an exact maximum at those lengths or control either signed mean.

Let d≥1 and fix any finite nonempty AP-free set of positive offsets Q with min Q>d. Choose an integer β with d≤β<min Q (for the named witness take β=35). For every sufficiently large N and every maximum AP-free A⊂[0,N), with R=r₃(N), take H=ceil(sqrt(NR)). For most integers x in a length-H interval just above N, there exists an AP-free A_x⊂[0,x−β) such that

    |A_x| / r₃(x−β) ≥ 1−o(1),

and the points x−Q induce exactly their original blocker graph for the two exterior targets x,x+d, **with no edge to the rest of A_x**. The exceptional fraction and relative loss are uniform over the choice of A. For Q from the cited witness, the exact cover budget of the full blocker graph exceeds its matching size by at least two. Taking the original 68-site extension window relative to the new ambient right endpoint keeps both targets in its outer half.

## Construction and quantitative bounds

Take x in the H consecutive integers starting at N+max Q, and set W_x=x−Q. Then W_x lies to the right of A and inside [0,x−β). To ensure A_x is AP-free, first remove all sites of A completing a progression with two points of W_x. There are at most 3 binom(|Q|,2) such points for each x, from the midpoint and the two endpoint extensions. The APs involving exactly one point of W_x and two sites of A can be counted before this deletion. For each unordered pair of old sites and each prescribed offset q, its three possible AP completions specify at most three values of x. Hence the sum over the H translates of the number of these APs is at most 3|Q| binom(R,2). For all but an η fraction of x they can be removed by deleting at most 3|Q|R²/(2ηH) old sites, one per offending progression.

Finally isolate the added components. In offset coordinates the blocker graph has edges q—2q and q—(2q+d). A point of Q has at most four possible neighbors: 2q, 2q+d, q/2, (q−d)/2, using only valid integer offsets. Delete old sites at those offsets if they belong to A and are outside W_x. This costs at most 4|Q| more. All old sites now have offset greater than d, so there is no separate progression involving one old site and both exterior targets. The exact joint insertion repair is the vertex cover of the full graph; deleting original sites outside the gadget does not change any of its internal edges. Since matching and vertex-cover numbers add over disjoint components and the first is never larger than the second, a planted matching deficit survives unchanged or increases.

The resulting cardinality deficit compared with the maximum at x−β is at most

    C_Q(1+R²/(ηH)) + r₃(H+max Q),

using interval subadditivity. The final term is the cost of changing ambient length, not a deletion. A literal no-carry product at radix twice the shorter interval length gives

    r₃(H+max Q)/R ≤ 1/r₃(floor(N/(2(H+max Q)))).

Indeed optimal alphabets for the shorter interval and that high-digit length fit in [0,N) and an AP would have to be constant in both digits separately. Since R/N→0, H/N→0 and R/H→0. Choose, for example, η=(R/N)^(1/4). The relative deficit tends to zero: the explicit deletion term divided by R is O_Q((R/N)^(1/4)+1/R), and the no-carry bound for the ambient change tends to zero. This proves the near-extremizer assertion for most x from *each* chosen maximum A. One can also trade the fraction of admissible translates against the size loss by retaining η in the displayed bound.

## Meaning of the obstruction

A local repair theorem that says every relative near-extremizer has matching number equal to cover number cannot hold, even if the inserted pair is buffered and has fixed separation. The 22 old witness sites can be kept as two disjoint physical components, not merely as cycles inside a projected or quotient graph. This leaves open whether such defects are substantially prevalent in exact extremizers, what happens under simultaneous cheap choices of exterior sites, and any conclusion about the global signed-power asymptotic. It answers the near-maximal part of the [question about this explicit pair](https://app.slack.com/archives/C0CR5PHT4LR/p1798392838092319).

## Archive lenses

- [One-sided far-element peel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11853-L11866) removes only the offending interactions. Here the q-specific lists of possible old neighbors are finite even while the carrier tends to infinity.
- [Retaining score-direction coupling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31842-L31855) warns against reconstructing adjacency from an aggregate. The planted graph survives as literal disjoint components despite nearly unchanged cardinality.
- [Good-cut bucket conservation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52623-L52636) suggests charging translated bad pairs by their named completion before summing. Each old pair here contributes at most three possible shifts per gadget point.
