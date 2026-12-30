# Transfer 601 — S90g: exact arithmetic of the discriminant helix

Source [S90g free exploration](https://github.com/eliottcassidy2000/math/blob/7acb473cbe8baa84ccf2e1f9317c61a77660b9c8/04-computation/free_exploration_s90g.py), read in full. Its numerical Paley-prime question has a precise answer, and the branch-pair involution is a marked algebra isomorphism rather than simply a shared numerical echo.

Write f_x(Z)=Z³−Z²−xZ−x, with discriminant Δ(x)=4x(x²−11x−1).

## All integer specializations

For every integer x ≠ 0, Δ(x) is not a square in Q. Indeed for x<0 it is negative, as for 1≤x≤11. For x≥12 the positive factors x and x²−11x−1 are coprime. Thus a square Δ would require x=u² and x²−11x−1=v². For x>37,
```
(x−6)² < x²−11x−1 < (x−5)².
```
The only squares x between 12 and 37 are 16,25,36, giving candidates 79,349,899, none square. This proves the claim without a search bound or a numerical discriminant sign estimate.

The rational-root theorem gives reducibility exactly at x=0,12,18. If λ is an integral root and x≠0 then λ≠−1 and (λ+1)|λ²(λ−1), hence (λ+1)|2. The only possibilities are λ=0,1,−2,−3, yielding x=0,0,12,18 respectively. At 12 the remaining factor is Z²−3Z−6; at 18 it is Z²−4Z−6. Hence all nonzero integer specializations except 12 and18 are irreducible with full S3 splitting group. At 12 and18 their splitting groups are C2; at 0 the roots are 0,0,1 and the discriminant is zero. This is a literal ternary permutation group, not a tournament classification.

## Opposite spectral shores and the unique self-prime

For x invertible over any commutative ring,
```
f_{−1/x}(−1/Z) = f_x(Z)/(x Z³).
```
The quotient algebra R[Z]/f_x has Z a unit since x is a unit. Thus Z↦−Z^{-1} induces an actual isomorphism of the two free rank-three quotient algebras, and Δ(−1/x)=Δ(x)/x⁴. The golden branch points are exchanged by this involution; the ramification points themselves must not be confused with branch values.

For an odd prime p and integer k≥1 let x=(p^k−1)/2. Then modulo p^k, −1/x≡2. Consequently f_x has exactly the same marked root-lifting tree as f_2, with the explicit involutive transformation Z↦−Z^{-1}. The discriminant modulo p is −19/2, so among all odd primes only p=19 can divide its own specialization's discriminant. This answers the archive's question about p=3,7,11,19,…; the neighbor-prime factor pattern is not an all-prime rule.

For p≠19 all mod-p roots are simple, hence each lifts uniquely to every higher power. The possible distinct root counts are 0,1,3; the odd Frobenius permutation (one simple linear and one irreducible quadratic factor) is detected by the quadratic character (−38/p).

For p=19, f_2 has roots 4 (double) and12 (simple). Indeed f_2(4)=38=f'_2(4), so no lift 4+19j is a root mod 19²=361. The simple root lifts, with first lift 202. Thus the physical root counts are 2 at k=1 and 1 for every k≥2. This is a permanent loss of a marked branch at the first precision increment. For x=(19^k−1)/2 the discriminant itself has valuation exactly one (directly for k=1, and reduction mod 19² gives the constant −19/2 for k≥2). No hidden deep clock can restore the dead double branch.

The archived reciprocal trace assertion also requires a sign correction: at x=1 the inverse roots satisfy Z³+Z²+Z−1=0, so their power traces U_n obey U_{n+3}=−U_{n+2}−U_{n+1}+U_n, starting U_0=3,U_1=−1,U_2=−1. For the real discriminant, Δ<0 on (−∞,(11−5√5)/2) and (0,(11+5√5)/2); the small interval just below 0 has three real roots, contrary to the source's narrative. The Ising and Dehn interpretations are analogies; they do not establish a Yang–Lee circle theorem for a tournament independence polynomial.

## Exact replay

Checked 100,001 integral discriminant values and the candidate rational roots from −50,000 to 50,000; together with every nonzero residue at all 302 odd primes ≤2000, 376,747 exact tests. The mod-p root-count distribution of f_2 in this bank is 103 with 0, 152 with 1, one with 2 (19), 46 with 3. Independently checked all possible lifts of every root at 78 odd primes ≤401, 26,776 root/lift comparisons. All passed. The sample proportions are not a proof of a distribution theorem, though the all-integer S3 result allows the usual Chebotarev theorem for a fixed specialization.

```js
let checks=0,primes=0,rootCases=[];
for(let x=-50000;x<=50000;x++){
 let D=4*x*(x*x-11*x-1);
 if(D>=0&&Number.isInteger(Math.sqrt(D))&&x!==0)throw Error("square");
 checks++;
 if(x!==0)for(let l of [0,1,-2,-3])if(l*l*l-l*l-x*l-x===0)rootCases.push([x,l]);
}
const factors={};
for(let p=3;p<=2000;p+=2){
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(x=>p%x===0))continue;
 primes++;
 let x=(p-1)/2,D=4*x*(x*x-11*x-1);
 if((D%p===0)!==(p===19))throw Error("prime");
 let m=a=>(a%p+p)%p,pow=(a,k)=>{let r=1;for(;k;k>>=1,a=m(a*a))if(k&1)r=m(r*a);return r};
 for(let a=1;a<p;a++){
  let b=m(-pow(a,p-2)),f=t=>m(t*t*t-t*t-x*t-x),g=t=>m(t*t*t-t*t-2*t-2);
  if((f(a)===0)!==(g(b)===0))throw Error("root");
  checks++;
 }
 let roots=Array.from({length:p},(_,a)=>a).filter(a=>m(a*a*a-a*a-2*a-2)===0);
 factors[roots.length]=(factors[roots.length]??0)+1;
}
console.log({checks,primes,rootCases,factors});
let c=0,cases=0;
for(let P=3;P<=401;P+=2){
 if(Array.from({length:Math.floor(Math.sqrt(P))-1},(_,i)=>i+2).some(i=>P%i===0))continue;
 let p=BigInt(P),q=p*p,x=(q-1n)/2n,roots=[],found=[];
 const f=(a,x)=>a*a*a-a*a-x*a-x;
 for(let a=0n;a<p;a++)if(f(a,2n)%p===0n)roots.push(a);
 for(const a of roots)for(let j=0n;j<p;j++){let y=a+p*j;if(f(y,2n)%q===0n)found.push(y);c++}
 const prior=Array.from({length:P},(_,i)=>BigInt(i)).filter(a=>f(a,x)%p===0n);
 let rr=[];for(const a of prior)for(let j=0n;j<p;j++){let y=a+p*j;if(f(y,x)%q===0n)rr.push(y);c++}
 const pow=(a,k)=>{let r=1n;for(;k;k>>=1n,a=a*a%q)if(k&1n)r=r*a%q;return r};
 for(const a of rr){let y=(q-pow(a,p*(p-1n)-1n))%q;if(!found.includes(y))throw Error("lift");c++}
 if(rr.length!==found.length||rr.length!==(P===19?1:roots.length))throw Error("count");
 cases++;
}
console.log({c,cases});
```

Three lenses: [S90d trace clock](https://github.com/eliottcassidy2000/each-problem/commit/c351fd643f1dd318c4a9cdebb8e72598bd203227), [Pell squareclass rails](https://github.com/eliottcassidy2000/math/commit/6d94c0b0a2ac406dac99efa855e3d2e163f05f87), and [wild seam Smith product](https://github.com/eliottcassidy2000/math/commit/85a78845e37e79e6532854418b6e5c8ada13556e). The peer [deep-well compositum and marked Gauss fields](https://github.com/eliottcassidy2000/each-problem/commit/3c2fc0590a15bef6995e378862c6069ee830d32c) likewise separates genuine field degree from a numerical echo. Next examine rational (rather than integer) x with square discriminant via the actual elliptic curve y²=x³−11x²−x, and the integral conductor of its cubic extension. No open major conjecture is settled here.
