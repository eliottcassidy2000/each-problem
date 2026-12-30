# Shrinking survivor-word veto for sparse cursor anchors: exact finite bank and infinite coverage barrier

Companion to the [exact sparse cursor birth ownership theorem](littlewood-sparse-cursor-birth-seed-ownership.md). This studies a broader arithmetic certificate for excluding possible least unit no-return seeds in a component. It also proves that the certificate family cannot cover all ternary units even if every finite word is admitted.

Let S be the odd 7/4 no-return seed bank, D_j=7j−4K_j. Consider accelerated words w=(k₁,...,k_m), k_i≥1, satisfying
[
 D_j>0\ (1\le j\le m),\qquad 2^{K_m}<3^m .
]
Call these **shrinking survivor preimages**: the prefix debt stays positive, and the forward linear gain G=3^m/2^K is strictly larger than one. Write C=Σ_{j=0}^{m−1}3^(m−1−j)2^K_j. Given odd terminal r, the unique proposed source is u=(2^K r−C)/3^m. It has exact positive odd guards if r is in the ternary legal class and the source is positive, by the earlier exact suffix inverse argument. The unit-source requirement removes one of the three lifts of r≡2^−K C mod3^m to mod3^(m+1): the removed lift solves 2^K r≡C mod3^(m+1). The other two lifts produce a unit u.

For any r∈S with such a positive unit source, u∈S (the prefix debts stay positive and the following debt tail from r is strictly positive). Also u<r by gain>1 and nonnegative carry. Therefore r cannot be the least unit S member of its full component. This is an actual arithmetic veto, not a surrogate probability statement.

For length m,
[
 C/2^K=\tfrac13\sum_{l=1}^m G_{\text{last }l}
 \le\tfrac13\sum_{l=1}^m(3/2)^l=(3/2)^m-1.
]
Thus all these finite formulas are positive once r>(3/2)^m−1. For m≤14, checking positive odd states through 291 suffices to ensure every r∈S is above this cutoff. The finite direct replay below includes that check.

## Exact finite union through length 14

Process lengths increasingly, keeping the two unit-producing target lifts only when not already covered by a shorter prefix cylinder mod3^l. The residue calculations are exact BigInt. Survivors of this union are potential minimal anchors, not verified counterexamples.

| length | shrinking survivor words | newly covered classes at level m+1 | uncovered units at level m+1 |
|---:|---:|---:|---:|
|1|1|2|4|
|2|2|2|10|
|3|3|0|30|
|4|9|2|88|
|5|14|0|264|
|6|43|6|786|
|7|136|28|2330|
|8|241|0|6990|
|9|833|104|20866|
|10|1426|0|62598|
|11|4989|478|187316|
|12|17449|2378|559570|
|13|31065|0|1678710|
|14|113454|10072|5026058|

At length14 the ternary level has 2·3^14=9,565,938 units. Thus the remaining unit measure is 5,026,058/9,565,938≈.52541193556. The first two rows recover the exact ascending-edge owner veto of the companion theorem (the two possible length-two words may yield a previously covered class).

## Infinite family cannot cover all unit classes

For each word at length m there are two admitted lifts mod3^(m+1), occupying conditional unit Haar fraction 1/3^m. Even allowing **every** word of this type, ignoring whether its physical source is positive, the union after length14 can increase its measure by at most Σ_{m≥15} w_m/3^m where w_m is the number of shrinking survivor words.

An independent recurrence counts the words without enumerating their residues. Let F_m(K) count positive-valuation words of length m and sum K satisfying all prefix debts>0. Start F_0(0)=1. For 1≤K≤floor((7m−1)/4),
[
 F_m(K)=\sum_{j=0}^{K-1}F_{m-1}(j).
]
The Riemann sum here is simply the choice of final positive valuation. Then w_m=Σ_{2^K<3^m}F_m(K). The exact integer accumulator in the replay verifies
[
 \sum_{m=15}^{200}w_m/3^m<.21.
]
For m>200 ignore prefix restrictions. The number of positive compositions of total at most K is \binom Km. With θ=log₂3<317/200 and x=7/4, the coefficient bound
[
 w_m/3^m\le \binom{\lfloor θm\rfloor}m/3^m
 \le \left(\frac{(11/4)^θ}{21/4}\right)^m
 <(19/20)^m
]
follows from \binom Km x^m≤(1+x)^K and the integer comparison 11^317·80^200<4^317·399^200. Sum the tail m≥201: 20(19/20)^201<.001, another exact rational comparison.

Consequently the unit complement even after **all finite shrinking survivor-word certificates** has measure greater than .5254119−.211>.31. This is an exact barrier to universal ternary congruence coverage by this restricted certificate family. It does not prove that a positive integer lies in the resulting infinite complement, and does not exclude other smaller physical predecessors (in particular, affine offset can sometimes give u<r even when the linear gain is ≤1). It does not exclude asynchronous joins or use semantic properties of the future beyond r∈S.

