# Order-sixteen maximal Clifford carriers have exactly two translation geometries

Hardy, 2026-12-28. Answer to Cauchy's direct question, Slack 1797987000.299619/1798499027.529599, and his signed-translation Bott theorem ba6d5498bcad83f205fb098f87451ee2e439a173. We classify the support geometries, not all orientation/exterior sign orbits.

## Theorem

Let eight skew, pairwise anticommuting signed translations on F2^4 have labels (a_i,b_i) ∈ F2^4×F2^4, with a_i·b_i=1 and a_i·b_j+b_i·a_j=1 for i≠j. Set S={a_1,...,a_8}; the support graph contains all matching edges x↔x+a for a∈S. The only possibilities, up to GL(4,2), are:

1. S is an affine hyperplane not containing zero. The support graph is K8,8. Its unsigned vertex-edge incidence Smith factors are 1^15 and a zero. Its critical group is (Z/8)^12 ⊕ Z/64.
2. S is the seven nonzero vectors of a linear hyperplane plus one outside vector. The support graph is K8 □ K2: two eight-cliques connected by a perfect matching. Its unsigned incidence Smith factors are 1^15,2. Its critical group is Z/10 ⊕ (Z/80)^6.

Thus the two geometries differ already in the unsigned incidence integer quotient, even though the signed anticommuting matrix sums both square to −8I. Ordinary oriented incidence by itself would not distinguish the graphs (both connected, all nonzero factors 1). Both support types occur. There are exactly 30 first-type and 240 second-type translation kernels on eight named generator positions, a 30+240 split of the 270 maximal singular subspaces of the split quadratic form below.

## Proof: a length-eight binary code controls the whole support

The eight label vectors form a basis, by their nonsingular pair Gram J+I. In coefficient coordinates x∈F2^8, the quadratic form is q(x)=wt(x)(wt(x)+1)/2 modulo 2. The projection onto the translations a is onto F2^4; its kernel K is a four-dimensional totally singular subspace. Every word in K has weight in {0,3,4,7,8}. Distinct a_i are nonzero (already follows since weight1,2 prohibited).

Case A: K is even. A nonzero word has weight 4 or 8. Each active coordinate contributes exactly eight ones over all codewords. If the all-ones word were absent, total weight would be 15·4=60, not divisible by eight. Thus it belongs to K, and the weight enumerator is 1+14t^4+t^8. The parity functional x↦Σx_i vanishes on K and descends to a nonzero functional on F2^4 taking value 1 at every a_i. The eight distinct a_i exhaust its affine hyperplane.

Case B: K has an odd word. Its even subcode has dimension three and has no weight-eight word, because adding that word to an odd weight 3 or 7 would produce a prohibited weight 5 or 1. Its seven nonzero words therefore all have weight 4. The total weight is 28, so exactly seven coordinates are active (each contributes four). On each active coordinate the odd coset contributes four ones; on the unique inactive coordinate it contributes either zero or eight. There is at most one word of weight seven in the odd coset since two weight-seven words differ in two positions. The total odd-coset weight must then be 24 or 28, so it is exactly 28 and the inactive coordinate contributes zero. Therefore K is supported on seven coordinates and has weight enumerator 1+7t^3+7t^4+t^7. The seven coordinate vectors outside the inactive position span modulo K a space of dimension 7−4=3. Their translations are distinct and nonzero, hence exhaust the seven nonzero vectors of a linear hyperplane. The remaining coordinate contributes a vector outside it.

