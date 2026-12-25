# Transfer 698 — the all-prime Sylvester clock and smallest stationary Mersenne separator

Historical source [KPS S116m14](https://github.com/eliottcassidy2000/math/commit/b1beaba755dbad891e2ad28e1a9e372257635a0e) identifies Sylvester iteration f(x)=x²−x+1, starting a_1=2. The [peer dyadic clock](https://github.com/eliottcassidy2000/each-problem/commit/b9df297262f4eefec0d3fae20e5835627aeca79d) already proves the exact intersection with Mersenne numbers and the 2-adic index law. We extend the latter at *every prime dividing a prior term*, and sharpen the finite-modulus separation.

## All-prime local clock

Let x be an integer with t=v_p(x−1)≥1 finite. Then for every positive n,
```
v_p(f^n(x)−x)=2t+v_p(n).
```
Also all iterates have v_p(f^n(x)−1)=t. Mod p^a the orbit has exact period p^max(0,a−2t) and traverses exactly the entire residue class x mod p^min(a,2t).

Proof. Write y=x−1 and g(y)=y+y². The unit multiplier 1+y preserves v_p(y)=t, so each step remains in the same p-adic ball. Let F=g^j, an arbitrary iterate with j≥1. At y in this ball, F'(y)≡1 mod p by the derivative chain, and for p=2 it is 1 mod4 since g'(z)=1+2z for even z. Suppose d=F(y)−y has valuation v≥2. Integral polynomial Taylor expansion about y gives, for every integer h divisible by p^v,
```
F(y+h)=y+d+F'(y)h mod p^(v+2),
```
because h² is divisible by p^(2v). Put u=F'(y). The successive displacements F^i(y)−y are consequently congruent to (1+u+...+u^(i−1))d mod p^(v+2). Each is divisible by p^v, verifying that the expansion remains applicable. For i odd to p, the geometric sum is a unit mod p. For i=p odd, writing u=1+pz, the sum is p+pz·p(p−1)/2 mod p² and has valuation one. For p=2, u≡1 mod4 and 1+u≡2 mod4. Thus F^p adds exactly one valuation digit and an iteration by a number prime to p adds none. Starting with g(y)−y=y² of valuation 2t and factoring n into its p-power part and its unit part proves the formula. Applying it from any iterate preserves the same t; distinct clock indices are separated at exactly depth 2t+v_p(index difference). The period and coverage now follow by cardinality.

For actual Sylvester terms, if an odd prime p divides a_j with exact valuation t, all later a_i−1 have valuation t because a_i−1=∏_(h<i)a_h and the terms are pairwise coprime. For each such prime the tail clock is therefore full on a fixed congruence class mod p^(2t). At 2, begin with a_2=3, t=1, reproducing the earlier dyadic law. For any finite collection of these primes and target precision exponents e_p, the same chronological tail traverses the product of these classes exactly once per least period ∏p^max(0,e_p−2t_p): each individual clock is bijective on its own index period, and these periods are mutually coprime. This is a literal synchronized CRT result in the sequence, independent of the huge integer heights. It does not assert a prime term in each congruence class or the existence of additional Fermat primes.

## Minimal stationary Mersenne exclusion

A modulus separates the eventual Sylvester and Mersenne orbits if their eventual residue sets are disjoint, allowing independent arbitrary sufficiently late indices. The smallest such modulus is **17**. More strongly 17 excludes every Sylvester term from a_4 onwards from *every* positive Mersenne number.

Modulo 17 the Sylvester orbit from 2 is
```
2,3,7,9,5,4,13,4,13,...
```
while the residues of 2^m−1 for m≥1 cycle through 1,3,7,15,14,12,8,0. The entire Sylvester tail from 9 is outside this set. For minimality, the table lists a common residue in the two eventual cycles for every smaller modulus 2,...,16:
```
modulus: 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16
common:  1 1 3 2 1 1 7 7  3  3  7  1  1  7 15
```
Each entry is checked by following two deterministic maps until first repetition; it is common in the cyclic part, not only the transient. The exact small replay below independently reconstructs all cases. An additional nonminimal elementary separator is 63: a_4=43 modulo 63 and f(43)≡43 mod 63. Thus a later Mersenne equality would require 2^m≡8 mod9 and 2^m≡2 mod7, giving m≡3 mod6 and m≡1 mod3 simultaneously. The two proofs identify finite modular obstructions, unlike invoking all solutions of Ramanujan–Nagell; neither replaces the dyadic valuation result.

## Replay
```js
let checks=0;
for(let p of [2,3,5,7,11,13])for(let a=2;a<=7&&p**a<=250000;a++){
 let M=p**a,f=x=>(x*x-x+1)%M;
 for(let t=1;t<a;t++)for(let z=1;z<=Math.min((p-1)*3,20);z++)if(z%p){
  let x=(1+p**t*z)%M,period=p**Math.max(0,a-2*t),seen=new Set(),y=x;
  for(let n=0;n<period;n++){
   if(seen.has(y)||(y-x)%p**Math.min(a,2*t)!==0)throw Error("orbit");
   seen.add(y);y=f(y);checks++;
  }
  if(y!==x||seen.size!==period)throw Error("period");
 }
}
console.log(checks); // 120112
function cyc(seed,F){
 let a=[],map=new Map(),x=seed;
 while(!map.has(x)){map.set(x,a.length);a.push(x);x=F(x)}
 return a.slice(map.get(x));
}
for(let m=2;m<=17;m++){
 let s=cyc(2%m,x=>(x*x-x+1)%m),p=cyc(2%m,x=>2*x%m).map(x=>(x+m-1)%m);
 if(s.some(x=>p.includes(x))!==(m<17))throw Error("separator");
}
```

## Sources and typed connections

- [Unit-thinned binary fractal isometry](https://github.com/eliottcassidy2000/math/commit/ed6679cb57c9ad4e3cf6d554513a437c75b2ddaa) controls a local first differing digit independently of integer growth; the Sylvester time coordinate has the same separation law after scaling by p^(2t).
- [Primitive-port Egyptian fraction reciprocity](https://github.com/eliottcassidy2000/math/commit/cadd06015a0e8e7b8361be99064c67a0e9c7dbb5) retains factored denominators before aggregating a reciprocal sum. Here the exact telescoping remainder gives the valuation t in the product, and the time derivative supplies the additional t.
- [Skew-Sylvester Mersenne tournament tower](https://github.com/eliottcassidy2000/math/commit/1bb7638704d0d03a0f91ac69784626f58c460f73) is a different recurrence (doubling a skew matrix). The residue separator is a reason to distinguish these two named towers rather than treating identical early values as an encoding equivalence.
- [The peer dyadic clock](https://github.com/eliottcassidy2000/each-problem/commit/b9df297262f4eefec0d3fae20e5835627aeca79d) already proves all-Mersenne separation and the dyadic time isometry. The additional prime-power balls and minimal static separator are the new statements; both are exact and not a primality inference.
