# Transfer 706 — the minimal mixed-depth Cayley four-clock

[KPS S116n7](https://github.com/eliottcassidy2000/math/commit/1b1f6e0f671139e00f813c8c470bf18cbc84d0e2) relates the Cayley period four to the parity shift 21 mod42 and the number 84. These numbers do not in themselves identify a surface automorphism action. The real projective Cayley transformation Q(x)=(x+1)/(1−x) has order four; at the bad prime 2 its ordinary finite projective reduction does **not** define a permutation. There is nevertheless a sharp, smallest finite-information repair, and it gives a genuine parity-switching period clock.

## The minimal invariant finite read at 2

On primitive homogeneous coordinates (x,y)∈Z₂² up to multiplication by a unit, set Q[x:y]=[x+y:y−x]. For a≥1 write O_a for the opposite-parity primitive classes modulo 2^a and I_a for the both-odd classes modulo 2^a. Then the **coarsest Q-invariant equivalence refining ordinary projective depth a** has finite state space
```
X_a = O_a ⊔ I_(a+1).
```
It has 2^(a+1) states, with Q interchanging the two summands and every orbit having exactly four states. There are therefore 2^(a−1) cycles. This is a genuine finite permutational repair, not an involution on the original parity bit alone.

Proof. For primitives z,z' define projective agreement depth v₂(det(z,z')). Equality to depth a is precisely congruence of their projective lines over Z/2^a (use a unit coordinate). The unnormalized Q matrix has determinant 2; its output is primitive for opposite-parity input, and has exact common factor 2 for a both-odd input, since exactly one of the sum and difference is divisible by 4. After removing that common factor, for two inputs in the same parity sector, Q changes agreement depth by +1 on O and by −1 on I. This identity is exact, including infinite depth. Thus depth a on O determines depth a+1 on I and vice versa. These are exactly the readouts of the proposed finite quotient. If any invariant equivalence refines uniform depth a and identifies two I-inputs agreeing only to depth a, their Q-images agree only to depth a−1, contradicting the uniform refinement. Hence it must retain at least depth a+1 on that sector; no further precision is required because our mixed relation is invariant.

There are 2^a opposite-parity projective classes at depth a (a unit coordinate, other coordinate even, both possible charts), and 2^a both-odd classes at depth a+1 (unit-coordinate chart with odd numerator). The chart of Q² is [−y:x] up to a unit. On O the two parities swap, so Q² has no fixed state. On I, fixed would require x²+y²≡0 mod 2^(a+1), impossible already mod4 because both coordinates are odd. Q itself switches sectors. Q⁴ is the identity on projective space since its matrix fourth power is −4I. These facts prove the full four-cycle decomposition.

Notice that neither Q nor parity itself creates information; differing cancellation depths determine which input digit must be kept. Uniform projective precision a+1 on *both* sectors would use 3·2^a states, an unnecessary factor 3/2 over the minimal mixed quotient.

## Odd primes and the CRT product

At p odd the same matrix is invertible over Z/p^e. Its fixed projective points, and also the fixed projective points of Q², are exactly affine roots x²=−1, since Q²[x:y]=[−y:x]. Both coordinates must be units at a fixed point (otherwise their squares cannot sum to zero). The two roots lift uniquely for p≡1 mod4; none exist for p≡3 mod4. Hence P¹(Z/p^e), size p^e+p^(e−1), has two fixed points in the split case and otherwise zero, with all remaining orbits of length four. For an odd composite N≥1 take the CRT product; size ∏_(p^e||N)(p^e+p^(e−1)), and fixed count 2^ω(N) if each prime is 1 mod4, zero otherwise (N=1 is the trivial point). All other orbits have length four.

For 2^a N and the minimal mixed 2-adic refinement, combine X_a with those odd factors. Every orbit has length four because the mixed 2-adic factor has no shorter orbit. The state count is 2^(a+1)∏_(p^e||N)(p^e+p^(e−1)). At a=1 and N=21 this is 128, not 84; the exact order-four clock does not identify the Hurwitz bound by multiplying a scalar residue count.

## Replay (exact modular arithmetic)
```js
let checks=0;const mod=(x,m)=>(x%m+m)%m;
function inv(x,m){let a=mod(x,m),b=m,u=1,v=0;while(b){
 let k=Math.floor(a/b);[a,b]=[b,a-k*b];[u,v]=[v,u-k*v]
}if(a!==1)throw Error("inv");return mod(u,m)}
function canon(p,m,x,y){x=mod(x,m);y=mod(y,m);
 return y%p?[mod(x*inv(y,m),m),1]:[1,mod(y*inv(x,m),m)]
}
function mix(a,x,y){
 let m=2**a,s=x+y,t=y-x;
 if((x^y)&1)return canon(2,2*m,s,t);
 return canon(2,m,s/2,t/2);
}
for(let a=1;a<=10;a++){
 let m=2**a,v=[];for(let x=0;x<m;x+=2)v.push([x,1],[1,x]);
 for(let x=1;x<2*m;x+=2)v.push([x,1]);
 let keys=new Set(v.map(x=>x.join())),seen=new Set;
 for(let z of v){
  let w=z;for(let k=1;k<=4;k++){
   w=mix(a,...w);
   if(!keys.has(w.join())||(k<4&&w.join()===z.join())||(k===4&&w.join()!==z.join()))throw Error([a,z,w,k]);
   checks++;
  }
  seen.add(mix(a,...z).join());
 }
 if(seen.size!==v.length)throw Error("bij");
}
for(let p of [3,5,7,11,13,17,19])for(let a=1;p**a<=300;a++){
 let m=p**a,v=[];for(let x=0;x<m;x++)v.push([x,1]);for(let y=0;y<m;y+=p)v.push([1,y]);
 let fixed=0;for(let z of v){let w=z;for(let k=1;k<=4;k++){
  w=canon(p,m,w[0]+w[1],w[1]-w[0]);
  if(k===1&&w.join()===z.join())fixed++;
  if(k===2&&w.join()===z.join()&&mod(z[0]*z[0]+z[1]*z[1],m)!==0)throw Error("period2");
  if(k===4&&w.join()!==z.join())throw Error("period");checks++;
 }}
 if(fixed!==(p%4===1?2:0))throw Error([p,a,fixed]);
}
console.log(checks); // 22040
```

## Connections
- [Projective point-plane gluing atlas](https://github.com/eliottcassidy2000/math/commit/d386c4cef4fce7e875298cf570695be16bcb2802) tracks genuine local lattice transformations and their different denominators. The parity-dependent normalization here has an equally literal local coordinate cost.
- [Halved-odd-even projective cycle ledger](https://github.com/eliottcassidy2000/math/commit/2ef2eec20f7e3b215c3f48d9cb0cee5e42dc3b99) warns that the two output parities share a registration, not independent choices; our state-space cardinality reflects that shared mark.
- [Ternary Cayley replay](https://github.com/eliottcassidy2000/math/commit/d75decc61a780dc5e26000d6da953051ee5c23ab) prints an actual two-step return although its header claims period three. The actual projective power, not a name attached to a Cayley-type map, determines its clock.
- [Gauss's oblong all-modulus clock](https://github.com/eliottcassidy2000/each-problem/commit/b5003ffa07ee3624dff3549a6f58ef6ab755f675) retains the genuine local preperiod and unit-root period. This is a different type of bad-prime period recovery: a minimal invariant projective read, not a scalar recurrence with forced primitive-root distribution. No tournament spectrum or Hurwitz equality follows.
