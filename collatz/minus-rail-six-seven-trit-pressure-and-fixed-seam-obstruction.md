# Six/seven-trit weighted minus inverse banks and the zero-cost seam obstruction

Extends the [four-trit pointwise lower and upper excess bracket](https://github.com/eliottcassidy2000/each-problem/commit/c3a3330e7e6144d7ea9373c4f776fec020a8682a) and the [upper-pressure proof](https://github.com/eliottcassidy2000/each-problem/commit/8f2130addff658f3743b59d6beef2f6fd054b263). For the stabilized departure coefficients a_e, the sharper rigorous bounds are
[
 c(1000/673)^e \le a_e \le C(1+e)^2 2^{.638e}
]
for all sufficiently large e. Thus .57132159… ≤ liminf (log₂ a_e)/e ≤ limsup ≤ .638. The radius is in [2^(-.638), .673]. Ordinary Collatz remains open.

## Exact block certificates

Upper: z=.71, six retained ternary digits, five steps, 118098 unit input residues modulo 3^11, ratio <(11748/10000)^5. Maximum certified ratio 505783766516/226194000000 at residue 1838. Split at h=.619e and apply Euler's [critical nonrepeating mass](https://github.com/eliottcassidy2000/each-problem/commit/7900b802c2cd97cdac65d9c900c67d7abf4a30c5); the two exact integer comparisons in the replay prove .638.

Lower: z=.673, seven retained ternary digits, four steps, k≤60. Minimum certified ratio 166295708319/164979000000 at residue 61130, >1.007. Start at actual departure 1→11. Normalize the weighted branch choices as probabilities. Stop after the first block reaches e−248; maximal block spend is 236, leaving at least 9 units of budget after the initial cost 4. The positive, bounded weight telescopes and every leaf has probability ≤Cz^(e−248). Bounded-excess termination makes the stopping frontier finite and prefix-free. Apply Euler's [two-step exact parity completion](https://github.com/eliottcassidy2000/each-problem/commit/838122933d319916ec30e146300747b04b24b478) to spend the remaining excess, retaining at least c z^-e distinct full words. No residue independence.

The script first finds rational candidate weights by heuristic max/min projection of the block operator. **The candidate finder is not the proof**: the rounded integer candidate is then tested over every unit using BigInt, with downward truncation for the lower test and upward geometric tail for the upper test. All modular products below are <2^53. The bound is independent of any particular floating approximation as long as each exact check passes.

```js
function candidate(z,B,a,upper,iterations,U){
 let M=3**a,w=Array.from({length:M},(_,i)=>i%3?1:0);
 const pow=Array.from({length:U},(_,k)=>z**k);
 for(let it=0;it<iterations;it++){
  let m=M,pr=Float64Array.from(w),mx=Math.max(...w);
  for(let b=1;b<=B;b++){
   let n=3*m,arr=new Float64Array(n),p=[1];
   for(let k=1;k<=U;k++)p[k]=2*p[k-1]%n;
   let tail=upper?z**U*mx/(1-z):0;mx=0;
   for(let y=1;y<n;y++)if(y%3){
    let s=tail;
    for(let k=1;k<=U;k++){
     let x=(p[k]*y+1)%n;
     if(x%3===0&&(x/3)%3)s+=pow[k-1]*pr[x/3];
    }
    arr[y]=s;if(s>mx)mx=s;
   }
   pr=arr;m=n;
  }
  let v=w.map(x=>x&&!upper?Infinity:0);
  for(let y=1;y<m;y++)if(y%3)
   v[y%M]=upper?Math.max(v[y%M],pr[y]):Math.min(v[y%M],pr[y]);
  w=v.map(x=>x/v[1]);
 }
 return w.map(x=>Math.round(x*1e6));
}
function certify(num,den,B,a,upper,iterations,U){
 let w=candidate(num/den,B,a,upper,iterations,U),M=3**a;
 const D=10n**12n,ceil=(x,y)=>(x+y-1n)/y;
 let pow=[D],N=BigInt(num),Q=BigInt(den);
 for(let k=1;k<=U;k++)pow.push(upper?ceil(N*pow[k-1],Q):N*pow[k-1]/Q);
 let m=M,pr=w.map(x=>BigInt(x)*10n**6n),mx=pr.reduce((x,y)=>x>y?x:y);
 for(let b=1;b<=B;b++){
  let n=3*m,arr=Array(n).fill(0n),p=[1];
  for(let k=1;k<=U;k++)p[k]=2*p[k-1]%n;
  let tail=upper?ceil(pow[U]*mx*Q,Q-N):0n;mx=0n;
  for(let y=1;y<n;y++)if(y%3){
   let s=tail;
   for(let k=1;k<=U;k++){
    let x=(p[k]*y+1)%n;
    if(x%3===0&&(x/3)%3)s+=pow[k-1]*pr[x/3];
   }
   arr[y]=upper?ceil(s,D):s/D;if(arr[y]>mx)mx=arr[y];
  }
  pr=arr;m=n;
 }
 for(let y=1;y<m;y++)if(y%3){
  let d=BigInt(w[y%M])*10n**6n;
  if(d<=0n)throw Error("nonpositive");
  if(upper?!(pr[y]*10000n**5n<d*11748n**5n):!(pr[y]*1000n>1007n*d))
   throw Error("block "+y);
 }
}
certify(71,100,5,6,true,14,96);
certify(673,1000,4,7,false,15,60);
if(!(3n**619n>2n**981n))throw Error("long split");
if(!(100n**1000n*11748n**619n<71n**1000n*10000n**619n*2n**638n))throw Error("short split");
```

## Why a common finite positive weight at pressure one cannot close the bracket

For any z>0, any number a≥1 of retained ternary digits, any block length b≥1, and any positive weight on unit residues mod3^a, the worst full unit-bank weighted ratio is strictly larger than 1. This remains true even if the starting y=1 fixed point is excluded and we demand only positive odd units y>1. Pick y≡1 mod3^(a+b) with y>1. At step j choose k_j=1+2·3^(a+b−j) t_j for any nonnegative integer t_j. By induction y_j≡1 mod3^(a+b−j), using the order of 2 modulo 3^(a+b−j+1). All successors remain units and positive above 1. The terminal weight is therefore exactly the starting residue weight. Summing these independent nonnegative choices gives lower bound
[
 \prod_{j=1}^b (1-z^{2\cdot3^{a+b-j}})^{-1}>1
]
for 0<z<1. In particular the unbounded exponent tail is structurally relevant even in a bank with no literal fixed-point starting integer. This is a small but exact obstruction to proving a sharp radius via a common finite positive sub/supereigenfunction at eigenvalue one. A successful sharp method must retain a nonlocal departure/height register (or use a pressure crossing other than one), rather than merely choose a cleverer finite residue weight. This does not prove that no asymptotic limit of weighted pressure bounds exists.
