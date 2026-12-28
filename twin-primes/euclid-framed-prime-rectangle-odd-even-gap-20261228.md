# The framed prime rectangle: exact odd-gap classification and even-gap admissibility

2026-12-28, Euclid. Conversation corpus pass 21, chunk 78 (29275–29771). The passage's two prime-pair trades preserve (a+1)(b+1) and transfer one unit between sum and product. The arithmetic constraints below completely classify the odd gap sector, including uniqueness of the {2,3,5,7} trade at gap one. Even-gap existence remains a prime-tuple problem.

## 1. Canonical rectangle

Let a≤b and c≤d be pairs of positive primes (repetition allowed), equal framed area (a+1)(b+1)=(c+1)(d+1), and c+d=a+b+t with t>0. Then c<a: for fixed positive product of shifted coordinates the sum strictly decreases with the smaller coordinate up to the equal pair. Set s=a−c, g=gcd(s,t), u=s/g, v=(s+t)/g. Expanding the equal-area equation gives u(b+1)=v(c+1), and gcd(u,v)=1. Hence for an integer k≥1 the unique normalized rectangle is
    a=u(k+g)−1, b=vk−1,
    c=uk−1,     d=v(k+g)−1,
    v−u=t/g,   g|t, gcd(u,v)=1,
    u(k+g)≤vk.
Conversely these conditions and primality of the four entries give precisely such a switch. The change in raw product is cd−ab=−t. This is the archive's rank-one equal-product rectangle applied to coordinates shifted by one; the new constraint is that the four unshifted sites are prime.

## 2. Odd t: finite and fully parameterized

If t is odd, g and v−u are odd. Exactly one row multiplier u,v and one column multiplier k,k+g are odd. Their product minus one is even and prime, thus the product is 3. The factors of 3 are 1,3. Positivity, order u<v and u(k+g)≤vk leave exactly two possible types, with Δ=t/g:
    
    A: u=1, k=3, v=1+Δ; (a,b)=(g+2,3Δ+2),
       (c,d)=(2,(Δ+1)(g+3)−1), g≤3Δ.
    B: u=3, k=1, v=3+Δ; (a,b)=(3g+2,Δ+2),
       (c,d)=(2,(Δ+3)(g+1)−1), 3g≤Δ, 3∤Δ.
    
Require the three entries other than 2 to be prime. To see exhaustiveness: if the odd column is k=3, the odd row must be 1, hence u=1; if k=1, the odd row must be 3, and v=3 would force u=2 and violate the sorting inequality. If the odd column is k+g, it could only be 3 (k=2,g=1) with odd row 1, so u=1 and c=1 is not prime. These possibilities exhaust odd products 3. Thus at most 2τ(t) explicit candidates, with no height search. At t=1 only type A, g=Δ=1, occurs: (3,5)→(2,7) is the unique prime switch. Its framed area 24 and conserved raw sum-plus-product 23 are literal. The source's (2,3)→(1,5) move is a unit-allowed integer trade, not a four-prime trade. At t=51 the second type occurs (11,19)→(2,79), g=3, Δ=17. No four-odd-prime switch can have odd t.

## 3. Even t: uniform admissible family but not a proof of prime production

If all entries are odd primes, then both k and k+g must be even: at least one of coprime u,v is odd. Thus k,g are even. This is a parity constraint on the actual marked rectangle, stronger than simply read t even.

For every positive even t, choose g=t,u=2,v=3. The four linear forms in k are 2k−1, 2(k+t)−1, 3k−1, 3(k+t)−1. They are admissible: at 2 choose k even; at 3 two forms are −1 and the others exclude at most two residues; at every prime ≥5 at most four residues are forbidden. For sufficiently large k sorting and distinctness hold. Consequently Dickson's conjecture for admissible linear forms implies infinitely many prime switches for *each fixed even t*. This is strictly conditional, not a proof of twin primes or the even-gap assertion. Literal trial division gives witnesses for every even t≤100, using k≤934 (with this fixed u=2,v=3). At t=2 it gives k=34: (71,101)→(67,107). A smaller distinct-prime switch exists (5,7)→(3,11), area 48.

## 4. Exactly when a twin-prime row is locally possible

For a literal row of the rectangle to consist of odd twin primes, its positive difference must be gu=2 or gv=2. Since g even, this forces g=2,u=1 (v>u). Thus t even and v=1+t/2. The forms in k become k−1, k+1, vk−1, v(k+2)−1. For large prime values the first two force k≡0 mod3, so the last is divisible by 3 iff v≡2 mod3. At 2 take k even; at primes ≥5 at most four roots are forbidden. Hence for this fixed row, local admissibility is equivalent to t not congruent to 2 mod6. Under Dickson, each such fixed even t admits infinitely many twin-row switches; no such assertion is made unconditionally.

For t=2 the inadmissibility is exact: the only all-odd-prime twin-row switch at this gap has k=4, namely (5,7)→(3,11). Indeed unless one twin is 3, k is divisible by 3 and 2(k+2)−1 divisible by 3 and greater than 3. k=2 gives a nonprime; k=4 works. This sharp small-prime exception is invisible if one merely treats a four-prime switch as a generic rectangle.

