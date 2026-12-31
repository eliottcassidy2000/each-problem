# Transfer 1384 (opus S198): the palindromic score graph first loses medianity at eight, not connectivity

Historical source: [opus S198, 2026-03-23](https://github.com/eliottcassidy2000/math/commit/c8c6fb0765d84311a82f0828514a8e98b837d68a), the frozen 7aa86d85a... archive. The session counted 35 symmetric integer lists at order eight but did not enforce the actual score inequalities. It also hypothesized odd-order backbone connectivity from bipartiteness; the sealed-cube theorem in transfer 1383 already refutes all-order odd connectivity. Here we isolate the actual score geometry.

Let n=2m+δ, δ∈{0,1}, b=floor((n−1)/2). By Eplett's [1979 self-converse score theorem](https://doi.org/10.4153/CMB-1979-004-6), the lower half x=(x1,...,xm) of a possible self-converse score sequence satisfies
0≤x1≤...≤xm≤b, Σ_{i≤k}xi≥k(k−1)/2 (1≤k≤m).
The upper half is the reflected complement, with middle score m if δ=1. The full Landau conditions beyond the half follow from reflection and the fixed total. For strong tournaments replace the inequalities by strict ones (except total): an equality at any proper prefix is exactly a one-way cut, so a strong realization is automatic when strict. The theorem gives a self-converse realization among those scores.

In both families, the allowed lower halves are upward-closed among nondecreasing vectors bounded by b. Thus max(x,y) is valid; increase coordinates right to left until it is reached from x or y. This gives a path in the graph with unit coordinate-change edges. Every path has length at least Σ|xi−yi| and the constructed path attains it, i.e. the full-score L1 distance is exactly twice graph distance. The score graph is ALWAYS connected and is an isometric subgraph of a hypercube by the threshold-bit embedding (i,t)↦1[xi≥t].

The minimum allowed xi is floor(i/2) for the weak family, ceil(i/2) for the strong family, by its own prefix inequality; set all preceding coordinates to that value and all later to b to attain it. Each active threshold is crossed by some edge on the path to the maximal vector. Thus the exact isometric hypercube dimension is mb−floor(m²/4) (weak) or mb−floor((m+1)²/4) (strong). Indeed different threshold cuts are different Djoković–Winkler edge equivalence classes (equivalently, compare the four cross distances in the isometry); each requires its own coordinate in any hypercube embedding.

## A genuine geometric n=8 threshold

At n=8 lower halves (0,1,2,3), (0,2,2,2), (1,1,2,2) are all admissible, but their coordinatewise median (0,1,2,2) fails the fourth prefix. In an isometric threshold embedding the only vertex that could lie on shortest paths between every pair is the coordinatewise median. Hence the graph is not a median graph. Appending coordinates 4,5,... to all three preserves admissibility, while the median still fails the same prefix; so the weak score graph is nonmedian at every n≥8. Exhaustive n≤7 median checks prove this is the first failure.

For strong self-converse scores the first failure is instead n=10: (1,1,2,3,4), (1,1,3,3,3), (1,2,2,3,3) have strict prefixes, but the median (1,1,2,3,3) has sum 10 exactly rather than strictly larger. Appending 5,6,... preserves the strict prefix. Exhaustive strong checks through n=9 give medianity. This threshold is thus not simply a coincidence of density or parity.

At n=8 precisely **19**, not 35, palindromic score sequences are realizable; **11** are strong. At n=9 these counts are 48 and 30. The 35 lists were merely symmetric weakly increasing arithmetic arrays. Their graph's genuine score projection is connected, but its first median obstruction at 8 now supplies a real combinatorial transition rather than a Bott-periodic assertion. This says nothing about the precise 7-component count of the actual self-converse flip graph.

```js
for(let n=2;n<=12;n++)for(let strict of [false,true]){
 if(strict&&n===2)continue;
 let m=n>>1,b=Math.floor((n-1)/2),L=[];
 function go(v,last,sum){if(v.length===m){L.push(v.slice());return}
  for(let j=last;j<=b;j++){let k=v.length+1;
   if(sum+j<k*(k-1)/2+(strict?1:0))continue;
   v.push(j);go(v,j,sum+j);v.pop()
  }
 }go([],0,0);let bad=null;
 outer:for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let k=j+1;k<L.length;k++){
  let x=L[i],y=L[j],z=L[k],s=0,w=x.map((a,l)=>a+y[l]+z[l]-Math.max(a,y[l],z[l])-Math.min(a,y[l],z[l]));
  for(let l=0;l<m;l++){s+=w[l];if(s<l*(l+1)/2+(strict?1:0)){bad=[x,y,z,w];break outer;}}
 }
 if(!!bad!==(strict?n>=10:n>=8))throw Error("threshold");
 console.log(n,strict,L.length,bad);
}
```

The source's alpha3 onset at eight is impossible if this means three vertex-disjoint directed odd cycles (minimum nine sites); its "Bott" and connectivity extrapolations are unaudited. Compare prior marked anti-involution centralizer and sealed-cube results, not unmarked score counts.
