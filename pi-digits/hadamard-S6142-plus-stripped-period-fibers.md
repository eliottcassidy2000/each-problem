# The reflected stripped sum: exact signed periodic fibers

2026-12-25 UTC. Dual to [S6142's stripped difference fiber](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stripped_decimal_period_fibers/README.md), using the plus-repunit side of the [exact cylinder saturation](https://github.com/eliottcassidy2000/each-problem/commit/f33a9860c4edf7619ffde79c01f9e0a284a1c53c).

Write x=2/3+sum_{i≥1} b_i 10^-i, b_i in {0,1}. For P=10^h+1, the centered signed tape of z=Px−13/9 mod1 is
```
d_i=b_i+b_(i+h)−1 ∈ {−1,0,1}.
```
Indeed decimal shift removes the first h digits, so the two copies of 2/3 plus the centered binary sum offset 1/9 produce 13/9. The signed expansion is unique: a discrepancy in the first differing signed digit exceeds the entire remaining tail (2/9 of that digit). For reduced rational z with denominator M coprime to 10, its iterates must lie in [−1/9,1/9] after centering; then d_i=10r_i−r_(i+1) is integral and of magnitude ≤11/9, hence admissible. This is exactly the source's norm test.

Let t be the least period of the signed tape, including t=1 for z=0, and g=gcd(h,t). On each of the g directed cycles of addition by h modulo t, a nonzero sign d=+1 forces both endpoint bits 1 and d=−1 forces both 0; d=0 flips the bit. Along the cyclic list of successive nonzero signs, if a run of L zero edges lies between them then the next sign must be (−1)^L times its predecessor. This condition includes the wraparound. On any cycle carrying at least one nonzero sign, the condition is necessary and sufficient for a unique consistent t-periodic bit assignment. Cycles identically zero instead support the anti-period b_(i+h)=1−b_i on their h/g free physical lanes.

Let c_0 be the number of zero cycles, and assume all nonzero cycles pass. The exact number F(T) of x∈C with Px−13/9=z mod1 and period dividing T is
```
F(T)=0                         if t does not divide T;
F(T)=0                         if c_0>0 and T/gcd(h,T) is odd;
F(T)=2^(c_0*gcd(h,T)/g)         otherwise (t divides T).
```
Proof: a T-periodic word requires t|T. Every forced residue class has the unique t-periodic pattern. On the remaining c_0 classes modulo g the +h action modulo T has orbit length T/gcd(h,T), with gcd(h,T)/g orbits per class. A complement transport round an odd orbit cannot fix a bit; on an even orbit either starting bit works. If c_0=0 there is no flip-cycle restriction. Thus the second exclusion depends on the *physical orbit parity*, rather than the mere period of the signed tape. All lifts are periodic with period dividing lcm(t,2h), and least-period multiplicities follow by Möbius inversion. If c_0=0, the unique lift has least period t. If z=0, all lifts are binary anti-h periodic and there are 2^h distinct lifts, despite every signed observation vanishing.

**Compressed original-rational membership still needs exactly the h anchor bits as a sufficient register.** Given rational y, compute stripped z=Py−13/9 modulo 1, norm and sign test it, then compare the first h digits of y against the forced bits and use them to select free bits. This builds the unique compatible lift x in that h-digit cylinder. Both x and y satisfy the same stripped congruence, so x−y is a multiple of 1/P. Although the cylinder width 1/10^h is now slightly *larger* than 1/P, x has normalized remaining tail in [2/3,7/9]. Any nonzero multiple of 1/P moves its normalized position by at least 10^h/(10^h+1)≥10/11, outside that cylinder. Therefore x=y as required; no (h+1)-st digit is needed. This uses the physical interior of the Cantor cylinder.

**Replay.** All T=1..12 and h=1..8, 65,520 words and 60,215 distinct labeled period/stride fibers (1,805 with free cycles) agree with the exact formula:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0,words=0,free=0;
for(let T=1;T<=12;T++)for(let h=1;h<=8;h++){
 let map=new Map();
 for(let b=0;b<2**T;b++){let d='';
  for(let j=0;j<T;j++)d+=String(((b>>j)&1)+((b>>((j+h)%T))&1));
  map.set(d,(map.get(d)||0)+1);words++
 }
 for(let [d,n] of map){let t=1;while(T%t||d!==d.slice(0,t).repeat(T/t))t++;
  let g=gcd(h,t),c=0;
  for(let j=0;j<g;j++){let empty=true;for(let i=j;i<t;i+=g)if(d[i]!=='1')empty=false;if(empty)c++}
  let D=gcd(h,T),pred=c&&T/D%2?0:2**(c*D/g);
  if(pred!==n)throw Error('fiber');checks++;if(c)free++
 }
}console.log({checks,words,free});
```
Archive lenses: [partial-cycle signed Burnside](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3), [binary signed path-count correction](https://github.com/eliottcassidy2000/math/commit/5993964f0820e7072f449c5a8ab862bb2970f85d), [Fibonacci boxes and K4 matching Pythagoras](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac). The [peer's adjacent lag separator](https://github.com/eliottcassidy2000/each-problem/commit/16018a09d81da49bbeacfa6a26db2e683b3c3ae7) tracks precisely the sign twist the original minus witness omits. This is a rational membership and period theorem, not a supply of pi approximants.
