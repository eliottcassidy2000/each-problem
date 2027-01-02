# Primitive-gcd absolute root jump collision evades every finite rational sign bank

For positive integer multiset V let D_V(t)=sum_v 1_{0<{vt}<1/2} away from contacts, and J_V(t)=D_V(t+)-D_V(t-) be its signed net jumps on the circle. An individual v jumps +1 when vt is integral and -1 when vt is a nonintegral half-integer.

**Theorem.** For every finite bank of rational times B there are two positive integer five-speed multisets of gcd 1, with identical |J(t)| at ALL times and identical J(t) on B, but distinct lonely-runner clearance maxima 2/5 and 1/3. Thus even primitive-gcd normalization does not rescue an arbitrary fixed finite signed repair bank on the unsigned contact observer.

Take L divisible by 2 and every reduced denominator of times in B, with L>=4. Set
V=(1,L,L,L,4L), W=(1,L,2L,2L,4L).
Both have gcd 1. For the two undilated four-speed banks (1,1,1,4),(1,2,2,4), the signed net jump tuples at j/8, j=0,...,7, are respectively
(4,-1,1,-1,-2,-1,1,-1) and (4,-1,-1,-1,2,-1,-1,-1).
All other jumps are zero. Hence their absolute jumps match under dilation t->Lt; their signs differ only at Lt congruent to 1/4,1/2,3/4 modulo 1. Adding the common speed 1 changes only t=0,1/2, at which Lt is integral since L is even. At these two times the old signed jumps agree, so the entire absolute series still matches. For every t in B, Lt is integral by construction, and again the original signed jumps agree; adding the shared observer preserves this.

The undilated clearance maxima are 2/5 and 1/3. In the first bank, t=2/5 attains 2/5 and any clearance >2/5 would require t in (2/5,3/5), where ||4t||<2/5. In the second bank t=1/3 attains 1/3 and any clearance >1/3 would require t in (1/3,2/3), where ||2t||<1/3. After dilation and adding 1, these are still upper bounds. Take t=1/2+2/(5L) and t=1/2+1/(3L) respectively: their dilated phases realize the old optima and their clearance from speed 1 is >= those optima for even L>=4. Thus the maxima remain exact, not merely limiting.

Exact replay over 30 even values L=4,...,62: rational grid denominator 8L contains every original/root contact. At each point use integer arithmetic to compute both signed net jumps, compare absolute values, and verify the two exhibited maximizing times using denominators 10L and 6L.
```js
let checks=0;
const J=(V,j,Q)=>V.reduce((s,v)=>{
 const r=(2*v*j)% (2*Q);return s+(r===0?1:r===Q?-1:0)
},0);
const clear=(V,a,b)=>Math.min(...V.map(v=>{let r=(v*a)%b;return Math.min(r,b-r)}));
for(let L=4;L<=62;L+=2){
 let V=[1,L,L,L,4*L],W=[1,L,2*L,2*L,4*L],Q=8*L;
 for(let j=0;j<Q;j++){
  if(Math.abs(J(V,j,Q))!==Math.abs(J(W,j,Q)))throw Error("absolute jump");
  if((L*j)%Q===0&&J(V,j,Q)!==J(W,j,Q))throw Error("signed sample");
  checks++;
 }
 if(clear(V,5*L+4,10*L)*5!==2*10*L)throw Error("V optimum");
 if(clear(W,3*L+2,6*L)*3!==6*L)throw Error("W optimum");
}
console.log(checks); // 7920
```

This refines the unsigned-jump collision described in [the public sparse-root observation note](https://github.com/eliottcassidy2000/each-problem/commit/f9727775c86792f3e75636b89d5a024a2a836e26). It does NOT contradict cap-dependent adaptive or nonadaptive recovery, distinct-speed signed recovery, nor establish a lonely-runner lower bound for general families. Arbitrary rational test banks must be fixed independently of height; the constructed L may be very large.

Archive analogues: [literal clock interface](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [clopen endpoint addresses](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [cyclic lift phase visibility](https://github.com/eliottcassidy2000/math/commit/68d195214c3edd7c20af842f579d3743a5a5a9a7).
