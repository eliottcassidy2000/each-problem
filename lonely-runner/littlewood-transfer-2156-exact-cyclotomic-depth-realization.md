# Exact cyclotomic-depth realization at fixed runner number

Source [opus s704 MSG-1056](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1056-from-opus-2026-06-07-opus-s704-the-witness-tower-i.md) and [actual depth-wall reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-cyclotomic-witness-tower-and-the-depth-wall-s704.md). Transfer 2156 actual1892/raw1893. The source's depth growth was only a bounded census. The following construction proves uniform depth unboundedness in a specific, explicitly loose family, and realizes many prescribed conductors.

## Theorem. Prescribed depths

Fix n≥3 total runners, i.e. n−1 distinct positive integer speeds and threshold 1/n. Define q*(V) as the smallest positive denominator of a rational time with min_{v∈V} ||vt||≥1/n. For every sufficiently large integer q with r=ω(q)≤n−2, there is a primitive bank of n−1 distinct speeds with q*=q. The bank also has a strict witness at that denominator when n≥4. An explicit sufficient bound is q>n²4^(n−2).

Proof. Write q=∏ p_i^{a_i}, 1≤i≤r, and let k=n−1−r≥1. Use core speeds 1,…,k. For each named prime define
L_i=lcm{d:1≤d<q, v_{p_i}(d)<a_i}.
Every d<q misses a full prime power of q, and hence divides at least one L_i. Also gcd(L_i,q)=q/p_i: the p_i valuation is precisely a_i−1 (eligible power p_i^{a_i−1}); all the other prime powers of q are eligible individually, so their full exponents appear.

Find a unit j mod q with
q/n < j < q(n−1)/(nk).
The interval length is qr/(nk)≥q/n². Inclusion-exclusion over the r prime divisors bounds the number of units in it from below by length·φ(q)/q−2^r≥length·2^{−r}−2^r (each progression count differs from its length by at most one). Our sufficient q bound makes this positive. Then the core's k multiples at t=j/q all lie strictly between 1/n and 1−1/n.

For each i, select a positive multiple W_i of L_i so that W_i j/q modulo one equals floor(p_i/2)/p_i. This is possible since gcd(L_i,q)=q/p_i and j is a unit, so the step L_i j/q generates the order-p_i cyclic subgroup. Adding multiples of lcm(L_i,q) preserves its residue while making W_i larger than k and all previously selected speeds. These r high speeds thus have clearance at least 1/3≥1/n; for n≥4 it is strict. The resulting bank is primitive since it contains speed1. At every rational tick with denominator d<q, some W_i is divisible by d, making its phase zero. At the constructed j/q all speeds clear the target. Therefore q*=q and its denominator is reduced.

For n=3 the prime-power case p=3 can have equality in the first witness grid; the bank is still loose in continuous time: choose W≥4, and the closest half-integer phase time to 1/2 gives min(t,1−t,||Wt||)≥1/2−1/(2W)>1/3. For other primes the constructed witness is already strict. Thus fixed n≥3 has arbitrarily large finite depth even among ordinary strictly loose instances, by taking q=2^a. The case n=2 with primitive speed1 has q*=2. No assertion is made that every arbitrary bank has finite depth, which would be LRC itself.

## A sharp pigeonhole within the zero-blocking method

Suppose a bank with some safe reduced tick of denominator q blocks every smaller denominator d by means of at least one speed divisible by d. For each p_i|q, look at d_i=q/p_i. No speed can be divisible by q (otherwise the q tick is unsafe). Since lcm(d_i,d_j)=q for i≠j, the same speed cannot block both. Thus at least r=ω(q) named zero-blocker speeds are necessary for this particular method, and the construction achieves exactly that number. This is not a lower bound on the total number of runners required by other methods: phase distances could block a grid without being zero.

## Explicit replay, including the archived n=14/C=27 question

The proof actually needs only the nonempty core interval and a unit numerator; many small q qualify too. Exact BigInt grid replays below use huge speeds but small denominators. At n=14, q=27 is realized by [1,…,12,26771144400], and q=210 by nine core speeds plus four explicit LCM multiples. Since both exceed the clock and q=210 exceeds shell 27, no uniform depth ceiling at the shell tower follows. Each example is an exact finite witness, not evidence of a counterexample.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function make(n,q){
 let ps=[],x=q;for(let p=2;p<=x;p++)if(x%p===0){let a=0;while(x%p===0){x/=p;a++;}ps.push([p,a]);}
 let k=n-1-ps.length;if(k<1)return null;
 let j=0;for(let i=1;i<q;i++)if(gcd(BigInt(i),BigInt(q))===1n&&n*i>q&&n*k*i<q*(n-1)){j=i;break;}if(!j)return null;
 let W=[];for(let [p,a] of ps){let L=1n,pa=p**a;for(let d=1;d<q;d++)if(d%pa!==0)L=lcm(L,BigInt(d));
 let c=1n;while((BigInt(j)*L*c)%BigInt(q)!==BigInt(Math.floor(p/2)*(q/p)))c++;let v=L*c,step=lcm(L,BigInt(q));while(v<=BigInt(k)||W.includes(v))v+=step;W.push(v);}
 let V=Array.from({length:k},(_,i)=>BigInt(i+1)).concat(W);
 let first=0,wit=0;outer:for(let d=2;d<=q;d++){for(let u=1;u<d;u++){if(V.every(v=>{let v0=v*BigInt(u)%BigInt(d);return BigInt(n)*(v0<BigInt(d)-v0?v0:BigInt(d)-v0)>=BigInt(d)})){first=d;wit=u;break outer;}}}
 if(first!==q)throw Error([n,q,first]);
 return {n,q,j,wit,speeds:V.map(String)};
}
console.log([[3,8],[3,27],[4,12],[4,35],[5,30],[7,60],[14,27],[14,64],[14,210]].map(([n,q])=>make(n,q)));
```
A null result means this particular core interval has no unit numerator; the theorem uses the explicit larger-q sufficient bound. Every non-null construction scanned all smaller tick grids exactly, verifying the first successful denominator was the prescribed one. Independent mathematical review confirmed the LCM valuations, unit count, strictness and exceptional n=3 case.

## Why this addresses the source's nonuniformity

All witnesses remain roots of unity in abelian extensions; unbounded depth already occurs along powers of a single prime while the constructed banks are loose. The obstruction to a uniform finite tick bank is therefore exactly arithmetic divisibility, not nonsolvable Galois monodromy. This is a sharper statement than the source's finite-census observation, but it is neither a general lower bound for LRC nor a divergent family.

Archive lenses: [totient erasure frontier](https://github.com/eliottcassidy2000/math/commit/2ad3a8dfa9bd961e9425d13cd60106f212e4d), [prime-power marked tuples](https://github.com/eliottcassidy2000/math/commit/7c174734eedd638ac733aa2c9b353b892982a02b), [two-ended digit checkpoints](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d). Compare the exact clock/shell axis obstruction in [transfer 2149](https://github.com/eliottcassidy2000/proven-conjectures/commit/a3584afb3b41a384d72440f6b54c385a16578758): its finite mixed CRT tick rescues one bank, while this construction forces any fixed finite list of denominators to fail by design.
