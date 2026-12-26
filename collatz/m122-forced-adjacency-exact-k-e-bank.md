# Exact two-anchor word bank for the conditional m122 residual

Use the [reported physical adjacency](https://app.slack.com/archives/C0CR5PHT4LR/p1798315227359229): if the global local minimum n_1 has log₂(n_1+1)≤74 and the second smallest minimum n_2 has log₂(n_2+1)≤75, n_2 immediately follows n_1. Use the [same K,P and rational λ upper bound](https://github.com/eliottcassidy2000/each-problem/commit/f7d67263968ecef68de05b57c2f0fae4223f52db), the separately reported conditional floor n_1>2^73, and the [first-to-maximum potential](https://app.slack.com/archives/C0CR5PHT4LR/p1798314336874719). No independence between these ingredients is asserted. This is a necessary guard under those inputs, not a cycle exclusion.

Write x=n_1+1=2^k t, t odd, and y=n_2+1=(3^k t−1)/2^e+1. There is no approximation. The successor odd condition is t≡3^(−k)(1+2^e) mod 2^(e+1). The range k≤74, e≤118 follows from 2^e n_2+1=(3/2)^k x≤2^74(3/2)^74<2^118. The upper caps on x,y and y≥x give upper bounds on t; for fixed k,e the largest congruential t is therefore a safe test point. The partial outgoing segment from n_1 to the maximum gives the necessary bound
`λ ≥ 1/x + (1−2^(−e))/y − 2^(-200).`
It uses the exact incoming charge at n_2, not a separately added pair inequality. The boundary term is less than 2^-200 because n_max≥2^199 and its incoming cooling is at least one. Among 8,732 grid cells, 87 pass the cheap upper-cap and congruence test and only 33 survive this budget.

Refine by the actual second odd-run length j=v₂(y), 1≤j≤75. The dyadic condition is t≡3^(−k)(1−2^e+2^(e+j)) mod 2^(e+j+1). Now n_3+1≤((3/2)^j y+1)/2, hence the third incoming charge is ≥2^j/(3^j y+2^j). The third minimum is not the global maximum because this upper cap is below 2^120. Add this term to the *same segment* and retain the same boundary. At fixed k,e,j every charge decreases with t, so the exact largest t in the corresponding congruence class remains the safe test point. 1,328 candidates satisfy the cap and congruence guard; 1,099 triples over 30 (k,e) pairs survive the full charge. In particular (38,21), (43,24), (44,25) are removed by retaining the next valuation. This is not a full third-anchor gate: no bound on n_3 other than its one-step upper cap is assumed.

```javascript
const S=10n**95n,K=205632218873398596256n,P=325919355854421968365n;function lower(q){let s=0n;for(let j=0n;j<110n;j++)s+=2n*S/((2n*j+1n)*q**(2n*j+1n));return s}
const U=(P-K)*(lower(3n)+112n)-K*lower(5n),B=1n<<200n, M=1n<<74n,N=1n<<75n,F=1n<<73n;
const min=(a,b)=>a<b?a:b, mod=(a,n)=>(a%n+n)%n;function inv(x,m){let y=1n;for(let j=0;j<8;j++)y=mod(y*(2n-x*y),m);return y;}
let port=[],report={grid:0,physical:0,charge:0};
for(let k=1;k<=74;k++)for(let e=1;e<=118;e++){report.grid++;
const a=1n<<BigInt(k), b=3n**BigInt(k), d=1n<<BigInt(e);
let tmax=min(M/a,(d*(N-1n)+1n)/b);
if(a*d>b)tmax=min(tmax,(d-1n)/(a*d-b));
let t=tmax-mod(tmax-inv(b,2n*d)*(d+1n),2n*d);
if(t<=0n||!(t&1n)||a*t-1n<=F)continue;
let x=a*t,y=(b*t-1n)/d+1n;if(y<x||y>N)throw Error('carrier');
report.physical++;
const L=d*y+(d-1n)*x, R=x*d*y;if((L*B-R)*S>U*R*B){report.charge++;continue;}
port.push([k,e,x.toString(),y.toString()]);}

let survived=[],triples=0,alive=0;
for(let [k,e] of port){const a=1n<<BigInt(k),b=3n**BigInt(k),d=1n<<BigInt(e);
let tmax=min(M/a,(d*(N-1n)+1n)/b);if(a*d>b)tmax=min(tmax,(d-1n)/(a*d-b));
let J=[];for(let j=1;j<=75;j++){const a2=1n<<BigInt(j),b2=3n**BigInt(j),m=2n*d*a2;
let t=tmax-mod(tmax-inv(b,m)*(1n-d+d*a2),m);if(t<=0n||!(t&1n)||a*t-1n<=F)continue;triples++;
let x=a*t,y=(b*t-1n)/d+1n;if(y===x)continue;
const L=d*y+(d-1n)*x,R=x*d*y, R2=b2*y+a2;
if(((L*R2+a2*R)*B-R*R2)*S>U*R*R2*B)continue;
J.push(j);alive++;}
if(J.length)survived.push([k,e,J.length,J[0],J.at(-1)]);}
console.log({triples,alive,survived});
```
