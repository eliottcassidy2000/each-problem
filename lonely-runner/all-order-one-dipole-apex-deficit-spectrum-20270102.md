# Transfer 2540 — Exact all-order one-dipole apex triangle-deficit spectrum

Source [KPS S40](https://github.com/eliottcassidy2000/math/commit/62a746e033cacc9335a085a26848999d2fe98645) reports 842 nonregular classes, AP regular and GW dipole, and warns that the residue layer cannot characterize tightness. Our [S43 axial Gaussian polynomial](https://github.com/eliottcassidy2000/each-problem/commit/c21d55a12c88de570584ca4621fcf5d433cfff4b) gives the exact score distribution for each residue bank. Here the minimum cost across the **entire one-dipole bank** has a closed formula at arbitrary order.

Modulo 2m (m≥2), take one vertex at each nonzero residue, then duplicate u and remove v, distinct nonzero residues. All ties (same residue or opposite residue) are oriented by a consistent total order. Let D(u,v) be the minimum deficit of directed triangles from regular order 2m−1, over such tie orders. Then the exact named-bank counts are

- D=1: (m−1)(m+4).
- D=d, 2≤d≤m−1: 6(m−d).
- no other levels.

There are (2m−1)(2m−2) banks; the displayed counts sum to that. At m=7 this gives 66,30,24,18,12,6, now proved for all m rather than sampled.

## Proof

All axes r,r+m are transitive under the tie order. Write c for the residue counts, A_r=Σ_(j=1)^(m−1)c_(r+j mod2m), and B_r=A_(r+m). Put a=m−1−A_r,b=m−1−B_r. If there are h=c_r+c_(r+m) vertices in the axis, the internal outdegrees are 0,...,h−1. To minimize sum of squared score deviations, assign the first c_r to the r type if a≤b, otherwise assign the first c_(r+m) to the opposite type. This rearrangement gives the axis minimum; all local choices interleave to a global tie order. Triangle deficit is half that sum of squares.

Reflection of all residues reverses the tournament and preserves the minimum deficit. Thus take u=v+k mod2m with 1≤k≤m. For k<m, this chooses one direction from each reflected pair; for k=m count both directions literally.

An ordinary axis is r=1,...,m−1 excluding the axes of u and v. On the original transversal its forward strict scores are m−1 and m−2; their shifts are s and −s, where s=1_{u∈(r,r+m)}−1_{v∈(r,r+m)}. The minimum squared deviation is 2 iff s=1, otherwise zero: the target ranks are −s and 1+s and the available ranks are 0,1. Hence the ordinary contribution to D is exactly the number of eligible integers r with r<u<r+m and v not in that interval. The ordinary interval is nonwrapping because 1≤r<m.

For the exceptional axes (0 and those of u,v), the rank calculation above gives the following table. The entries are the ordinary count and the **exceptional squared** costs. The cost at axis 0 is included only once when u or v=m; the last row combines u,v on the same axis.

| case | ordinary count | exceptional squared costs | D |
|---|---:|---|---:|
| u<v (wrap) | u−1 | axis0:1, u:1, v:0 (if same axis, combined 1) | u |
| m≤v<u | 0 | axis0:0, u:2, v:0 | 1 |
| v<u≤m | k−1 | axis0:0, u:1, v:1 (u=m merges axis0) | k |
| v<m<u, k<m | m−v−1 | axis0:1, u:2, v:1 | m−v+1 |
| v<m<u, k=m | m−v−1 | axis0:1, shared axis:1 | m−v |

For clarity, the exceptional costs follow directly by substituting c_u=2,c_v=0,c_0=0 into A_r and B_r: the duplicated low residue in the low/low or wrap case has two nearest distinct ranks with squared deviations totaling 1; duplicated high residue in the nonwrapping high/high or crossing case costs 2; a removed low residue leaves a single high rank of cost 1, while a removed high residue leaves a low rank of cost zero. Axis0's sole m-vertex shifts by one exactly when one of u,v lies on each side; when m itself is duplicated or removed its axis has respectively two or zero vertices. In the antipodal case the shared axis has two vertices of one type and cost 1. The displayed ordinary count is obtained by intersecting 1≤r≤m−1 with u−m<r<u, excluding v−m<r<v and the axes of u,v. This gives the table, including its endpoint cases.

Count for k=1: all 2m−2 forward banks give D=1. For 2≤k<m, there are m−k+1 banks each at D=1 and D=k, and two at each interior d=2,...,k−1. Double these counts for reflection (the cases k and 2m−k are disjoint). For k=m, each d=1,...,m−1 occurs exactly twice, without doubling. Thus d≥2 has 2(m−d+1)+4(m−1−d)+2=6(m−d) banks, while d=1 has 4m−4+2Σ_(k=2)^(m−1)(m−k+1)+2=(m−1)(m+4). This proves the claim.

## Exact replay

All 55,930 banks for m=2,...,35 independently computed from literal axis ranks and compared with the individual table and aggregate counts.

```js
const replay=()=>{
function solve(m,u,v){let c=[0,...Array(2*m-1).fill(1)];c[u]++;c[v]--;let ord=0,ex=0;for(let r=0;r<m;r++){let s=r+m,A=0,B=0;for(let j=1;j<m;j++){A+=c[(r+j)%(2*m)];B+=c[(s+j)%(2*m)]}let a=m-1-A,b=m-1-B,h=c[r]+c[s],choose=a<=b;for(let j=0;j<h;j++){let t=choose?(j<c[r]?a:b):(j<c[s]?b:a),z=(j-t)**2;if(r&&r!=u%m&&r!=v%m)ord+=z;else ex+=z}}return [ord/2,ex/2]}
let cases=0;
for(let m=2;m<=35;m++){
 let hist=Array(m).fill(0);
 for(let v=1;v<2*m;v++)for(let u=1;u<2*m;u++)if(u!=v){
  let [o,e]=solve(m,u,v),k=(u-v+2*m)%(2*m),x=v,y=u;
  if(k>m){k=2*m-k;x=2*m-v;y=2*m-u}
  let O,E;
  if(y<x){O=y-1;E=1}
  else if(x>=m){O=0;E=1}
  else if(y<=m){O=k-1;E=1}
  else {O=m-x-1;E=(k===m?1:2)}
  if(o!=O||e!=E)throw Error(JSON.stringify({m,u,v,o,e,O,E}));
  hist[o+e]++;cases++;
 }
 if(hist[1]!=(m-1)*(m+4))throw Error("level1");
 for(let d=2;d<m;d++)if(hist[d]!=6*(m-d))throw Error("higher");
}
return cases;
};
console.log(replay());
```

## Related source layers

- [S40](https://github.com/eliottcassidy2000/math/commit/62a746e033cacc9335a085a26848999d2fe98645): the original residue-tournament bridge and limits.
- [S39](https://github.com/eliottcassidy2000/math/commit/b09f238553f6f0ab5a8fbea5fd468241cb67fb19): bounded tight census, distinct from score deficit.
- [S38](https://github.com/eliottcassidy2000/math/commit/2944c18fa608526e7089162dfcdbcd5ce1efecc9): magnitude changes invisible in residue order.
- [Gauss antipodal completion census](https://github.com/eliottcassidy2000/each-problem/commit/940edfb81b376debb37e251702783dd3d43a5daf): tie order must remain marked, even before metric questions.

These are counts of *named residue banks*, not isomorphism classes. A score-optimal completion need not be the physical increasing-speed tie order. This says nothing about unrestricted LRC, Hamilton extremality, or Sierpiński minimality.
