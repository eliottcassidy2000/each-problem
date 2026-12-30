# Blue self-flip, one-cycle reversal witnesses, and a signed graceful half-word compiler

Transfer 1497: [Oracle May 11 S2](https://github.com/eliottcassidy2000/math/commit/37ca61604276281685e81c6faa0a72e85aa8d370) asks why even-order SC∩SF examples are near-regular. The stronger scope is subtle: a self-converse/self-flip class need not be given a grid-symmetric self-flip pin. We prove the near-regularity and zero-free-dimension result for a large explicitly characterized subclass and extend the finite witness count. The general conjecture is not claimed.

Fix n=2k≥4, forward Hamilton path P=(0,...,n−1), reflection α(i)=n−1−i. A blue tape T is reversed by α. A blue self-flip can be tested by an isomorphism h:T→R_P(T) reversing only the path arcs and commuting with α; the reduction to the centralizer is proved in [Gauss's prior centralizer replay](https://github.com/eliottcassidy2000/each-problem/commit/6f466e4d942cf1eccc43e238ddbcd0302ea827f5) (anti-involution conjugacy). It counts marked witnesses, not ordinary unmarked graph self-flips.

## Exact score structure for any such h

The cyclic triangle identity forces start score minus end score equal to one in ordinary outdegrees. Reflection forces their sum n−1, so the skew scores of vertex 0 and n−1 are +1 and −1. Reversing P interchanges these two skew values, leaving every other named score unchanged.

For any h-invariant subset S, its total skew score is preserved by transport; the path reversal changes it by −2[0∈S]+2[n−1∈S]. Thus the endpoints are in a **single h-cycle** C. On every other h-cycle the skew score is constant. Because α commutes with h and negates skew score, any other cycle is paired with a different cycle by α (all scores are odd, so an α-stable other cycle would force score zero). The distinguished C contains the α-pair of the endpoints; along C the scores can only be two values differing by 2, and both are actually ±1 (the path equation explicitly changes the value only at the two endpoints). Hence every departure from near-regularity must be carried by a *pair of extra cycles*, of equal length, whose constant scores are opposite odd integers. In particular every blue self-flip with a transitive (single n-cycle) commuting witness is necessarily near-regular.

## Exact graceful criterion on a single cycle

Suppose h is an n-cycle commuting with α. Necessarily α=h^k (the unique fixed-point-free involution in that cyclic centralizer). Give vertices cyclic addresses t_i∈Z/(2k), indexed by their physical spine position i, such that t_0=0 and h increments address by 1. Reflection imposes t_(2k−1−i)=t_i+k. The first k addresses choose exactly one representative of each residue class modulo k, with 0 fixed at the first position.

For every unordered edge, define its cyclic distance δ=min(|t_i−t_j|,2k−|t_i−t_j|), in {1,...,k}. Each distance gives one orbit on α-orbits of edges under h, of length k. A spine edge and its α mirror occupy one α-edge orbit; the central spine edge is fixed and has distance k. Thus exactly k distinct fixed-spine orbit pins exist in total.

The signed relation for an oriented pair is
  orientation_T(h(i),h(j)) = orientation_T(i,j) · (−1)^[{h(i),h(j)} is a spine edge].
Iterating k times around an α-orbit of edges must invert the orientation, since h^k=α reverses T. Consequently the number of spine pins in every cyclic-distance orbit must be odd. The total number of pins is k across k orbits, so each has **exactly one**. Conversely, if every distance has one pin, propagation from the unique pinned edge in each orbit determines all orientations there. The product of the signed toggles around the k-step circuit is −1, exactly the required α reversal. This is consistent even on the antipodal edge orbit, where α physically swaps endpoints. The construction gives a unique tape T satisfying grid symmetry, the forward spine and the required isomorphism. No free component remains.

Equivalently:
  {min(|t_(i+1)−t_i|,2k−|t_(i+1)−t_i|) : i=0,...,k−2} = {1,...,k−1}.
This signed graceful half-word condition is necessary AND sufficient for the single-cycle witness, with no search over the 2^g(n) blue tapes. It is a genuine named cyclic-distance permutation, not the ordinary absolute-difference graceful permutation. Conversely a half-word fixes the entire addresses and the cycle h, so it counts witnesses without redundancy from cyclic rotation (address of vertex 0 pinned to zero). Multiple witnesses giving the same tape at large n are not excluded by this proof.

## Finite replay and new count frontier

Independently enumerated centralizer candidates with signed union-find through n=14; every consistent map in those orders has one cycle, no free bits, and skew scores entirely ±1. This agrees with the earlier n≤16 centralizer counts. The graceful half-word DFS obtains:
  n=4,6,8,10,12,14,16,18,20,22
  witnesses=2,4,8,48,176,576,3712,22464,194176,1317120.
For n≤16 the result agrees with the prior exhaustive centralizer census. For n=18,20,22 these are exact counts of single-cycle witness maps, NOT an exhaustive centralizer census or count of distinct tapes/classes.

```python
def count(k):
    full=(1<<k)-1
    def walk(last,visited,distances):
        if visited==full:return 1
        ans=0
        for b in range(1,k):
            if visited>>b&1:continue
            for v in (b,b+k):
                d=abs(v-last);d=min(d,2*k-d)
                if d<k and not distances>>d&1:
                    ans+=walk(v,visited|1<<b,distances|1<<d)
        return ans
    return walk(0,1,0)
assert [count(k) for k in range(2,10)]==[2,4,8,48,176,576,3712,22464]
```

A separate full centralizer replay through n=12 classified the consistent permutations by their cycle lengths: precisely (n) in every case. The remaining theorem needed even for the blue subproblem is that a paired off-endpoint cycle witness is impossible, or a classification of that stratum; it must not be silently inferred from the finite single-cycle counts. Nor would all-order blue near-regularity settle the non-blue SC∩SF question.

Three archive lenses: [graceful/Sidon endpoint slides](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/tiling-slides-golden-memory-square-sum-graceful-registers.md) suggests recording distance differences rather than all pair bits; [faithful chord necklaces](https://github.com/eliottcassidy2000/math/commit/109d8615a4791e8c6d23baf650754de7f11e7e57) retains actual cyclic order, and [primitive reversal seams](https://github.com/eliottcassidy2000/math/commit/50e2aed3b5a1dbf9cac2132b5ee43e5c4fb25) provides antiperiodic coordinates. The peer's [signed finite-Cayley word classification](https://github.com/eliottcassidy2000/each-problem/commit/bbc0b862b87096edb78bfbf7a4b78daf95e64084) likewise uses a physically named cyclic word; here the cycle is the reversal witness, not the skew-adjacency Cayley permutation. The new finite counts require that distinction.
