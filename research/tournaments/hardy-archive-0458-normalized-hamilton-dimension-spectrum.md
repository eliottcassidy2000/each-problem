# Normalized Hamilton dimension: full strong-tournament limit spectrum

Source [S103](https://github.com/eliottcassidy2000/math/commit/8bd0ed74190b93538276d8e0093b16c0a77207a6) proposes D(T)=log H(T)/log(n!) for n>=2. It is a valid normalized statistic, but it has extreme size effects and is not by itself a ranking or consensus guarantee. Here is an exact asymptotic characterization.

Every value α in [0,1] is a limit of D(T_n) along strong tournaments of growing order. Let b>=1 be a block size and r>=1 number of blocks, total N=rb. Choose each b-vertex tournament F with H(F)>=b!/2^(b−1) (exists by the uniform mean). Put r copies in an ordinal sum A. Add two vertices x,y with A→x→y→A. The new tournament is strong. Every Hamilton order either begins at y and ends at x, visiting all A in one run, or contains consecutive x,y internally (possibly at either endpoint) and splits A into an ordered pair of possibly empty runs. Consequently

H(new)=H(A)+Σ_(S subset V(A)) H(A[S])H(A[V\S]), with H(empty)=1.

Since A is an ordinal sum, all factors split across blocks. In particular the second term is a product of r two-color stock values. On one b-block the sum is at most Σ_s binom(b,s)s!(b−s)!=(b+1)b!. Hence

(b!/2^(b−1))^r <= H(new) <= 2[(b+1)b!]^r.

If b grows as N^(α+o(1)) with 0<α<=1, taking logs and elementary factorial asymptotics gives log H=(α+o(1))N log N. Orders N+2 can be chosen along such integer r,b sequences; e.g. b=t^α rounded and r=t^(1−α) rounded for t→∞. For α=0 take b=1, r→∞, giving H=1+2^r and normalized dimension→0. Thus every limit value occurs even with strong connectivity.

There is also a deterministic feedback-set bound: if deleting k vertices makes a tournament transitive, each Hamilton order is specified by the order of those k vertices and an allocation of the remaining n−k vertices among k+1 gaps, since each gap has forced transitive order. Therefore H<=k!(k+1)^(n−k), giving D<=α+o(1) if k<=n^(α+o(1)) for fixed α<1 (for k fixed D→0). This is a useful one-way constraint, not an equality or a measure of homology.

For uniform random tournament the known variance law gives H/mean→1 in probability, so D→1 automatically even without a maximality condition. These limits distinguish size normalization from information-theoretic ranking quality. The return construction is precisely the shared-stock device in [Shannon's wrapped polynomial](https://github.com/eliottcassidy2000/each-problem/commit/c4d623bc0edd33e69e02a515a29996f2fb3196d2) and the [one-feedback density obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798187346351119) concerns distinct exact counts instead. No blockchain finality, learning-performance or unrestricted Chan–Pak conclusion follows.
