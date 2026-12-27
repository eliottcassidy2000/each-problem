# Transfer 1851 — sharp static obstruction to largest-hole transport
Source https://github.com/eliottcassidy2000/math/commit/cc25f036b1b9252b83fb853febd5755e500fbdc3 (Oracle S544). The largest gap among n points is always≥1/n, but that gap is not the marked observer's two-sided collar. At a fixed configuration the relation is quantitative and sometimes goes in the OPPOSITE direction: a very large single gap can force many roots to be nonlonely. A largest-gap center cannot literally equal one of the points unless the gap is zero. Use the correct two-gap observable.

Let g_0,...,g_(n−1)≥0 cyclic gaps sum1 (repeated points allowed). G=max g. Root i has clearance min(g_(i−1),g_i), and at threshold λ=1/n it is lonely iff both adjacent gaps≥λ. Let B=#nonlonely roots and h=max_i min(g_(i−1),g_i) be the best root clearance. At G=λ all gaps equal and every root is lonely.

For G>λ the sharp maximum number of lonely roots with fixed G is
n−1−ceil(nG−1), if zero gaps allowed;
n−1−floor(nG), if all gaps positive (G<1).
Proof: let s count short gaps g<λ. The other n−s gaps have sum≥G+(n−s−1)λ. Since short gaps nonnegative (strictly positive in second version), s≥nG−1 (strictly > in second). A nonempty proper set of s edges of a cyclic n-gon has at least s+1 incident vertices, so B≥s+1. Equality: take s minimal required, one gap G, n−s−1 gaps λ, and s consecutive short gaps of equal length ((s+1)λ−G)/s. This is nonnegative, strictly <λ, positive in the second version, and sums correctly. Exactly s+1 roots then nonlonely. At G=1 and repeated points, construction all gaps zero except 1 yields no lonely roots. At a generic configuration with G≥2/n, at least THREE roots fail the loneliness threshold; simply having a large hole is not even a favorable monotonicity in simultaneous root count.

A second sharp extremum:
min possible h at prescribed G = max(0,(1−floor(n/2)G)/ceil(n/2)).
Reason: gaps strictly larger than h cannot be adjacent; at most m=floor(n/2) such gaps, so 1≤mG+(n−m)h. If 1−mG≥0, place m nonadjacent gaps of length G and all other gaps equal h=(1−mG)/(n−m), which is ≤G by G≥1/n. Every neighboring pair includes small gap, giving equality. If G≥1/m, put all mass on m nonadjacent gaps, max exactly G and other masses ≤G; remaining gaps zero, so h=0. For positive gaps only, this last value is an infimum (use tiny positive gaps and adjust nonmaximal large ones). n≥3; case n3,m1 gives zero only at G1. At G=1/n both formulas reduce h=1/n. This proves that global large-gap existence cannot by itself force any marked root to be lonely at that same time.

Exact replay all integer gap compositions of 2n into n parts for n3..8, 291299 cases (divide by2n). Count roots with adjacent gaps≥2, compute max and min, assert short-edge inequality and h ceil(n/2) ≥ 2n−floor(n/2)G in integer units. All passed. Explicit sharp vectors prove all real G not merely grid. 

For actual runner trajectories one needs to force the two adjacent gap marks at a specified root above threshold simultaneously. Transfer1845's AP root interval law is a special dynamic case; the static sharp bounds here explain why the wandering largest gap alone is insufficient. Global rotation of all phases preserves all root collars and cannot turn a single bad root into a safe root. Relabeling the observer is not obtaining a witness for the originally nominated speed. No disproof of LRC, only a rigorous obstruction to the suggested transport implication.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/96c79a5e97461dbfa678b9b4acd16a1842ec27a8 — kind-pasteur-2026-07-05-S6: checkpoint - reserve HYP-4112 (24B top-compression of gap violators: citation floor 1/12 beats gap ceiling 2/25 by 1/300; LRCPeelCompression.lean)
- https://github.com/eliottcassidy2000/math/commit/ef3dceba78e62e82f3705663b4032536eb57b922 — opus-2026-03-06-S15: THM-021 elementary real-rootedness via Turan discriminant bound
- https://github.com/eliottcassidy2000/math/commit/cf757e0802d113404bea7fb87ee8d3843e7ea947 — kps-2026-06-21-S27: doublet last gap closed (THM-564); HYP-2602 bypassed (THM-530); 7 HYPs (2798-2804); session-log + memory
Fine core compression retains binding endpoint names, small independence-polynomial discriminant illustrates a scalar bound with a limited domain, and the doublet correction prices two marked donors. Riemann's conditional near-equal core result (https://github.com/eliottcassidy2000/each-problem/commit/18d6047f18ca5d99f95f0901cdafe7f9d644f6f9) likewise needs both endpoint balances. 
