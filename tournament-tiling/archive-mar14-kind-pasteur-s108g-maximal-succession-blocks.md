# Maximal blocks give an exact deletion law on permutation successions

Source: [March 14 S108g](https://github.com/eliottcassidy2000/math/commit/d03644f1e4e94a74e8519c738df178b439fe4667) asks how to contract maximal succession blocks without counting new adjacencies at their boundaries. Here is a two-variable positive enumeration. Let N(n;a,b) count permutations with a forward and b reverse adjacencies, relative to a fixed reference order. A maximal run of unordered reference adjacencies in the permutation is monotone (changing sign would repeat a label), hence is an interval in the reference order, with direction sign. Contract every run, including singletons, to form r=n−a−b interval blocks. The quotient permutation is not necessarily adjacency-free, but its adjacent reference blocks must meet a boundary-block rule.

If neighboring intervals I_j,I_(j+1) in the reference order also occur consecutively in the quotient as j→j+1, an unintended forward adjacency occurs iff both intervals are forward or singleton. In the opposite order it occurs iff both are reverse or singleton. This gives a reversible recipe: choose interval lengths l_j≥1, signs for nonsingletons, and a quotient ordering obeying these exclusions. Then weight each signed interval by s^(l_j−1) or t^(l_j−1); compressing and expanding are inverse by maximality. Unlike the signed run expansion, every accepted object is one physical permutation.

A quick consequence is an exact raw-count formula in the one-sided case where reverse adjacencies are *unrestricted*. Prescribe a forward adjacency set of size a. Inclusion–exclusion on the other n−1−a boundaries gives

    number with exactly a forward adjacencies =
      binom(n−1,a) Σ_i (−1)^i binom(n−1−a,i)(n−a−i)!.

The full admissible-set problem with BOTH directional types differs: a consecutive cluster of specified adjacencies forces a single sign throughout, not independent sign choices. The maximal-block rule is a reusable distinction between forced contraction and an unguarded concatenation. In particular arbitrary block order does not give exactly the input statistic even when the lengths are correct.

Roots S80 path-cover substitutions, S107f signed overlap, S108 formal block series. Shannon S303 identifies actual intrinsic pins before merging inverse choices; here the boundary-sign condition similarly makes the inverse contract/expand pair exact.
