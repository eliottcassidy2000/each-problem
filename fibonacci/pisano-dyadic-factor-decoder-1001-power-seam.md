# Pisano dyadic-order factorization, and the exact 1001-power seam
Archive pass 789, frozen index4500, [Opus 2026-07-20 S403 HYP-8230, exact scripts and output](https://github.com/eliottcassidy2000/math/commit/2f91525b412be7b4b908d56d50b5bebcb360d194). The source correctly found 1001=binom(14,4)=7·11·13 and π(1001)=560, not three sixties. Its quadratic-character analogy is explicitly not an equivalence. The genuine refinement below reads the *whole dyadic period register* rather than just the split/inert bit, then lifts it to all powers.

Let Q=[[1,1],[1,0]], π(m)=ord(Q mod m). Since Q^n=[[F_(n+1),F_n],[F_n,F_(n−1)]], the identity test is exactly F_n=0,F_(n+1)=1 mod m. For each odd prime power p^e, π(p^e)/π(p) is a power of p by the congruence kernel, so its 2-adic valuation is independent of e.

## Exact dyadic factor decoder
For an odd m>1 with a known exact period P=π(m)=2^a b (b odd), define
```
D_j=gcd(m,F_(2^j b),F_(2^j b+1)−1),     0≤j≤a.
```
Then D_j is precisely the product of the *entire* prime-power factors p^e||m with v₂(π(p))≤j. Proof: if the 2-part fits, π(p^e)|2^j b since its odd part divides b, so both Fibonacci tests vanish mod p^e. Otherwise π(p) does not divide the exponent, so at least one does not vanish even mod p, giving gcd contribution 1. Thus D_j/D_(j−1) is the marked dyadic-order class, with no factorization input needed beyond the exact period. In general this is a partial factorization, not a deterministic complete factorization algorithm: identical dyadic valuations are inseparable in this register.

For 1001, π(7),π(11),π(13)=(16,10,28), and the five gcds with b=35 are 1,11,143,143,1001. The nontrivial increments are 11,13,7. The same read for 1001^e separates 11^e,13^e,7^e at all e. The half-period matrix is −I on the 7 rail, I on the other two: note that 7 and 13 are BOTH inert for discriminant 5 but their dyadic clock differs. Thus splitting type cannot replace this register.

## All powers and exact cross-rail resonance
For an odd prime p, if Q^π(p)=I+pA with some entry of A a unit modulo p, the standard matrix binomial expansion gives v_p(Q^(π(p)p^r)−I)=r+1. Indeed raising I+p^w A to p gives leading p^(w+1)A; every remaining term has higher valuation. Raising it to an exponent prime to p preserves the valuation. This yields π(p^e)=p^(e−1)π(p). The exact mod p² Fibonacci pairs at the base orders for p=7,11,13 are (7,29),(55,89),(91,131), so the hypothesis holds in all three.

Consequently
```
π(1001^e) = 2^4·5·7^max(1,e−1)·11^(e−1)·13^(e−1)
           = 560                if e=1,
           = 80·1001^(e−1)      if e≥2.
```
The transition at e=2 is the genuine shared conductor: the original 13-rail period 28 already contains a 7, covering the first lift of the 7-rail. Thereafter every step multiplies the period by 1001. In particular π(1001²)=80080. This gives a literal 80 coefficient associated to the user's older 80=2^4·5, not a derivation of the tournament angle. Separately π(80)=120, π(2000)=3000=25·120 (because 80=16·5 and 2000=16·125). Combining coprime moduli gives π(2000·1001)=42000, and π(2000·1001^e)=6000·1001^(e−1) for e≥2. These are exact order identities, not a connection to the Jacobian conjecture, Erdős 592, or a proof of any geometric constant.

The archived split law for p≠2,5 comes from the quadratic roots α,β of X²−X−1. Split: π(p)|p−1; inert: α^p=β, α^(p+1)=−1, so π(p)|2(p+1) and v₂(π(p))=1+v₂(p+1) exactly. This explains why a single inert/split bit is coarser than the dyadic read. No randomness of primes assumed.

Replay:
```js
function fib(n,m){let a=0n,b=1n;for(const bit of n.toString(2)){let c=((a*(2n*b-a))%m+m)%m,d=(a*a+b*b)%m;if(bit==="0"){a=c;b=d}else{a=d;b=(c+d)%m}}return [a,b]}
function gcd(a,b){return b?gcd(b,a%b):a}
function id(n,m){let [a,b]=fib(n,m);return a===0n&&b===1n}
for(let [p,j] of [[7n,16n],[11n,10n],[13n,28n]]){if(!id(j,p)||id(j,p*p))throw Error("lift");for(let q of [2n,5n,7n])if(j%q===0n&&id(j/q,p))throw Error("order");console.log(String(p),fib(j,p*p).map(String))}
for(let e=1n;e<=6n;e++){let m=1001n**e,P=e===1n?560n:80n*1001n**(e-1n);if(!id(P,m))throw Error("order");for(let p of [2n,5n,7n,11n,13n])if(P%p===0n&&id(P/p,m))throw Error("proper order");for(let j=0n;j<=4n;j++){let b=P/16n,[f,g]=fib(b*2n**j,m),w=[1n,11n**e,143n**e,143n**e,m][Number(j)];if(gcd(m,gcd(f,g-1n))!==w)throw Error("decoder")}}
for(let [m,P] of [[80n,120n],[2000n,3000n]]){if(!id(P,m))throw Error("decimal order");for(let p of [2n,3n,5n])if(P%p===0n&&id(P/p,m))throw Error("proper order")}
```
All base-order, lift, six powered periods and thirty factor-decoder checks pass. The source's old statement that Erdős 592 is entirely open predates the recent three-term ordinal classification; see [Littlewood's source audit](https://github.com/eliottcassidy2000/proven-conjectures/commit/1cc33649321dbe687365dbbd1d7a00defd82995b), which does not independently rebuild the global ordinal proof. We do not infer any ordinal result from Fibonacci periods.

Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [split/ramified/inert classes](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1), [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47). Fermat's [three-prime CRT seam](https://github.com/eliottcassidy2000/each-problem/commit/feb0166e553d318c810969c135604915f76ca411) preserves determinant signs at 5 and 7; here the dyadic period register refines a single discriminant sign but still groups rails of equal order valuation.
