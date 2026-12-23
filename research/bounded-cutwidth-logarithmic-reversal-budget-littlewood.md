# Bounded-cutwidth spine grammar requires logarithmically many reversals

[Opus S79 THM-4878](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4878-graded-spine-grammars-cut-state-automaton-hankel-and-seam-ranks-cutwidth-censuses.md) proved G(0,2) attains all odd heights through8191 except7,21, and counted the number of witnesses with fixed c reversed arcs using a separate logarithmic bound on each ordinary gap. Here we improve to a **global** ordinary-vertex budget, yielding order log X reversed arcs for almost all target heights, rather than log X/log log X. All statements concern apex-free fixed cutwidth and supplied orders, not unrestricted tournaments.

## Global budget, allowing shared endpoints

Orient a chain 1<...<n forward except c reversed arcs j→i. Let w be the maximum number of reversed arcs crossing any cut, fixed positive integer. Call a vertex an event if it is an endpoint of some reversed arc, ordinary otherwise. Delete ordinary vertices not strictly inside any reversed interval [i,j]: each such vertex is an ordered-join singleton (all arcs across its position are forward), so deleting it preserves H, as does deleting any number of those vertices. No reversal or event is removed.

Let L be the count of remaining ordinary vertices. Every ordinary vertex lies strictly inside at least one reversed interval. At each real coordinate, the number of CLOSED reversed intervals containing it is at most 2w: away from endpoints it is <=w; at an endpoint, all intervals contain a left or a right neighboring cut (or both), each of which supports <=w. Therefore the closed intervals have a proper interval coloring with <=2w colors. This follows greedily by increasing left endpoints: at a left endpoint, at most 2w−1 previously colored intervals still meet it. Within each color the intervals are vertex-disjoint, including their physical endpoints.

For each reversed arc j→i with r ordinary names inside, choose any odd-size subset of the r ordinary vertices. All its internal arcs and its arcs to i,j are forward, because none of these names is an event. Together with j→i it gives one directed odd cycle, distinct for each subset. For r>=1 there are 2^(r−1) such cycles. By the odd-cycle collection expansion of H (THM-4876 / PROP-001), the contributions of vertex-disjoint intervals in any fixed color can be chosen independently, as either no cycle or one of those cycles with weight2. Thus

    H >= product_{arcs in color, r>=1}(1+2^r) >= 2^(sum r).

The color with largest sum has sum>=L/(2w), since the combined sums count every ordinary vertex at least once. **Consequently L<=2w log_2 H.** This is a simultaneous global bound across all gaps, valid for arbitrary shared endpoints, unlike an independent product across overlapping intervals. The reduced spine has at most 2c+2w log_2 H vertices total.

## Event/gap entropy bound

At each event, specify which of at most w pending slots close and how many (0..w) new slots open. Pending slots can be ordered by creation, ordering simultaneous ones by their eventual close position; this is only a labeling convention and cannot decrease the upper bound. At most B=2^w(w+1) event symbols are possible, independently of c. Every event has a nonempty close/open action, so there are at most 2c. The word is determined by this event string and lengths of gaps before, between and after events. For height <=X, the sum of those lengths after harmless padding removal is <=M=floor(2w log_2 X). For j event vertices there are at most binom(M+j+1,j+1) gap assignments, by stars and bars. Therefore the number of distinct integer heights representable with at most c reversed arcs in G(0,w) satisfies

    A_w(X,c) <= sum_{j=0}^{2c} B^j binom(M+j+1,j+1)
             <= (2c+1) B^(2c) binom(M+2c+1,2c+1).

Overcounting impossible event words or multiple orders of the same tournament is harmless. Disconnected spines are included, because no step requires a connected backward-interval union.

For every fixed w, if c=o(log X), the logarithm of the bound is O(c log(log X/max(c,1)) + log log X)=o(log X). Thus A_w(X,c)=X^{o(1)}. More strongly, for c=α log_2 X the elementary binomial estimate gives exponent at most

    f_w(α)=2α log_2 B + 2α log_2[e (2w+2α)/(2α)]

up to o(1) (e=Euler's number). This continuous function tends to zero as α→0. Hence any fixed α with f_w(α)<1 gives A_w=O(X^{f_w(α)+o(1)})=o(X); almost every target integer must either lack a representation or require more than α log_2 X reversals.

For cutwidth2, B=12, M=4 log_2 X, α=1/25 gives f_2=.8560066307<.86. **At most X^(.85601+o(1)) heights <=X can be realized with <=(log_2 X)/25 reversals.** In particular any complete cutwidth-two proof must use logarithmically many reversed arcs at infinitely many targets, indeed at density one among odd numbers if completeness holds. This does not impose a bound on what an unbounded-cutwidth representation might accomplish.

## Literal controls, connections and scope

Subset Hamilton-path DP checked the global budget against 1,309 cutwidth<=2 labelled boards, exhaustively through n6 plus a seeded sample through n8. Every tested H obeyed H^(2w)>=2^L; no exception. The proof is independent of graph census. The event count includes shared endpoints; the separate ordinary-color count avoids treating overlapping cycles as independent.

Peer S311's exact run pressure for distinct chord endpoints suggests this global budget; our interval-color proof purposely handles shared endpoints without assuming that product. S193 marked support, S195 SCC concatenation, S192 rare-slot control, and S74's Gaussian arc clock explain why the missing resource is address coding length, not extra modulus precision. Cauchy's S241 cheap coprime fan bank and the current local-series proof S78 show complementary constructive and counting mechanisms. No proof of Chan–Pak, of G(0,2) onto, or of a growing-w analogue is claimed.
