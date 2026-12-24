# Exact complementary Haar defect at the pinned domino gate
Source [record 6093](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/domino_exact_pinned_uniformity_prime_power_20261210/README.md). Work with p states, p odd prime, increments ε_j∈F_p* and pin difference r=Σ ε_j. A deck voltage is V=Σ c_j ε_j in G=F_p^d, N=p^d. Affine state markings are equivalent up to a pin-dependent translation. The source classifies all exact affine Haar words for r≠0 (coefficient multiset constant, length k=lN) and r=0 (constant plus one atom, length k=lN+1).

**Exact complementary law.** Write m=lN/p and β=(p−1)^m. Let C_r be the exact number of legal pinned words at length k. At k=lN:
- Every unequal pin has C_r/N occurrences of each voltage.
- Equal pins have (C_0+(N−1)β)/N occurrences at zero and (C_0−β)/N at each other address.
At k=lN+1 with an extra coefficient c*, equal pins are uniform, and for every unequal pin r the count is (C_r+(N−1)β)/N at voltage r c*, and (C_r−β)/N elsewhere.

Proof. Use a primitive p-root ζ and λ∈G* nonzero. The Fourier numerator of the conditional voltage law (raw counts, not normalized) is
1/p Σ_(t∈F_p) ζ^(−tr) ∏_j Σ_(ε∈F_p*) ζ^((t+λ(c_j))ε).
Each factor equals p−1 for zero combined frequency and −1 otherwise. At k=lN every λ-level occurs m times, so product is (−1)^(k−m)(p−1)^m=β, independent of t. The Fourier sum hence is β for r=0, zero otherwise.

At k=lN+1, the extra coefficient multiplies that product by p−1 at t=−λ(c*) and −1 elsewhere. Its Fourier sum is β ζ^(r λ(c*)) for r≠0 and zero for r=0. The Fourier transform of the count vector is therefore constant at all nonzero characters, or exactly the corresponding translated point-mass transform. Including the trivial coefficient C_r and inverting gives the explicit table. By the source's classification this complementary bias is forced by *every* exact affine assignment at either of the two gates, not just a chosen construction.

Consequences:
1. Bad pin type has exact conditional total variation distance from uniform (N−1)β/(N C_r), exponentially small but not zero. Thus exact Haar on one pin type does not force a broad uncontrolled error on the other: it is one named excessive address and a flat deficit.
2. Under unconditional uniform independent increments, compare the joint law of (r,V) with its actual r-marginal times uniform G. At length lN the TV distance is (N−1)β/[N(p−1)^(lN)]. At length lN+1 there are p−1 bad pin rows rather than one, each having the identical raw excess. The increase in denominator by p−1 cancels that number exactly. Adding a single coefficient redistributes the entire joint defect but does not reduce its aggregate TV.
3. Under any surjective linear map G→F_p^a, 1≤a≤d, the pushforward has the identical β point excess formula with target size p^a, proving exact compatible lower-rank readouts. The pin-dependent center is projected too, not randomized.

This is an exact joint register, with no assertion that general cyclic Z/p^d state marks or physical tournament switches have the same classification.

## Exact finite replay
```js
let checks=0;
for(let [p,d,l] of [[3,1,1],[3,1,2],[3,2,1],[3,2,2],[5,1,1],[5,1,2],[7,1,1]]){
 let N=p**d;
 function add(a,b,mul=1){
  let z=0,k=1;
  for(let i=0;i<d;i++){
   z+=((a%p+mul*(b%p))%p)*k;
   a=Math.floor(a/p);b=Math.floor(b/p);k*=p;
  }
  return z;
 }
 for(let extra of [0,1]){
  let cs=Array.from({length:l*N},(_,i)=>i%N);
  if(extra)cs.push(N-1);
  let A=Array.from({length:p},()=>Array(N).fill(0n));A[0][0]=1n;
  for(let c of cs){
   let B=Array.from({length:p},()=>Array(N).fill(0n));
   for(let r=0;r<p;r++)for(let v=0;v<N;v++)for(let e=1;e<p;e++)
    B[(r+e)%p][add(v,c,e)]+=A[r][v];
   A=B;
  }
  let beta=BigInt(p-1)**BigInt(l*N/p);
  for(let r=0;r<p;r++){
   let C=A[r].reduce((a,b)=>a+b,0n),spike=(extra?r!==0:r===0);
   let center=extra?add(0,N-1,r):0;
   for(let v=0;v<N;v++){
    let t=(C+(spike?(v===center?BigInt(N-1):-1n)*beta:0n))/BigInt(N);
    if(A[r][v]!==t)throw Error("profile");checks++;
   }
  }
 }
}
console.log(checks); // 342
```

The extra atom is a physical point spike rather than an arbitrary frequency defect. This is the same structural distinction as the zero-mode clock and the recent all-marginal alignment reconstruction: we can recover a concentrated error from a complete character bank, while an exact uniform projection alone would discard it. No general Erdős #151 or Chan–Pak proof follows.
