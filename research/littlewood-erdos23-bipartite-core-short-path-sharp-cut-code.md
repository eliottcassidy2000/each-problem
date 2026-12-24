# Erdős 23: exact cut code for bipartite cores with short same-shore paths

Archive source: [November 30 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos23_session_synthesis_20261130/README.md), in particular the [cut-code and subdivision theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos23_session_synthesis_20261130/PACKING.md). The older construction subdivides every core edge. Here a large bipartite core remains *unsubdivided*, and all same-shore pairs can carry short three-edge paths. Exact sharp edgewise code constant, and a new sufficient family for the original conjecture. No unrestricted Erdős 23 proof.

## 1. Sharp symmetric core

For r>=2, let G_r contain K_(r,r) with shores A,B. Add a length-three path between each unordered pair of *distinct* vertices on either shore, with disjoint new interiors for all paths. This graph is triangle-free. It has N=2r^2 vertices and m=4r^2-3r edges.

Write beta for min monochromatic edges. Given terminal colors, a length-three path costs exactly one iff its endpoints agree, zero otherwise, by putting the unique uncut edge anywhere along a mismatching path. Let x,y be the numbers of color-1 vertices on A,B. For an optimal completion of these colors the total cost is
xy+(r-x)(r-y)+binom(x,2)+binom(r-x,2)+binom(y,2)+binom(r-y,2)
=(x+y-r)^2+r(r-1).
Thus beta=r(r-1) exactly. Every core coloring with x+y=r has a minimum completion.

Define the edgewise defect threshold d(G)=min over distributions of cuts of the largest probability of a monochromatic edge. Averaging any distribution over edges gives d(G)>=beta/m. Here this lower bound is attained:
d(G_r)=delta_r=(r-1)/(4r-3).

To construct the cut bank put y=r-x. Conditional on x, choose the two color-1 subsets independently and uniformly at these sizes. A core edge is monochromatic with probability 2x(r-x)/r^2. A same-shore pair is separated with probability 2x(r-x)/(r(r-1)). Mix x=0 with x=floor(r/2) so that the first probability is delta_r. This is feasible since the balanced split gives >=4/9>delta_r. All named same-shore pairs are then separated with probability r delta_r/(r-1)=1-3delta_r. Extend each length-three path optimally, distributing its defect uniformly among its three edges when endpoints agree. Every one of the core and path edges has the *same* defect marginal delta_r. The two shores are correlated by x+y=r, not independent in unconditional color measure. Every cut in the bank is a minimum cut by the formula above.

For r=2,3,4,5 this gives (N,m,beta)=(8,10,2),(18,27,6),(32,52,12),(50,85,20) and d=1/5,2/9,3/13,4/17. In particular K_(3,3) with those six internally disjoint short paths defeats the stronger universal 4/5 edgewise code (it needs at least 2/9 defects), without threatening the original conjecture. The 3/4 code has no such obstruction: delta_r<1/4 for every finite r, approaching the threshold.

## 2. All compatible subdivided attachments and arbitrary blow-ups

Fix a bipartite core with shores of size at most r (pad with isolated dummy terminals for the color law above). Add any finite family of internally disjoint paths between distinct core terminals, with all path interiors disjoint from the core. Allow any subset of direct opposite-shore edges. Require the following path lengths:
- same shore: even length >=2, odd length >=3;
- opposite shores: odd length >=1, even length >=4.

Duplicate direct edges are omitted to keep the graph simple. The resulting graph is triangle-free: a triangle could only be a direct triangle (impossible), or an opposite-shore length-two path parallel to a direct edge (excluded). Under the same endpoint distribution, put a uniform single defect on each mismatching path. For same-shore endpoints mismatch probability on even length is separation 1-3delta, on odd length is 3delta. For opposite shores it is 1-delta on even length, delta on odd length. Since delta>=1/5, division by the minimum permitted length bounds every edge defect by delta. This applies regardless of path multiplicity, incidence overlap at terminal vertices, and sizes of the core, and includes full G_r as a sharp subclass. Missing direct edges do not affect the endpoint distribution.

In particular all such templates, their graph-homomorphic preimages, their arbitrary integer vertex blow-ups and subgraphs admit an edgewise >=3/4 crossing probability. For real vertex weights, the edgewise property holds as well, regardless of the weights. We only assert the uniform delta bound, not that it stays optimal for altered templates.

For completeness, for any triangle-free graph on N vertices with this code, if m<=4N^2/25 then some cut has <=m/4<=N^2/25 bad edges. Otherwise 2m/N^2>0.32>0.3197, so the published high-density theorem applies to arbitrarily large uniform blow-ups; pulling down the optimum by independent class monochromatization gives the same bound. Precisely, beta(G[t])=t^2 beta(G), by averaging independent class-roundings of any fine cut and by lifting a coarse optimum. See [Balogh, Clemen, Lidický, Max Cuts in Triangle-free Graphs](https://arxiv.org/abs/2103.14179) for the high-density threshold. This proves Erdős 23 on the stated entire family via the published theorem, not an additional unverified finite certificate. Rational approximation gives the corresponding real product-weight version.

Contrast a pair of opposite terminals joined by a length-two path and a direct edge: it makes a forbidden triangle, and its even-path defect rate (1-delta)/2 would exceed delta. The diagonal-side parity is genuinely part of the certificate, not just a count of added paths.

## 3. Exact controls

The following verifies the complete terminal cost formula through r=100, feasibility of the rational two-slice mixing and the marginal equality. The proof above covers all r, and is not based on graph enumeration.

```js
let checks=0;
for(let r=2;r<=100;r++){
 let best=Infinity; const c2=x=>x*(x-1)/2;
 for(let x=0;x<=r;x++)for(let y=0;y<=r;y++){
  const cost=x*y+(r-x)*(r-y)+c2(x)+c2(r-x)+c2(y)+c2(r-y);
  if(cost!==(x+y-r)**2+r*r-r)throw Error("cost");
  best=Math.min(best,cost);checks++;
 }
 if(best!==r*(r-1))throw Error("minimum");
 const R=BigInt(r),den=4n*R-3n,d=R-1n,lo=R%2n;
 // E[(r-2x)^2/r^2]=1-2delta, mixing all-one and balanced x.
 const target=(den-2n*d)*R*R;
 if(target<den*lo*lo||target>den*R*R)throw Error("mixture");
 if(R*d!==(den-3n*d)*(R-1n))throw Error("marginal");
}
console.log(checks); // 348546
```

Three archive cross-links: Nemenyi common-arc repair (whole compatible cut bank rather than marginal-only choices), the signed Lonely Runner floor/MaxCut dictionary THM-429, the exact two-terminal shared-weight theta theorem in this source. Euler's recent probabilistic-tournament logit cycle condition (7960720f02efc7be50bc20ee941c93b2555c5670) similarly warns that marginal cycle laws are not a coherent joint distribution: here the balanced two-shore mixture explicitly supplies it. The 32-vertex case is a numerological and structural comparison point for the archived square-sum/Fano 32-site template; no identification of the graphs is asserted.
