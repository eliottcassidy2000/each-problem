# Sharp weak-deletion multiplier at every number of components

Transfer 394/5415, S194. Sources [weak-deletion theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session194/weak-deletion/PROOF.md) and [stronger two-thirds ratio](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session194/weak-deletion/STRONGER_RATIO.md). The archive proves Delta>=2H(S) universally when a strong tournament T has weak deletion S=T-v; its many-component bound uses one extreme crossing. We price all selected component crossings and charge adjacent ones by nonoverlapping local compensations.

Let S have k>=2 ordered SCCs C_1->...->C_k. Let h_i=H(C_i), h=product h_i=H(S), and Delta=H(T)-h. Then

    Delta >= M_k h,
    M_2=2, M_3=4,
    M_k=2^(k-2)+2^(k/2) if k>=4 is even,
    M_k=2^(k-2)+3*2^((k-3)/2) if k>=5 is odd.

Every M_k is sharp over all strong T with k deletion SCCs, attained with a transitive parent of order k. This is a component-count bound, not a claim about fixed larger physical order or the unresolved strong-deletion sector.

## Exact root-cycle cut ledger

In each SCC put X_i=N^+(v) intersect C_i and Y_i=C_i-X_i. Use normalized archive data r_i=R_(X_i)/h_i, e_i=e_(X_i)/h_i, l_i=L_(Y_i)/h_i, s_i=s_(Y_i)/h_i, d_i=(H(C_i+v)-h_i)/h_i, and Q_i=Q(C_i)/h_i. Empty endpoint sets have zero corresponding sums. All are nonnegative; r_i>=1 if X_i nonempty, l_i>=1 if Y_i nonempty, e_i,s_i<=1, Q_i>=2. The exact decomposition by first and last SCC visited by the root's odd cycle is

    Delta/h = sum_i d_i + sum_(i<j) r_i l_j product_(i<t<j) Q_t
                        + sum_i e_i s_(i+1).

Within one component this is its root-cycle increment. For distinct extreme components, each intermediate visited path may be empty, the others are nonempty with actual marked endpoint; the parity correction vanishes if any intermediate component exists, by the archive's signed two-bin identity. Adjacent extremes retain their endpoint parity term. Untouched components factor into h. Every marked odd cycle has uniquely determined extreme SCCs, and the remaining disjoint cycles are counted in the physical omitted-part H factors, so the ledger is exact.

## Adjacent compensation without double spending

Choose arbitrary representatives in each SCC, forcing the first in X_1 (strongness requires nonempty) and last in Y_k. Set x_i=1 for a chosen member of X_i, zero otherwise. Whenever x_i=1 and x_j=0 with i<j, the cross contribution is at least 2^(j-i-1) when j>=i+2.

For j=i+1, use the archive's local compensation r_i+e_i+d_i>=2 and l_j+s_j+d_j>=2. Together with r_i,l_j>=1 and e_i,s_j<=1,

    d_i+d_j+r_i l_j+e_i s_j
       >= 2+(r_i-1)(l_j-1)+(1-e_i)(1-s_j)>=2.

The adjacent 1->0 crossings in a binary word are vertex-disjoint: no i can be both the zero end and one start of adjacent crossings. Thus no d_i is charged twice. Nonadjacent contributions use distinct cross terms and no d_i at all. Consequently

    Delta/h >= sum_(i<j, x_i=1,x_j=0) w_(j-i),
    w_1=2, w_d=2^(d-1) for d>=2.

## Exact scalar cut minimum

For every binary word with x_1=1,x_k=0, the extreme pair contributes w_(k-1). For each middle i, either x_i=0 and the pair (1,i) contributes w_(i-1), or x_i=1 and the pair (i,k) contributes w_(k-i). Hence price at least

    w_(k-1) + sum_(i=2)^(k-1) min(w_(i-1),w_(k-i)).

The weights are nondecreasing, so choose all middle zeros near the first endpoint and all middle ones near the last, breaking ties consistently. The middle word is nondecreasing, so it has no further internal 1->0 crossings and exactly attains this sum. Evaluating the geometric series gives the displayed M_k, including the two small cases. When S is transitive each SCC is singleton, local d_i=0, Q_i=2, and the adjacent ledger is exactly 2 for a crossing. The cut chosen above makes T strong because v beats the first vertex and loses to the last. Therefore every lower bound is attained by an actual tournament.

This strengthens the inherited weak-parent ternary obstruction substantially for k>=3; here k=3 already costs Delta>=4H(S). The two-SCC case reduces to the reviewed sharp ratio. We do not classify all equality cases when some SCCs are nontrivial.

## Replay

All labeled tournaments of order 3..6 were enumerated; strongness checked by reachability, and exact Hamilton path counts computed by subset-last DP. For each weak deletion compute component count and compare Delta to M_k*H(S). All 37094 marked weak deletions satisfy the bound. Equality counts at k=2,3,4,5 are 1686,1488,360,1440, respectively. The full proof does not rely on this census.

Three archive lenses: S193 weighted directed cut, S192 positive interval-cycle carrier, S191 neutral SCC extension. The peer's [strict pressure DAG](https://github.com/eliottcassidy2000/each-problem/commit/0fe553ef0e95776e81f57433c203bbb38e96e2f3) likewise distinguishes admissible named cuts from scalar incidence counts; here disjoint local compensation is the essential no-double-payment constraint. Global Hamilton spectrum and strong-deletion minima remain unresolved.
