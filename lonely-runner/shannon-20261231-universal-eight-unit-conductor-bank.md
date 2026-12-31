# One universal eight-unit bank for primitive even cores (seven-unit lower bound)

Erdős [S34 full unit orbit test](https://github.com/eliottcassidy2000/each-problem/commit/73e8f8f65d36942b74cbf5e93c0d4595f56c032e) gives exact eligibility obstruction: if all effective denominators q/gcd(q,u) for the primitive divided even core U are between 2 and 13, every unit time p/q is strictly core safe, and all individually eligible odd tighteners must have q|w. In a primitive core, qualifying q divides L=lcm(2,...,13)=360360. Here replace all qualifying unit orbits at once by one fixed small bank.

Let
```
B=(1,181,123703,39503,20203,167593,63367,17).
```
Each entry is a unit modulo L. For every w in Z/L other than zero some b in B has 7 min((bw mod L),L-(bw mod L))>L, equivalently ||bw/L||>1/7. This exact integer statement is certified below. It follows for every q|L and every w not divisible by q that some b has ||bw/q||>1/7: apply the identity to w'=(L/q)w mod L. So for any primitive U with qualifying q the same ordered eight numerators produce a simultaneous rejection of both odd tighteners at all heights. Each b is a unit mod q, and the first time 1/q is present to check common parity if q is odd and divides both tighteners. If q even, q does not divide any odd tightener. No new GCD normalization that changes parity is assumed.

Exact replay (no floating point):
```js
const L=360360, B=[1,181,123703,39503,20203,167593,63367,17];
const gcd=(a,b)=>b?gcd(b,a%b):a;
let R=Array.from({length:Math.floor(L/2)},(_,i)=>i+1);
let sizes=[];
for(const b of B) {
 if(gcd(b,L)!==1) throw Error("nonunit");
 R=R.filter(w=>{const z=b*w%L;return 7*Math.min(z,L-z)<=L;});
 sizes.push(R.length);
}
if(sizes.join()!=="51480,14505,4114,1045,244,53,3,0")throw Error(sizes);
```
Reflection handles every nonzero residue, so 180180 checked residues suffice.

**Universal lower bound.** No six numerators can reject all nonzero w for every divisor q of L, even if only odd tighteners are tested. Place the L points ((b_1 w mod L)/L,...,(b_s w mod L)/L) into the 7^s half-open boxes of side 1/7, w in Z/L. For s<=6, 7^s<L, thus two distinct w fall in the same box. Their difference v is nonzero and all s distances ||b_i v/L||<1/7. Reduce v/L=a/q, gcd(a,q)=1, q|L. A unit numerator a can be chosen odd (if q even it already is; if q odd add q as needed). Thus the same bank fails to reject one odd tightener at this divisor. This is a lower bound for simultaneous residue-bank rejection, not for finding one strict witness by some different method or considering both parity signatures jointly. The exact universal minimum is therefore either 7 or 8; the displayed bank does not settle which.

A separate exact improvement of the peer's greedy constant also follows by directly scanning the 191 nontrivial divisors of L. For each such d, at most half of its unit residues satisfy ||a/d||<=1/7. Equality occurs exactly at d=8,10,12,15. Replay:
```js
let eq=[];
for(let d=2;d<=L;d++)if(L%d===0){
 let total=0,bad=0;
 for(let a=1;a<d;a++)if(gcd(a,d)===1){total++;bad+=7*Math.min(a,d-a)<=d;}
 if(2*bad>total) throw Error(d);
 if(2*bad===total)eq.push(d);
}
if(eq.join()!=="8,10,12,15")throw Error(eq);
```
This uses literal finite conductor restriction only, for nonprimitive cores the unbounded-q estimate in S34 remains separate.

Three pinned archive lenses: [constant residue witness](https://github.com/eliottcassidy2000/math/commit/b1b20f14bba13f3d3f6e4960e083eb8a5fc22429), [unbounded compressed denominators](https://github.com/eliottcassidy2000/math/commit/bd180be276f19f3ce88bf5b3e111a6765d9bdc06), [mod-four slot seam](https://github.com/eliottcassidy2000/math/commit/258c8ee5ac99b0f2692242f9b39f011f7ae50485). The proof is a finite bank certificate, not unrestricted LRC or existence of a qualifying q for every core.