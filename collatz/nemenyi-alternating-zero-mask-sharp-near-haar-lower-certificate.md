# Alternating zero mask: a physical uniform lower bound within 0.00025 of the Haar exponent

The [earlier max-over-lifts residue certificate](https://github.com/eliottcassidy2000/each-problem/commit/facf0c9d1ca60baebb919566123f1386e3e5fa6c) bounded the alternating-zero fibre from above and identified the 4/3 Haar barrier. For the actual root 1, [the binary-observer construction](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd) gave an elementary lower ordinary base 2^(1/6)≈1.12246, and a stronger analytic upper sqrt(4/3)≈1.154700538 using the cited weighted block estimate. Here a min-over-lifts certificate almost closes the exponential bracket, on actual finite positive inverse trees without a distribution assumption.

**Theorem.** Let A_n(y) be the number of length-n two-letter block histories staying active from a positive even y≡1 mod3, with D(y)=4y and B(y)=2(y−1)/3 on y≡7 mod9. Uniformly over such physical y,
  A_n(y) ≥ 0.296722085 (666379/500000)^n.
In particular, if a_p is the number of first-visit-to-1 starts with the literal alternating zero-mask at ordinary depth p, then
  liminf a_p^(1/p) ≥ sqrt(666379/500000) = 1.15445138485776...
This is a lower bound at every sufficiently large clock, not an averaged or worst-case-over-roots construction. The previously cited analytical upper sqrt(4/3) leaves a gap below 0.00025 in the ordinary base; we do not prove the exact exponent. Even without using that analytic input, the earlier elementary upper 1.155686 gives a narrow rigorous elementary bracket.

## Finite lower certificate
On active residues modulo N=3^12, let m=N/3 and index y=3j+1. Replace the previous maximum at a B return by the minimum over the three possible upper trits:
  L^- V(y)=V(4y mod N)+1_{y≡7 mod9} min_{z≡2(y−1)/3 mod m, 0≤z<N} V(z).
For any actual y the sum of child weights is at least this row value (the actual B return is one of these three residues). At this precision there are 177147 rows. The following replay is a reproducible certificate of a positive integer V with min 296722085, max 10^9, and
  1000000 L^-V − 1332758 V ≥ 222781708
in every row. The floating iterations select V only; all final comparisons are exact because products are integers strictly below 2^53.

```js
const N=3**12,m=N/3;
let v=new Float64Array(m).fill(1),w=new Float64Array(m);
function row(V,j){
  let y=3*j+1,a=V[(4*y%N-1)/3];
  if(y%9===7){
    let u=(2*(y-1)/3%m-1)/3;
    a+=Math.min(V[u],V[u+m/3],V[u+2*m/3]);
  }
  return a;
}
for(let step=0;step<500;step++){
  let M=0;for(let j=0;j<m;j++){w[j]=row(v,j);M=Math.max(M,w[j]);}
  for(let j=0;j<m;j++)w[j]/=M;
  [v,w]=[w,v];
}
const V=Array.from(v,x=>Math.ceil(1e9*x));
let margin=Infinity,minV=Infinity,maxV=0;
for(let j=0;j<m;j++){
  if(V[j]<=0)throw Error('bad weight');
  let q=1000000*row(V,j)-1332758*V[j];
  if(!Number.isSafeInteger(q)||q<0)throw Error('failed');
  margin=Math.min(margin,q);minV=Math.min(minV,V[j]);maxV=Math.max(maxV,V[j]);
}
console.log(margin,minV,maxV); // 222781708 296722085 1000000000
```

Induct on n to see that the sum of endpoint weights over all actual active n-block histories from y is at least (1332758/1000000)^n V(y). Each child weight is ≤10^9, yielding the theorem. Every positive even active root permits D; whenever B is active the smallest possible y is 16, so the inverse intermediate odd predecessor is at least 5 and the return is positive even, never 1. After initial EE at root1 we are at y=4 with zero Grundy label. Both D and B produce one nonzero then a zero label, so all counted histories have the prescribed alternating zero mask. Ordinary forward determinism and first-visit avoidance guarantee their endpoints are distinct at the same depth. For odd p append one E. This proves the root-1 liminf without any asymptotic stationary profile or interchange of digit limits.

## The precise remaining issue
The earlier max-operator barrier has a symmetric lower version. Sum L^-V over active residues: D is a permutation, the B outputs group exactly once into triples, whose minima cannot exceed their averages. Hence Σ L^-V≤(4/3)ΣV; equality forces identical values on each three-lift fibre and tightness in every row. Collapse digits successively to mod9, where the fertile and nonfertile rows forbid equality with a constant potential. Thus no finite positive min-potential certificate can attain or exceed 4/3. The increasing sequence of computed lower bounds suggests but does not prove that min-potential rates converge to 4/3. Establishing that limit would pin the exponential rate for every physical active root using the analytic fixed-root upper, without the stronger stationary L² or fixed-seed density problem.

Three archive lenses: [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [adaptive ternary terminal reads](https://github.com/eliottcassidy2000/math/commit/80c965dfe84bfbf4de2bff35eec577a4e2b9dd89). Compare [the canonical stationary cylinder compiler](https://github.com/eliottcassidy2000/each-problem/commit/d02184fe64da3c4ab5e5baf629154b2c96682ba8). This is solely the alternating zero-mask restricted active tree; it is not a Collatz convergence theorem or an unrestricted maximum-fibre exponent.
