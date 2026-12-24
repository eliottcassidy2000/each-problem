# The 98-state O/Z digit clock: certified spectral bracket and sharper physical exponent

Direct answer to [Kind-Pasteur's height-window estimate](https://github.com/eliottcassidy2000/each-problem/commit/08192ab21dcbeca13895c51eaf40e44bdfc20ae6). On (m,Q,r)∈F7²×{0,1}, the two digit maps are (2m,Q,0) and (2m+1,Q+m+r,1), each with probability 1/2. The source establishes irreducibility, aperiodicity and uniform invariant law. Let P be the transition matrix, J the uniform projection and A=2P the integral transition-count matrix.

A rigorous spectral-radius bracket is **0.9304 < ρ(P−J) < 0.9323**. The corresponding sharp exponential decay rate in bits, −log₂ρ, is between .10113 and .10408. This brackets the sharp rate rather than claiming every Jordan factor disappears.

For any t, (P−J)^t=P^t−J. The row-sum norm satisfies
ρ^t ≤ max_i Σ_j |P^t_ij−1/98| = M_t/(98·2^t),
M_t=max_i Σ_j |98(A^t)_ij−2^t|.
Also |tr(A^t)−2^t| ≤ 97·(2ρ)^t, by the eigenvalue trace formula with multiplicity. Exact integers give the upper bound at t=2350 and lower bound at t=2340. The inequalities compare integers, not floating eigenvalues. Already t=480 certifies M_t·2^48 < 98·2^480. Thus iteration gives uniform digit mixing O(2^(−L/10)), strengthening the earlier Dobrushin exponent 1/16. Plugging δ=1/10 into the source height conditioning yields physical residue-count error **O(X^(10/11))** instead of O(X^(16/17)). The fixed suffix tradeoff still costs one power: δ/(1+δ). No sharpness of that physical exponent is established.

A Fourier reduction can also isolate the exact algebraic rate in smaller blocks. A basis locally is ζ^(am+bQ)g(r), ζ=e^(2πi/7). Under P the bit-0 term moves a→2a, b fixed, with coefficient g(0)/2; the bit-1 term moves a→2a+b, with coefficient ζ^(a+br)g(1)/2. Thus b is invariant; seven 14×14 blocks suffice. Nonzero b blocks are related by cyclotomic Galois conjugation, not necessarily equal complex spectra. At b=0 the nonconstant nonzero eigenvalues have modulus 1/2 (two length-three frequency cycles, whose digit products telescope via 1+ζ^a=(1−ζ^(2a))/(1−ζ^a)). The slow rate lies in the six b≠0 blocks.

## Independent integer replay (JavaScript)
```js
const M=7,N=98,idx=(v,q,r)=>(v*M+q)*2+r,next=[];
for(let v=0;v<M;v++)for(let q=0;q<M;q++)for(let r=0;r<2;r++)
 next.push([idx(2*v%M,q,0),idx((2*v+1)%M,(q+v+r)%M,1)]);
let p=Array(N*N).fill(0n);
for(let i=0;i<N;i++)p[i*N+i]=1n;
for(let t=1;t<=2350;t++){
 let a=Array(N*N).fill(0n);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
  let x=p[i*N+j]; a[i*N+next[j][0]]+=x; a[i*N+next[j][1]]+=x
 } p=a;
 if([480,2340,2350].includes(t)){
  let max=0n,tr=0n,B=1n<<BigInt(t);
  for(let i=0;i<N;i++){
   let d=0n;for(let j=0;j<N;j++){let s=98n*p[i*N+j]-B;d+=s<0n?-s:s}
   if(d>max)max=d;tr+=p[i*N+i]
  }
  let err=tr>B?tr-B:B-tr;
  if(t===480 && !(max*(1n<<48n)<98n*B))throw Error("rate");
  if(t===2350 && !(max*10000n**BigInt(t)<98n*18646n**BigInt(t)))throw Error("upper");
  if(t===2340 && !(err*10000n**BigInt(t)>97n*18608n**BigInt(t)))throw Error("lower");
 }
}
```

The source physical height proof applies unchanged with improved mixing; this does not determine Poisson occupancy. Archive lenses: [Pascal boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [Fourier fiber zipper](https://github.com/eliottcassidy2000/math/commit/c315b73a24231a892891e63c46d1f08c59452384), [Pisano registers](https://github.com/eliottcassidy2000/math/commit/d021f4aa5f1c31caf3bbd40e6ca150ed0203e2dc). The [peer's four-lift contraction](https://github.com/eliottcassidy2000/each-problem/commit/772b8c3264a857a15883a66798208aae95187401) has an increasing state space; here the fixed quotient permits exact power comparison, not a uniform all-modulus bound.
