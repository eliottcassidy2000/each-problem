# Inverse spectrum and marked time denominators of the Goddyn–Wong ladder

Jan 2, 2027. Builds on the [all-multiplier theorem](https://github.com/eliottcassidy2000/each-problem/commit/7404ce22b792479924fe866c508dd7c5f0c51786) and [S38 composite-denominator transfer](https://github.com/eliottcassidy2000/each-problem/commit/dfd9ae60c6e64b150eac5c6c682c9141a99e4fe4). The following inverts the entire ladder (all k and all b), not just the numerator-three rung.

Let S(k,b)={1,...,k−1,k+1,bk}, k>=3,b>=2, and j(k) the least prime not dividing k. The source theorem gives max(1/(k+2), b/(bk+j(k))). Call the second branch strict when 2b>j(k). Fix a reduced fraction a/q, a>=2, q>0, gcd(a,q)=1. Write q=ad+r, 1<=r<a. (An integer q/a would contradict gcd=1.) Then every representation of this fraction as a strict maximum is on the following list, with invalid k<3 discarded:
1. k=d. If r=1, take b=a j(d), always. If r>1, take b=a exactly when j(d)=r.
2. k=d−1. Take b=a exactly when j(d−1)=a+r.
There are no others.

Indeed 0<j(k)/b<2 forces k<q/a<k+2, so k=d or d−1. Let g=gcd(b,j(k)). Since j(k) is prime, g=1 or j(k). In the first case a=b, q=ak+j(k); in the second b=a j(k), q=ak+1. Conversely each listed case has the stated reduced maximum and 2b>j(k). This is an exact all-height two-candidate algorithm. In particular 4/51 and 5/63 are absent from this entire family, not just k=12: both have d=12,r=3, while j(12)=5 and j(11)=2. The absence in the full Lonely Runner spectrum is NOT implied.

## Exact conductor and densities per numerator

For each prime p define P_p=product of primes <p (P_2=1). Then j(k)=p iff P_p|k and p does not divide k; the density is delta_p=(p−1)/(p P_p). Set delta_x=0 if x is not prime. For r=1 every d>=3 works. For r>1, coprime to a:
- r=2: density 1/2 in d. If a+2 is prime, the second branch is contained in the first, since j(d−1)=a+2>=3 forces d odd.
- r>2: density delta_r+delta_(a+r). When both primes occur, their progressions are disjoint because both require an even k (d vs d−1). For composite r only the second progression can occur.
These are exact periodic residue conditions, not heuristic densities. Sum over r coprime to a and divide by a for the density among all positive integer denominators q. If r=1, a second representation occurs precisely on j(d−1)=a+1, hence on density delta_(a+1) of the d's. If r=2, two representations occur on density delta_(a+2). There are no other two-representation fibers. Small boundary exclusions do not affect densities.

In particular for every numerator a>=2 and every D coprime to a there are arbitrarily large strict maxima with reduced denominator divisible by D: choose d with ad+1=0 mod D, using the r=1 branch. This gives arbitrary composite denominator complexity for EVERY numerator, even when a particular first-gap rung has a more restrictive conductor.

## Distinguish clearance from the reduced witness time

For a strict maximum H=b/(bk+j), write j=j(k), take the unique c in 1,...,k−1 with cj=1 mod k. The source Farey-slope argument shows that any maximizing time modulo one must lie in a denominator-sum-k gap, at the side with least slope j. A slope 1 boundary cannot attain the maximum: its bound b/(bk+k+1) is strictly smaller. On the selected side equality forces displacement H/(bk). Each side's mediant is uniquely named by cj=1 mod k (or its reflection). Hence exactly two reflected times maximize:
t= (c(bk+j)−1)/(k(bk+j)), and 1−t.
The numerator n=(c(bk+j)−1)/k is integral and coprime to D=bk+j because kn=cD−1. Thus the *reduced witness-time denominator is D*, whereas the clearance denominator is q=D/gcd(b,j).
- For r=1 and k=d the reduced time denominator is j(d)q, strictly larger than q.
- For all other listed representations it is q.
If r=2 has two representations, both have the same time denominator q but their reflected pairs are disjoint. In fact their numerators satisfy k n=-1 mod q and (k−1)n'=-1 mod q. Equality n'=n would force n=0 mod q. Equality n'=-n would force n=-2 mod q, then q|2k−1, impossible since q=ak+2 and a>=3 in this double-fiber case.
If r=1 has two representations, the distinct reduced time denominators already separate the pairs. Thus the clearance can forget an entire distinct physical time class even in this simple family.

## Replay

Enumerate all reduced a/q with 2<=a<=50 and 1<=q<=4000. Compare the inverse classification to forward evaluation of the exact ladder formula (only b=a or b=a j(k) can reduce to numerator a; all k strictly below q/a). 118,710 reduced fractions, 20,689 realized, 1,020 double fibers, zero discrepancies; all others absent within this family. Examples: 3/23 occurs for (k,b)=(7,3),(6,3); 4/51 and 5/63 do not occur. This replay checks inversion of the proved formula, not independent optimization over unrestricted speed sets.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function j(k){for(let q=2;q<k;q++)if(gcd(q,k)===1)return q;throw Error(k)}
let checks=0,total=0,multiple=0;
for(let a=2;a<=50;a++){
 let N=4000,bank=new Map();
 for(let k=3;k<=N/a;k++){let J=j(k);for(let b of [a,a*J]){
 let D=b*k+J,g=gcd(b,D);if(b/g===a&&2*b>J&&D/g<=N){
 let q=D/g;if(!bank.has(q))bank.set(q,[]);bank.get(q).push([k,b])}}}
 for(let q=1;q<=N;q++){if(gcd(a,q)!==1)continue;
 let d=Math.floor(q/a),r=q%a,out=[];
 if(d>=3){let J=j(d);if(r===1)out.push([d,a*J]);else if(r===J)out.push([d,a])}
 if(d-1>=3&&r+a===j(d-1))out.push([d-1,a]);
 if(JSON.stringify(out.sort())!==JSON.stringify((bank.get(q)||[]).sort()))throw Error('inverse');
 checks++;if(out.length){total++;if(out.length===2)multiple++}
 }}
if(checks!==118710||total!==20689||multiple!==1020)throw Error('counts')
```

Three archive lenses: [robust quartic phase time window](https://github.com/eliottcassidy2000/math/commit/6d91ee00282b2881fcf5d48d2cd6b17f0238487c) separates read margin and sample time; [Petersen cuff double](https://github.com/eliottcassidy2000/math/commit/12990671b75180477e70756b43697d6f270bbebd) retains orientation lost by a twofold quotient; [tripartite inverse modulus](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1) isolates the inverse image at a fixed scalar. These are structural parallels only. This result is an inversion of a proved restricted family, not a proof of unrestricted LRC or global spectrum exclusions.
