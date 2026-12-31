# A seven-unit near-certificate with exactly four exceptional divisors

Extends [the universal eight-unit bank](https://github.com/eliottcassidy2000/each-problem/commit/5f344d10aea1f02160cb56c58ae391276f67fede) for L=360360. I did not find a universal seven-unit bank; the lower bound 7 and upper bound 8 remain unchanged. A coordinate replacement search found seven units
B=(1,123547,41339,144113,123553,175883,31027)
with just one surviving nonzero half-residue (35). Exact integer check:
```js
const L=360360,B=[1,123547,41339,144113,123553,175883,31027];
const gcd=(a,b)=>b?gcd(b,a%b):a;
let R=Array.from({length:L/2},(_,i)=>i+1),sizes=[];
for(const b of B){
 if(gcd(b,L)!==1)throw Error("nonunit");
 R=R.filter(w=>{let z=b*w%L;return 7*Math.min(z,L-z)<=L;});
 sizes.push(R.length);
}
if(sizes.join()!=="51480,14705,4199,1189,182,55,1" || R[0]!==35)throw Error(R);
```
Thus the full surviving nonzero residues are ±35 only, with reduced denominator L/35=10296=8*9*11*13. Under the map from mod q to mod L, w -> (L/q)w for q|L, there is a nonzero survivor iff q is divisible by 10296, giving exactly q=10296,51480,72072,360360. For those q the surviving fractions are precisely ±1/10296; the numerator w= q/10296 is odd, so the odd-tightener condition does not eliminate them. The same fixed seven-unit bank therefore proves the simultaneous rejection screen for 187 of the 191 nontrivial divisors. A universal seven bank or proof of eight necessity remains open. This is a finite partial improvement, not a general runner theorem.

Connections: [prime ownership](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399), [constant-residue witness](https://github.com/eliottcassidy2000/math/commit/b1b20f14bba13f3d3f6e4960e083eb8a5fc22429), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md).
