# S52: exact gamma parity tariff and the nine-divisible 7+2 branch

Archive actual [S52 close](https://github.com/eliottcassidy2000/math/commit/6e619ded263bc9dec7f0b3937a4bf81ebe55ee9c). This extends our [half-step collision calculation](https://github.com/eliottcassidy2000/each-problem/commit/19a86ef16742152ccf8a1e6b8fd80dd4a1d2e2ab) and [uniform seven-divisible measure theorem](https://github.com/eliottcassidy2000/each-problem/commit/04f3a5ae785098b7b7ada367f757ce2a3cde0d6e), not an unrestricted LRC theorem.

**Theorem.** Any 13 distinct positive integral speeds having exactly seven multiples of 14, exactly two additional odd multiples of 7, and four speeds prime to 7 has strict safe-time measure at threshold 1/14 at least 1/1911. No height bound or template for the seven multiples is needed. More generally for e=5,6,7 multiples of 14 and two odd multiples of 7, the bound is
```
(e-4)/14 * [1-e/7+(e-1)/91 - C(a,b)]
```
where the two half-step speeds are 7a,7b and C is their exact opposite-parity collision mass. The bracket is uniformly positive at all three values. A second refinement: C(a,b)=0 precisely for reduced unordered ratios 1:3 and 1:5 (distinct speeds); every nonzero value is between 2/105 and 4/63, both sharp, at reduced ratios 3:5 and 1:9 respectively.

**Proof.** Write t=(x+j)/14, 0<=x<1, j=0,...,13. On a phase where the seven (or e) divided speeds v/14 are safe, all 14 shifts pass those clocks. If 7 does not divide v, an odd v permutes the 14 grid labels and the forbidden arc of length 2/14 hits at most two adjacent phase labels; their preimages have opposite parity. An even v has an exactly seven-point grid in each parity, and the forbidden interval hits at most one in each. Thus each of the 11-e ordinary residuals forbids at most one label in each parity (ignoring finitely many boundary values for strict clearance). This improves the old gamma weight-four tariff for even outsiders: they have weight at most two, exactly one per parity generically.

For odd a, speed 7a forbids either all even labels, all odd labels, or none. The only way two such speeds block both parities is an opposite collision. The sharp pair overlap lemma from the seven-divisible theorem gives each pair of divided speeds bad overlap >=1/91. Appending the e-1 other danger sets to one fixed danger set gives core-safe mass >=1-e/7+(e-1)/91. On every such phase outside C, at least one parity remains free, and at least 7-(11-e)=e-4 of its seven labels survive. Integrating the 14-fibre yields the claimed bound. At e=7 the core safe lower bound is 6/91, and subtracting 4/63 gives 2/819; multiplying by 3/14 gives 1/1911. For e=5,6 the core lower bounds 30/91 and 18/91 exceed 4/63 as well.

**Sharp lower collision bound.** Divide a,b by gcd to get distinct odd coprime A<B. The exact previous pair formula is
```
C(a,b)= 2/(7AB) sum_{d>=1 odd} max(0,min(2A,2B,A+B-7d)).
```
It vanishes iff A+B<=7, giving (1,3),(1,5). On the normalized x/2 circle the even-vs-odd collision consists of two equal disjoint pieces. By Fourier orthogonality for the radius-1/14 danger indicator and |fhat(j)|<=1/(pi|j|), each piece differs from 1/49 by <=1/(3AB). Thus |C-2/49|<=2/(3AB). For AB>=31, the lower bound is strictly above 2/105; for AB>=30, the upper bound is strictly below 4/63. The remaining finite bank gives the extremizers, checked below. This sharp positive gap is additional to the previous upper bound.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let hi=[0,1],lo=[1,1],hix=[],lox=[],zeros=[];
for(let A=1;A<31;A+=2)for(let B=A+2;A*B<31;B+=2)if(gcd(A,B)===1){
  let n=0,d=7*A*B;
  for(let j=1;7*j<A+B;j+=2)n+=2*Math.max(0,Math.min(2*A,2*B,A+B-7*j));
  if(!n){zeros.push([A,B]);continue}
  if(n*hi[1]>hi[0]*d){hi=[n,d];hix=[[A,B]]}else if(n*hi[1]===hi[0]*d)hix.push([A,B]);
  if(n*lo[1]<lo[0]*d){lo=[n,d];lox=[[A,B]]}else if(n*lo[1]===lo[0]*d)lox.push([A,B]);
}
if(hi[0]*63!==4*hi[1]||lo[0]*105!==2*lo[1]||
 JSON.stringify(hix)!=="[[1,9]]"||JSON.stringify(lox)!=="[[3,5]]"||
 JSON.stringify(zeros)!=="[[1,3],[1,5]]")throw Error("extrema");
```

This is an all-height physical strict witness family, including the e=7 case even where the old numerical gamma inequality had no slack. The next obstruction is the marked three-halfstep union: can its collision mass be bounded below the *actual* seven-core safe measure, not just by three times the pair cap?
