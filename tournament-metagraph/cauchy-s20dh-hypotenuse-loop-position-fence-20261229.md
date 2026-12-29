# Hypotenuse tiles are not equipotent: exact score and twin registers

Transfer 1201, [S20dh](https://github.com/eliottcassidy2000/math/commit/15dec4252cd889de7b5bdf76e2aaabf4f911dcb5). The archive's all-hypotenuse equality and formula 2((n−3)!)² per tile fit the reported low rungs but were predictions beyond n=6. We test the physical Hamilton-frame bank rather than global vertex-relabeling orbits.

Fix frame 0→1→…→n−1, with M=binom(n−1,2) free nonframe arcs. For i<j−1, take the orientation j→i as one representative of each unordered flip line. Let a=n−3−1[i>0], b=n−3−1[j<n−1], delta=1[j<n−1]. Then the **score-eligible line count** at that tile is exactly
```
2^(M−1−a−b) binom(a+b,a+1−delta).
```
Proof: the two endpoint scores are d_i=1+X and d_j=1+delta+Y, where X,Y are independent binomial readings of a and b free arcs, respectively. A single flip preserves the score multiset iff d_j=d_i+1. Thus Y+(a−X)=a+1−delta, giving the binomial coefficient; the remaining M−1−a−b free bits are entirely unaffected. Taking the opposite orientation of the flipped edge would count each line twice, so we fix j→i throughout.

Consequently the necessary score bank distinguishes apex from interior tiles but does not distinguish two interior tiles by separation. The next register does:
```
twin-loop lines at (i,j) = 0                          if j−i=2,
                        = 2^(M−n+1)                 if j−i≥3.
```
Indeed a transposition of endpoints reverses precisely e iff the endpoints agree on all external incidences. With gap two the intermediate vertex is a forced contradiction: i→i+1→j. For gap at least three every one of the n−2 independent external equalities ties two distinct free arcs or one free and one fixed frame arc; no equality joins two forced arcs. With e fixed j→i there are M−1 independent bits initially, and the twin condition removes n−2. Each remaining assignment gives one actual loop line. This also supplies a uniform lower bound on all non-gap-two tiles.

At n=9, M=28; every gap≥3 tile alone has 2^20=1,048,576 twin-loop lines. This already exceeds the archived 2(6!)²=1,036,800 even if the latter were intended as lines rather than directed masks. The archived factorial formula is therefore false regardless of that counting convention.

## Replay and positional breakdown
A hypotenuse tile is i+j=n−1, with gap at least two. Count each unordered line once, orienting j→i initially.

| n | tile | score-eligible lines | twin loops | all actual loop lines |
|---|---|---:|---:|---:|
| 4 | 0,3 | 1 | 1 | 1 |
| 5 | 0,4 | 8 | 4 | 4 |
| 5 | 1,3 | 16 | 0 | 4 |
| 6 | 0,5 | 120 | 32 | 36 |
| 6 | 1,4 | 192 | 32 | 36 |
| 7 | 0,6 | 3584 | 512 | 520 |
| 7 | 1,5 | 5120 | 512 | 548 |
| 7 | 2,4 | 5120 | 0 | 40 |
| 8 | 0,7 | 215040 | 16384 | 16640 |
| 8 | 1,6 | 286720 | 16384 | 16820 |
| 8 | 2,5 | 286720 | 16384 | 16574 |

The archived formula is twice the first rows' actual line counts, so it was evidently counting directed masks there. At n=7 the three numbers of masks are 1040,1096,80, not 1152; the disparity survives either convention. At n=8, the three loop counts differ despite all three tiles having an identical twin subbank. Their residual nontwin counts are 256,436,190. At n=7, the innermost hypotenuse tile has gap two and all 40 loops are necessarily nontwin. Thus it cannot be treated as a smaller apex tile with spectator padding.

Replay: enumerate all 2^M frames through order seven and the 2^21 frames at order eight, the latter testing only the three hypotenuse tiles. Orient each nonframe bit in lex order, 1 means i→j; skip masks with the marked bit 1. Build the adjacency, check d_j=d_i+1, then test isomorphism to the single-edge reversal via backtracking on source vertices ordered by increasing score-multiplicity. At each vertex choose unused target with equal score; enforce every adjacency to earlier assigned vertices. On completion every unordered pair has been checked. For twin tests compare the two external outgoing-neighbor bitsets; those transpositions need no general backtracking. Score-eligible and twin counts match the independent formulas exactly at all tested positions.
 
## Three archive crosswalk lenses
- [Group-theory Burnside discrepancy](https://github.com/eliottcassidy2000/math/commit/9a2633098bfa25aa755f08aaf2d49b5a16d1af49): a physically marked tile bank is not the same action as a global isomorphism-class count.
- [Standoff conjecture resonance failure](https://github.com/eliottcassidy2000/math/commit/6a7127dd428b8576f198eeecf417fd924df23e8c): geometry that looks uniform may conceal a local arithmetic constraint; here the gap-two forced midpoint is a literal combinatorial obstruction.
- [Parallel-class escape in the packet test](https://github.com/eliottcassidy2000/math/commit/e5114a7144b61b9ea5dd5d05166970bd30f02029): a reduced screen can preserve its totals but miss a whole distinct marked family, here nontwin loops.
- [Nemenyi's common-involution frame result](https://github.com/eliottcassidy2000/proven-conjectures/commit/ae3016476eebc6edb74895cab947c4dd01471c9a) singles out the same twin obstruction but studies only a shared reversing frame. The count here is over all physical frames, including asymmetric ones; no SC restriction is imposed. The nontwin residual needs its own marked transport count.
