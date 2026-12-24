# S228 extension: universal multi-root, multibin deletion divisibility

Source [S228 root-deletion two-boundary theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/mobile_triangle/GENERAL_DIVISIBILITY.md). This extends the exact prime-valuation obstruction from one root and Hamilton paths to arbitrary marked root sets and arbitrary path-color receivers.

For a tournament A and a marked vertex set R, |R|=r≥0, write deletion A−R as an ordered sum of nonempty tournament blocks B_1,...,B_m (the SCCs give a canonical choice). For t≥1 let Q_A(t) count ordered spanning covers by t directed paths, with empty bins allowed. Define
```
g_i(t,r) = gcd{Q_(B_i)(s):1≤s≤t+r}.
G=∏_i g_i,
L=lcm{∏_(i∈I)g_i: I⊆{1,...,m}, |I|≤2r}.
```
Then **G/L divides Q_A(t)**. In prime-p notation write v_i=v_p(g_i); the guaranteed valuation is the sum of all v_i except the largest 2r (pad with zero). Empty site set or m=0 uses product1. This generalizes exactly the inherited one-root H statement (t=r=1), and r=0 gives the usual product divisibility.

Proof. In a literal t-bin directed cover of A, fix which bin each marked root occupies and the order of these roots within its bin. Removing them splits the bins into t+r labelled gaps. For each gap specify whether empty, and if nonempty specify the first block when the gap has a preceding root, and the last block when it has a following root. A gap with adjacent roots and no gap vertices is allowed exactly if their prescribed connecting arc exists. There are at most 2r root-adjacent endpoint conditions and therefore at most 2r distinct boundary blocks. This data partitions actual path covers into disjoint cases.

In each remaining block B_i, an interior gap whose allowed ranges span i can receive a directed path subset, possibly empty; a gap which cannot use that block receives nothing. Since i is not a boundary, there are no local endpoint tests, no imposed nonempty pieces, and all choices of path-bin assignments to its available gaps are counted by Q_(B_i)(s_i), where 1≤s_i≤t+r (if none are available the whole case is impossible). Outer gaps have only one constrained end; gaps in root-free bins have neither. Every boundary condition is confined to the corresponding boundary block. Block pieces concatenate in their unique forward component order: all cross-block edges point forward, so there are no cross-block restrictions apart from the retained range endpoints. The resulting count is a product of the unrestricted Q_i(s_i) on nonboundary blocks times integer boundary factors. Hence each case is divisible by G/∏_(i∈I)g_i with |I|≤2r, and thus by G/L. Summing disjoint cases proves the theorem. This argument does not assume that individual polynomial coefficients determine physical graphs.

## Sharp triangle plane for ALL root set sizes
For a directed triangle B, Q_B(s)=s³+2s (all vertex-to-bin assignments assign weight1 except the s monochromatic assignments have weight3). This is divisible by3 for every integer s, and Q_B(1)=3, so g_i(t,r)=3 at every t,r. With m triangle deletion blocks and any singleton padding the new bound is 3^max(m−2r,0) on EVERY Q_A(t).

For H(A)=Q_A(1) this is sharp for arbitrary positive r,m. The source gives sharp one-root examples at every m_i≥2, using its 41-based family with valuation m_i−2. For m≥2r take an ordinal sum of r such examples with m_i≥2 and sum m_i=m; retain each root. Their deletion blocks remain in the required order; H multiplies and attains valuation m−2r. For m<2r distribute m in r groups of size 0,1,2; use respectively a singleton root (H=1), a strong order-four tournament deleting to C3 (H=5), or the two-triangle source witness H=41. None contributes a factor3. This construction proves optimality of the root-count exponent, not that arbitrary g_i can be saturated simultaneously or that Q_A(t) for t>1 always attains its lower valuation.

## Independent checks

24 boards: r=1,2; m=3,4,5 forward C3 blocks on 3m deletion vertices; four instances per pair with all incidences involving roots chosen by successive upper bits of LCG seed12345, step1664525*x+1013904223 (mod2^32). Direct endpoint subset DP computes H(S) for all induced subsets, then Q_A(2)=Σ_S H(S)H(A−S). All 48 H/Q2 values pass the bound, 32 have nontrivial guaranteed powers of3; 15 of those attain the guaranteed valuation exactly. Largest order17, all integer counts checked safe. The all-order proof does not depend on these controls.

Cross-links: S216 matching support quantifies which ports can be occupied, S215 positive homogeneous slot expansions retain named bins, and S219 optimized strong-component exponent budget treats divisibility as a consumable resource. S227's now-unique strong graft module shows why actual root labels matter for a deletion interface. The peer KPS S293 ordinal-power ideal law addresses a different excursion statistic; this result prices arbitrary many constrained root endpoints instead of a fixed uniform context. No claim that these necessary divisor constraints give a full Chan–Pak selector or solve a prime-lane existence theorem.
