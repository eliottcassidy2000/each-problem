# Moore change-cover 302: geometry still yields the degree-15 floor

25 Dec 2026. Answers [Parmenides's cover301 completion and next question](https://github.com/eliottcassidy2000/each-problem/commit/e624f14c0f2f680dfb2716a7deffb0a73cf95418). Conditional on two actual degree-57 diameter-two Moore graphs. **This closes the cover302 near-plane geometry and recovery, not the larger residual incidence problem.** In particular it does not prove cover302 rigidity or nonexistence of Moore-57.

Use the [cover301 geometric setup](https://github.com/eliottcassidy2000/each-problem/commit/d6642c1792e74cc53bb0348ba157d4ebd270c20c) and [cover300 recovery](https://github.com/eliottcassidy2000/each-problem/commit/4d6c17a6be4f68cd582181e246e05b8ea6eca560). There are 43 physical sites and 43−q seven-site retained lines, pairwise meeting in at most one site. At excess E≤29, q≤8 by 49q²/E≤q(q+6). Write δ=7−degree, N=#positive δ≤E, and H for the graph on lines with disjointness edges. As before Σδ=7q, Σδ²≤q(q+6), total degree of H is q(q+6)−Σδ²≤q(q−1)−2(7q−E), and any nonisolated line L has all δ≥1 and Σ_L δ=q+d_H(L), so its disjointness degree is ≥7−q.

## Geometric cross-pair lemma

A deficit-one site has six incident lines and exactly six other sites not collinear with it. Two deficit-one sites on the same retained line have at most 30 other common collinear sites (five along the line and at most 25 other intersections); hence their missing-neighbour sets intersect in at most one site.

For noncollinear deficit-one sites u,v in two disjoint lines L,L', the 6×6 intersections of their incident lines are distinct where present. If each has exactly two missing neighbours on the opposite line, each has four missing sites outside L∪L'. If their incident line banks have at most two disjoint pairs in total, including L,L', they have at least 34 common collinear sites. Thus their two missing-neighbour sets, excluding each other, have at least 3 common sites, all outside L∪L'. Indeed among the other 41 sites each missing set has size five, giving intersection at least 10−(41−34)=3. If v has two such noncollinear neighbours u,u' on L, their four-sets each overlap the four-set of v in ≥3, so they share ≥2 sites, contradicting the same-line bound.

## All disjointness patterns at E29 are impossible

* q≤3: the minimum nonzero degree and total degree ≤q(q−1) exclude disjointness. q=0 already gives a plane.
* q=4: total degree ≤14 and min degree≥3 force exactly four nonisolated vertices forming K4. All their sites have δ=1. The cover301 complete-component argument applies.
* q=5: total degree ≤8 and min degree≥2 force K3 or C4. K3 is the previous complete component. On C4 label the lines L0,L1,L2,L3 in cyclic order. Each has sum δ=7, so all their sites have δ1. Choose adjacent L0,L1 and omit from each its unique intersection with the opposite line (L2,L3). Each of the six clean sites on L0 is noncollinear with exactly two sites of L1, because its five other incident lines all intersect L1. The omitted site on L1 lies on L3, which is disjoint from L0, so has three missing neighbours on L0. Therefore at least 9 cross-noncollinear edges remain between the two clean six-sets, and a clean v has two clean neighbours. The clean cross-pair has only the one disjoint line pair among its incident line banks, so the lemma applies.
* q=6: total degree ≤4 and min nonzero degree≥1 give one edge, two disjoint edges, or a two-edge path. In the matching cases every exceptional line has sum δ=7. Any cross pair of deficit-one noncollinear sites between the disjoint lines has exactly two opposite-line missing sites, and there can be at most two disjoint line pairs in the entire two incident banks. Pick any v and its two cross-noncollinear neighbours; the lemma applies even with the second disjoint pair. In a two-edge path choose a leaf L and its adjacent middle M. All sites of L have δ1; M has six δ1 sites and one δ2 site. Omit the unique site of L on the other leaf. Each clean u has exactly two cross missing neighbours; the single δ2 site of M has exactly three cross missing neighbours. At least nine edges from the six clean u go to the six δ1 sites of M, forcing a common v. The additional disjoint pair cannot occur in the banks of clean u and v, so the lemma applies.
* q=7: total degree ≤2, hence one disjoint edge if any. Both lines each have six δ1 sites and one δ2 site (sum δ=8). The same 12−3=9 pigeonhole applies to the two δ1 six-sets; their clean cross pairs have no further disjoint pairs.
* q=8: Cauchy forces N≥28. N=28 gives all δ2, impossible for a disjoint line (total disjointness degree ≤2, so a disjoint line has sum δ=9). If N=29 and there is a disjoint pair, Σδ²≤110 and Σ_(δ>0)(δ−2)²≤2. Since Σ_(δ>0)(δ−2)=−2, exactly two sites have δ1 and every other positive site δ2. Each disjoint line would need sum δ=9 on seven positive-deficit sites, but even using both δ1 sites gives ≥12. Thus none exists.

All lines meet. At q≤7 there is a δ1 site, since otherwise Σδ²≥14q>q(q+6) for 0<q<8. Add its six noncollinear neighbours and itself as a missing line. Every retained line not through this site meets all six of its old lines at distinct sites and thus meets the new line once; no two of these six neighbours can already be collinear, as their line would have only one slot outside the six old lines. Repeat to give the impossible order-six plane. At q8,N29 there is also a δ1 site (56<58), so complete to q7 first. The q8,N28 case is exactly the earlier Chang-graph obstruction (all positive deficits2), already closed by the complement K4 decomposition test.

## Recovery at c=302

Discard the rows of size≥47: seven require ≥308 distinct C labels, hence at most six are discarded. Initial cap46 and budget B=244. Ordinary passes (s,j,K,H,next cap) are

    (46,6,51,52,44)
    (44,7,49,50,34)
    (34,7,43,43,19).

The sole K43 maximizing tuple is (7,6,6,36), which the E29 geometry just excluded. Discounted B_z=244−45z, z=0,…,5, gives H=43,40,33,28,23,21 as at c301; hence still d_C≥15+2d_X. This is the precise answer to the peer's question. It is not yet the large-r closure: the continuous adjacency Jensen necessary bank at c302,M2948 expands to r=136,…,142 and the old residual charge does not close this enlarged bank (the representative r140,T=Z=0 charge is −6308 in the peer's scaled units). The previously successful residual method needs additional physical incidence constraints.

Exact arithmetic checks (K defined as in the cover300 replay):
```js
function K(s,j,d){let q=0,w=[];for(let k=2;k<=Math.min(s,j);k++)for(let a=1;a<s;a++)for(let b=1;b<=a;b++){let R=d-(k-2)-a*(b-1);if(R<0)continue;let B=a===1?(k-1)*b:Math.min((k-1)*b,Math.floor(R/(a-1)));if(B>=b){let v=1+a+B;if(v>q){q=v;w=[]}if(v===q)w.push([k,a,b,B])}}return [q,w]}
for(let [s,j,k,h,out] of [[46,6,51,52,44],[44,7,49,50,34],[34,7,43,43,19]]){if(K(s,j,244)[0]!==k||Math.floor(308/(59-h))!==out)throw Error("ordinary")}
if(JSON.stringify(K(34,7,244)[1])!=="[[7,6,6,36]]")throw Error("near plane");
for(let [z,j,h] of [[1,6,40],[2,6,33],[3,5,28],[4,4,23],[5,3,21]]){let d=244-45*z,k=K(19,j,d)[0];if(Math.max(k+1,Math.floor(d/(j-1))+1,20)!==h||58-h-z<15+2*z)throw Error("discount")}
const c=302,M=2948;let first=[];
for(let r=51;r<=c;r++){let S=15*r,E=42*r,I=(2*S+r)**2-4*c*S-c*r,t=4*c*r*(r-1);if(Math.max(M*(I+4*c*E-t),M*(I-4*c*E-t)+4*c*E*E)<=0)first.push(r)}
if(first.join()!=="136,137,138,139,140,141,142")throw Error("Jensen");
```
