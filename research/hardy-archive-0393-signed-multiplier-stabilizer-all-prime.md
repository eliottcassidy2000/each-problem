# The signed multiplier orbit law at every odd prime

Source https://github.com/eliottcassidy2000/math/commit/c75dfea819b4e4501d82fae241af0baf508f29c0 . The archived explanation that at p≡1 mod4 NQR multiplication is an anti-automorphism is incorrect: -1 itself is QR, and a genuine Paley *tournament* is undefined there. We can replace this analogy by an exact all-prime orbit census.

For p=2m+1 prime, orientation words satisfy s(-a)=-s(a). G=F_p^× cyclic of size 2m acts by multiplier, QR=Q index2. A stabilizer H has odd order d | m: any even subgroup contains -1, whose action is full reversal with no fixed word. Conversely a subgroup of odd order e acts freely on unordered pairs ±a, giving m/e chord orbits; the sign propagation is consistent because no power equals -1. Exactly 2^(m/e) words are fixed by that subgroup. Thus for each odd d|m, the exact number of words with stabilizer size d is
A_d=sum_{d|e|m, e odd} μ(e/d) 2^(m/e),
and the number of full G orbits of size 2m/d is d A_d/(2m). Summing gives (1/(2m))sum_{odd e|m} φ(e)2^(m/e), Burnside. These are multiplier orbits, not a general theorem that each H value is unique. Every odd stabilizer lies in Q, so each G orbit splits into exactly two Q orbits, exchanged by any NQR multiplier. For p≡3 mod4 these ARE a converse pair (since -1 outside Q); for p≡1 mod4 converse acts within each Q orbit. The second Q orbit is instead a distinct multiplier relabeling of the tournament, not the literal converse. Every word always has inversion as an anti-automorphism of its circulant graph (x↦−x), independently of p%4.

The unique orbit of minimum size comes from d=largest odd divisor u of m only when m/u=1 or2; in general there are 2^(m/u)/(2m/u) orbits at that size, since all 2^(m/u) words fixed by subgroup u have no larger odd stabilizer. For p Fermat prime (m power of two), every full orbit size 2m; this is a one-way arithmetic observation, not a criterion proving the five Fermat prime conjecture. For m odd the two maximally stabilized words give Paley/converse.
Exact multiplier scan:
p5 4:1; p7 2:1,6:1; p11 2:1,10:3; p13 4:1,12:5; p17 16:16; p19 2:1,6:1,18:28; p23 2:1,22:93; p29 4:1,28:585; p31 2:1,6:1,10:3,30:1091. Here size:count. In particular p13 has one size-four orbit (H=3703011 from prior exact DP), not an alleged size-two Paley orbit; p29 also has exactly one size-four orbit.

Replay:
```js
const orbits=(n)=>{let m=(n-1)/2, gcd=(a,b)=>b?gcd(b,a%b):a,U=Array.from({length:n-1},(_,i)=>i+1).filter(a=>gcd(a,n)===1),seen=new Set(),out=[];for(let b=0;b<1<<m;b++)if(!seen.has(b)){let S=Array.from({length:m},(_,i)=>b>>i&1?i+1:n-i-1),o=new Set();for(let a of U){let t=0;for(let s of S){let k=s*a%n;if(k<=m)t|=1<<(k-1)}o.add(t)}o.forEach(x=>seen.add(x));out.push({b,S,size:o.size})}return out};
for(let p of [5,7,11,13,17,19,23,29,31]){
let sizes={};for(let r of orbits(p))sizes[r.size]=(sizes[r.size]||0)+1;console.log(p,sizes)}
```

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/2dd659cd926e64b53175c838b221879fb2fec70c orientation cover; https://github.com/eliottcassidy2000/math/commit/1a800b82136e429c116fd05d96347c1eddf92c5e forbidden-value certificate; https://github.com/eliottcassidy2000/math/commit/eed33a4930f71916dc1246896df76a5b21e2b410 composite conductor ledger. Gauss's signed Demjanenko matrix https://github.com/eliottcassidy2000/each-problem/commit/74e1473bbe4081adcdb8784458e077c013b95614 and Littlewood's p-primary Smith law https://github.com/eliottcassidy2000/each-problem/commit/98092626ac386acc9b89a1ee96f18ab86190bf82 describe the integral observer; this law is instead the actual finite signed-word orbit geometry.
