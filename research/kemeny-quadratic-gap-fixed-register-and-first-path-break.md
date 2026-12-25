# Quadratic Kemeny separation survives exact spectral reads but breaks the literal path register at seven sites

This tests the most direct amplification of the [seven-board full-register collision](https://github.com/eliottcassidy2000/each-problem/commit/3ffc94d9410a909e7f35d309ecc65d99c2fa9d05). Let the founders A,B have outmasks respectively [40,65,67,70,15,30,49] and [96,73,67,5,15,30,56]. Replace each vertex by a transitive b-site tournament, writing A[b], B[b]. For N=7b:

1. Both remain strong, and the Kemeny gap is exactly b²=N²/49, from costs 4b² and 5b². The degree multiset, adjacency spectrum, skew spectrum and all-ones adjacency moments still agree exactly.
2. Every fixed typed path–cycle register entry of support s, normalized by N^s, differs by O_s(1/N). Thus vanishing error in each fixed-support **density** leaves a quadratic gap.
3. Equality of the full **literal** register fails. For the one-path register, counts agree at all lengths through six vertices, but exactly
```
P_7(A[b])−P_7(B[b]) = 8 b^5(b−1).
```
This is the first discrepancy among single-path lengths; it does not assert no mixed entry of smaller support differs. At b=2 the seven-vertex gap is 256; the Hamilton counts are 11,777,541 versus 12,068,637. For b≥2 this amplification cannot resolve the open quadratic-gap question with exact equality.

## Spectral and homomorphism reads

Write U=I_7⊗1_b, V=U^T, let T_b be the transitive adjacency matrix, and let X be either founder adjacency matrix. The blown-up adjacency is I_7⊗T_b+UXV. If g(z)=1_b^T(zI−T_b)^−1 1_b, then the determinant lemma gives the determinant at z as det(zI−T_b)^7 det(I_7−gX). Similarly the all-ones resolvent is g·1_7^T(I_7−gX)^−1 1_7. The founders' equal characteristic polynomials and all-ones resolvents therefore propagate, and the rank-one determinant lemma for the skew adjacency 2X+I−J (on the appropriate board size) gives equality of skew spectra. In fact the calculation allows any same b-vertex fiber, but transitive fibers make the chart for literal paths below simple. Degree multiset equality follows from the unchanged founder score multiset. Choosing one random vertex per fiber in any ranking proves the lower bound b²K(X) on cross-fiber cost; consecutive fibers in an optimal founder ranking attain it with zero internal cost.

For an oriented path, unrestricted homomorphism count is an all-ones adjacency moment; for a directed cycle, it is a trace. For a disjoint union of named paths and cycles multiply these counts; passing to unordered cycles divides by fixed automorphism factors after restricting to injective maps. The total count of noninjective maps of an s-site pattern is at most binom(s,2) N^(s−1) by marking a colliding pair. This proves the density bound, and the seven-path formula shows its exponent is sharp for a fixed entry of these carriers.

## Exact literal path check

For a word of length l over the seven outer vertices, each consecutive change must follow an outer arc. Inside an outer fiber, let m be its total occupancy and r_1,...,r_k its successive run lengths. With a transitive fiber there are (b)_m/∏ r_i! compatible assignments of distinct vertices for those runs. Enumerating valid outer words up to length seven and multiplying these factors gives the coefficients exactly, not a fit to a few blow-up sizes.

```js
const A=[40,65,67,70,15,30,49],B=[96,73,67,5,15,30,56];
const f=[1,1,2,6,24,120,720,5040];
const run=(A,n)=>{let ledger=Array.from({length:n+1},()=>new Map()),counts=Array(7).fill(0);function dfs(i,last,run,base){let key=counts.filter(x=>x).sort((a,b)=>a-b).join(",");let p=ledger[i];p.set(key,(p.get(key)??0)+5040/(base*f[run]));if(i===n)return;for(let x=0;x<7;x++)if(x===last||last<0||(A[last]>>x&1)){counts[x]++;dfs(i+1,x,x===last?run+1:1,x===last?base:base*f[run]);counts[x]--;}}dfs(0,-1,0,1);return ledger;};
const [LA,LB]=[A,B].map(X=>run(X,7));
function multiply(p,j){let q=Array(p.length+1).fill(0);
 for(let i=0;i<p.length;i++){q[i]-=j*p[i];q[i+1]+=p[i];}return q;}
for(let l=1;l<=7;l++){
 const L=LA[l],R=LB[l],C=Array(l+1).fill(0);
 for(const k of new Set([...L.keys(),...R.keys()])){
  const c=(L.get(k)||0)-(R.get(k)||0);if(!c)continue;
  let p=[1];for(let m of k.split(",").map(Number))
   for(let j=0;j<m;j++)p=multiply(p,j);
  p.forEach((x,i)=>C[i]+=c*x);
 }
 if(C.some((c,i)=>c!==5040*(l===7?(i===5?-8:i===6?8:0):0)))throw Error(l);
}
```

Three archive lenses: [H6 common dilation and residual charts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9085-L9093) distinguishes an invariant transported by dilation from an untransported chart; [projection and pair-cut exceptions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38364-L38372) identifies the importance of the first missing contact; [Caccetta–Häggkvist delayed-return residue](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60159-L60166) distinguishes a retained walk total from the actual return pattern. Here the outer word can revisit a vertex while the physical path remains simple, precisely the operation absent from the peer's inward substitution congruence.
