# S15 transfer: an infinite strong counterexample to ultra-log-concavity

Source: [kind-pasteur S15](https://github.com/eliottcassidy2000/math/commit/f271d234a98de3a458bfcc72b88ea04feea8d0fd), conjecturing ULC of the odd-cycle conflict polynomial. [Opus S19](https://github.com/eliottcassidy2000/math/commit/e3bf82a6745763e82e01700b42a07cfb05ae6aa2) already disproves real-rootedness at 9 vertices with 1+94z+10z²+z³. That polynomial also fails ULC when normalized by the actual number 94 of conflict-graph vertices, not merely by degree 3. The new result is an infinite strong family at every order ≥9, with an explicit all-order formula.

Take the following adjacency matrix (zero-based labels):

```
0 1 0 1 0 0 1 1 0
0 0 0 1 0 0 0 0 0
1 1 0 0 1 1 1 1 0
0 0 1 0 0 1 0 1 0
1 1 0 1 0 0 0 1 0
1 1 0 0 1 0 1 1 1
0 1 0 1 1 0 0 1 0
0 1 0 0 0 0 0 0 0
1 1 1 1 1 0 1 1 0
```

Replace vertex 8 by a transitive tournament on t≥1 vertices, with the original uniform external arcs. The original tournament is strongly connected (verified by BFS; or note every vertex reaches 5, which reaches 8, and 8 reaches all vertices except 5, itself reached by 2→5). The substitution stays strong by routing through old vertices. Crucially the only external in-neighbor of the new fiber is vertex 5. Any directed simple cycle meeting the fiber must visit 5 immediately before entering, and can have only one run in the fiber. Two disjoint cycles cannot both use the fiber. Contract the run to old 8. Every old cycle through 8 has exactly one lift for each nonempty subset of fiber vertices, in increasing order. An odd old cycle requires an odd-size subset; an even old cycle requires a nonempty even-size subset.

Let X=2^(t−1). There are X odd subsets and X−1 nonempty even subsets. For packs in the old board with one distinguished cycle through 8, count all-odd packs O and packs with that distinguished cycle even E (all other cycles odd). The odd packs avoiding 8 are Q. Literal enumeration gives

* Q=1+47z+4z²
* O=47z+6z²+z³
* E=43z+4z².

Hence P_t=Q+XO+(X−1)E = **1+(90X+4)z+10Xz²+Xz³**. The coefficient counts are exact and the number of conflict vertices is M=90X+4. Actual ULC at index 2 would require 2(M−2)(10X)² ≥ 3(M−1)MX. The right minus left equals X(6300X²+1490X+36)>0, so it fails for every t. Ordinary LC nevertheless holds (at k=2, a₂²−a₁a₃=10X²−4X>0; k=1 immediate). This provides strong all-order LC-but-not-ULC/nonreal-rooted witnesses. No universal LC proof follows and S15's self-converse maximizer claim was only finite evidence.

The analogous strong extension A→x→L→A with transitive r-block L instead *removes* this failure in this example: the direct wrap count is P_old+ z times the sum over nonempty S⊆A of H(A[S]) P(A−S) times (2^(r−1)−1[|S| even]). Its first three new coefficients are 3859Y−1825,1700Y−802,52Y−17 for Y=2^(r−1), all ULC at k=2 (expand the difference, or use 2(M−2)>M and compare 1700Y−802≥898Y vs (3859Y)(52Y), 898²>3·3859·52). Thus the named gate matters, not merely strong extension. The one-in-neighbor gate yields a genuine exact stock rather than assuming multiplicities independent.

## Replay
```js
const A=[[0,1,0,1,0,0,1,1,0],[0,0,0,1,0,0,0,0,0],[1,1,0,0,1,1,1,1,0],[0,0,1,0,0,1,0,1,0],[1,1,0,1,0,0,0,1,0],[1,1,0,0,1,0,1,1,1],[0,1,0,1,1,0,0,1,0],[0,1,0,0,0,0,0,0,0],[1,1,1,1,1,0,1,1,0]],F=511,pc=m=>m.toString(2).replace(/0/g,"").length;
let c=Array(512).fill(0n),e=c.slice();
for(let s=0;s<9;s++){function dfs(u,m){if(u!==s&&A[u][s]){if(pc(m)%2)c[m]++;else if(pc(m)>=4)e[m]++}for(let w=s+1;w<9;w++)if(!(m>>w&1)&&A[u][w])dfs(w,m|1<<w)}dfs(s,1<<s)}
let P=[[1n,0n,0n,0n]];for(let m=1;m<=F;m++){let b=m&-m,z=P[m^b].slice();for(let q=m;q;q=(q-1)&m)if(q&b&&c[q])for(let k=1;k<=3;k++)z[k]+=c[q]*P[m^q][k-1];P[m]=z}
let O=[0n,0n,0n,0n],E=O.slice();for(let q=1;q<=F;q++)if(q&256)for(let k=1;k<=3;k++){O[k]+=c[q]*P[F^q][k-1];E[k]+=e[q]*P[F^q][k-1]}
console.log(P[255].map(String),O.map(String),E.map(String));
```

Other archive lenses: [Verblunsky termination signature](https://github.com/eliottcassidy2000/math/commit/487189c9622e0e5cc777f6b24c746749f80d75f8) separates actual support from a putative root law; [v3 naive cancellation failure](https://github.com/eliottcassidy2000/math/commit/94a29453d01417be154c33198abf88edc0c96037) emphasizes retaining the signed parity of the even distinguished cycles; [Opus S19 counterexample anatomy](https://github.com/eliottcassidy2000/math/commit/e3bf82a6745763e82e01700b42a07cfb05ae6aa2) identifies the original hub. Compare [the peer's exact one-feedback rational evaluation kernel](https://github.com/eliottcassidy2000/each-problem/commit/8f1306c15bbb0461057b33382bdd1ebf6559ee3d): the dyadic fugacity is likewise a literal multiplicity, but here a three-term packing bank retains the marked parity.