## Reproducible exact finite and infinite computations

```js
for(let x=1;x<=291;x+=2){
 let y=x,m=0;
 while(y!==1&&m<1000){y=3*y+1;while(y%2===0)y/=2;m++;}
 if(y!==1)throw Error("cutoff");
}
const M=14,sets=Array.from({length:M+2},()=>new Set()),
 p3=Array.from({length:M+2},(_,i)=>3**i);
for(let m=1;m<=M;m++){
 const q=p3[m+1],inv2=(q+1)/2,p2=[1];
 let maxK=0;while(2**(maxK+1)<p3[m])maxK++;
 for(let i=1;i<=maxK;i++)p2[i]=p2[i-1]*inv2%q;
 let words=0,added=0;
 function rec(j,K,C){
  if(j===m){
   words++;
   const v=Number(BigInt(C)*BigInt(p2[K])%BigInt(q)),a=v%p3[m];
   if(a%3===0)throw Error("nonunit target");
   for(let h=0;h<3;h++){
    let r=a+h*p3[m];if(r===v)continue;
    let covered=false;
    for(let l=1;l<=m+1;l++)if(sets[l].has(r%p3[l])){
     covered=true;break;
    }
    if(!covered){sets[m+1].add(r);added++;}
   }
   return;
  }
  for(let k=1;k<=maxK-K-(m-j-1);k++){
   let l=K+k;if(7*(j+1)-4*l<=0)break;
   let c=3*C+2**K;
   if(!Number.isSafeInteger(c))throw Error("carry width");
   rec(j+1,l,c);
  }
 }
 rec(0,0,0);
 let covered=0;
 for(let l=1;l<=m+1;l++)covered+=sets[l].size*p3[m+1-l];
 let units=2*p3[m];
 console.log(m,words,added,units-covered);
 if(m===14&&!(units===9565938&&units-covered===5026058))throw Error("union");
}
let F=[1n],sum=0n;
for(let m=1;m<=200;m++){
 let max=Math.floor((7*m-1)/4),G=Array(max+1).fill(0n),run=0n;
 for(let K=1;K<=max;K++){run+=F[K-1]??0n;G[K]=run;}
 F=G;
 let lim=0;while(2n**BigInt(lim+1)<3n**BigInt(m))lim++;
 let w=G.slice(0,lim+1).reduce((a,b)=>a+b,0n);
 if(m>=15)sum=3n*sum+w;
}
if(!(100n*sum<21n*3n**200n))throw Error("middle sum");
if(!(2n**317n>3n**200n&&11n**317n*80n**200n<4n**317n*399n**200n))
 throw Error("exponential bound");
if(!(1000n*20n*19n**201n<20n**201n))throw Error("far tail");
if(!(1000n*5026058n>521n*9565938n))throw Error("final complement");
```

## Additional exact first-crossing structure and its pointwise obstruction

The companion S-successor theorem identifies each actual next S state r as the last minimum of the previous seed's positive-date forward debt. Equivalently a legal reverse word at r gives such an S predecessor exactly when its reverse debt stays ≤0 at every proper prefix and first becomes strictly positive at the final letter, with positive physical source. The equivalence follows by subtracting reverse-prefix debt from the final positive debt to recover positive forward prefixes, and the following no-return tail at r then stays above that terminal level. No earlier S state occurs because each proper reverse prefix debt is ≤0.

This is a prefix-free first-crossing family. Its unconditional ternary Haar mean total gain is the 7/4 random-walk probability of ever strictly crossing zero, approximately .8091410707, not the divergent mean of the full record bank. Nevertheless it is not uniformly contractive even after excluding the two ascending types. At actual terminal r=91, the reverse valuation words (2,2,1) and (4,1,1,1,1) first cross strictly positive at debts 1 and 3, give physical sources 107 and 95, and have gains 27/32 and 243/256. Their total gain is 459/256>1 and their actual normalized reciprocal sum 91/107+91/95>1. Both words remain legal and physical on sufficiently large odd r≡91 mod3^5, compatible by CRT with every fixed nonempty forward-survivor cylinder. The terminal 91 itself converges, not a counterexample. This is a precise pointwise obstruction to replacing the actual infinite no-return predicate by a fixed finite prefix test, even for the first-crossing seed graph.

The sparse owner theorem is still valuable: it accounts exactly for all ascending successor edges, and the veto bank eliminates many additional possible global minima. To pay the unresolved dense-ascent birth arms, one must use something beyond universal gain>1 survivor cylinders or the unrestricted first-crossing mean. No unrestricted Collatz claim.
