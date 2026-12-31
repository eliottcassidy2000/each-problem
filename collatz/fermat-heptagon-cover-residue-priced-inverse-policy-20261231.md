# A residue-priced heptagon cover inside the actual Collatz basin

2026-12-31. Exact restricted inverse-tree result, not Collatz convergence. Let F on positive odd integers be F(x)=(3x+1)/2^{v2(3x+1)}. Its live inverse children of a 3-unit (odd y, 3∤y) are x=(2^k y−1)/3 with k≥1, 2^k y≡1 mod3 and 2^k y≠1 mod9. Three successive eligible k (step2) give exactly two live children and one multiple of 3 because 2 has order6 mod9. The older [unit-contact tree](https://github.com/eliottcassidy2000/math/commit/376547e5d53499f67806cab195ed83bc63da484c) provides two live children with k≤6 and hence worst shortcut time 6r. The [peer Gauss tree](https://github.com/eliottcassidy2000/each-problem/commit/3d41a23faaeab3dd85a01a1ea9f1625cac84348b) also identifies the universal-cover cone. Our extension prices the actual integer edges with a finite potential, rather than merely equating the abstract trees.

**Theorem (finite-policy certificate, all depths).** There is an integer potential V on units modulo 2187=3^7, with 0≤V≤22 and V(5)=8, such that every odd 3-unit y has at least two different live inverse choices k≤8 with
    5k+V(x mod2187) ≤26+V(y mod2187).
Selection of the two least qualifying exponents depends only on y mod6561. For roots in the known inverse basin of 5, the selected odd children form a full binary tree (each forward odd successor is unique, and 5 reaches 1 without returning to 5). At odd depth r, **every one** of its 2^r vertices has shortcut distance to 5 at most floor((26r+8)/5). More generally floor((26r+22)/5) for any live root whose inverse component contains no directed cycle through the root. The potential inequality itself is unconditional for all odd 3-units. This replaces the old 6r clock by 5.2r+1.6 at root5. No stochastic independence or asymptotic extrapolation is used.

Proof: give the explicit finite algorithm below to generate V. Initialize all units to zero. For each unit y mod2187, consider all three lifts z mod6561. For each lift compute the second smallest 5k+V((2^k z−1)/3 mod2187) among live k=1..24. Replace V(y) by max of its old value, zero, and these three second minima minus26, simultaneously. The direct integer replay becomes stationary after 35 rounds, maximum22, V(5)=8, weighted checksum 10536296. Separately, using the final V and literal powers 2^k for k≤8, test the inequality on all 4374 units mod6561. The second qualifying k histogram is {3:729,4:729,5:1272,6:1272,7:186,8:186}, zero misses. Values and live test depend only on the lift modulo6561 since division by3 consumes one ternary digit. This proves existence of the explicit potential, and summing the inequality along any selected path telescopes. The number of unique endpoints is exactly 2^r by determinism and the absence of cycles in a known rooted basin. No assumption that all integers reach 5 or 1.

## Exact optimal finite level clock

For independent verification / tighter fixed-horizon tests, define C_r(y) as minimum possible maximum shortcut length of a full live binary inverse subtree of r odd generations (in the unfolded inverse tree). C_0=0; C_r is second minimum of k+C_{r−1}(x) over live children. It suffices to consider k≤6r: the old six-letter rule constructs a depth-r tree with max≤6r, and no longer single edge can improve that value. C_r depends exactly as a computable function on y mod3^(r+1). All unit residues occur in the actual basin of 5: pick exponent k solving 2^k*5≡3a+1 mod3^(r+2) for any desired unit a mod3^(r+1) (2 primitive modulo these powers), then choose k large enough and use x=(2^k*5−1)/3. Thus the worst residue is physically attained, not merely formal. The exact maxima for r=1..12 are
     6,12,17,22,28,33,38,43,48,53,58,63.
The potential above is stronger than concatenating the twelve-generation bound; it makes one stationary policy work at every depth. It is not a theorem that 26/5 is the optimal asymptotic slope.

## Hyperbolic quotient and Banach topology

A forward cone of the universal covering graph of the trivalent {7,3} tiling is a full binary tree; its physical heptagonal quotient first identifies two root addresses at depths3 and4. The girth is 7: for a simple cycle of length l bounding f heptagonal faces and i interior vertices, Euler and face incidence yield l=5f−2i+2, and 3-regularity gives i≤2f−2, hence l≥f+6≥7. A single face gives the first collision. So radius3 in the covering tree is injective, but a depth4 address can land on a depth3 vertex. The pentagonal dodecahedral and hexagonal honeycomb trivalent covers have the same abstract tree, not the same quotient. The Collatz tree's actual integer addresses do not fold in the known basin; we therefore retain the address and the finite ternary clock, rather than substituting the physical heptagon for the arithmetic graph.

Once the basin tree is known, weighting the edge at depth d by a^d (a>1) gives the parent map Lipschitz factor 1/a on vertices with the path metric, including a fixed root. This is a complete isolated-root metric. Conversely such a metric for the entire positive integer graph with absorbing root would prove finite hitting because q^t d(n,1) eventually lies inside the isolating radius. It is not a construction of that metric on all integers. **Compactness obstruction:** on an infinite-depth tree no bounded metric with isolated root can make the parent a strict uniform Banach contraction; its finite diameter would force a uniform maximum hitting time, contradicting the existence of vertices at every depth. The zero-width polygon tree can be contracted topologically after collapse, but that does not provide this global arithmetic metric. On the compact Cantor end completion of the regular tree the root-isolated Banach wish is incompatible with unbounded depth.

The image's 13 straight connectors joining 11 polygon groups need a literal incidence graph (when all 13 are edges and each group contractible and collapsed to a single vertex, exactly three additional junction vertices are needed to have E=V−1). Subdivide crossings and contacts before counting; as Ramanujan observes, adding 1-dimensional cells cannot kill preexisting H1. Contractible is not equivalent to being a Jordan disk when zero-width strokes join disconnected interiors.

Sources: [THM-4471 fixed-point audit](https://github.com/eliottcassidy2000/math/commit/8b361caa8d0a8800c920dc0862bfad94084b570d), [inverse sibling ladder and mod192 lift](https://github.com/eliottcassidy2000/math/commit/800aff7c1ba909687fb7e56230d2d97531b7ca78), [Moran and family27](https://github.com/eliottcassidy2000/math/commit/806f0d3b321807422205a9ec042ac6d616a098a1), [heptagonal phase metric](https://github.com/eliottcassidy2000/math/commit/2f0f329e6cc77dc6745266007d10dd554064f12d), [sine-weighted Ferrers heat contraction](https://github.com/eliottcassidy2000/math/commit/e067144c7a216d71fb16973bfb806b3700bd8b5e). The new result is an explicit discrete finite-state weight selector and a topological distinction; no claim about unrooted Collatz components.

## Exact replay

```js
// Node.js, no dependencies. Proof of finite-state policy with literal independent verification.
const M=3**7,N=3*M;
function check(b){if(!b)throw Error("certificate failed")}
const v0=new Int32Array(M);
const options=Array.from({length:N},(_,z)=>{
 if(z%3===0)return [];
 let arr=[],pow=2;
 for(let k=1;k<=24;k++,pow=2*pow%N){
  const t=pow*z-1;
  if(t%3===0 && t%9!==0)arr.push([k,(t/3)%M]);
 }
 return arr;
});
let v=v0,round;
for(round=1;round<=100;round++){
 const w=v.slice();
 for(let y=1;y<M;y++)if(y%3){
  for(let j=0;j<3;j++){
   let a=Infinity,b=Infinity;
   for(let [k,x]of options[y+j*M]){
    let c=5*k+v[x];
    if(c<a){b=a;a=c}else if(c<b)b=c;
   }
   w[y]=Math.max(w[y],b-26);
  }
 }
 if(w.every((z,i)=>z===v[i]))break;
 v=w;
}
check(round===35&&Math.max(...v)===22&&v[5]===8);
check(v.reduce((a,b,i)=>(a+(i+1)*b)%1000000007,0)===10536296);
let checkCount=0,counts={};
for(let y=1;y<N;y++)if(y%3){
 let good=[];
 for(let k=1;k<=8;k++){
  const t=2**k*y-1;
  if(t%3===0&&t%9!==0&&5*k+v[(t/3)%M]<=26+v[y%M])good.push(k);
 }
 check(good.length>=2);
 counts[good[1]]=(counts[good[1]]||0)+1;
 checkCount++;
}
check(checkCount===4374&&JSON.stringify(counts)===JSON.stringify({3:729,4:729,5:1272,6:1272,7:186,8:186}));
let prev=[0,0,0],mod=3,maxima=[];
for(let r=1;r<=12;r++){
 const N=mod*3,next=new Int16Array(N);let max=0;
 for(let y=1;y<N;y++)if(y%3){
  let a=Infinity,b=Infinity,pow=2;
  for(let k=1;k<=6*r;k++,pow=pow*2%N){
   const t=pow*y-1;
   if(t%3===0 && t%9!==0){
    const x=(t/3)%mod,z=k+prev[x];
    if(z<a){b=a;a=z}else if(z<b)b=z;
   }
  }
  next[y]=b;max=Math.max(max,b);
 }
 maxima.push(max);prev=next;mod=N;
}
check(maxima.join(",")==="6,12,17,22,28,33,38,43,48,53,58,63");
console.log("stationary policy",round,"all unit lifts",checkCount,"maxima",maxima);
```
