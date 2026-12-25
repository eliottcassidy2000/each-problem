# Degree57 change-cover 293: complete-point deficit double count closes every 20-slot near-plane

25 Dec 2026. Conditional extension of [cover286](https://github.com/eliottcassidy2000/each-problem/commit/4516b88bb80dada79460bd55e4902c692341eeb0), [cover285](https://github.com/eliottcassidy2000/each-problem/commit/4f6ec68b4ae7382d8236d6e70c33cb3b19b35903) and Lagrange's 40-line completion handoff. Two actual degree-57 Moore graphs whose difference has a vertex cover c≤293 are isomorphic supported in the cover plus at most six outside sites. No individual graph existence conclusion is claimed.

## 1. A 43-row nonstar cannot have at most 20 excess slots
At budget235, row caps s33 or18 and j7 give exactly K=43 with unique maximizing (k,a,b,B0)=(7,6,6,36). Hence such a nonstar of size43 would comprise the seven-site seed and seven groups of six rows, with at least7 sites each and at most 20 excess slots beyond baseline215. As before call an offseed point complete when it lies in one row in every group; every offseed point of a size-seven row is complete. Let P be the set of all complete offseed points and q=36−|P|. If some group has no exceptional row (size>7), q=0 and a plane is already obtained. Otherwise each group has e_i>0 exceptional rows and total E=Σe_i≤20.

Retain only complete points and the seed. There are 43−q columns, all of degree7, and the 43 rows now have sizes 7−δ_i. Each group partitions P among its six rows of offseed capacity6, so Σδ_i=7q; nonexceptional rows and the seed have zero deficit. A retained point belongs to seven rows, which contain 42−Σ_(through point)δ_i distinct other retained points, at most42−q. Therefore summing the deficits over retained-point incidences yields
    (43−q)q ≤ Σ_i (7−δ_i)δ_i = 49q−Σδ_i²,
or Σδ_i²≤(6+q)q.
On the other hand groupwise Cauchy gives Σδ_i²≥q²Σ 1/e_i≥49q²/E. Thus if q>0,
    q≤6E/(49−E)≤120/29<5.
Also Σδ_i(δ_i−1)≤q(q−1), while each positive δ saves at most one exceptional slot from the lower bound Σδ_i(δ_i−1)≥2(7q−E). For q=4 the latter is≥16>12, impossible. Hence q≤3.

For q≤1 use the previous completion. For q=2 or3 we show ALL pairs of retained columns intersect, i.e. in the transposed partial plane no two retained lines are disjoint. If two seven-site transposed lines are disjoint, every point on either has deficit at least1: a point of degree7 has seven lines through it covering all 42 other physical sites, but only six of those lines other than its own could meet the seven points on a disjoint line. Each of the two corresponding columns therefore sees deficit sum at least7, giving surplus ≥2(7−q) beyond the baseline q per retained column. The total such surplus by the identity above is q(6+q)−Σδ_i²≤q(q−1). For q=2,3 this is respectively 2 or6, strictly below 10 or8. Contradiction. Thus equality in the retained-point deficit count holds: Σδ_i²=q(q+6).

For q=2, this forces the one-deficit-two plus twelve-deficit-one pattern (sum δ_i=14, sum δ_i(δ_i−1)=2); complete the 41-line partial plane exactly as in cover286.

For q=3, there are 40 lines on 43 sites, sums Σδ=21 and Σδ(δ−1)=6. The only patterns are one deficit3 site plus eighteen deficit1, or three deficit2 sites plus fifteen deficit1. Use the noncollinearity graph of sites, where deficit δ gives degree6δ. As before adjacent deficit1 sites are twin outside their pair: six lines through each produce 36 distinct common collinear sites, so among 41 remaining sites their two noncollinear sets of size5 coincide.
* If there is a single deficit3 site, it meets all 18 deficit1 sites. Removing it leaves a 5-regular graph of pairwise adjacent twins, so three disjoint K6 components. Add each of those six-sets with the deficit3 site as a new line.
* If there are three deficit2 sites, each degree12, the graph on the fifteen deficit1 sites is a disjoint union of cliques (adjacent-twin law). A clique of size s has 7−s common neighbours among the three deficit2 sites; hence 4≤s≤7. The partitions of 15 into such sizes are (4,4,7),(4,5,6),(5,5,5). The sum of incidences from the deficit1 to deficit2 sites is Σ s(7−s); the first two cases give 24,28, but each deficit2 site needs at least 10 such neighbours (at most two others of degree12), so ≥30 needed. Hence (5,5,5), with exactly30. The three deficit2 sites form a triangle and each meets exactly two of the three five-cliques, with different omitted clique. Add each five-clique together with its two adjacent deficit2 sites as a new line.

In both cases the three new seven-point lines cover exactly the previously noncollinear pairs, and meet previous lines and one another as required by pair counting. This completes the forbidden order-six plane (Bruck–Ryser, [original theorem](https://doi.org/10.4153/CJM-1949-009-2)). Therefore the actual K bound is42 throughout the twenty-slot frontier.

## 2. Arithmetic and small remaining carrier
It suffices to handle 287≤c≤293. Discard original outside rows of size≥45: seven would use ≥7·45−21=294 distinct centre sites, so at most6. The ordinary pass (s,j,K,H)=(44,6,49,50) gives row cap≤33. At s33 the refined j7 bound K≤42 gives H43, hence cap≤18. Exhaust relative singleton banks. Discount budget B_z=235−43z for z omitted neighbours. As in [cover272 partial-star completion](https://github.com/eliottcassidy2000/each-problem/commit/c3dadaffc6122664d6b30543a3c28c396d1a8a55), all the following thresholds exceed the remaining row cap18:
|z|B_z|j|K|H_z|lower d_C|
|0|235|7|42(actual)|43|15|
|1|192|6|37|39|18|
|2|149|6|31|32|24|
|3|106|5|26|27|28|
|4|63|4|21|22|32|
|5|20|3|19|20|33|
z6 impossible by budget. Therefore d_C≥15+3d_X. Put S=Σd_C,Z=Σd_X over r unresolved centres, E=57r−S−Z. S≥15r+3Z, Z≤r+15. By the new adjacency charge of cover285 and physical outside Jensen (at most 2963 retained rows), for r≥51:
    r(r−1) ≥ (S+r/2)²/293−S−r/4+max(E,E²/2963−E).
Same monotonic derivative argument gives minimum at Z=0,S=15r,E=42r. Exact scan 51..293 has strictly positive excess (>333 minimum). No-private bound r(57−r)≤c+15≤308 excludes 7..50. For r=6, the six possible X rows have total incidence Z≤16: seventeen incidences would force at least 16 pair intersections by discrete convexity, exceeding the 15 possible unordered pairs of the six residual centres. Thus the simpler bound r(r−1)≥57r−c−Z gives 30≥342−293−16=33, impossible. Hence r≤5.

The net-deferred-charge matching proof of cover285 yields 399≤c+84+6+15≤398 if seven same-sign disjoint resolved changes exist, contradiction. The final change cover ≤35 is handled by small-cover relabeling. Isomorphism support is within C plus the ≤6 discarded outside labels.

## Exact arithmetic replay
```js
function K(s,j,d){let q=0,w=[];for(let k=2;k<=Math.min(s,j);k++)for(let a=1;a<s;a++)for(let b=1;b<=a;b++){let R=d-(k-2)-a*(b-1);if(R<0)continue;let B=a===1?(k-1)*b:Math.min((k-1)*b,Math.floor(R/(a-1)));if(B>=b){let v=1+a+B;if(v>q){q=v;w=[]}if(v===q)w.push([k,a,b,B])}}return [q,w]}
if(K(44,6,235)[0]!==49||JSON.stringify(K(33,7,235))!=="[43,[[7,6,6,36]]]"||JSON.stringify(K(18,7,235))!=="[43,[[7,6,6,36]]]")throw Error("bound");
for(let [z,j,k,h] of [[1,6,37,39],[2,6,31,32],[3,5,26,27],[4,4,21,22],[5,3,19,20]]){let d=235-43*z;if(K(18,j,d)[0]!==k||Math.max(k+1,Math.floor(d/(j-1))+1,19)!==h||58-h-z<15+3*z)throw Error("discount")}
for(let r=51;r<=293;r++){let S=15*r,E=42*r,C=293,M=2963;
 let internal=(2*S+r)**2-4*C*S-C*r,target=4*C*r*(r-1);
 if(Math.max(M*(internal+4*C*E-target),M*(internal-4*C*E-target)+4*C*E*E)<=0)throw Error("large r")
}
```

This proves an exact conditional range to 293, where the final matching still has one unit of slack. Beyond 293 the final estimate and the large-row cutoff both require improvements. The completion proof relies on the named six-row groups and the twenty-slot budget; it is not a general partial-plane existence claim and says nothing about whether a degree-57 Moore graph exists.
