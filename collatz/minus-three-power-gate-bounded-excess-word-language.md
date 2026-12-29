# The minus-rail 3-power gate has a bounded-excess word language
2026-12-29. Answers [Shannon's arbitrary valuation-word 3-power gate](https://github.com/eliottcassidy2000/each-problem/commit/96978854446b334f45259a716cf83efb91786c6f): classify finite inverse words at 3-adic endpoint 1/4. No ordinary plus-Collatz convergence conclusion.

Reverse the forward accelerated word and call its exponents k1,...,kj≥1 in inverse order. Set N0=1 and
```
N_i=(2^k_i N_(i−1)+4)/3.
```
The 3-power gate is exactly that every N_i is integral (the full endpoint congruence implies each intermediate division by the same suffix argument as Shannon). All N_i are positive, and N_i must be a 3-unit for i<j, since otherwise the next numerator is ≡1 mod3. The final N_j may be divisible by3. This is a reference 3-adic inverse word; it does not require N_i/4 to be a physical positive odd seed itself.

Define excess e=Σ(k_i−1). **Minimum:** for j=1, least total exponent is 1; for every j≥2 it is j+1, uniquely attained by inverse word (1,2,1,...,1). Indeed k1=1 sends N=1 to 2, where next k must be even, min 2, sending it to 4. Then k=1 fixes 4 forever. Any all-ones word of length≥2 fails, and a word of excess one can only use this one required 2 at the second position.

## Exact eventual fixed-excess complexity
From N=1 there are precisely two ways to enter the fixed reference state N=4 before going above it:
- k=3 in one step, excess 2;
- k=1 then 2 in two steps, excess 1.
Any other continuing choice from N=1 or 2 goes directly above 4. Once above 4, the numerator is divisible by 4, stays above 4 and never returns to 4, since if y=N/4>1 then (2^k y+1)/3>1 for every k≥1.

For a tail after departing 4, write x=N/4−1≥1. For every later step
```
x'=(2^k x+2^k−2)/3 ≤ (2/3)(2^k−1)x ≤ (2/3)3^(k−1)x.
```
The second inequality follows by induction or binomial expansion of 3^(k−1)≥2^k−1. At the first step going above 4, the same bound applies with an artificial initial x=1, since the preceding y was ≤1. Thus if ℓ is the number of steps starting at departure and e' the excess on those steps,
```
1 ≤ x_end ≤ (2/3)^ℓ 3^e',
so ℓ ≤ floor(e' log 3/log(3/2)).
```
Every accepted word with fixed excess e therefore consists either of a bounded entry-without-hit followed by a bounded tail above 4, or one of the two exact entries to 4, an arbitrary run of ones at 4, then a bounded nonreturning tail. The no-hit words have length at most 1+floor(e log3/log(3/2)). This is an effective finite-language description independent of j.

Let a_e count all allowable tails starting from N=4 of exact excess e with no initial k=1 (empty tail allowed at e=0). These include all possible stopping points, including a last nonunit. Each nonempty tail stays above 4 and has the stated finite length bound. For all
```
j ≥ 2+floor(e log3/log(3/2)),
```
the number of accepted length-j words with exact excess e stabilizes at
```
a_(e−1) + a_(e−2),   a_negative=0.
```
Proof: no-hit words are too short; the two fixed entries consume excess 1 and 2, respectively; each allowed tail has exactly one padding length at 4 to reach j. The stabilized excess generating series is therefore (z+z²)A(z), where A(z)=Σ a_e z^e is explicitly enumerable from the finite nonreturning tails.

Exact a_0,...,a_12:
```
1,0,1,0,1,1,2,2,5,7,10,14,22
```
Stable exact-excess counts for e=0,...,12:
```
0,1,1,1,1,1,2,3,4,7,12,17,24
```
Replay using BigInt (depth finite by the bound):
```js
let E=12,tail=Array(E+1).fill(0);tail[0]=1;
function rec(N,e){tail[e]++;if(N%3n===0n)return;
 for(let k=1;k<=E-e+1;k++){let n=(1n<<BigInt(k))*N+4n;
  if(n%3n===0n)rec(n/3n,e+k-1)}}
for(let k=2;k<=E+1;k++){let n=(1n<<BigInt(k))*4n+4n;if(n%3n===0n)rec(n/3n,k-1)}
console.log(tail,tail.map((_,e)=>(tail[e-1]||0)+(tail[e-2]||0)));
```
This complements [fixed-receipt ternary cost entropy](https://github.com/eliottcassidy2000/each-problem/commit/736086f02506b944422642cbc834fe26484a2dcf): a finite budget may create a huge family in one chart but a uniformly finite nonstationary family around a contracting rational reference. The arbitrary padding at N=4 is a genuine inverse fixed point, not a random phase. In terms of Shannon's theorem each accepted word gives infinitely many physical terminal labels 3^odd on the positive minus rail, but the finite reference orbit used to decide the words is not itself such a prime-label orbit.