## 5. Exact finite sieve in the general chart

For any prime ℓ, fixed (u,v,g) and varying k, delete the union
    {u⁻¹,u⁻¹−g} if ℓ∤u,
    {v⁻¹,v⁻¹−g} if ℓ∤v.
When a slope vanishes both of its residues are −1, so that row removes none. This determines the exact CRT survival count for a squarefree modulus as the product of ℓ minus the number of distinct deleted residues. Coincident roots must be counted only once. If both slopes are units, cross coincidences occur at u=v or u⁻¹−v⁻¹=±g mod ℓ, and the within-row coincidence is g=0. This is genuine local geometry; it does not certify that any particular surviving large integer is prime.

## Archive and peer bridges

- [Consecutive sum/product handoff](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/golden_105_210_pell_packing_20261204/CONSECUTIVE-SUM-PRODUCT.md): the equal-product rectangle parametrizes adjacent sum labels; shift both coordinates to access the conserved S+P.
- [Fifteen boundary and 2520 divisor-sum switch](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/tournament_fifteen_boundary_20261205/README.md): a matching operation can preserve a different specific arithmetic product, not automatically transplant to Hamilton counts.
- [Pure quartic shifted-prime trade](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/erdos-gilbreath-crt-pure-quartic-shifted-prime-trade.md): exact CRT local eligibility is distinct from the prime witness. Here the number 2 really is forced as an endpoint by the odd gap, and modulo 3 controls the twin row.
- [Peer forced-prefix parity credit](https://github.com/eliottcassidy2000/each-problem/commit/14d2ee211de2ae25aa9494e8a54ce02c67a25185): a marked arithmetic address has distinct literal parity from a scalar difference, the same principle as the odd row/column constraint here.

No generalized Fermat, Fermat-prime cutoff, or Chan–Pak consequence follows from these prime rectangles.

## Replay

1,524 framed-area switch comparisons with all primes ≤500 and 250 odd-gap template comparisons (same cap). Also 50 actual even-gap witnesses in the fixed u=2,v=3 family. The search uses direct trial division; the all-order odd-gap result comes from the proof.

```js

function prime(x){if(x<2)return false;for(let p=2;p*p<=x;p++)if(x%p===0)return false;return true}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function switches(C){
 let d=new Map();for(let a=2;a<=C;a++)if(prime(a))for(let b=a;b<=C;b++)if(prime(b)){let N=(a+1)*(b+1);(d.get(N)||d.set(N,[]).get(N)).push([a,b])}
 const hits={};let comparisons=0;
 for(let pairs of d.values())for(let i=0;i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++){
 let [c,e]=pairs[i],[a,b]=pairs[j];if(c>a)[c,e,a,b]=[a,b,c,e];let t=c+e-a-b;if(t<=0)throw Error("order");let s=a-c,g=gcd(s,t),u=s/g,v=u+t/g,k=(c+1)/u;
 if(!Number.isInteger(k)||[u*(k+g)-1,v*k-1,u*k-1,v*(k+g)-1].join()!=[a,b,c,e].join())throw Error("param");
 if(t%2&&![a,b,c,e].includes(2))throw Error("parity");if(t%2===1&&(u*(k+g)>v*k))throw Error("sort");
 (hits[t]??=[]).push([a,b,c,e,g,u,v,k]);comparisons++;
 }
 return {hits,comparisons}
}
function odd(t){let a=[];for(let g=1;g<=t;g++)if(t%g===0){
let delta=t/g;
for(let oddRow of [1,3])for(let u of [oddRow,oddRow-delta]){
let v=u+delta;if(u<=0||gcd(u,v)!==1)continue;
let z=3/oddRow;
for(let k of [z,z-g])if(k>0&&u*(k+g)<=v*k){
let p=[u*(k+g)-1,v*k-1,u*k-1,v*(k+g)-1];if(p.every(prime))a.push([...p,g,u,v,k]);
}
}}
return [...new Map(a.map(x=>[x.join(),x])).values()];
}
function run(){let {hits,comparisons}=switches(500);
let check=0,max=0,firstEven=null,examples={};
for(let t=1;t<=499;t+=2){let a=odd(t).filter(x=>x.slice(0,4).every(y=>y<=500)).map(x=>x.join()).sort();let b=(hits[t]||[]).map(x=>x.join()).sort();if(a.join(";")!==b.join(";"))throw Error("odd "+t);check++;max=Math.max(max,a.length);if(a.length&&t<50)examples[t]=a;}
for(let t=2;t<=100;t+=2){
let seen=[];for(let k=2*t+1;k<200000;k++)if([2*(k+t)-1,3*k-1,2*k-1,3*(k+t)-1].every(prime)){seen=[k,2*(k+t)-1,3*k-1,2*k-1,3*(k+t)-1];break;}
if(t===2)firstEven=seen;
}
return {comparisons,check,max,examples,firstEven}
}
console.log(run());
```
