# Transfer 638 — size-dependent witness banks: logarithmic lower and upper bounds on compact covering clusters

Source [Klein S321](https://github.com/eliottcassidy2000/math/commit/a551eabdf4b3d7d1d9988b6c390a5af23c22d3af) is a session-state repair, not a mathematical theorem. The historical checker wrote its own state and then rejected the dirty tree. The mathematical extension here is to avoid a similar scope mismatch in our exact endpoint checker (transfer 637): its obligations depend on the allowed height. A fixed finite bank of actual test times cannot certify all heights even for a family that is *uniformly far above* the target; a growing bank can do so with logarithmically many times.

## Cluster family and fixed-bank obstruction

Let q≥3, K≥2q, and B_K={K,K+1,...,K+q}. Select any one speed to remove such that K stays and every d=2,...,q+1 divides a retained speed. Such a choice always exists. Each d has a multiple in the block of q+1 consecutive integers. Protect K and one multiple for every d=3,...,q+1; this protects at most q of the q+1 slots. The retained multiple of 4 covers 2. Remove any unprotected point. The resulting V_K has q distinct speeds, retains K, contains a pair of consecutive integers (q≥3), hence gcd 1, is covering, and has largest/second-largest < q. At t=1/(3K) all the phases of B_K lie between 1/3 and 1/2, so M(V_K)≥1/3.

For any m real times t_1,...,t_m fixed independently of K, compare the q^m+1 points
  ({2qr t_1},...,{2qr t_m}), r=0,...,q^m
in the q^m equal half-open cubes of side 1/q. Two points share a cube, so K=2q(r−s)>0 satisfies 2q≤K≤2q^{m+1} and ||Kt_i||<1/q for every i. In the corresponding primitive compact covering cluster, K kills the whole bank even though M≥1/3. Maximum speed ≤2q^{m+1}+q. This works for arbitrary real times, including irrational ones, and strict killing comes directly from the half-open boxes. The result is not a counterexample to the compact-covering conjecture; it is a limitation of a fixed-height-independent witness mechanism.

Write b_q(H) for the smallest size of a time bank certifying clearance ≥1/q for every admissible cluster V_K with 2q≤K≤H−q, allowing any deleted vertex retaining K and coverage. If H≥2q^{m+1}+q, m times cannot suffice. In particular b_q(H)>floor(log_q((H−q)/(2q))) when the log is nonnegative. This exact integer lower bound comes without assumptions on the candidate times.

## Geometric upper bank and scope

Take B_0=2q and B_{j+1}=(q−1)B_j−q+1. Use time 1/(q B_j). It certifies *all* q+1 speeds K,...,K+q simultaneously whenever
 B_j≤K≤(q−1)B_j−q=B_{j+1}−1,
since the entire phase band is in [1/q,1−1/q]. The integer intervals abut, so m times cover K through B_m−1. The recurrence has explicit solution B_j=c+(2q−c)(q−1)^j, c=(q−1)/(q−2). Thus b_q(H)≤min{m:B_m≥H−q+1}. Combining both bounds yields b_q(H)=Θ(log H) for each fixed q:
 log_q H−O_q(1)≤b_q(H)≤log_{q−1}H+O_q(1).
The bases differ and no arbitrary-bank sharp constant is asserted. At q=13, height256 needs exactly one time (1/338), height512 needs exactly two (one is impossible as 512≥351, two suffice). These are actual primitive compact covering families, not anonymous phase laws. In particular the lower bound is not reliant on a hypothetical low-clearance counterexample. The geometric construction is just for near-equal consecutive blocks, not the whole compact stratum.

## Replay

Exact Python script `bank.py`: 3,679 constructive covering-cluster checks, 1,170 arbitrary rational-bank evasion fixtures, 24,102 geometric witness checks over q=3..15, H through1024. Includes a separate greedy bank at stronger clearance 1/3 on q=3,7,13 and H=64,128,256; counts respectively (4,5,6),(3,4,5),(2,3,5). The stronger bank serves as control, not claimed optimal. Integer recurrence banks for clearance1/q at H=64,128,256,512,1024 give q=3:4,5,6,7,8; q=7:1,2,2,3,3; q=13:1,1,1,2,2.

## Broader lenses

- [KPS S2 signed short-vector support cancellation](https://github.com/eliottcassidy2000/math/commit/8d9999211ad109d19f2c0bcb2575021652c84f7b): a fixed truncated bank can hide a qualitatively new tail; here the escape bound locates the first missing scale quantitatively.
- [Boxeph S37 half-circle confinement and equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4): the whole block phase interval, rather than each edge separately, is the useful observable. Our geometric bank charges the extreme physical endpoints.
- [KPS S5 sharp dominant-peel threshold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28584-L28596): linear scale comparison replaces quadratic cutoff. Here two contiguous scale bounds produce a logarithmic witness bank.
- Hardy's new genuine common-bank Helly rank≥4 examples distinguish four physically realizable component languages from independent abstract languages. In our result a finite query-time family fails even though every constructed board has a broad physical good interval. The converse challenge is to bridge from scale-indexed certificates to the number of simultaneous component-owner marks. These are distinct Helly/observer notions.

Index 4202, stable source klein:2026-07-18:S321; archive rotation transfer 638/5047.

## Concurrent exact census addendum
The transfer-637 128-bit implementation completed q=13 at H=80: 940 inclusion-minimal clauses, 14,052,527 nodes, 2,915 dead prunes, 11,495,801 disjoint-clause prunes, 11 complete hitting sets, zero primitive compact covering obstructions. Thus the n=14 finite box is now height80. Reproduce using `python clauses.py 13 80 | ./cover` in the preceding archive-637 directory. The logarithmic bank theorem above does not imply this census or the all-height conjecture.
