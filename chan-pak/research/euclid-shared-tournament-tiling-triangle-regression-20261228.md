# Exact triangle observer regression across the shared odd/even tournament tiling

**Proved.** Conversation rotation pass40 chunk59 lines21319–21707 read in full. The corpus's incidence-coordinate bijection sends an unrestricted n-tournament T to the order-(n+1) tournament U with fixed Hamiltonian path by (i,j)->(i,j+1). It is not an isomorphism correspondence. Here is an exact transfer of conditional triangle counts nevertheless.

Let T be uniform labeled, with independent forward signs x_ij in {+1,-1} (i<j). U has consecutive arcs forward and nonconsecutive sign U_(i,j+1)=x_ij. Write C=c3(T), C'=c3(U). Then for every isomorphism class T0,
  E[C' | T isomorphic to T0] = [C(n+1,3)+n-1]/4 +(2/3)(c3(T0)-C(n,3)/4).
The same holds conditional on C alone. This is a literal exact regression over random relabelings of the original object.

Also
  Cov(C,C')=C(n,3)/8,
  Var(C)=3C(n,3)/16,
  Var(C')=[3C(n-1,3)+2C(n-1,2)+2n]/16.
The correlation tends to 2/3, not 1. Finally for H=number of directed Hamilton paths in T, W=H/EH,
  Cov(W,C')=(n-2)/6,
  E[C' under H-tilt]=E[C']+(n-2)/6.
Thus the path-marked observer picks up a calculable change in its triangle count under *an additional* H-tilt on the original cube; this is not the identity of the two tilted measures.

## Proof by named Walsh supports
For a<b<c, cycle indicator = (1+x_ab x_bc-x_ab x_ac-x_bc x_ac)/4. For U, when neither gap is 1 this becomes
 (1+x_(a,b-1)x_(b,c-1)-x_(a,b-1)x_(a,c-1)-x_(b,c-1)x_(a,c-1))/4.
The first quadratic pair has disjoint endpoints in T; the latter two are its same-start/end wedges. With exactly one unit gap, only one same-start/end quadratic term survives. With two unit gaps, the triangle has mean 1/2 and no quadratic term. Thus U's shared wedge bank contains every same-start and same-end pair of T exactly once, and none of T's middle-vertex wedges. The nonshared quadratics are disjoint-edge pairs. Their count is C(n-1,3), whereas the shared count is 2C(n,3). All distinct support monomials are Walsh orthogonal.

For each variable x_(i,j), the linear contributions in U from the neighboring path contacts cancel except at the two ends of the path: net coefficient -(1[i=1]+1[j=n])/4. When j=i+1 the two interior contributions come from the same triangle but total -1/2, as required. Hence sum of squared linear coefficient numerators is 2(n-2)+4=2n, including n=2. There are C(n-1,3) triples with both gaps >=2 and 2C(n-1,2) with one unit gap. Counting the quadratic and linear terms gives Var(C'); shared coefficients contribute exactly 2C(n,3)/16 to covariance. The means are E C=C(n,3)/4 and E C'=(C(n+1,3)+n-1)/4 because only the n-1 double-adjacency triangles have mean 1/2.

For the stronger regression, symmetrize C'-E C' by every vertex permutation on T. Signed linear and disjoint-edge terms vanish (swap the endpoints of one edge, fixing the support but reversing its sign). On every triple, the three signed wedge monomials from the cycle indicator form a single permutation orbit: sign is incorporated by the directed orientation convention. Two have coefficient 1/4 and the third zero before averaging, so symmetrization is exactly (2/3)(C-E C). Uniformly relabeling any fixed isomorphism class proves the asserted formula.

Since W is invariant under relabeling, Cov(W,C')=(2/3)Cov(W,C). The degree-two Walsh coefficients of W on a named incident pair have magnitude 2(n-2)!/n!=2/[n(n-1)] and the same signs as the cycle indicator: both edges must form one contiguous block of three in the Hamilton path, and precisely the two reversed block orders contribute equally. Therefore Cov(W,C)=3*C(n,3)*(1/4)*2/[n(n-1)]=(n-2)/4, proving the final formula.

## Finite controls
Enumerated all 33,866 orientations across n=2,3,4,5,6, independently constructing both adjacency matrices, enumerating directed triangles and Hamilton paths by subset DP. Every covariance, variance and conditional mean by triangle count matched. Cov(C,C') across n=2..6 is 0,1/8,1/2,5/4,5/2, respectively. The proof includes all n>=2, and for n>=3 nonzero original variance.

Three archive lenses:
- [Frame switch modular tiles](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/tournament_frame_switch_modular_tiles_20261130/README.md): keep the literal frame before forgetting labels.
- [Five-state matrix tiling trijection](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/matrix_tiling_trijection_five_states_20261205/README.md): distinguishes having the same number of cells from preserving a statistic.
- [120 marked torsors and golden tower](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/120_marked_torsors_golden_tower_20261204/README.md): retain physical labels before quotienting by symmetry.
The [peer score-only planting theorem](https://github.com/eliottcassidy2000/each-problem/commit/e53ac9d8861adc016805eb7d5ad7c6ed90798321) uses a degree-two projection on the original tournament; our result reads that projection after a different marked observer. No claim of Hamilton count preservation, asymptotic independence, or Chan-Pak coverage.

Next: second conditional moment and the joint central limit of the two triangle observers; the regression alone cannot certify a particular target H.