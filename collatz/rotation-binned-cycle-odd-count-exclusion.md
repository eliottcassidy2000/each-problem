> **Withdrawn numerical claim.** The destination lookup in the replay reads shell `b-d+1` instead of shell `b`: for label a the correct address is `(b-1)*B+a`. This undercounts low owners when d>1. The reported cutoffs and phase bounds below are not certified. This file is kept as a correction record.

# The rotation-bin ledger rules out over three quarters of candidate odd counts

Combine [Hadamard's local rotation cap](https://app.slack.com/archives/C0CR5PHT4LR/p1798304980315369) with the [integer bin ledger](https://github.com/eliottcassidy2000/each-problem/commit/0c25fd39131806abd961172873a66066ecb79907). The result is a necessary condition on hypothetical cycles, not a proof of Collatz.

For a positive simple shortcut cycle of minimum at least 2^K (K>=35), use that no vertex is divisible by 3. The cycle contains an odd vertex, whose successor is 2 mod 3; halving preserves nonzero residue and the following odd maps reset it to 2. For each rare parity word, at most 2^e−floor(2^e/3) lifts in a source bin survive because their positions progress by 2^h. Also cap each bin by its number of integers 1,5 mod 6.

In the count recurrence, earlier arrivals at a fixed low owner lie among at most s consecutive odd indices, since an earliest source contributing r odds up to the crossing requires y>=i 2^e 3^r and y<=(1001/1000)(i+1)2^e3^s. More precisely, apply the same argument to *all* odd indices between that earliest charged source and the crossing: not just the charged ones. The count is at most s. Modulo 1, their base-2 logarithms are an initial phase plus j(theta) plus the accumulated positive error, theta=log_2(3)−1, since halving changes the log by an integer. The errors have total spread <=s/(3*2^K*ln(2)). A block with fewer than s odd indices is contained in an initial subsample of a block of s rotation phases. Upper bound the number of these phases in the source bin by the maximal arc occupancy of j*(584962500721 / 10^12), j=0,...,s−1, with width ceil(1443000000000/i)/10^12+10^(-8). Indeed log_2(1+1/i)<1.443/i, and the combined phase error is below 10^(-8) using s<=567, K>=35 and |theta−.584962500721|<2*10^(-13). That last bound follows by the atanh log series for 2 and 3, using 60 terms and geometric remainder bounded by 2r^(121)/(121(1−r²)) for r=(x−1)/(x+1). All arc tests in the replay use exact integers less than 2^53. Retain distinct prefix bounds for the destinations; choices are restricted to strictly earlier shells.

The replay gives finite reciprocal bound <2.039453 at K=35 with 128 bins, and <.515276 at K=71 with the same bank. The unmodified infinite-tail estimate in the linked integer bin ledger adds <.00030+10^(-15) S. Hence t=ceil(a log_2 3) already for min>=2^35. At K=71 the stronger inequality 0<t−a log_2 3<.248 holds. By [Barina's published 2^71 verification](https://link.springer.com/article/10.1007/s11227-025-07337-0), every nontrivial cycle falls in this latter regime. In particular the fractional part of a log_2 3 must be >.752. Irrationality and equidistribution imply this admits an asymptotic fraction at most .248 of positive integer odd counts. It leaves infinitely many candidates and does not control divergent orbits.

```js
let M=896;
function run(K,d){
const B=2**d,F=Array((M+1)*B).fill(0n),R=[],p=[1n];
for(let s=1;s<=M;s++)p.push(3n*p.at(-1));
let row=[1n];
for(let h=1;h<=M;h++){
 const r=Array(h+1).fill(0n);
 for(let j=h-1;j>=0;j--)r[j]=r[j+1]+row[j];
 R[h]=r;row=Array.from({length:h+1},(_,j)=>(row[j]??0n)+(row[j-1]??0n));
}
const J={};for(let i=B;i<2*B;i++){
 J[i]=p.map(z=>{let y=1001n*BigInt(i+1)*z/1000n;
 let b=y.toString(2).length-1;return b<d?Number(y):((b-d)*B+Number(y>>BigInt(b-d)));}).map(j=>j);
}
const A={}; for(let i=B;i<2*B;i++)A[i]=[];for(let n=1;n<=M;n++){const pts=Array.from({length:n},(_,j)=>(584962500721*j)%1e12).sort((x,y)=>x-y);for(let i=B;i<2*B;i++){const w=Math.ceil(1443000000000/i)+10000;let m=0,j=0;for(let l=0;l<n;l++){while(j<l+n&&(pts[j%n]+(j>=n?1e12:0)-pts[l])<=w)j++;m=Math.max(m,j-l)}A[i][n]=BigInt(m)}} let Y=0n;
for(let k=K;k<=M;k++)for(let i=B;i<2*B;i++){
 const u=k*B+i-B;const l=BigInt(i)<<BigInt(k-d),r=BigInt(i+1)<<BigInt(k-d);const f=x=>(x+5n)/6n+(x+1n)/6n;let z=f(r-1n)-f(l-1n);
 for(let e=0;e<=8;e++){const h=k-d-e;
 for(let s=Math.floor(53*h/100);s<=Math.floor(633*h/1000);s++){
 const j=J[i][s]+e*B;if(j>=k*B)break;
 const v=(R[h][s]*BigInt(2**e-Math.floor(2**e/3)))+A[i][s]*F[j];if(v<z)z=v;
 }}
 F[u]=F[u-1]+z;
 const n=z<<100n, b=BigInt(i)<<BigInt(k-d);Y+=(n+b-1n)/b;
}
return Y;
}
if(run(35,7)!==2585312626089025684469642806025n)throw Error("K=35");
if(run(71,7)!==653189744719544042713697005617n)throw Error("K=71");
```
