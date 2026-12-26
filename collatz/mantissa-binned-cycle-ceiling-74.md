> **Withdrawn numerical claim.** The destination lookup in the replay reads shell `b-d+1` instead of shell `b`: for label a the correct address is `(b-1)*B+a`. This undercounts low owners when d>1. The reported cutoffs and phase bounds below are not certified. This file is kept as a correction record.

# A 32-bin cycle ceiling at 2^74

Extends [Hadamard's shell-dependent ledger](https://app.slack.com/archives/C0CR5PHT4LR/p1798304485783309). If the minimum of a positive shortcut Collatz cycle is at least 2^74, its length t with a odd sites satisfies t=ceil(a log_2 3). This does not exclude such cycles.

Take a simple cycle (a repeated traversal is not intended), write S for its sum of odd reciprocals, and split each shell k into B=32 bins [i 2^(k-d),(i+1)2^(k-d)) for d=5, B<=i<2B. Fix e in [0,8], test h=k-d-e steps, and choose an integer cutoff s. The low threshold is T=(1001/1000)(i+1)2^e3^s. Use only choices where T<2^k. A path with <=s odd sources and no visit at or below T would end below T: the upper bound is (i+1)2^e3^s exp(s/(3T)), and exp(s/(3T))<1001/1000 for all tested s (s>=32, T>=33*3^s). The odd-start rare bank has exact cardinality 2^e R(h,s) on the bin, since parity words correspond bijectively to residues mod 2^h and the bin is a union of whole blocks of that size.

Each nonrare source charges its first low site y, then the odd endpoint z of that incoming even run. For a fixed threshold and fixed z the first low site is unique: the cycle's maximal consecutive halving run into z crosses the threshold only once. If r starts in this source bin charge to z, take the earliest on the length-h backward segment from y. It has at least r odd sources before reaching y, so y >= i 2^e 3^r, and 3^(r-s) <= (1001/1000)(i+1)/i < 3. Thus r<=s. Since z<=T, use the prefix of all earlier bins through the bin containing floor(T), inclusive. All these upper bounds are monotone; taking their pointwise minimum, with the trivial number of odd sites, proves the recurrence inductively. The new feature is to impose **both** a source-specific parity test and a finer prefix of destinations, instead of assigning every charge to the same shell endpoint.

The integer replay below bounds the reciprocal sum through shell 896 by Y/2^100, where Y=2632382092531484874696330067543 (<2.076584 times 2^100). It rounds each bin contribution UP.

For shells k>=897 revert to Hadamard's cutoff q=117/200, C=201/100, b=.92722. q log_2 3 < b, and 2 exp(k/(3C2^(bk))) < C, so the same low-hit proof applies, now with threshold C2^(bk) and at most k charges per low odd owner. The rare reciprocals cost at most sum 2^(-.02 k) < .00030, using H_2(q)<.98. For each owner z and every charged shell, z<=C2^(bk). If L=max(897,ceil(log_2(z/C)/b)), its reciprocal-relative charge is at most z sum_{k>=L} k/2^k <=2C(L+1)2^(-(1-b)L)<10^(-15). Thus S<2.076885 and telescoping gives 0<t ln2-a ln3=Σ_odd ln(1+1/(3n))<=S/3<ln2.

Replay (plain JS / BigInt):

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
let Y=0n;
for(let k=K;k<=M;k++)for(let i=B;i<2*B;i++){
 const u=k*B+i-B;let z=1n<<BigInt(k-d-1);
 for(let e=0;e<=8;e++){const h=k-d-e;
 for(let s=Math.floor(53*h/100);s<=Math.floor(633*h/1000);s++){
 const j=J[i][s]+e*B;if(j>=k*B)break;
 const v=(R[h][s]<<BigInt(e))+BigInt(s)*F[j];if(v<z)z=v;
 }}
 F[u]=F[u-1]+z;
 const n=z<<100n, b=BigInt(i)<<BigInt(k-d);Y+=(n+b-1n)/b;
}
return Y;
}
const Y=run(74,5);
if(Y!==2632382092531484874696330067543n || 1000000n*Y>=2076584n*(1n<<100n))throw Error("bound");
```