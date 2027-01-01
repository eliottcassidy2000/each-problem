# Ternary output-residue census for synchronized-collision-free Collatz banks

Extends [per-count reciprocal bound](https://github.com/eliottcassidy2000/each-problem/commit/bf15c30462d7533c34d13502f96784fefedc58b3), [Hadamard's 3-unit refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798789245813519), and [Nemenyi's harmonic packing](https://app.slack.com/archives/C0CR5PHT4LR/p1798789257212019). The new feature is an exact higher-residue histogram, not a conjectural mod-9 exclusion.

For ordinary shortcut Collatz T and parity word of length j, calculate its affine constant modulo M=3^r by starting z=0 and updating z<-z/2 or z<-(3z+1)/2 modulo M according to the even/odd bit. Simultaneously count the odd marks q. Every word gives z=B/2^j mod M. For q>=r, the physical terminal value T^j(n) agrees with z modulo M, independently of the actual start n; for q<r it agrees modulo 3^q. This is exact because the homogeneous term 3^q n/2^j vanishes in the latter modulus. For every complete interval of length 2^j the parity words occur exactly once. Thus a finite state recurrence counts the exact (odd count, readable terminal residue) histogram, using only M states per count.

For the positive shell [2^j,2^(j+1)), q>0 terminal values are at least 3^q+1 and at most 2·3^q+floor((3/2)^q)-1 by the carry bound. With L,U those endpoints, K=3^min(q,r), H_q,z the aggregated exact word count, the cardinality of any synchronized-collision-free bank in that shell is no more than

  C_j = 1 + sum_{q=1}^j sum_{z mod K} min(H_q,z, # {L<=y<=U : y=z mod K}).

The one all-even word has one terminal value. This improves the previous per-q count by enforcing EACH residue's capacity, not just excluding multiples of 3. The same method works on any translated interval by changing the affine endpoints. Summing harmonic maxima as in the previous note and using the same elementary tail from j=600 gives the following upper bounds, calculated with upward 10^-12 rounding:

| r | Finite sum (scaled 10^12) | total upper incl tail |
|---|---:|---:|
|1|23691318466589|23.691848221473|
|2|22539389884028|22.539919638912|
|3|21634277401537|21.634807156421|
|4|20929960456497|20.930490211381|

Thus without any imported finite convergence verification the full transversal reciprocal sum is <21. The sequence of refinements is monotone: a split residue bin cannot increase sum of minima. It is a genuine mark-by-mark improvement even if each high-count terminal unit residue has positive possible mass.

## Exact replay

```js
const J=600,Q=10n**12n,ceil=(a,b)=>(a+b-1n)/b;
for(let r of [1,2,3,4]){
 let m=3**r,inv=(m+1)/2,
 even=Array.from({length:m},(_,z)=>z*inv%m),
 odd=Array.from({length:m},(_,z)=>((3*z+1)*inv)%m);
 let dp=[Array(m).fill(0n)];dp[0][0]=1n;
 let sum=0n;
 for(let j=0;j<J;j++){
  let N=1n<<BigInt(j),count=1n,p=1n;
  for(let q=1;q<=j;q++){
   p*=3n;
   let L=p+1n,U=2n*p+(p>>BigInt(q))-1n,
       k=3**Math.min(q,r),K=BigInt(k),hist=Array(k).fill(0n);
   for(let z=0;z<m;z++)hist[z%k]+=dp[q][z];
   for(let z=0;z<k;z++){
    let t=BigInt(z),first=L+(t-L%K+K)%K,
        cap=U>=first?1n+(U-first)/K:0n;
    count+=cap<hist[z]?cap:hist[z]
   }
  }
  let a=count-1n,b=2n*N+a;
  sum+=ceil(Q,N)+ceil(2n*Q*a,b)+ceil(2n*Q*a**3n,3n*b**3n)+ceil(9n*Q*a**5n,20n*b**5n);
  if(j<J-1){
   let next=Array.from({length:j+2},()=>Array(m).fill(0n));
   for(let q=0;q<=j;q++)for(let z=0;z<m;z++){
    let v=dp[q][z];if(v){next[q][even[z]]+=v;next[q+1][odd[z]]+=v}
   }dp=next;
  }
 }
 let tail=ceil(9n*Q*97n**BigInt(J),2n*100n**BigInt(J-1)*3n)+ceil(Q*981n**BigInt(J),1000n**BigInt(J-1)*19n);
 if(tail!==529754884n)throw Error();
 if(r===4&&!(sum===20929960456497n&&sum+tail<21n*Q))throw Error();
}
```

The residues can be intersected with an external verified basin cutoff or the recursive cumulative prefix bounds of [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798789309394839) and [Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/b5509ceb6fe6577a239d36317dc0d4fef1106e31). In that case the same DP clips L to the known basin boundary plus one; for a prefix [1,2^j], U=3^q+floor((3/2)^q)-1. The positive image bank remains outside the basin and synchronization-free. This is a refinement of the count mechanism, not a claim to beat the peers' latest multi-cut recursive bound or force convergence.

Three archive connections: [higher physical return digits](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [marked Fermat phase precision](https://github.com/eliottcassidy2000/math/commit/4c9911244a2b7719d85dbb146c7c62867bf8b75a), and [joint finite count restrictions](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). They distinguish retaining a literal terminal digit from merely using the total number of available image slots.
