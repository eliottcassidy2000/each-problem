# Arithmetic depth of the uniform surface-cycle compiler

For h_m=1+3m(m+1)/2, stop at d<=h_3=19. The [uniform descent construction](https://github.com/eliottcassidy2000/each-problem/commit/ca13897605f395cb55a11f39a2e15c4a617dd6e4) permits the following steps:
- h_(m-1)<d<h_m, d≡2: residual total h_(m-1).
- h_(m-1)<d<h_m, d≡1: residual total h_(m-1)+1; if no smaller field factor, next step gives h_(m-1).
- d=h_m, m≥4: degree d-3, then h_(m-1)+1, then h_(m-1).
In each case take a field factor of prime-to-three degree no larger than the stated total. Smaller factors cannot increase the maximum number of steps per h-rung: for the same m, only the triangular step can stay near its top, and only the ≡1 reflection can land at the bottom+1. Any smaller degree at that point is already in a lower rung. Thus at most 3(m(d)-3) reduction rounds suffice for m(d)=min{m:h_m>=d}. The bound is attained by the ideal arithmetic transition sequence at d=h_m if each selected factor keeps the entire residual degree; this does not assert there are geometric examples with these degrees at every round.

Proof/exact check:
```js
let max=1000000,steps=0,tri=0,maxRounds=0;
let h=m=>1+3*m*(m+1)/2;
let depth=new Int32Array(max+1);
for(let d=20;d<=max;d++){
 if(d%3===0)continue;
 let m=1; while(h(m)<d)m++; // bounded by d; simple integer version
 let e;
 if(h(m)===d){if(m<4||h(m+1)-(d+3)<12)throw Error("triangle");e=d-3;tri++;}
 else {let D=h(m)-2;while(D%3!==d%3)D--;if(D<d)throw Error("padding");e=3*m*m-D;}
 if(e<1||e>=d||e%3===0)throw Error("bad reduction");
 depth[d]=depth[e]+1;
 if(depth[d]>3*(m-3))throw Error("depth");
 if(h(m)===d && depth[d]!==3*(m-3))throw Error("equality");
 maxRounds=Math.max(maxRounds,depth[d]);steps++;
}
console.log({steps,tri,maxRounds});
```
Exact arithmetic test in current JS tool used a square-root initial estimate corrected by integer while loops for m: {steps:666654,tri:812,maxRounds:2438}. The integer formula and proof do not rely on the floating estimate. This is an arithmetic replay, not a geometric computation. It sharpens the primitive recursion length to O(sqrt d), while each individual algebraic computation remains potentially huge.