# Erdős #142: eight rational Gibbs filters sharpen the sparse-parent obstruction

This strengthens the [three-digit relaxed-carry obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3d4bd19e523acc8b62a54873523db00d0d9ba5b6), on the **same sparse ternary parent** and scan, not on an extremizer. Write B=2^l, D_l={0,1}^l in ternary, and t=−1−6j over the source scan of length H comparable to 3^l. For 1−o(1) of its seams every fractional disjoint-triple packing has mass O(B^(399/400)); an equal-one-per-active-center reweighting with K at least B/2 must have endpoint second moment Ω(B^(201/200)). Neither signed mean is bounded by this result.

## Rational Gibbs bank

Use the eight rows checked below on target T and their reflections on −T mod 27. A row has endpoint weight w, base r>1, and g(y) equal to the minimum w(x)+w(x') over x+x'−2y in {T−1,T,T+1} modulo 27, with x,x',y in D_3. This relaxes all actual incoming carries and does not impose any distribution on them. If X is a random endpoint of a sampled triple and Y is its center, then 2Ew(X)−Eg(Y)≥0. For the uniform law U on D_3, nonnegativity of relative entropy from the exponentially tilted U gives

    KL(X||U)+KL(Y||U) ≥ −log[(E_U r^(2w))(E_U r^(−g))].

If P_T denotes the rational product in brackets, use the weaker rational lower bound 1−P_T. The eight products are all <1, and the **sum** of their rational margins exceeds 3/20 exactly. The reflected weights have the same margins, because replacing each block by its binary-digit complement negates x+x'−2y. These are certificates, not claims that there are no additional profitable targets or that these constants are optimal.

## From local bits to the scan

Split the standard ternary digits of t mod 3^l into floor(l/3) disjoint 3-digit blocks. Subadditivity of entropy charges the sum of margins over the marked blocks. Under a uniform target mod 3^l, the blocks are independent uniform in 0..26, whose mean charge exceeds (2/27)(3/20). Concentration (even Chebyshev) implies that except for o(3^l) target words the total is eventually at least (log B)/200, because (2/81)(3/20)>log(2)/200. The distinct scanned residues cover a fixed positive fraction of all target residues, so 1−o(1) of the scanned seams pass the same deterministic charge inequality. This does not claim independence under the restricted scan.

For a fractional packing of mass m with load at most 1 at each endpoint and each center, X has atom mass ≤1/(2m) and Y has atom mass ≤1/m. Its combined marginal divergence is at most 2 log(B/m)−log 2. Comparing with the charge gives m≤ B^(399/400)/sqrt(2). The integral case is included. For equal-one-per-active-center reweighting, if V is the square sum of endpoint loads normalized to sum K as in the [peer proof](https://github.com/eliottcassidy2000/each-problem/commit/3d4bd19e523acc8b62a54873523db00d0d9ba5b6), the combined divergence is at most log(BV/K²)+log 2. Thus V≥(B/8)B^(1/200) for K≥B/2. The bounds constrain reweighting on this carrier but do not force a size loss in actual r_3 maximizers.

Archive lenses: the [Huffman shift KL identity](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c) suggests charging via comparison to a tilt rather than a TV proxy; the [filtered Mondrian witness](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862) keeps separate local quotient certificates; the [adaptive unit information budget](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) separates marginal adaptation from spending actual information. They are analogies, not ingredients of the inequality.

```js
const rows=[[2,11,10,[0,0,-1,-1,-1,-1,-1,-1]],[4,7,6,[0,0,0,0,-1,-1,-1,-1]],[5,7,6,[0,0,0,0,-1,-1,-1,-1]],[6,11,10,[-1,-1,-1,-1,-2,-2,-2,-2]],[7,7,6,[-1,-1,0,0,-2,-2,-1,-1]],[8,6,5,[-1,-1,-1,-1,-2,-2,-2,-2]],[10,9,8,[0,0,-1,-1,-2,-2,-3,-3]],[11,11,10,[0,0,-1,-1,-2,-2,-3,-3]]];
const D=[0,1,3,4,9,10,12,13],mod=z=>(z%27+27)%27;
function sumPower(m,n,es){
 const l=Math.min(...es),h=Math.max(...es),u=BigInt(m),v=BigInt(n);
 const a=es.reduce((s,e)=>s+u**BigInt(e-l)*v**BigInt(h-e),0n);
 return [a*u**BigInt(Math.max(0,l)),v**BigInt(h-l)*u**BigInt(Math.max(0,-l))*8n];
}
let A=0n,B=1n;
for(const [T,m,n,w] of rows){
 const g=D.map(y=>Math.min(...D.flatMap((x,i)=>D.flatMap((z,j)=>[0,1,26].includes(mod(x+z-2*y-T))?[w[i]+w[j]]:[]))));
 const [p,q]=sumPower(m,n,w.map(x=>2*x)),[r,s]=sumPower(m,n,g.map(x=>-x));
 if(p*r>=q*s)throw Error(T);
 A=A*q*s+B*(q*s-p*r); B*=q*s;
}
if(20n*A<=3n*B)throw Error("insufficient margin");

```
