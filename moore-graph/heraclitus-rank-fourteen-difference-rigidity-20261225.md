# Rank fourteen difference rigidity for degree-57 Moore graphs

Conditional on two actual Moore graphs on the same named 3250 vertices. Extends the prior [rank-eight rigidity theorem](https://github.com/eliottcassidy2000/each-problem/commit/c2ca663c1e2ae40fea740a9e7fc63ba8ebc039cf) by a new row-distribution bound and a sharper common-neighbor charge. Neither construction nor nonexistence of the degree-57 Moore graph is asserted.

**Theorem.** If A,B are adjacency matrices of two degree-57, diameter-two, girth-five Moore graphs and rank_Q(B−A)≤14, then B is a relabeling of A by a permutation moving at most rank_Q(B−A) vertices. Consequently any nonisomorphic pair of putative Moore-57 graphs on the same set has adjacency difference rank at least 16. This strictly improves the earlier threshold 10.

## 1. Maintain the physical change-cover ledger

Write D=B−A. The Moore polynomial gives AD+DA+D²+D=0, symmetry and D1=0. In particular (AD)_xp=0 whenever x is globally unchanged (D row x=0). At a peeling stage let C be the union of already charged center sets, c=|C|. All removed changed edges meet C; the current residual H is the principal block on sites not removed. Let T be the residual nonzero row sites, t=|T|, q=rank H. Thus every globally changed edge not meeting C has both endpoints in T. We maintain q+c≤14 by the earlier repeated-class peel (recalled below).

Suppose all nonzero rows of H are distinct. Pick q independent columns of H, restricted rows distinguish every distinct row; these columns are among T. A pair of distinct pivot columns can have at most one physical row with +1 in both (otherwise a square in B), and at most one with −1 in both (square in A). The restriction to any j pivot columns therefore admits at most 2j² distinct nonzero patterns whose supports are contained in those columns: at most j(j−1)+2j patterns have at most one of each sign, and at most 2 binom(j,2) others, by charging an equal-sign pair. In particular q≤t≤2q².

For pivot p let a_p be the larger of its counts of positive and negative entries among residual rows. Since the original D column sums to zero and its omitted nonzero entries can lie only in C, the two counts differ by at most c. Also

    a_p ≤ min((t+c)/2, q(q+1)/2).

The second is the previous proof's one-sign bound: ≤q−1 rows sharing that sign with another pivot, ≤binom(q−1,2) further rows with two opposite signs, ≤q remaining rows with at most one opposite sign. Now charge ALL repeated signs, rather than the single worst pivot. A row with u plus and v minus entries on the pivots has u+v≤2+binom(u,2)+binom(v,2). Sum across rows and use the same-sign pair uniqueness. The total pivot incidence is ≤2t+q(q−1), giving

    2 Σ_p a_p ≤ S₂ := min(2t+q(q−1)+qc, q(t+c)).

## 2. A mean-degree bound via the entire row profile

Order pivots so a₁≥a₂≥...≥a_q≥0. For v∈T let b(v) be the largest used pivot index, so a_{b(v)} is the smallest opposite-sign budget available in its row. At most min(t,2j²) rows have b(v)≤j, by the nonzero restricted-pattern count. Layer-cake therefore gives, with a_{q+1}=0,

    Σ_v a_{b(v)}
      = Σ_{j=1}^q (a_j−a_{j+1}) #{v:b(v)≤j}
      ≤ R(t,q) Σ_j j(a_j−a_{j+1}) = R(t,q) Σ_p a_p,
    R(t,q) = max_{1≤j≤q} min(t,2j²)/j.

Consequently the mean opposite budget is at most the rational number

    U(t,q,c)=min((t+c)/2, q(q+1)/2, S₂ R(t,q)/(2t)).

This is much stronger than replacing every row's minimum by the largest of all pivot counts.

## 3. Combine two outside-neighbor charges, do not count them twice

For v∈T choose p with D_vp nonzero attaining its minimal pivot budget. Let x be an A-neighbor outside T∪C. Edge xv is unchanged, since all changed edges at x meet C. If x is globally changed then for some w∈C its edge xw differs; thus x is a common neighbor of v,w in A or B. If x is globally unchanged, (AD)_xp=0 forces an A-neighbor w with D_wp opposite to D_vp. Such w lies either in T (at most a_p choices, each sharing at most one A-neighbor with v) or in C, which was already included in the common-neighbor charge from C.

For each w∈C, the number of outside neighbors of v sharing w in A or B is at most (1−A_vw)+(1−B_vw): distinct adjacent vertices share no neighbor, and nonadjacent vertices share exactly one. Count v's neighbors inside C separately as Σ_w A_vw. Thus both C-related costs TOGETHER are at most

    Σ_w A_vw + Σ_w(2−A_vw−B_vw)
       =2c−Σ_w B_vw ≤2c.

The previous bound charged up to 4c; this improved packing matters in the larger ranks. Therefore

    deg_{A[T]}(v) ≥ 57−2c−a_{b(v)}.

The average degree of the old induced graph is at least d₀=57−2c−U(t,q,c). In any simple C₄-free graph on t vertices, each ordered distinct pair has at most one common neighbor; summing counts of ordered length-two walks gives Σ_v d_v(d_v−1)≤t(t−1). Jensen implies the average degree d satisfies d(d−1)≤t−1. For EVERY integer triple 5≤q≤14, 0≤c≤14−q, q≤t≤2q², direct integer arithmetic verifies

    d₀>1 and d₀(d₀−1)>t−1.

Thus no residual of rank at least five with all distinct nonzero rows can occur under this ledger. The verification uses only 7,315 small triples; all inequalities are rational exact. The margin in average degrees is smallest at q=14,c=0,t=392, where d₀=22.5 exceeds (1+sqrt(4t−3))/2≈20.28004 by >2.2199. The certificate does not assert the same conclusion for q=16; that numeric envelope can fail there.

Exact replay (no roots or floating tolerances):
```js
let checks=0;
for(let q=5;q<=14;q++)for(let c=0;c<=14-q;c++)for(let t=q;t<=2*q*q;t++){
 let S2=Math.min(2*t+q*(q-1)+q*c,q*(t+c));
 let rN=0,rD=1;for(let j=1;j<=q;j++){let k=Math.min(t,2*j*j);if(k*rD>rN*j){rN=k;rD=j}}
 let uN=S2*rN,uD=2*rD*t;
 for(let [a,b] of [[t+c,2],[q*(q+1),2]])if(a*uD<uN*b){uN=a;uD=b}
 let dN=(57-2*c)*uD-uN,dD=uD;
 if(dN<=dD||dN*(dN-dD)<=(t-1)*dD*dD)throw Error([q,c,t,dN,dD]);
 checks++;
}
if(checks!==7315)throw Error(checks);console.log(checks)
```
All products here fit comfortably below 2^53.

## 4. Finish by the established repeated-class peel and private ports

When q≥5 the contradiction forces a repeated nonzero row class. Recall the earlier argument: let R be all sites belonging to repeated nonzero residual row classes. Each such row has at most one plus and one minus, because duplicate same-sign pairs would give a square. No nonzero entries occur within R (between classes these would give a constant nonzero rectangle). Their supports C' are outside R. If the rank of H[R,C'] is a≥1, independent basis rows show |C'|≤2a. Select a independent rows and a pivot columns, giving invertible M and the principal block [0 M; M^T K] of rank 2a. Its inverse has zero lower-right block; columns at O outside R∪C' have zero top block. The Schur complement restricted to O is exactly H[O,O], so residual rank after removing R∪C' is at most q−2a and every removed changed edge meets C'. Add C' to C; the invariant q+c≤14 is preserved. Continue finitely until residual rank q≤4.

