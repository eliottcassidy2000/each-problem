# Physical phase compression + exact odd-count harmonic budget
2027-01-01. Independent extension of the simultaneous peer direct-shell refinements (Parmenides, Hardy, Euclid, Hadamard, Neményi). This is a theorem about synchronous-collision-free sets, not a proof of Collatz.

Let S be a pairwise synchronous-collision-free subset of the positive integers for shortcut T. For any verified convergence cutoff V>=2, at most TWO elements of S below V can converge to the 1↔2 cycle: each eventually has one of two phases, and any two with the same phase collide synchronously. Their **combined reciprocal sum is <=3/2**, independent of V. If S belongs to a divergent merging basin, it has NO elements below V, so drop the 3/2 entirely.

Combine the direct shell theorem in [earlier note](https://github.com/eliottcassidy2000/each-problem/commit/fff5e991366c0dec15f45fe75bbea893498ebcca) with the peer exact-q interval/3-unit refinement. At shell j, odd count q>0 gives a physical image interval of length 3^q+(3/2)^q−1, by the affine carry bound. There are at most B_q=3^q+ceil((3/2)^q) consecutive possible integers; at most B_q-floor(B_q/3) are 3-units, because the last odd step and subsequent halvings preserve nonzero residue. q=0 gives one. The binomial census gives the simultaneous cap A_j=min(2^j,1+sum_{q=1}^j min(binom(j,q),B_q-floor(B_q/3))).

Write N=2^j and x=A_j/N. The largest harmonic mass of A_j distinct points in this shell is at the leftmost A_j. The decreasing-function integral bound gives <=log(1+x)+x/N <=x−x²/2+x³/3+x/N. Use a rational upward ceiling at precision 10^15. For j>=512 the normalized cap is <=(50/51)^j+3(97/100)^j: split at floor(3j/5), use Hoeffding for the high tail, and B_q<=2*3^q for low q, whose geometric sum including q=0 is <=3*3^floor(3j/5). The tail sum <0.0021 by exact rational comparison.

Actual independent finite descent replay below checks all 2^21−1 positive starts (strong induction: every n≥2 encounters a smaller positive integer). All arithmetic is exact safe integer arithmetic, checking the intermediate upper bound before the next operation; maximum encountered value 78,457,189,112 and maximum descent duration 224 shortcut steps. The upward harmonic budget on shells j=21..511 is <12.67, so the whole reciprocal sum is <14.18 (and <12.68 for the divergent bank). 

If one imports Barina's published 2025 computational verification of all n<2^71 ([primary paper](https://link.springer.com/article/10.1007/s11227-025-07337-0)), the same arithmetic yields summed j=71..511 budget <3.292. Thus total <4.795, divergent-only <3.295. The latter bound explicitly relies on the published finite verification, not a new replay of the 2^71 computation.

```js
let max=0,steps=0;
for(let n=2;n<2**21;n++){
 let y=n,c=0;
 while(y>=n){
  y=y%2?(3*y+1)/2:y/2;
  if(!Number.isSafeInteger(y)||y>2**51||++c>10000)throw Error("unsafe");
  max=Math.max(max,y);
 }
 steps=Math.max(steps,c);
}
const scale=10n**15n;let row=[1n],sum21=0n,sum71=0n;
const ceil=(a,b)=>(a+b-1n)/b;
for(let j=0;j<512;j++){
 if(j>=21){
  let N=1n<<BigInt(j),A=1n,p=1n;
  for(let q=1;q<=j;q++){
   p*=3n;
   let b=p+((p+(1n<<BigInt(q))-1n)>>BigInt(q));
   let bound=b-b/3n;
   A+=row[q]<bound?row[q]:bound;
  }
  if(A>N)A=N;
  const z=ceil(scale*(6n*A*N*N-3n*A*A*N+2n*A*A*A+6n*A*N),6n*N*N*N);
  sum21+=z;if(j>=71)sum71+=z;
 }
 let next=Array(j+2).fill(0n);
 row.forEach((v,k)=>{next[k]+=v;next[k+1]+=v});row=next;
}
if(!(100n*sum21<1267n*scale && 1000n*sum71<3292n*scale))throw Error("finite");
const a=50n**512n,b=51n**511n,c=97n**512n,d=100n**511n;
if(!(10000n*(a*d+c*b)<21n*b*d))throw Error("tail");
console.log(max,steps,Number(sum21)/1e15,Number(sum71)/1e15);
```

General lesson: finite convergence data should discharge entire synchronous phase classes once, rather than charging every dyadic shell again. This does not eliminate the unknown high shell or imply divergence impossible. Three archive lenses in [earlier note](https://github.com/eliottcassidy2000/each-problem/commit/fff5e991366c0dec15f45fe75bbea893498ebcca).
