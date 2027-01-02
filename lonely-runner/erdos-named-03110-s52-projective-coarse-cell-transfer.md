# Transfer 828 / S52 — exact projective coarse witness and named phase cell
2027-01-02. Source: [KPS 2026-07-06 S52 actual diff](https://github.com/eliottcassidy2000/math/commit/4e500d207541fa6d31dc5306127d8c87b47ce66d). The scaled-witness lower bound survives the retired accumulation-point route. The source's displayed absolute comparison is not valid, and a strict descent in height does not alone preserve the target margin. Its lower-order LRC frontier is a separate premise, not proved in that session.

## Exact minimax scale rather than prescribed L
Let v_i,k_i be positive integers with k_i allowed to repeat. Let M(v)=max_t min_i ||v_i t|| and choose a coarse maximizing s in [0,1/2] by reflection. For z>0 the time t=sz yields
M(v)>=M(K)-s max_i |v_i z-k_i|.
The least possible error in this bound has the closed rational formula
E*=max_(i,j) |v_i k_j-v_j k_i|/(v_i+v_j).
Indeed the constraints are (k_i-E)/v_i<=z<=(k_i+E)/v_i. They intersect exactly when all ordered pairs of lower/upper endpoints intersect, i.e. E>=E*. A positive z is available because all upper endpoints are positive. For E*=0 the chosen scale is exact. Consequently
M(v)>=M(K)-s E* >= M(K)-E*/2.
This works even when no single good externally supplied L exists. It is invariant under common dilation of v and detects common scale drift exactly. With v_i=Lk_i+a_i and |a_i|<=A, the test z=1/L shows E*<=A/L, hence the source's 182A criterion improves to L>91A for 12 or fewer coarse labels *conditional on* M(K)>=1/13. More generally a strict target tau is certified whenever sE*<M(K)-tau. No need to use the universal coarse lower bound when the actual coarse maximizer has larger clearance.

## Exact cell optimizer, retaining the physical phases
For the chosen coarse s put b_i=floor(k_i s). On the physical cell with those same integer phases, the maximal attainable clearance is
d*=min_(i,j) [v_i(b_j+1)-v_j b_i]/(v_i+v_j).
If d*>=0, this is attained at any intersection of the intervals [(b_i+d*)/v_i,(b_i+1-d*)/v_i]. If d*<0 the named cell itself is empty. This follows directly from all pairwise interval comparisons, including i=j, which imposes d*<=1/2. If the coarse time s has positive clearance and a transferred time retains that phase vector, the cell read is at least as good as the projective Lipschitz bound; otherwise the latter is still valid globally.
For any proposed clearance delta the exact required scale for v_i=Lk_i+a_i is the family of linear inequalities
L[k_i(b_j+1-delta)-k_j(b_i+delta)] >= a_j(b_i+delta)-a_i(b_j+1-delta).
When delta<M(K), all bracketed coefficients are strictly positive, since they are >=(M(K)-delta)(k_i+k_j). This is a sharp cell-specific threshold; it keeps BOTH boundary labels and slack, rather than the worst absolute a_i.

Example: K={1,...,12} with a duplicate 12; v=(140,280,...,1680,1681). It fits L=100, a_i=40 k_i except last a=481. The original absolute tariff is vacuous; the projective E*=12/3361 and s=1/13 give M>=1/13-12/(13*3361)>1/14. The exact named cell gives strictly greater than 1/14 as well, with no assumption about the full lower-order LRC frontier. The physical row is primitive (gcd(140,1681)=1).

## Audit of the descent claim
The supremum comparison is one-sided. For any odd L, take K={1,3,...,25} and v_i=L k_i except replace 25L with 25L+1. Then M(K)=1/2, but M(v)<1/2 since v_1=L odd and v_13 even, coprime after considering L and 25L+1, and simultaneous distances 1/2 would require both reduced speeds odd. Compactness makes the inequality strict. This shows why exact descent of a target without slack is not justified by the coarse lemma, even with all 13 labels distinct and arbitrarily small A/L. It does not refute LRC.
Conversely M(v) can be much larger than M(K), as the archived S52 output itself exhibits (0.27974 versus 0.14286 at A/L=0.04). A two-sided |M(v)-M(K)| tariff is false.

## Replay
The two-label minimax was independently checked by exact cross multiplication for all k1,k2=1,...,7 and v1,v2=1,...,11 (5,929 cases). In each, the max determinant / sum denominator expression equals the unique optimum intersection value (including proportional pairs). The general interval proof requires no bounded-height enumeration.

Three archive lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary register](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). No unrestricted LRC proof or new Lean replay.
