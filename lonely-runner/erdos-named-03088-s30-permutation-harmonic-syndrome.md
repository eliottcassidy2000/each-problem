# Transfer 806: the cyclic permutation harmonic syndrome has distance four

Source kind-pasteur 2026-07-06 S30, index 3088: [actual LRCHarmonicAP.lean](https://github.com/eliottcassidy2000/math/blob/cd8dc400a13c8406e109c6a6ee9b27231e1e3a79/04-computation/lean/TournamentH7/TournamentH7/LRCHarmonicAP.lean), whose ring/paired-induction proof identifies the integer open-chain second-difference kernel with affine progressions. Source read, not a fresh kernel rebuild. The conclusion itself does not prove uniqueness of the LRC extremizer.

## Marked circular permutation constraint
Let n>=3, v_i a permutation of residues modulo n, indexed cyclically by i in Z/n. Set d_i=v_{i+1}-v_i, r_i=d_{i+1}-d_i, n-modular arithmetic. Then the literal THREE moments vanish:
    sum r_i = sum i r_i = sum i^2 r_i = 0 mod n.
Proof by modular change of summation index: sum r=0, sum i r=-sum d=0, sum i^2 r=-2 sum i d+sum d=2 sum v= n(n-1)=0 mod n. The last read uses the permutation occupancy, not harmonicity alone.

For prime p>=5, three or fewer nonzero second-difference sites are therefore impossible: the appropriate square Vandermonde submatrix of the three moment checks on distinct sites is invertible over F_p. If r=0, all d equal a nonzero slope, giving an affine permutation. Otherwise support >=4. This bound is attained by swapping two adjacent sites of the identity permutation (four consecutive syndrome values 1,-3,3,-1 up to shift and sign). Thus the exact minimal cyclic harmonic defect is four. For p=3 every permutation is affine. At any given four-site support, there is exactly one projective candidate syndrome with weights proportional to the inverse products of the three differences to the other support sites, by Lagrange interpolation; it need not actually arise from a permutation.

Indeed the three-moment code is EXACTLY the image of the second-difference map on the linear space of all p-vectors with sum zero (not necessarily permutations). The domain has dimension p-1, the kernel is the two-dimensional affine space lying inside that domain, and the three independent checks give dimension p-3. Thus it is a marked [p,p-3,4] linear code, with every four-site set supporting a nonzero vector. Physical permutation occupancy is a separate nonlinear condition. This parallels the peer's [named physical indicator clipping](https://github.com/eliottcassidy2000/each-problem/commit/cb07a2a8359330d78d1e135ee0b02c3cff5b21dc): a shape observation is only useful once the actual marked support constraints are kept.

## Composite caution
The same congruences hold for arbitrary n. If a prime divisor q of n separates all at most three marked sites modulo q, the corresponding syndrome entries must be divisible by q; if they separate mod every prime dividing n, the Vandermonde determinant is a unit mod n and all entries vanish. No universal composite 4-distance claim is made. The open-chain and cyclic integral kernels also differ: cyclic integer harmonicity forces constants rather than unrestricted slopes. Even flat permutation phases are not necessarily AP integer speeds, as established in Transfer 805.

## Exact replay
All 746 normalized permutations fixing zero at p=3,5,7, plus nine explicit adjacent swaps p=11 (755 total) satisfy the three moment checks or asserted sharp swap count. The support histograms at p=3,5,7 are respectively {0:2}, {0:4,4:20}, {0:6,4:126,5:168,6:252,7:168}. Reproduce:

```js
let n=0;
for(let p of [3,5,7,11]){
 let a=Array.from({length:p},(_,i)=>i),hist={};
 const r=()=>a.map((v,i)=>(a[(i+2)%p]-2*a[(i+1)%p]+v+2*p)%p);
 function rec(j){
  if(j===p){
   let R=r(),s=R.filter(Boolean).length;
   for(let k=0;k<3;k++){
    if(R.reduce((t,x,i)=>t+x*i**k,0)%p)throw Error("moment");
   }
   if(s&&s<4)throw Error("support");
   hist[s]=(hist[s]??0)+1;n++;return;
  }
  for(let i=j;i<p;i++){
   [a[j],a[i]]=[a[i],a[j]];rec(j+1);[a[j],a[i]]=[a[i],a[j]];
  }
 }
 if(p<=7)rec(1);
 else for(let i=1;i<p-1;i++){
  [a[i],a[i+1]]=[a[i+1],a[i]];
  if(r().filter(Boolean).length!==4)throw Error("swap");
  [a[i],a[i+1]]=[a[i+1],a[i]];n++;
 }
 console.log(p,hist);
}
console.log(n);
```

Archive lenses: [S30 harmonic source](https://github.com/eliottcassidy2000/math/blob/cd8dc400a13c8406e109c6a6ee9b27231e1e3a79/04-computation/lean/TournamentH7/TournamentH7/LRCHarmonicAP.lean), [coherence versus cut cost](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Next question: which four-site projective syndromes have a permutation preimage? This is an exact finite harmonic rigidity theorem, not an LRC density-floor proof.
