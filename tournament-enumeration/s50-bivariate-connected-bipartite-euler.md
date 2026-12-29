# S50 transfer: diagonal Euler inversion is not connected bipartite enumeration

Source [opus S50, 2026-03-09](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80), specifically b001242_v2 and the k-ary and bicolored analogues. The source computes inverse Euler transforms of square-board counts. This note distinguishes that formal one-variable operation from graph connectedness.

For independently permutable shores of sizes i,j let A_ij(q) count matrices with q colors including a distinguished zero. Interpret a nonzero entry as an edge with one of q−1 colors. The two shores are named, including isolated vertices. Burnside:
 A_ij(q) = sum over λ⊢i and μ⊢j of q^{Σ_{a∈λ,b∈μ} gcd(a,b)} /(z_λ z_μ),
where z_λ=∏ a^{m_a}m_a! and the empty partition has z=1. Each row-cycle/column-cycle pair has gcd(a,b) orbits. Let c_ij be counts of connected colored bipartite graphs. The actual connected-component multiset decomposition gives
 Σ A_ij x^i y^j = ∏_{i+j≥1}(1−x^i y^j)^{−c_ij}.
This is exact over formal series in two independent variables. Isolated vertices give c_10=c_01=1. In particular diagonal extraction cannot be exchanged with the inverse Euler transform. The exact square-board generating function factors
 Σ A_nn t^n = [∏_{n≥1}(1−t^n)^{−c_nn}] · CT_z ∏_{i≠j}(1−t^{(i+j)/2} z^{i−j})^{−c_ij}.
Half powers are only bookkeeping: the constant term in z has integral powers of t. Thus all imbalance comes from multisets of components balancing i−j across the shores, not from a new connected graph. Already n=1, A_11=2 for q=2, while c_11=1. At n=2 the archival inverse Euler value is 4, whereas true c_22=2 (the path and K2,2); the ordinary Euler correction is nontrivial even if the isolated pair is reinterpreted.

Exact binary diagonal results, n=1..7:
all A_nn: 2,7,36,317,5624,251610,33642660.
connected c_nn: 1,2,13,150,3529,194203,29350896.
The archived inverse Euler coefficient at n=3 is 24, not 13.

Reproducible algorithm: enumerate partitions and compute Burnside by exact integer numerator with common denominator i!j!; initialize P=1 and traverse (i,j) with 1≤i+j≤14, i,j≤7 by total degree. At each position take c_ij=A_ij−[x^i y^j]P; multiply P by Σ_{k≥0} binom(c_ij+k−1,k)x^{ki}y^{kj}, truncated to i,j≤7. No infinite unknown coefficients can affect the finite rectangle. The computed P matched A at all 64 positions.

Connection to [the Rule 30 twist obstruction](https://github.com/eliottcassidy2000/each-problem/commit/84cc2a5acdea8c263bb0b9c4589f8cedd107df5a): retaining both shores of a board or both translation tracks of a CA preserves a compatibility constraint. In the bipartite problem the constraint is zero total imbalance, so balance may be achieved by two nonbalanced components. In the CA problem the track swap is mandatory; separate SCCs cannot be combined by an unmarked balance test. These are exact, different decomposition rules.

Next: quantify the diagonal correction from paired unbalanced connected types; distinguish counting all bipartite graphs from any special decomposition of square matrices into square blocks. No claim that A001242 itself was correctly or incorrectly defined in OEIS; the statement is about the connected bipartite interpretation of the archived inverse transform.
