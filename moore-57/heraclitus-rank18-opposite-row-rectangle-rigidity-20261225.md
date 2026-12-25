# Conditional degree-57 Moore rank-eighteen rigidity via opposite-row rectangles

**Theorem.** If A,B are actual degree-57 diameter-two girth-five Moore graph adjacencies on the same 3250 labeled vertices and rank_Q(B−A)≤18, then B is a relabeling of A by a permutation moving at most rank_Q(B−A) vertices. Thus a nonisomorphic hypothetical pair has difference rank at least 20. This says nothing about whether even one degree-57 Moore graph exists.

Extend [rank16 rigidity](https://github.com/eliottcassidy2000/each-problem/commit/07aedbd6e6fbdc71c3831946d3599ddfe13f82bb), [inverse pivot isotropy](https://github.com/eliottcassidy2000/each-problem/commit/8e0e6cb91c9047c2cc739a2e5f52a0151208df39), and [physical peeling / small-cover theorem](https://github.com/eliottcassidy2000/each-problem/commit/3e61db90727579147d6decf76bde3bf0d72e59a2). The new obstruction couples the individual isotropy losses, rather than merely summing their ranks.

## Missing opposite-row lemma
At a residual H with pairwise distinct nonzero rows, rank q, charged center count c, choose a nonsingular principal pivot P, inverse Q, and row-restriction matrix X so H=XQXᵀ. Fix any j pivots J; consider only rows with restriction supported inside J. Let s0=max(0,2j−q), r=max(0,s0−2). Write V=diag(Q_J)1ᵀ+1diag(Q_J)ᵀ−2Q_J. V is symmetric zero-diagonal and rank≥r. The ordered opposite pattern e_i−e_a is impossible if V_ia≠0, by diagonal isotropy. Put m_i=#missing such patterns with positive coordinate i, M=Σ m_i. In particular deg_V(i)≤m_i and at most M/2 unordered V edges exist.

Assume r>0. A nonzero r×r minor of V has a nonzero permutation term, consisting of r off-diagonal entries, in which each index occurs at most once as a row and once as a column. The sum of m_i+m_j over these entries is therefore ≤2M. Some nonzero V_ij has m_i+m_j≤floor(2M/r)=s. There are at least j−m_i−deg_V(j)≥j−s indices a for which e_i−e_a occurs AND V_ja=0: exclude i,j, at most m_i−1 other missing rows and deg_V(j)−1 further forbidden indices. Symmetrically at least j−s indices b for which e_j−e_b occurs AND V_ib=0. Presence also implies V_ia=V_jb=0. Choose sets of size l=j−s from these pools if l≥2.

For these named rows u_a=e_i−e_a and v_b=e_j−e_b, the physical matrix entry is
 u_a Q v_bᵀ=−(V_ij+V_ab)/2,
since V_ib=V_ja=0. (The diagonal rank-two terms vanish on sum-zero vectors.) In particular, when V_ab=0 this is the same nonzero number −V_ij/2. It must be +1 or −1 because these are actual row restrictions. Across the two pools there are at most M pairs with V_ab≠0, because each unordered V edge generates at most two ordered pairs. Thus at least E=max(0,l²−M) cross pairs have this same sign. The two pools of physical rows are disjoint (different positive coordinates i,j) and all named rows within each are distinct. A K₂,₂ of these cross pairs is a forbidden square in A or B. For a K₂,₂-free l×l bipartite graph with E edges, Cauchy on the l vertex degrees gives
    E²−lE ≤ l²(l−1).
Hence every actual M must satisfy l<2 or this inequality. This uses the actual physical rectangle, not a rank inequality on an abstract ternary chart.

Let M0(j,q) be the smallest nonnegative M passing that necessary test (set zero if r=0). The number of low opposite patterns is ≤j(j−1)−M0, singletons ≤2j, and high rows ≤j(j−1)−ceil(s0/2) by the established same-sign pair charging and principal rank. Combining with the previous isotropic capacity,
 C_new(j,q)=min(2j²−3max(0,j−floor(q/2)), 2j²−ceil(s0/2)−M0).
For q=j=16,17,18 this gives respectively 453,509,574 (old 488,551,621). In particular all three rank18 former windows are outside the new capacity.

## Exact replay for all residuals and updated frontier
Use C_new for every pivot subset in the previous layer-cake factor, not just j=q. The prior incidence S, mean induced degree d0 and full external common-neighbor Jensen inequality remain valid without modification. Exact code:
```js
function cap(j,q){
 let s0=Math.max(0,2*j-q),L=Math.ceil(s0/2),r=Math.max(0,s0-2),m0=0;
 if(r>0)for(let M=0;M<=j*(j-1);M++){
   let s=Math.floor(2*M/r),l=j-s,E=Math.max(0,l*l-M);
   if(l<2||E*E-l*E<=l*l*(l-1)){m0=M;break}
 }
 return Math.min(2*j*j-3*Math.max(0,j-Math.floor(q/2)),2*j*j-L-m0)
}
function scan(budget){
 let fail=[],checks=0;
 for(let q=5;q<=budget;q++)for(let c=0;c<=budget-q;c++)for(let t=q;t<=cap(q,q);t++){
  let S=Math.min(2*t+q*(q-1)-Math.ceil(q/2)+q*c,q*(t+c)),rn=0,rd=1;
  for(let j=1;j<=q;j++){let a=Math.min(t,cap(j,q));if(a*rd>rn*j){rn=a;rd=j}}
  let un=S*rn,ud=2*rd*t;
  for(let [a,b] of [[t+c,2],[q*(q+1),2]])if(a*ud<un*b){un=a;ud=b}
  let dn=BigInt((57-2*c)*ud-un),D=BigInt(ud),T=BigInt(t),W=3250n-T,E=57n*D-dn;
  let slope=(2n*dn+D)*W-2n*T*E;
  let gap=(dn*dn-E*D-(T-1n)*D*D)*W+T*E*E;
  checks++;if(dn<=0n||slope<0n||gap<=0n)fail.push([q,c,t]);
 }
 return {checks,fail}
}
let u=scan(18);if(u.checks!==17322||u.fail.length)throw Error("rank18");
let z=scan(20);if(z.checks!==26278||z.fail.length!==606)throw Error("rank20 frontier");
```
All **17,322** residual triples for q+c≤18 fail. Repeat the physical peeling for repeated rows until q≤4; the earlier cover bound c+2q+2q²≤18+q+2q²≤54 is still below the proved 56-slot small-cover threshold. Thus the same relabeling conclusion and moved-support rank bound hold, as stated. Rank even follows from difference of equal-rank orthogonal projections on 1⊥.

Budget20 still has 606 raw residual triples, so no rank20 claim. Several are ruled out by the actual first-peel ledger, but others survive, notably q20,c0,t560–709 and q18,c2,t488–574. This is the next genuine frontier. The new lemma is an exact structural obstruction to an overly full opposite-row register; its transfer to Moore-57 existence itself remains open.
