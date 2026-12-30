# Exact occupancy menu, semigroup level test, and marked tournament information loss (S536o)

Transfer 1826: [Oracle S536o](https://github.com/eliottcassidy2000/math/commit/ad7c6a132c973d0c94d031dd4ee6ad16fad1a881). Independently audited by arithmetic_bridges, two exact census implementations, all orders 3–9. This corrects a structural reformulation of Lonely Runner; it is not a convergence or unrestricted LRC proof.

## Literal sectors and endpoints

Let n−1 runners move relative to observer 0, and let c_k count phases in [k/n,(k+1)/n), k=0,...,n−1. The exact strict-bad count is
B(t)=c_0+c_(n−1)−#{j:{v_j t}=1−1/n}.
The subtracted count is essential: the upper safe wall is inside the last half-open sector, while the lower safe wall is outside sector 0. For the tight arithmetic progression v_j=j at t=1/n, B=0 but c_(n−1)=1. Using open danger sectors rather than half-open cells or keeping this endpoint receipt fixes the equivalence. For interior phases reflection sends k to n−1−k, not −k mod n.

All nonnegative integer compositions of n−1 into n parts occur across primitive banks: assign each runner an arbitrary interior phase within its specified sector, approximate by rational phases on a sufficiently large prime grid, choose distinct positive speeds congruent to the grid numerators, and divide by their gcd, rescaling time. Moreover a *single* primitive bank realizes all compositions by using distinct large prime grids and coordinatewise CRT, just as in [S535o's universal rooted menu](https://github.com/eliottcassidy2000/each-problem/commit/9852379e751a8cab8e06c2f1d315c7eff67c2a23). It is not a universal assertion about arbitrary banks.

The exact composition count is T_n=binom(2n−2,n−1). Reflection orbits: n even, T_n/2 since paired equal entries cannot sum to odd n−1; n odd, (T_n+binom(n−1,(n−1)/2))/2. For n=2h+1, fixed compositions have h paired masses, whose sum is ≤h, and one remaining center mass; stars and bars gives binom(2h,h). In particular n=4,5,6,7 give 10,38,126,472 reflection orbits, not the archive's mixed sample/label ratios.

## Exact occupancy-level semigroup characterization

Use the archive base tie tournament R_n with i→j iff the positive cyclic distance from i to j is <n/2, with the larger index winning antipodal ties at even n. Orient unequal occupancy toward the smaller count (higher count wins), and use R_n on equal counts.

Every possible orientation comes from an ordered partition B_0,...,B_l of the n labeled sectors into nonempty level blocks in ascending order of occupation. The lowest occupancy is zero because the sum is n−1<n. Write s_j=Σ_{i≥j}|B_i| for 1≤j≤l. If consecutive occupancy gaps are g_j≥1, then n−1=Σ_j g_js_j. Thus an ordered partition is realizable iff n−1−Σ_j s_j is a nonnegative integer combination of the s_j (including zero, with the usual empty-generator convention). The output tournament is the reverse ordinal sum of the induced tie boards R_n[B_i]. This is an exact finite structural characterization, rather than random sampling. Different ordered partitions may identify the same tournament.

Exhaustive composition enumeration and canonicalization (ordered score buckets, then permute equal scores) gives n=3,...,9 respectively 1,3,4,10,12,30,42 unlabeled classes. Composition totals 6,20,70,252,924,3432,12870. The archive small counts 3,4,10 were exact, though its sampling did not certify that.

## Even a fully labeled sector tournament cannot detect loneliness

For every n≥3 let v=n−1 be the last sector, d=n−2 the donor. Set k=# {i∉{d,v}: i→v in R_n}. This is floor((n−3)/2). Give c_v=1, c_d=n−2−k, c_i=1 for these incoming neighbors, and c_i=0 otherwise. Let c'=c+e_d−e_v.

Both are compositions. Since v→0, c_0=c'_0=0; c_v=1 and c'_v=0. Realize both at interior phases by the construction above. The first is not lonely, the second is.

Nonetheless the entire labeled tournament is identical. Against v, all its original zero neighbors are outward in R_n, all other ordinary positive neighbors have occupancy 1 and tie inward; reducing v to zero preserves every such orientation. The donor already beats v (strictly except n=3, when d→v by tie), and for n≥4 its original occupation is ≥2, so increasing it changes no other orientation. At n=3 the only other sector has zero count. All unaffected pairs retain their orientation. Explicitly n=3 has (0,1,1) and (0,2,0); n=6 has (0,0,0,1,3,1) and (0,0,0,1,4,0). Verified for n=3..100 and the all-order proof above. Marking the observer pair cannot rescue the lost occupancy data because the collision is already labeled.

## Fourier duality is quantized, not the continuous character register

The DFT Q_m=Σ_k c_k exp(−2πim k/n) is exactly the sum over *quantized* phases, by grouping terms; DFT inversion recovers c, not the individual within-sector displacements or upper-endpoint multiplicity. If P_m is the continuous exponential sum, the midpoint-corrected estimate for |m|≤n is
|P_m−exp(−πim/n)Q_m|≤2(n−1)sin(π|m|/(2n)).
Each point moves at most 1/(2n), so its unit phase error is bounded by the stated chord length. The exact DFT tautology is not an exact continuous-resonance equivalence without these additional receipts.

Archive bridges: S535o's proper interval menu and CRT, S529's even cyclic symmetry/cuts, S533c's physical bad-occupation parity. The distinctions are composition vs ordinal quotient, quantized vs actual phase, and marked boundary vs ordinary cell. Any proof route through the tournament alone must now surmount the explicit labeled collision.
