# S6022 — at least 54 resolutions for a saturated Moore coclique palette

Source: [adaptive discrete charts for Moore, Pollock, Fermat and planar Jacobians](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_pollock_fermat_adaptive_discrete_charts_20261209/README.md), with adjacent fourth-column parity seam and Neményi conductor packet. The source proves that 50 resolutions cannot cover the selected parallel classes in the hypothetical degree-57 construction, hence at least 51. We strengthen this to **at least 54**, using the support of nearly maximal intersecting subfamilies instead of only exact pencils and projective planes.

## Setting

Assume a degree-57 diameter-two Moore graph with a 400-independent set. Its 2,850 outside vertices label the blocks of a Steiner 2-(400,8,1) design. Each block B has a selected parallel class P_B consisting of B and its 49 outside neighbors. The source proves that these classes are distinct and two intersect in 0, 1 or 2 blocks according to the named centers, with intersection zero precisely for intersecting centers.

A resolution partitions the whole block design into parallel classes, so all centers whose selected classes occur in a common resolution are pairwise intersecting. If a palette of R resolutions covers them, assign each center to exactly one of the resolutions containing its class. This partitions the 2,850 named blocks into R pairwise-intersecting families (allow empty families). No disjointness of whole resolutions is assumed.

## Near-maximal family theorem

For any pairwise-intersecting family F, if it is a pencil, it has at most 57 members. Otherwise each point has incidence degree at most 8: a selected block not through that point must intersect every selected block through it in distinct points. Fixing one block gives |F|-1 <= 8*7. Thus its size is w=57-d, d>=0.

Call a pencil with d<=7 heavy, and mark its apex. Distinct heavy pencils have distinct apices (each uses >=50 of the 57 lines through its apex and assigned families are disjoint). If there are P such pencils, the sum of their deficits is at least ceil(P(P-1)/8). To see this, a design block containing a of the P apices can belong to at most one of their assigned pencils, and contributes at least a-1 missing incidences. It accounts for binom(a,2)<=4(a-1) distinct apex pairs. Each pair of apices belongs to one design block.

For a nonpencil F of size w, every used point degree t satisfies 1<=t<=8 and

    sum t = 8w,
    sum t(t-1)=w(w-1),
    sum t(8-t)=wd.

If d<=7 some point has degree 8, because otherwise t(8-t)>=t everywhere, contradicting wd<8w. The eight lines through a degree-eight point contain 57 points; any other selected line must meet them at eight distinct sites. The support is therefore exactly those 57 points. Every used point failing degree eight contributes at least 7 to the deficiency identity, so the number of marked degree-eight points is at least

    h(d)=57-floor((57-d)d/7),   0<=d<=7,
    h(d)=0,                     d>=8.

The table is (57,49,42,34,27,20,14,7,0,...). In particular a 56-block nonpencil retains at least 49 fully saturated points, without assuming it completes to a projective plane.

Any two disjoint assigned nonpencil families share at most one marked point: if two points are marked in both, their unique connecting line belongs to both, since every degree-eight point connects to the entire 57-point support. No marked point can be an apex of a heavy pencil, because its eight incident selected lines and the pencil's >=50 lines would total >57 at that point. For all N=R-P remaining families, count zero marks on low pencils and on d>=8, and let T be the total mark count. Across V=400-P available points, the pairwise intersections give

    T^2 - V*T <= V*N*(N-1).

This is Cauchy applied to point multiplicities; no random-design assumption.

## Exact palette exclusion

Total deficit D=57R-2850. For fixed P, allocate at most D-ceil(P(P-1)/8) deficit to the N remaining slots. An exact one-dimensional dynamic program minimizes their sum of h(d). Restrict d to 0..8 and use an at-most budget: every larger deficit has the same zero mark cost, which can only relax the feasibility condition. Also skip P when the pencil lower deficit exceeds 7P or D.

The following replay uses integer comparisons only:

```js
const h=[57,49,42,34,27,20,14,7,0];
for(let R=50;R<=54;R++){
 let D=57*R-2850, dp=Array(D+1).fill(Infinity);
 dp[0]=0; let states=[dp];
 for(let N=1;N<=R;N++){
   let next=Array(D+1).fill(Infinity);
   for(let d=0;d<=D;d++)for(let j=0;j<=Math.min(d,8);j++)
     next[d]=Math.min(next[d],dp[d-j]+h[j]);
   dp=next;states.push(dp)
 }
 let feasible=[], minGap=Infinity,arg;
 for(let P=0;P<=R;P++){
   let N=R-P, d0=Math.ceil(P*(P-1)/8), V=400-P;
   if(d0>D||d0>7*P)continue;
   let T=Math.min(...states[N].slice(0,D-d0+1));
   let gap=T*T-V*T-V*N*(N-1);
   if(2*T<V||gap<=0)feasible.push(P);
   if(gap<minGap){minGap=gap;arg=[P,T]}
 }
 console.log(R,feasible,minGap,arg)
}
```

For R=50,51,52,53 no P survives. The minimum positive gaps are 5,747,994; 1,849,992; 794,664; 138,364 respectively; the minimizing (P,T) at R=53 is (22,914). R=54 has surviving necessary profiles P=3..38 (not constructions). Thus a palette requires R>=54; the method leaves 54 open. No R<50 can cover at all by the 57-block cap.

## Translation to other marked geometry

The original argument counted only perfect full resolution slots. The new bound is a defect-weighted shadow: a missing line costs a named population of saturated point marks. This is the same kind of refinement as S6021's distinct fiber syndromes, S6016's pointed endpoint in the critical group, and S6019's marked moment reconstruction. Fermat S6161's variance-corrected majority test concerns the analogous distinction between individual low defects and simultaneous literal consistency. The finite palette inequality is not a contradiction to the existence of a Moore graph, a maximum coclique, or even a resolution palette of size 54. Pollock and Fermat number analogies remain separate.
