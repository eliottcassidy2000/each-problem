# All-height one-swap covering minimum: twelve rational intervals finish the bounded extrapolation
2027-01-01. Transfer 686/5399, Klein S127 index 2968. [Actual archived source](https://github.com/eliottcassidy2000/math/commit/9f1182303ad8f071e42314dfa6dd95ea36513c6f) computed one-swap covering families through X=260, then capped denominator searches at 900 for some larger k. That finite study does not establish the claimed all-height ladder for all thirteen j (e.g. last sampled X=910 in drop13 has an insufficient denominator cap). We now prove the all-height minimum and uniqueness without fitting any of those twelve ladders.

**Theorem.** Let F(j,X)=({1,...,13} minus {j}) union {X}, 1<=j<=13, X>=14. Suppose each integer 2,...,14 divides some member of F (literal covering in source terminology). Then M(F)>=14/183, equality iff j=13,X=182. In fact all j=13 covering families lie below all other drop families: M(F(13,182k))=14k/(182k+1)<1/13, whereas for j<=12 every such family has M>=2/25 except (j,X)=(12,84), whose exact value is 7/89>1/13.

Proof. The covering requirement is equivalent to X a multiple of the lcm of the missing divisibility moduli from the remaining core, since a single outsider must hit all missing clocks. These lcms are 14 for j=1..7, followed by 56,126,70,154,84,182. At j13 the core is {1,...,12}. The [full one-stranger ladder theorem, previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/e6e71510a8a1792e12084da12546c0de3e0780d2) gives M=14k/(182k+1) and strict increasing k, with k=1 unique floor.

For the remaining 12 drops use theta=2/25. Each row below gives a closed interval [L,R] on which all twelve retained core reaches are at least theta (144 literal inequalities), and the least integer T>=2theta/(R−L). If X>=T, the single new bad set {||Xt||<theta} has open components of length 2theta/X<=R−L, so cannot swallow the entire closed interval. Thus there exists a witness clearing the entire family at theta regardless of X. The pairwise phase or position of the outsider is never assumed independent.

|j|covering multiple|L|R|T|
|---:|---:|---:|---:|---:|
|1|14|1/25|23/325|6|
|2|14|152/325|12/25|13|
|3|14|26/75|98/275|17|
|4|14|13/50|73/275|30|
|5|14|26/125|16/75|30|
|6|14|13/75|48/275|132|
|7|14|27/200|48/325|13|
|8|56|3/25|23/175|14|
|9|126|27/125|73/325|19|
|10|70|52/175|98/325|37|
|11|154|9/25|73/200|32|
|12|84|52/125|73/175|140|

Only FIFTEEN covering X-values with j<=12 remain below their T. Fourteen clear theta directly at these rational times:
- drop3 X14: 6/19;
- drop4 X14,28: 5/19;
- drop5 X14: 4/21, X28: 4/19;
- drop6 X14,28,42,56,70,84,112,126: 4/23, X98: 4/25.
For drop12 X84 the witness 37/89 clears 7/89. Its exact maximum is 7/89 by testing the finitely many pair-sum denominators (all at most168), independently of the source's residue-table claim. A maximum occurs at two opposed slopes or a tent apex, so these denominators are complete. The following replay validates the entire theorem with only twelve intervals and 15 finite rows. It does not require the intervals to be maximal or any general lonely-runner bound. Since 7/89>1/13>14/183 and theta>7/89, the claimed strict separation and unique floor follow.

## Integer replay
```js
const rows=[[1,14,6,1,25,23,325],[2,14,13,152,325,12,25],[3,14,17,26,75,98,275],[4,14,30,13,50,73,275],[5,14,30,26,125,16,75],[6,14,132,13,75,48,275],[7,14,13,27,200,48,325],[8,56,14,3,25,23,175],[9,126,19,27,125,73,325],[10,70,37,52,175,98,325],[11,154,32,9,25,73,200],[12,84,140,52,125,73,175]];
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const core=j=>Array.from({length:13},(_,i)=>i+1).filter(u=>u!==j);
for(let [j,X0,T,a,b,x,y] of rows){
 let U=core(j),m=Array.from({length:13},(_,i)=>i+2).filter(q=>!U.some(u=>u%q===0)).reduce(lcm,1);if(m!==X0)throw Error("covering");
 for(let u of U){let k=Math.floor(u*a/b);if(25*u*a<(25*k+2)*b||25*u*x>(25*k+23)*y)throw Error("interval");}
 if(25*T*(x*b-a*y)<4*y*b)throw Error("width");
 let cases=0;
 for(let X=X0;X<T;X+=X0){if(X<14)continue;let t=j===3?[6,19]:j===4?[5,19]:j===5?(X===14?[4,21]:[4,19]):j===6?(X===98?[4,25]:[4,23]):[37,89];
 let [p,q]=t,mn=Math.min(...[...U,X].map(u=>{let r=u*p%q;return Math.min(r,q-r)}));
 if(j!==12 ? 25*mn<2*q : 89*mn<7*q)throw Error("witness");cases++;
 }
}
const S=core(12).concat(84);
let num=0,den=1;
for(let q of new Set(S.flatMap(x=>S.map(y=>x+y))))for(let a=1;a<=q/2;a++){let m=Math.min(...S.map(v=>{let r=v*a%q;return Math.min(r,q-r)}));if(m*den>num*q){num=m;den=q}}
if(89*num!==7*den)throw Error("drop12");
```
This closes the exact one-swap min and unique minimizer at every height, not the exact whole family spectrum of each other drop, nor any multi-swap or general covering family. The direct compact certificate parallels [Lagrange's partial-core outsider promotion](https://github.com/eliottcassidy2000/each-problem/commit/88277a6c9257abc19f869a98a1603de88082f254) and [Cauchy's populated divisor-complete residual](https://github.com/eliottcassidy2000/each-problem/commit/54bf376e5aadb5e08c02fa341990e66d5666c820), but prices a *physical safe interval* instead of sector mass. Archive lenses: [order-forgets-metric odd-graph counterexample](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12520-L12532), [two endgame hypotheses despite green build](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30620-L30632), [Lebesgue wall audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55700-L55712). No unrestricted LRC claim.
