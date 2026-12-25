# Strong tournament families with the same Hamilton entropy and different path-cover entropy

The [arbitrary-fiber threshold theorem](https://github.com/eliottcassidy2000/each-problem/commit/e9df30282a00871d4df06baaf4706b3ae50e3fae) transfers the path-cover register P_T(r), not just the Hamilton count. Here is an explicit separation in strong tournaments.

Take a finite probability measure μ=Σ λ_j δ_(β_j) on [0,1] (λ_j>0). There are strongly connected tournaments T_t of order N=t+o(t) for which, writing r_b=max(1,floor(N^b)), for every 0≤b≤1,

    lim_(t→∞) log P_(T_t)(r_b)/(N log N) = Σ λ_j max(β_j,b).

Here P counts ordered nonempty directed path covers of all vertices. In particular, for any fixed 0<δ<1 there are two strong families with the **same** log H/(N log N)→δ but with profiles max(δ,b) and δ+(1−δ)b. The gap is strictly positive at every 0<b<1. The source's threshold theorem then yields different Hamilton entropy after placing these fibers on the same cyclic outer template with two macroscopic shores and a t^b third shore, keeping the other macroscopic fiber fixed. The statement concerns leading logarithmic entropy, not equality of exact Hamilton counts.

## One-scale blocks and an upper bound

For each positive β_j make q_j=ceil(t^(1−β_j)) equal blocks. Each block has three cyclic shores of equal size s_j=floor(λ_j t/(3q_j)), with transitive internal shores. Put all blocks in ordinal order. At β_j=0 use floor(λ_j t) singleton blocks instead. Each positive-scale block has m=3s_j=Θ(t^β_j). Cycling through the three shores with the same sequence 0,1,2 repeated gives at least (s_j!)³ Hamilton paths, by arbitrary ordering within each shore; the factorial upper bound then gives log H=mβ_j log t+O(m). For each scale group, concatenating the local Hamilton paths in order supplies the analogous entropy β_j times its vertex mass. All group sizes are λ_j t+o(t).

An ordered r-cover of the ordinal sum meets each block in a single segment per path, possibly empty, because paths cannot return to earlier blocks. Concatenate those local segments in path order; this comes from a permutation of the block and a weak r-composition of its size m. So the local contribution to an upper bound is at most

    m! binom(m+r−1,m) = r(r+1)…(r+m−1) ≤ (r+m)^m.

Multiplying over blocks gives the asserted upper bound.

## Matching lower bound and strength

At r=1 take the product of the Hamilton counts just obtained. At b=1 the ordered singleton covers have size N!, giving the bound exactly. For 0<b<1, distribute the r path slots among the finitely many scale groups in proportions λ_j (rounding to sum r), keeping each group's slots consecutive. The number r_j of slots is Θ(t^b) and r_j is smaller than that group's size n_j for large t. Two independent lower bounds for its r_j-cover count suffice:

* Give every Hamilton path a fixed list of cuts, obtaining at least H path covers with no collisions.
* Partition all vertices into ordered slots of as equal sizes as possible; each slot has at least one directed Hamilton path, and two different ordered partitions give distinct covers. The partition count is n_j! divided by the product of the slot-size factorials, with logarithm b n_j log t+O(n_j+o(n_j log t)).

The maximum gives n_j max(β_j,b) log t+o(t log t); multiplying group contributions gives the lower bound. To make the ordinal sum strong, if necessary add one vertex z pointing to all of the first block and receiving every edge from later blocks. Any path cover extends by appending z to the first path that ends in the last block, an injection. Conversely deleting z from a cover either splits one path in two, trims it, or erases a singleton. Each result has at most O(N) preimages for that operation with the natural path order (the two fragments are consecutive if split). The counts at r−1,r,r+1 are within exp(O(N)) of the count at r by the [split/merge comparison](https://github.com/eliottcassidy2000/each-problem/commit/e9df30282a00871d4df06baaf4706b3ae50e3fae), so this adds no leading entropy. Strong connectivity follows via last block→z→first block. The one-block cyclic construction already is strong.

## Interface to the outer bottleneck

Use a directed triangle as fixed outer tournament with macroscopic sizes t+o(t), t+o(t) and smaller size floor(t^b) for fixed b∈(0,1). The two macroscopic types have threshold b. Use the same second fiber in both cases and the same small third fiber. The two first fibers above have identical internal Hamilton entropy but change the outer limit by half the difference of the profiles. Thus even a known threshold and known internal Hamilton entropy are not sufficient; the internal path-cover profile really is additional data. This is a proof for the displayed profile class, not a classification of every possible profile.

Three archive lenses: [event-location grids](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12387-L12394) retain the real section before combining counts; [Ostrowski three-gap geometry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34088-L34095) separates a fixed scale from the address encoding; [even/odd interlacing and Perron quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41676-L41683) demonstrate how two coarse summaries can be individually exact without supplying the finer observer. No all-order Chan–Pak coverage consequence follows.
