# Factor-free audit: all periods through 512, and period 2520

For odd positive k≤78,557, no smaller k has a complete prime cover by primes whose orders of 2 divide any single M≤512. The same is true for M=2520. This addresses **restricted covering certificates, not Sierpiński minimality**.

For fixed M and representative j, the gcd of k·2^j+1 with 2^M−1 exceeds one exactly when there is a prime divisor whose order of 2 divides M. Every such divisor remains a divisor on that residue class. The negative test remains valid even if one allows non-proper divisors for the smallest positive representatives. The positive case 78,557 has a known proper cover, replayed in [the small-period audit](https://github.com/eliottcassidy2000/each-problem/blob/a0d812fdcbfb763e0588b420e863564e3cad0152/sierpinski-78557/small-period-cover-audit.md).

Only periods 257 through 512 need to be checked: each smaller M≤256 divides a period in that range, and passing a cover at M implies passing at every multiple. Checking those maximal periods and 2520 visits 14,645,153 gcds. The only complete coefficient seen is 78,557, and it occurs precisely at periods 288,324,360,396,432,468,504 in that range, plus 2520. No claim is made about other large periods. 

At period 2520, the five coefficients still on the [PrimeGrid list](https://www.primegrid.com/forum_thread.php?id=1647&nowrap=true), in increasing order, have respectively 81, 28, 63, 82 and 20 uncovered residues. This cannot decide whether any of their terms is prime. Their resolving prime witnesses, if any, must come from their uncovered classes.

## Replay (JS)
```js
function atPeriod(P,K){
 const D=(1n<<BigInt(P))-1n, two=Array.from({length:P},(_,r)=>1n<<BigInt(r));
 function gcd(a,b){while(b){const x=a%b;a=b;b=x;}return a;}
 const complete=[];let checked=0;
 for(let k=1;k<=K;k+=2){const t=BigInt(k);let i=0;for(;i<P;i++){checked++;if(gcd(t*two[i]+1n,D)===1n)break;}if(i===P)complete.push(k);}
 return {P,complete,checked};
}

const r=[...Array.from({length:256},(_,i)=>257+i),2520].map(P=>atPeriod(P,78557));
if(r.reduce((s,x)=>s+x.checked,0)!==14645153)throw Error('gcd count');
if(r.some(x=>x.complete.some(k=>k!==78557)))throw Error('unexpected cover');
console.log(r.filter(x=>x.complete.length).map(x=>x.P));
```