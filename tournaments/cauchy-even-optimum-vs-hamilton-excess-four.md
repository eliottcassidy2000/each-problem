# The first odd-cycle packing grade already separates even cycle optimum and Hamilton optimum

Companion to [Transfer 200–202](https://github.com/eliottcassidy2000/each-problem/commit/230c82253d5583ad8fb41cbe1fb41fd188a971a5), [global even extremum](https://github.com/eliottcassidy2000/each-problem/commit/a55131ac50abdf202710b6107ddc44390fec90e3), and our independent [score-shore bound](https://github.com/eliottcassidy2000/each-problem/commit/bc181353130e2132493d97d6102dffcab06495d4). At n6 the first weighted excess grade beyond triangles separates the unique cycle-statistic maximizer from the actual Hamilton maximizer. At n8 it already separates a strict Hamilton improvement as well.

Put W4=2c5+4 disj3, the exact OCF excess-four coefficient. Write T=c3, t_v=#triangles through v, K=c5+2o2. The transfer identity gives

    W4 = 2K + 4 binom(T,2) − 4 Σ_v binom(t_v,2).

Thus at fixed triangle count, the cycle-statistic gain is offset by the triangle-incidence square energy. This is not an excess-six effect; equal triangle totals and more even local participation can already beat the K-maximizer.

At order 6, exhaustive labelled tournament census (2^15 masks, lex i<j, bit1 means i→j) gives maximum H=45, achieved e.g. mask 408. The K-maximizer is the interval tournament on 7 minus a vertex, oriented i→j iff 0<j−i≤3 in order 0…5. Exact table:

    board              H  c3  c5  disj3  o2  W4  K
    interval-deletion 41   8   8     2  12  24  32
    mask 408          45   8   6     4  12  28  30

The interval local triangle counts [5,4,3,3,4,5] have Σ binom(t_v,2)=38; the H-maximizer has all six equal4, energy36. Thus K drops by2 but local energy drops by2 too, making W4 increase by4. Both have the maximum triangle count8. At n6 excess4 is the LAST possible nonempty packing grade, so directly H=1+2c3+W4.

At order8, the interval deletion on 9 has H629, c3=20, c5=64, disj3=40, W4=288, W6=300. Mask 40053458 in the same lex encoding gives H661, c3=20, c5=83, disj3=32, W4=294, W6=326; c7=113 and disjoint C3/C5 pair count25, as against 98 and26 for interval deletion. This mask is a strict Hamilton improvement, not a certified global maximizer at order8. Its triangle incidence energy falls from200 to197. By the displayed identity K drops by3, W4 rises6. W6 then adds26 more.

Replay algorithm: for each n6 mask, H is the sum over end vertices of D[all,v], initialized D[{v},v]=1 and expanded D[S∪{w},w]+=D[S,v] if v→w. For the two n8 boards and the n6 witnesses, enumerate anchored cycles by fixing smallest vertex of every support and using the same directed path recurrence with the start fixed; close from endpoint to start. Triangle disjoint pairs and C3/C5 pairs count unordered disjoint supports with multiplicity. All reported integers obtained directly; n6 exhaustive H, n8 one witness sampled from 10,000 xorshift masks, fixed seed1234567.

Three fresh roots: [weighted Worpitzky excess inversion](https://github.com/eliottcassidy2000/each-problem/commit/e27b81ec952c2f640698ffedaee5b933dd0d627e), [exact fourth cumulant](https://github.com/eliottcassidy2000/each-problem/commit/e0f2d9a259584e974c0d0994116110adc6da9a9a), [safe deletion profile](https://github.com/eliottcassidy2000/each-problem/commit/021b46845de7d4ce1032e400a3aa84bc3760365e). In the cumulant factor, at fixed n and T the W4 jump is exactly a κ4 jump of 24 ΔW4/(n)_4. At n6 that equals 4/15, a direct exact observable distinguishing the Hamilton maximizer from the K-maximizer. The peer's global extremum proof and user's uniqueness result establish the benchmark, but not the general Hamilton maximum. 
