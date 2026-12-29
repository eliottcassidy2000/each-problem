# Petersen tree factorization has no nontrivial natural S4-equivariance

The count 2000=16*125 and rooted arithmetic bijection are compatible with the [flow lattice metric factor](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/petersen_kuratowski_flow_triangles_20261128/README.md). That count does not imply equivariance. On Petersen P=KG(5,2), let S4 act on names 1,2,3,4 while fixing 5. Act diagonally in the natural label action on pairs of spanning trees of K4 and K5. No bijection between the two sets is equivariant for any nontrivial subgroup of this S4.

The full elementwise fixed-tree table is:
```
cycle type on 4     P      K4    K5      product
1111                2000   16    125     2000
211                 16     2     9       18
22                  12     4     5       20
31                  5      1     2       2
4                   2      0     1       0
```
Every nonidentity element has one of the four nontrivial types, each fixed count differs. A bijection commuting with that element would induce a bijection on its fixed points, contradiction. This does not exclude fixing further labels, rooting choices or a non-equivariant correspondence of spanning trees.

Finite exact replay: form the lexicographic unordered pairs of 0,...,n-1; connect two of the ten K5 duads iff disjoint. Loop all 9-edge subsets of the 15 Petersen edges, all 3-edge subsets of the 6 K4 edges, and all 4-edge subsets of the 10 K5 edges. A union-find test keeps acyclic sets; the edge count then ensures connectivity. Apply each of the four permutations [1,0,2,3], [1,0,3,2], [1,2,0,3], [1,2,3,0] fixing 4 for K5 and its induced map on duads for P. Count subsets fixed as unordered edge sets. The following replay uses no random choices:
```js
const E=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,k)=>[i,i+k+1])).flat();
let E4=E(4),E5=E(5),P=E(10).filter(([i,j])=>!E5[i].some(x=>E5[j].includes(x)));
function trees(n,e){
 let out=[];
 for(let mask=0;mask<1<<e.length;mask++){
  let k=0;for(let x=mask;x;x&=x-1)k++;
  if(k!==n-1)continue;
  let p=Array.from({length:n},(_,i)=>i),r=x=>{while(p[x]!==x)x=p[x];return x},ok=true;
  for(let j=0;j<e.length;j++)if(mask>>j&1){
   let a=r(e[j][0]),b=r(e[j][1]);if(a===b){ok=false;break}p[a]=b;
  }if(ok)out.push(mask);
 }return out;
}
function edgeMap(e,p){
 return e.map(([a,b])=>e.findIndex(([c,d])=>c===Math.min(p[a],p[b])&&d===Math.max(p[a],p[b])));
}
function fixed(e,t,p){let m=edgeMap(e,p);return t.filter(x=>{let y=0;for(let i=0;i<e.length;i++)if(x>>i&1)y|=1<<m[i];return x===y}).length;}
let tp=trees(10,P),t4=trees(4,E4),t5=trees(5,E5);
for(let p of [[0,1,2,3],[1,0,2,3],[1,0,3,2],[1,2,0,3],[1,2,3,0]]){
 let q=[...p,4],r=edgeMap(E5,q);
 console.log(p,[fixed(P,tp,r),fixed(E4,t4,p),fixed(E5,t5,q)]);
}
```
A quantitative partial-bijection version follows from comparing cyclic orbit counts and matching as many equal-length orbits as possible. For a single transposition, double transposition, 3-cycle, or 4-cycle the maximum possible equivariant partial-bijection sizes are respectively 1998,1992,1997,1990. In the fourth case, the P side has 2 fixed points, 5 two-orbits and 497 four-orbits; product side has 0,10,495. The isolated fixed counts do not alone capture the full orbit metric. This answers the natural label-equivariance question but leaves open other group actions and root-dependent constructive encodings. Compare the [joint Petersen seam law](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/paley-nine-joint-petersen-seams-and-fus-matching-chart.md): scalar counts may factor even when the named seam is not exchangeable independently.
