# Transfer 1917 — occupancy law and exponential residual savings

Source: https://github.com/eliottcassidy2000/math/commit/1bd121ed00071c87c7ded9a7a9e0fdbf1eef7e5e (Opus S560).

Use the preceding CRT row ledger. Define A(N,m,Q)=Q^{-N} sum_{j=0}^m (−1)^j binom(m,j)(Q−j)^N. This is the probability of hitting all m prescribed labels in N independent uniform draws from Q symbols (zero when N<m), by inclusion-exclusion.

For uniformly random parity-matched nonapex residues, each of the 2q−2 entries gives a uniform slope or blank among q possibilities. Failure probability is exactly A(2q−2,q−1,q). At q=3,5,7,11,13 this is .6172839506,.42706944,.2973065453,.1447035008,.1010288421; the archived samples have this exact population law.

For independent uniformly distributed v_i mod 2q, parity and field residue are independent. Condition on h homogeneous nonapex positions and apex type a (0 homogeneous, 1 odd). Let N=2q−2, m=q−1, b=N−h+a. For homogeneous apex the stuck probability is 1/q; condition on no stuck. A_h=A(h,m,q) is the exact probability all slopes are homogeneously blocked. Conditional on the parity pattern and all homogeneous values, choose the first surviving slope if one exists. Odd values remain independent uniform, and each u_i at that slope is uniform on F_q. The conditional probability of its being completely covered is A(b,m,q). Therefore conditional failure is between A_h and A_h+(1−A_h)A(b,m,q). Average over h~Bin(N,1/2); add 1/(2q) for stuck apex and weights (1−1/q)/2 and 1/2 for the two nonstuck apex types.

Computed lower/upper unconditional residual bounds:
q=3: 0.360853909465 .. 0.612911522634
q=5: 0.163871416000 .. 0.259812352000
q=7: 0.0919425906815 .. 0.123347155661
q=11: 0.0475300973888 .. 0.0507287645024
q=13: 0.0391192956775 .. 0.0401343573073
q=17: 0.0294776227293 .. 0.0295794259625
q=31: 0.0161290529404 .. 0.0161290849845
q=61: 0.00819672131148 .. 0.00819672131148

In particular the apex dominates exponentially as q grows. For a direct elementary asymptotic bound, any failure outside the apex either covers every slope with homogeneous labels, or covers every nonzero value at some surviving slope with odd labels. Each label has per-entry probability 1/(2q) (nonapex); at a fixed slope odd coverage can include the apex and has the same probability there. The probability of hitting m labels in L≤2q−1 draws is at most (L)_m/(2q)^m ≤ exp(−m(m+1)/(4q)), by selecting one distinct position per label and 1−x≤e^(−x). Union over q−1 slopes plus homogeneous cover gives O(q exp(−q/4)). Thus total failure is 1/(2q)+O(q exp(−q/4)), with the 1/(2q) term exact. This is an upper bound in the independent uniform chart only; no distribution law is assumed for actual higher-lift workloads.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/14af22863de1bee480bf36dc011b1c5238adae25 — opus-2026-03-16-S90ck: 7,21,42 = 7*T(1,2,3), sum 70=C(8,4), K7 triangulates torus, Fano plane, PSL(2,7)=168
- https://github.com/eliottcassidy2000/math/commit/62e08b43340be8db4919fb94b245e4db20d69744 — codex-2026-06-01-S553: record n4 ratio-three obstruction
- https://github.com/eliottcassidy2000/math/commit/a5e834c896e013ce145ad7950ef314adf6338bf5 — codex-2026-06-26-S179: add LRC14 persistence barcode carrier

The ratio-three residue table is another exact finite phase read; persistence barcodes mark which intervals survive a threshold; the 7/21/42 Fano arithmetic reminds us q=7 and 2q=14 are not interchangeable as moduli. The new count distinguishes per-tuple difficulty from physical size.
