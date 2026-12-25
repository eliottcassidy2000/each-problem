# Petersen/Kneser colorings: tournament core and exact one-extra-color count

Transfer 614/5413, index 350, [Opus March 14 S79](https://github.com/eliottcassidy2000/math/commit/b72e88b5ba8b36fb530fa92a39a7794705d9ea82). S79 asks why the Petersen graph has 120 proper 3-colorings and the independence ratios 1,2,3,3,1. Rather than identifying the integer with a Lie group order, we find a tournament bijection and the next exact chromatic coefficient.

## Intersecting-edge chart

KG(n,2) has sites the edges of K_n, with adjacency for disjoint edges. Every independent set of at least two edges is a star (two intersecting edges determine its center) or a full triangle: after choosing ab,ac, the only edge not containing a that meets both is bc. A triangle admits no further edge. Thus for n≥4,
i_0=1, i_1=C(n,2), i_2=n C(n−1,2), i_3=n C(n−1,3)+C(n,3), and i_k=n C(n−1,k) for k≥4.
The normalized coefficients i_k/C(n,k) are 1,(n−1)/2,n−2,n−2,n−k (for 4≤k≤n). For n=5 this gives S79's prism of ratios exactly, with the extra triangle contribution at k=3.

## Minimal colorings

An optimal coloring is an edge partition into stars and triangles. Choose one center for each star, choosing either endpoint of a singleton. Let s be the number of distinct centers, r=n−s, and t the number of triangle classes. With n−2+e colors, t≤r−2+e. All C(r,2) edges outside the centers must be covered by triangles. Thus C(r,2)≤3(r−2+e), which already gives a bounded residual at fixed excess e.

For e=0, r≥2; r=2 impossible, r≥5 impossible by the inequality, and r=4 would need two edge-disjoint triangles in K4, impossible. Hence r=3 and exactly one triangle uses all residual sites; the n−3 centers are distinct and every edge from a center to the residual triple belongs to that center. Other edges choose one of their endpoints, i.e. a labeled tournament on the n−3 centers. This proves the standard optimal coloring classification (also in [Proposition 1.4 of the Kneser coloring paper](https://tarupublication.s3.ap-south-1.amazonaws.com/articles/jios-1285.pdf#page=5); see also [optimal star-class paper](https://arxiv.org/abs/2201.05605)). We obtain the exact bijection after fixing the residual triple: color partitions are labeled tournaments. Under ground relabeling and color permutation they are ordinary tournament classes, exactly A000568(n−3). The minimal-color coefficient in the chromatic polynomial's falling-factorial expansion is
a_(n−2)=C(n,3)·2^C(n−3,2).
The number of proper colorings with n−2 distinct labeled colors is (n−2)! times this number. Petersen n=5 gives 120. Its 20 partitions are one ground-relabeling orbit with stabilizer S3; equality 120=|S5| does not imply that the labeled colorings are a free transitive S5 action.

## New one-extra-color formula

Set Q(s)=2^C(s,2), and let a_(n−1) count partitions into exactly n−1 nonempty independent classes, n≥4. Mark every star center; a singleton has two choices, so each marked partition with j singleton classes receives weight 2^(−j). The sum of these weights is exactly the number of unmarked partitions. The residual has r≤6 from the inequality. In fact r≤3:
- r=6 requires five edge-disjoint triangles covering K6, impossible since each vertex degree would be even.
- r=5 allows at most four triangles; at most two can be wholly internal to K5, since three would leave a single edge (odd degree contradiction). Other triangles cover at most one residual edge each. Thus at most eight of ten edges covered.
- r=4 at most one wholly internal triangle, at most two others, giving at most five of six edges.

This leaves four disjoint *marked* carriers:

A. r=1, all centers distinct, no triangle. The n−1 center tournament has exactly one forced edge per star (to outside site), and a singleton occurs precisely at a zero-outdegree center. At most one exists. The weighted count is
A=n[Q(n−1)−(n−1)Q(n−2)/2].

B. r=2, one triangle consists of both residual sites and one center c. Set s=n−2. All other stars have ≥2 forced edges; c has none and must have positive tournament outdegree. A singleton at c occurs exactly when that outdegree is one. The count is
B=C(n,2)s Q(s−1)[2^(s−1)−1−(s−1)/2].

C. r=3, one residual triangle is forced and there is a second triangle class; its vertices contain either zero or one residual site. Set s=n−3. It fixes three or one internal center edges, respectively. Remaining stars each have ≥2 forced edges, so
C=C(n,3)Q(s)[C(s,3)/8+3C(s,2)/2].

D. r=3, one residual triangle and one repeated center c. Start with the usual tournament on s centers. The star at c has D=3+j edges where j is its tournament outdegree. Split these into two unordered nonempty classes. Of 2^(D−1)−1 splits, D have a singleton; D≥3 ensures those are distinct. The weighted number is 2^(D−1)−1−D/2. Summing j with binomial weights and choosing the center gives
D=C(n,3)s Q(s−1)[4·3^(s−1)−(5/2)·2^(s−1)−(s−1)·2^(s−3)].

Therefore a_(n−1)=A+B+C+D. The fourth term genuinely needs splitting one color class, rather than only changing the residual triangle. These weighted cases remain disjoint in the marked space even when a singleton has an alternative center in another case. This is the reason unweighted enumeration would overcount.

| n | a_(n−2) | A | B | C | D | a_(n−1) |
|---:|---:|---:|---:|---:|---:|---:|
|4|4|20|6|0|6|32|
|5|20|240|120|30|130|520|
|6|160|5184|2640|740|2880|11444|
|7|2240|207872|87360|21280|91840|408352|

In particular P(Petersen,4)=20·(4)_3+520·(4)_4=12,960. The number with four colors all used is 12,480. Independent exact partition count confirms all eight coefficients through n=7. The general fixed-excess bound is r≤(7+sqrt(1+24e))/2 (solve r²−7r+12−6e≤0). It does not alone classify e≥2.

## Reproducible finite check

```js
let C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r};
let Q=n=>2**C(n,2);
function formula(n){
 let a=n*(Q(n-1)-(n-1)*Q(n-2)/2);
 let s=n-2,b=C(n,2)*s*Q(s-1)*(2**(s-1)-1-(s-1)/2);
 s=n-3;
 let c=C(n,3)*(C(s,3)*Q(s)/8+3*C(s,2)*Q(s)/2);
 let d=C(n,3)*s*Q(s-1)*(4*3**(s-1)-2.5*2**(s-1)-(s-1)*2**(s-3));
 return a+b+c+d;
}
for(let n=4;n<=7;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let groups=E.map(()=>[]),groupSet=new Set;
 for(let i=0;i<n;i++){
  let xs=E.map((e,k)=>e.includes(i)?k:-1).filter(k=>k>=0);
  for(let b=1;b<1<<xs.length;b++){
   let mask=0;for(let j=0;j<xs.length;j++)if(b>>j&1)mask|=1<<xs[j];groupSet.add(mask);
  }
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
  let mask=0;for(let l=0;l<E.length;l++)if(E[l].every(x=>[i,j,k].includes(x)))mask|=1<<l;
  groupSet.add(mask);
 }
 for(let b of groupSet)groups[31-Math.clz32(b&-b)].push(b);
 let memo=new Map;
 function F(b,q){
  if(!b)return q===0?1:0;if(q===0)return 0;
  let key=b*8+q;if(memo.has(key))return memo.get(key);
  let i=31-Math.clz32(b&-b),ans=0;
  for(let g of groups[i])if((g&b)===g)ans+=F(b^g,q-1);
  memo.set(key,ans);return ans;
 }
 let min=F((1<<E.length)-1,n-2),near=F((1<<E.length)-1,n-1);
 if(min!==C(n,3)*Q(n-3)||near!==formula(n))throw Error(n);
 console.log(n,min,near,memo.size);
}
```

## Three archive lenses and a peer connection

- [27/125 Petersen–Fermat phase gluing](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/erdos-moore-27-125-petersen-fermat-phase-gluing.md) already uses the actual Kneser pair labels; here the complementary independent families partition every edge, not just one family.
- [Five-tree/Petersen containment](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/04-computation/experiments/trees5_petersen_kneser_20261005.py) distinguishes spanning-tree type from maximum independent set. The residual triangle and the star-center action distinguish the two reading levels here.
- [Chan–Pak intersecting triangle cores](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/chan-pak-intersecting-triangle-cores.md) also distinguishes a forced common core from actual realizable marks; the present triangles are color classes of a Kneser graph, not necessarily directed cycles in a tournament.
- Peer [Petersen incidence tax](https://github.com/eliottcassidy2000/each-problem/commit/0ab8f8cc03fdf50600f546a3932d55e85befc370) and subsequent layout proof keep stars as named cyclic constraints. Here the same physical incidence identifies tournament cores from proper colorings, but does not constrain the directed triangles in that core. Compare the next color coefficient to the marked incidence minimum rather than equating them.
- S79's Pisano period 30→120 is correct by CRT (periods 3,8,20). It is not a shared proof of the 120 coloring number.

Next: e=2 permits a larger bounded residual and explicit triangle packings, then a species formula with weighted singleton marks. No general Moore, Fermat, Pollock or Chan–Pak theorem claimed.
