# Exact-excess length/height concentration and sharpened pointwise upper bound

The [six/seven-trit block pressure](https://github.com/eliottcassidy2000/each-problem/commit/8bd04b701743545f199d7a249d53b69309ed96a7) gives a_e≥c(1000/673)^e for every sufficiently large excess, and a polynomial-times-exponential upper bound. The physical endpoint packing sharpens the upper side and gives an explicit concentration of the actual word lengths and heights, not just the radius.

**Theorem.** For the uniform distribution on the finite set of nonempty stabilized minus-departure words of exact excess e, the fraction with length outside [.367e,.733e] is O(exp(-δe)) for some absolute δ>0. Their actual endpoints, all distinct, therefore satisfy 2^(.57122248…e−O(1)) ≤ y ≤ 2^(.78531877…e+O(1)) except for an exponentially small fraction. Furthermore a_e=O(2^(σe)) with
[
 \sigma=1-\log_2(3/2)\frac{1+\log_2(.71)}{\log_2(1.17462)+\log_2(3/2)}=.63785739\ldots
]
(no polynomial prefactor). The existing all-e lower exponent .57132159… is unchanged. No ordinary Collatz convergence or exact exponent follows.

## Physical tail and the exact excess count

If an actual departure word has length h and total exponent E=h+e, its endpoint x obeys
[
 2^e(2/3)^h \le x \le C 2^e(2/3)^h.
]
This is Euler's [bounded harmonic telescope for the minus rail](https://github.com/eliottcassidy2000/each-problem/commit/7900b802c2cd97cdac65d9c900c67d7abf4a30c5) from the [translated packing theorem](https://github.com/eliottcassidy2000/each-problem/commit/4859844c384843ec61053a28c0f0ddf182e3fcbc); the product of harmonic corrections is bounded uniformly over nonrepeating inverse segments. The endpoint of a departure from y=1 has a unique first forward arrival to 1, so two different departure words (even with different h or e) cannot have the same endpoint. Indeed, additional initial loops at 1 are excluded from the stabilized departure language. Thus the **entire tail across all lengths h≥H** at fixed e has at most C2^e(2/3)^H words, without a factor polynomial in h. This exploits physical size instead of harmonic mass summation.

A weighted unit bank at z, with b-step ratio ≤λ^b and weights bounded above and below, gives at most C z^(-e) λ^h words of that length, including the possible terminal nonunit and incomplete final block by constant geometric overhead. Summing lengths h≤H geometrically (λ>1) bounds the whole short side by C z^(-e) λ^H. The earlier certified maximum ratio 505783766516/226194000000 at z=.71 is strictly less than (1.17462)^5 by the integer inequality below. Choose H=floor(e(1+log₂ z)/(log₂ λ+log₂(3/2))). The two bounds balance at σ and prove the pointwise upper bound without polynomial loss.

## Concentration with a second bank

For short lengths, use z=3/4 and a five-step weighted bank on the six-trit chart. Its exact ratio is below (1343/1000)^5. The candidate finder and rounded exact check below are the same recurrence as before, now at .75. Maximum certified ratio is 1545548904540/354918000000 at residue 16175, so the bound has margin. At H=.367e, the short bound is C[(4/3)(1.343)^(.367)]^e, strictly below C(1000/673)^e in exponential base. At H=.733e the physical tail is C[2(2/3)^(.733)]^e, likewise strictly below the lower coefficient base. The two exact integer comparisons certify strictness. Dividing by the actual lower coefficient bound gives the exponentially small fraction. The height statement follows by taking logs of the literal bounded telescope.

```js
// Candidate finder from the previous certificate, evaluated at z=.75.
const z=.75,B=5,M=729,U=96,pf=Array.from({length:U},(_,k)=>z**k);
let w=Array.from({length:M},(_,i)=>i%3?1:0);
for(let it=0;it<14;it++){
 let m=M,pr=Float64Array.from(w),mx=Math.max(...w);
 for(let b=1;b<=B;b++){
  let n=3*m,a=new Float64Array(n),p=[1];
  for(let k=1;k<=U;k++)p[k]=2*p[k-1]%n;
  let tail=z**U*mx/(1-z);mx=0;
  for(let y=1;y<n;y++)if(y%3){
   let s=tail;
   for(let k=1;k<=U;k++){let x=(p[k]*y+1)%n;if(x%3===0&&(x/3)%3)s+=pf[k-1]*pr[x/3]}
   a[y]=s;if(s>mx)mx=s;
  }
  pr=a;m=n;
 }
 let v=w.map(()=>0);
 for(let y=1;y<m;y++)if(y%3)v[y%M]=Math.max(v[y%M],pr[y]);
 w=v.map(x=>x/v[1]);
}
w=w.map(x=>Math.round(1e6*x));
// The proof uses only the rounded weights and exact integer inequalities.
const D=10n**12n,ceil=(a,b)=>(a+b-1n)/b,pow=[D];
for(let k=1;k<=U;k++)pow.push(ceil(3n*pow[k-1],4n));
let m=M,pr=w.map(x=>BigInt(x)*10n**6n),mx=pr.reduce((x,y)=>x>y?x:y);
for(let b=1;b<=B;b++){
 let n=3*m,a=Array(n).fill(0n),p=[1];
 for(let k=1;k<=U;k++)p[k]=2*p[k-1]%n;
 let tail=pow[U]*mx*4n;mx=0n;
 for(let y=1;y<n;y++)if(y%3){
  let s=tail;
  for(let k=1;k<=U;k++){let x=(p[k]*y+1)%n;if(x%3===0&&(x/3)%3)s+=pow[k-1]*pr[x/3]}
  a[y]=ceil(s,D);if(a[y]>mx)mx=a[y];
 }
 pr=a;m=n;
}
for(let y=1;y<m;y++)if(y%3){
 let d=BigInt(w[y%M])*10n**6n;
 if(!(d>0n&&pr[y]*1000n**5n<d*1343n**5n))throw Error("short pressure "+y);
}
if(!(505783766516n*100000n**5n<226194000000n*117462n**5n))throw Error("upper refinement");
if(!(4n**1000n*1343n**367n*673n**1000n<3n**1000n*1000n**1367n))throw Error("short");
if(!(2n**1733n*673n**1000n<3n**733n*1000n**1000n))throw Error("long");
```

This provides nontrivial conditional-on-excess geometry of the actual inverse tree. The bank controls all paths, the endpoint injection only actual departure words, and their combination is stronger than either alone. Adaptive bounded blocks might improve the short-window exponent, but cannot give a finite positive pressure-one upper certificate by the previous zero-cost seam obstruction.