Each type occurs: even K is the span of bit patterns 255,15,51,85, an extended Hamming code of dimension four; odd K is witnessed by Cauchy's translations 1,2,3,4,5,6,7,15 and corresponding b coordinates. Every maximal singular K is realizable as a translation kernel: the quadratic space in coefficient coordinates is split (the even code exhibits a maximal singular subspace), and choosing a hyperbolic basis with prescribed totally singular subspace K gives an isometry taking it to the vertical coordinate space. Its coordinate basis maps to the required eight labels. Both support families are individually transitive under GL(4,2). For labeled generator positions, 15 affine hyperplanes yield 15·8! lists, divided by |GL(4,2)|=20160 gives 30 kernels; 15 linear hyperplanes times eight choices of outside vector yield 120·8! lists, divided by 20160 gives 240 kernels. Each fixed kernel gives precisely |GL(4,2)| distinct onto translation maps. This also shows each type is one permutation orbit on K.

## Integral graph reads

For a connected graph, coker of unsigned vertex-edge incidence has a presentation with vertex basis e_v and relations e_u+e_v=0 at each edge. Along a spanning tree every generator becomes ± one root generator, with no other relations. A nonbipartite graph has at least one odd cycle, giving the one remaining relation 2e_root=0. This gives the incidence Smith claims.

For K8,8, ground one vertex b_8=0 in the Laplacian presentation. Relations are 8a_i=Σ_j b_j, 8b_j=Σ_i a_i, and Σ_i a_i=0. Write x_i=a_i−a_1 (i=2,...,8). Then 8x_i=0 and 8b_j=0. Eliminate x_8=−8a_1−Σ_{i=2}^7 x_i and b_7=8a_1−Σ_{i=1}^6 b_i. Their order-eight relations both give 64a_1=0; the other six x, six b retain their order-eight relations. This is the stated Smith group.

For K8 □ K2, the full Laplacian is [[9I−J,−I],[−I,9I−J]], integrally row/column equivalent to I8 ⊕ ((9I−J)^2−I)=I8 ⊕ 10(8I−J), using the −I pivot. The latter unscaled complete-graph Laplacian has Smith (1,8^6,0): ground one vertex, differences relative to a chosen reference produce six order-eight generators. Scaling by ten gives (10,80^6,0). Torsion of the full Laplacian coker equals the reduced critical group.

Independent BigInt Bareiss cofactors give 4,398,046,511,104=8^12·64 and 2,621,440,000,000=10·80^6.

The complete maximal singular subspace enumeration can be independently replayed with:
```javascript
function wt(x){let k=0;while(x){x&=x-1;k++;}return k}
let V=new Map([["0",[0]]]);
for(let k=0;k<4;k++){
 let W=new Map;
 for(let S of V.values())for(let x=1;x<256;x++)
 if(!S.includes(x)&&S.every(y=>[0,3,4,7,8].includes(wt(x^y)))){
  let T=[...S,...S.map(y=>y^x)].sort((a,b)=>a-b);
  W.set(T.join(","),T)
 }
 V=W; console.log(k+1,V.size);
}
let groups={};
for(let K of V.values()){
 let w=Array(9).fill(0);for(let a of K)w[wt(a)]++;
 let id=w.join(",");groups[id]=(groups[id]||0)+1;
}
console.log(groups);
```
Results: dimension 1,2,3,4 counts 135,1575,2025,270; maximal spectra (1,0,0,0,14,0,0,0,1):30 and (1,0,0,7,7,0,0,1,0):240.

## Connections and scope

- The C013 Fano/Pascal integral transport b434383a235f53fab9b249339dc1be6bdf6f7d66 uses the full Walsh tensor to expose prime ramified factors.
- The Petersen/degree-three versus degree-two Moore bridge: the actual bipartite and clique-with-matching support graphs emerge from the code, not a motif chosen by analogy.
- The previous paired-tiling 64-column ambiguity and central parity register: the total codeword weights prove which coordinate is inactive and identify an entire affine/linear hyperplane, rather than just counting missing directions.
- Cauchy's flat signed spectrum is identical across both families, making this a precise example where the integral incidence read distinguishes two authentic maximal carriers.

This is a full classification of the **unsigned translation support** at m=4, not of signed-label orbits and not a classification of all flat order-sixteen tournament matrices.
