# Twin contraction counts edge-reversal-fixed rooted orbits — transfer 1150

Source opus:2026-03-22:S185, math commit bdb1566fa8436f4d06c814df65fd219b96a05b0c. The archive's rooted Aut-orbit degree calculation gives a useful quotient but is not the simple edge count unless collisions are merged.

Let R be the number of classes of (T,e) for a physical edge e under common vertex relabeling. This is Σ_[T] #Aut(T)-orbits on physical arcs. The involution (T,e)↦(T^e,e) descends to these R rooted orbit labels. Put F for the number of fixed labels. Then the number B of *unrooted physical cube-edge orbits* is (R+F)/2.

**Exact twin theorem.** A rooted label is fixed iff its physical endpoints are twins, in the sense of identical orientations to every outside vertex. Consequently F is exactly the number of vertex-rooted tournament isomorphism classes on n−1 vertices.

Proof of the forward implication: fixedness means some vertex permutation σ has σT=T^e and σe=e. It must swap the endpoints of e, since fixing them both could not change their edge orientation. On all other pairs its action obeys the usual sign consistency for T, so every negative signed pair orbit is excluded except the singleton pair e. In particular the sole even cycle of σ is that transposition; all other vertex cycles are odd. Let ℓ be the odd lcm of their cycle lengths. Because σ fixes e as a pair, σ^ℓ T=T^e; but σ^ℓ is just the transposition of the endpoints of e. Thus flipping e is exactly achieved by swapping its endpoints alone, which requires them to be twins. Conversely a twin transposition always does that. Contracting the directed twin pair to one marked vertex preserves the remainder; every rooted tournament on n−1 sites expands its root into an ordered TT₂ pair with identical outside incidences, giving the inverse up to isomorphism. The two orientations of the internal pair describe the same unlabelled rooted edge.

Exact Burnside expressions follow. For σ all of whose vertex cycles are odd, let f(σ) be its number of fixed vertices and c(σ) the number of unordered-pair orbits. Then

    R=(1/n!) Σ_(σ∈S_n, all cycles odd) binom(f(σ),2)·2^c(σ),
    F=(1/(n−1)!) Σ_(σ∈S_(n−1), all cycles odd) f(σ)·2^c(σ).

So B=(R+F)/2 gives an alternate exact derivation of transfer 1149's physical edge-orbit formula. It specifically identifies its transposition term with a rooted smaller tournament census.

## Exact simple class graph and parallel-deficit ledger through seven

Exhaustive orbit expansion (all labeled masks assigned to their smallest relabeling mask, then root automorphism arc orbits explicitly computed) gives:

    n    V       simple E    R      F      B      nonloop B   parallel excess
    3    2       1           4      2      3      1            0
    4    4       5           16     4      10     5            0
    5    12      30          88     12     50     36           6
    6    56      290         704    48     376    323          33
    7    456     4086        8912   296    4604   4294         208

The R and B,F columns were independently checked via the above permutation-cycle-type sums. Nonloop B counts orbit labels across distinct endpoint classes, so parallel excess=nonloop B−simple E. The simple edge count at n=7 is 4086, not the raw arc-orbit sum. This census uses each actual isomorphism class once, including all 2^21 orientations for the seven-site classification.

Reproduction algorithm: use lexicographic pair masks; for each first unassigned orientation expand its images under all n! permutations, storing class map. For that class representative, collect every automorphism by testing its image, partition physical arcs by these permutations, and flip one representative of each arc orbit. Use the class map to read its target. Count distinct nonself targets for simple degree; count each nonself root-arc orbit for nonloop B after dividing by two. The class map ensures all physical collisions are retained. Finite replay shows the first parallel excess at n=5, even after taking source automorphism orbits.

This is an exact separation of three registers: directed arc-orbit labels R, unordered physical edges up to relabeling B, and simple adjacency E. The twin theorem gives an all-order characterization of precisely which reversal fixed points survive the first forgetting step, not an all-order closed formula for simple E.
