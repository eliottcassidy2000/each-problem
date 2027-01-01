# S56c: periodic replacement for trace alternation

Source [archive receipt](https://github.com/eliottcassidy2000/math/commit/7409de8dc4b66858827f709b2e33d06acdef81d0) labels trace alternation THM-136 and OPEN-Q-025, leaving all odd lengths open. Its displayed (-1)^((k−3)/2) contradicts its verbal convention (Paley wins k≡1 mod4). Even the verbal version is false at long lengths. We prove the actual eventual sign, uniformly in the prime. No statement about simple cycles or Hamilton path maximization follows from this walk comparison.

Let p≥7 be prime, p≡3 mod4, m=(p−1)/2, A_P adjacency of the Paley circulant and A_I of the interval with steps 1,...,m. Write D_k=tr(A_P^k)−tr(A_I^k). Let L be the least nonnegative integer with (3/2)^L≥p². For every odd k≥L,
sgn D_k = −sgn cos(kπ(p+1)/(2p))
= (−1)^((k−1)/2) sgn sin(kπ/(2p)).
In particular the first violation of the verbal alternation in the range k≥L is k=2p+1; thereafter the sign alternates in blocks of length 2p (not a single mod-4 law). Exactly half of odd k in the eventual 4p-period disagree with the original verbal prediction. p=3 is excluded because the two tournaments coincide.

Proof: both row-sum eigenvalues m cancel. The nonconstant Paley eigenvalues all have magnitude r_P=√(p+1)/2 by the quadratic Gauss sum. For interval eigenvalues at odd j∈{1,3,...,p−2}, the geometric sum has absolute value R_j=1/[2 sin(π j/(2p))]; remaining even j are their conjugates. Strict decrease gives simple dominant conjugate pair μ_1, μ̄_1 with magnitude R=R_1 and phase φ=π(p+1)/(2p). The rest have magnitude ≤R_3. Put x=π/(2p). The exact bound
|D_k + 2R^k cos(kφ)| ≤ (p−1) r_P^k + (p−3) R_3^k
holds by the triangle inequality. Since p≥7, r_P/R =√(p+1) sin x ≤ π√(p+1)/(2p)<2/3 (use π<22/7 and monotonicity in p), and R_3/R=sin x/sin 3x=1/(3−4sin²x)<1/2. The phase is 2π·((p+1)/4)/p; therefore |cos(kφ)|≥sin(π/(2p))≥1/p. After dividing by R^k, the error is bounded by (p−1)(2/3)^k+(p−3)2^(-k)≤(2p−4)/p²<2/p≤2|cos(kφ)| for k≥L. The main sign follows. For odd k the displayed sine identity is exact. Since L<2p+1 for p≥7 (e.g. (3/2)^p>p for p≥7 by induction), k=2p+1 lies in the certified range and changes the sine sign. The alternating density claim follows from the opposite sine signs in consecutive 2p-length blocks.

Exact counterexample p=7, k=15: traces 14,348,082 and 14,265,272, respectively, D=82,810>0 although k≡3 mod4. The finite archive checked only a short bank; this new sign rule is asymptotic in length with explicit logarithmic cutoff, not a heuristic dominant approximation. All tested primes 7..83 first disagree at 2p+1; a uniform proof of alternation at the early odd k<L has not been supplied.

## Literal integer replay

The traces equal p times the coefficient at residue zero of the k-fold cyclic convolution of each step indicator. The phase test uses only the integer residue j=k(p+1)/4 mod p, testing 4 min(j,p−j)<p. No floating-point trigonometric test is needed.

```js
function replay(p,K){
let qr=[...new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p))],ci=Array.from({length:(p-1)/2},(_,i)=>i+1);
let a=Array(p).fill(0n),b=a.slice();a[0]=b[0]=1n;let first=null,checks=0,L=0,u=1n,v=1n;while(u<BigInt(p*p)*v){u*=3n;v*=2n;L++}
for(let k=1;k<=K;k++){
 let x=Array(p).fill(0n),y=x.slice();for(let i=0;i<p;i++){for(let s of qr)x[(i+s)%p]+=a[i];for(let s of ci)y[(i+s)%p]+=b[i]}a=x;b=y;
 if(k>=5&&k%2){let d=BigInt(p)*(a[0]-b[0]),sgn=d>0n?1:d<0n?-1:0;if(first===null&&sgn!==(k%4===1?1:-1))first=[k,String(d),String(BigInt(p)*a[0]),String(BigInt(p)*b[0])];if(k>=L){let j=(k*((p+1)/4))%p;if(4*Math.min(j,p-j)===p)throw Error('zero');if(sgn!==(4*Math.min(j,p-j)<p?-1:1))throw Error('dominance');checks++}}
}
return {p,L,first,checks}
}
for(let p of [7,11,19,23,31,43,47,59,67,71,79,83])console.log(replay(p,4*p+41));
```

(p, L, first disagreement with verbal convention, verified dominance comparisons):
[[7,10,15,30],[11,12,23,37],[19,15,39,52],[23,16,47,59],[31,17,63,75],[43,19,87,98],[47,19,95,106],[59,21,119,129],[67,21,135,145],[71,22,143,152],[79,22,159,168],[83,22,167,176]]

The use of full closed walks is essential: signed theta corrections and squarefree cycle counts are distinct observers. Compare the previous [prime spectral-degree census](https://github.com/eliottcassidy2000/each-problem/commit/6d585018b2ed3b47d5866e7e724e19ec2a30554a).
