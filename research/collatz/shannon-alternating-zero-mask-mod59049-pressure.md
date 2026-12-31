# Alternating zero-mask fiber: robust ternary refinement

Source: [Plasma's Grundy section](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2403-L2492), actual lines read. The full Grundy word is not the coarse zero/nonzero mask. Here we bound only the alternating mask from first-hit 1, as in Lagrange's [ambiguity construction](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd).

## Theorem
The number of starts with the alternating zero mask at ordinary depth p is O((167/125)^(p/2)), or ordinary-step exponential base at most 1.155854663. This improves the mod-nine bound sqrt(root of x^3=x^2+1)≈1.21061. Neither bound concerns all zero masks or Collatz convergence.

## Proof
Read from terminal zero backwards. From a zero-labelled even y, the next nonzero label and then zero must be obtained as EE or OE, respectively y→4y or y→2(y−1)/3 (when positive, integral and legal without returning to 1). An O cannot produce two consecutive O's, and an E after nonzero necessarily produces zero. Hence this bank is an upper bound, independent of the distinction between labels 1 and 2. The initial two inverse steps from 1 must be EE; a single unpaired inverse step has at most two choices. For active y≡1 mod3, EE preserves activity. OE is active exactly when y≡7 mod9. A sterile child (not 1 mod3) only doubles by EE forever in this block model; no future active exit.

Use M=3^10, index i=(y−1)/3 modulo N=M/3. The EE child index e=(4y mod M−1)/3. For active OE, the actual target belongs to exactly one of three lifts j=(2(y−1)/3−1)/3 + kM/9 mod N, k=0,1,2. Define the monotone, homogeneous upper operator
(Fv)_i=v_e + 1_{y≡7 mod9} max_k v_{j_k}.
For each actual integer y the sum of active child weights is at most (Fv)_i. A positive vector with Fv≤λv therefore bounds the total active descendant weights at every depth by λ^d v_i, a uniform pointwise bound, not a Haar expectation. The sterile descendants contribute at most one new exit per active parent per block, followed by a unique continuation, so summing their counts gives O(λ^d). The initial/final incomplete blocks change only a constant.

The following finite integer certificate gives λ=1336/1000=167/125. All 19,683 rows have 1336v_i−1000(Fv)_i≥109864, min v=281199, max v=1000000, maximal row ratio≈1.335612604. The iteration is just a way to construct the vector; the last exact inequalities are the entire certificate. No assumed convergence of iteration, independence, or random reset.

```js
const M=3**10,N=M/3,Q=1000000;
let V=new Int32Array(N).fill(Q),W=new Int32Array(N);
function step(V,i){
  const y=1+3*i;
  let z=V[(4*y%M-1)/3];
  if(y%9===7){
    const o=(2*(y-1)/3-1)/3,d=M/9;
    z+=Math.max(V[o],V[(o+d)%N],V[(o+2*d)%N]);
  }
  return z;
}
for(let t=0;t<500;t++){
  let mx=0;
  for(let i=0;i<N;i++){W[i]=step(V,i);mx=Math.max(mx,W[i])}
  for(let i=0;i<N;i++)W[i]=Math.floor(Q*W[i]/mx);
  [V,W]=[W,V]
}
let min=Infinity,mn=Infinity,mx=0;
for(let i=0;i<N;i++){
  const z=step(V,i);
  if(V[i]<=0||1336*V[i]<1000*z)throw Error('invalid');
  min=Math.min(min,1336*V[i]-1000*z);
  mn=Math.min(mn,V[i]);mx=Math.max(mx,V[i])
}
console.log({N,min,mn,mx});
```

All arithmetic here is exactly representable in JS integers before divisions. The normalization quotients have numerator at most 2·10^12 and denominator at most 2·10^6; floor may alternatively be computed with BigInt. The final comparisons are exact integer comparisons. The three-lift maximum explicitly covers arbitrary higher ternary digits. The peer's lower bound 2^(1/6) remains below this; the exact exponent and a universal bound for general masks remain separate.