At q≤4, take the support coordinates of all repeated rows (at most 2q by a row basis) and all distinct singleton nonzero-row sites (at most 2q²). These cover every remaining changed edge. Combined cover has size at most c+2q+2q²≤14+q+2q²≤50. The prior small-cover theorem works for any cover of size ≤56: each center has ≥2 private outside old neighbors, and the counts of common neighbors in the cover are preserved for outside pairs. This identifies a permutation of the centers aligning all cross edges, and a private neighbor then reconstructs every internal edge. For completeness the outside×cover difference has rows e_(σ(v))−e_v, one for each center, of rank at least c−#cycles(σ); symmetry with zero outside block yields rank D≥2(c−#cycles(σ)). The number of moved vertices is ≤2(c−#cycles(σ)), as in the original proof. Thus the permutation moves at most rank D sites.

Finally rank D is even: on the orthogonal complement of 1, (A+8I)/15 and (B+8I)/15 are orthogonal projections of equal rank, since the Moore eigenvalues are 7 and −8 and trace fixes their multiplicities. The difference has rank twice the image rank minus twice the intersection dimension. This gives the nonisomorphic threshold ≥16.

## Archive connections
Three independent archive roots read: [moved-slot support](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/slack_seminar_moore57_moved_slot_support_and_167_rounding_20261210.md) uses named physical pair coincidences and charges support; [Moore rounding commutation](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/moore_sdp_rounding_d_plus_three_exceptional_rows_20261210.md) excludes private outside neighbors by a row relation; [Paley 27 edge grid](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/paley_3_27_moore_edge_grid_platonic_trade_lattice_20261209.md) distinguishes actual common-neighbor marks from quotient table structure. The present signed-coordinate layer cake is a rank-based global constraint on an actual pair; no abstract chart-completion independence is assumed. This is a rigidity theorem, not an implication that a single Moore-57 graph exists.
