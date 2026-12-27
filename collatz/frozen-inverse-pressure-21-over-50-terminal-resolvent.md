# Frozen inverse pressure through 21/50 by a terminal-aware negative-prefix resolvent

The [surplus segment code](https://github.com/eliottcassidy2000/each-problem/commit/2dba2a483f830fa95de6770d83e2afddd2a6103d) and [explicit 18/125 frozen interval](https://github.com/eliottcassidy2000/each-problem/commit/3572728ea9c5e1710f37e8a43e0bbd9aae72d470) reduce the uniform normalized inverse count to the generating weight of flagged segments. A better bound is obtained by summing actual negative prefixes with a terminal-aware super-resolvent, rather than replacing both the terminal read and all continuation rows by separate uniform maxima.

**Theorem.** At every 0<z<=21/50=0.42 the normalized guarded inverse word sums are uniformly bounded in root and odd length. Hence Lambda(z)=z and the uniform near-fast excess entropy is at most epsilon log(50/21). This is an improved rigorous frozen interval, not a location of the transition or an ordinary Collatz convergence result.

## Segment decomposition and weighted potential

For the early length>=2 segment, the first d-1 steps follow a legal negative odd-unit shadow starting from -1 and leaving it with e>=5. Its first magnitude is >=11; all later valid magnitudes remain >=11. Indeed a legal child of odd unit m>=11 under e>=2 has magnitude >=15, and the only smaller m leading possibly below11 under e=1 are m=11,13,15: 11 fails divisibility, 13 gives nonunit 9, 15 is not a unit. Thus there is no need to include the unrelated negative 5/7 cycle.

Fix alpha=2/5, M=27, R=81, period P=54, z=21/50. For m odd unit >=11 let i=m mod M and
```
h(m)=(m-1)^alpha V_i / 10^6.
```
The last literal letter of an early segment need not agree with the negative shadow to remain a unit, but its parity agrees. Its total normalized weight is bounded by
```
F(m)= (1+z²)/(1-z^6) times 1 for m=1 mod3, or z for m=2 mod3.
```
There are exactly two legal residues of the required parity modulo6, so this is a guard-respecting upper bound. Use a single potential satisfying
```
h(m) >= F(m) + sum_{e>=1 legal} z^(e-1) h((2^e m+1)/3).
```
This establishes that h bounds the sum over **all** negative suffix lengths with their terminal literal letter, by nonnegative iteration. It is stronger for this task than a contraction bound multiplied by a separate worst-case terminal-read ratio.

For the eighteen unit classes in increasing positive magnitude residue order, take
```
V=[1505920,219498,484691,746981,1374788,401963,
   1427702,362627,602552,857597,837060,725673,
   1001639,205315,510357,426199,1148265,553792].
```
Every lift mod81 is tested at the least odd magnitude m>=11 in its class. For a fixed exponent e the ratio of (m'-1)^alpha to (m-1)^alpha equals
```
[(2^e m-2)/(3(m-1))]^alpha,
```
which is nonincreasing in m. The terminal contribution divided by (m-1)^alpha is also nonincreasing. Thus checking these 54 minimum-magnitude rows suffices at arbitrary actual descendant heights.

For each exponent residue e=1..54, use its exact upward-rounded first term; for the infinite remainder note that the root ratio is bounded above by (2^e m/(3(m-1)))^alpha. The coefficient is therefore controlled by a geometric tail with ratio (z*2^alpha)^54. Integer fifth-power comparisons give all required upward and downward root approximations; no approximate root is used without exact cross-check.

The total early length>=2 contribution is then at most
```
J=sum_{e>1 legal at -1} z^(e-1) h((2^e+1)/3).
```
For this first sum bound (m'-1)^alpha by (2^e/3)^alpha and aggregate its infinite exponent classes. Mandatory d=1 segments cost z/(1-z), early d=1 only even positive surplus cost z²/(1-z²). The certificate below proves that their sum with J is <0.989377. Thus arbitrary concatenations of segments have bounded total generating weight. The all-1 corridor at -1 supplies the matching lower bound Lambda(z)>=z.

## Exact reproduction

Scale all coefficients by H=10^9. Upward rounding of a positive rational power (n/d)^(2/5) is obtained from the least integer w satisfying w^5 d²>=H^5 n². Downward uses the largest w satisfying the reverse comparison. Floating approximations below are merely initial guesses for these exact checks. Given all positive rounded coefficients, the potential inequalities are verified by integer dot products. All exponent classes including tails are present.

```js
const M=27,N=81,P=54,p=21n,q=50n,H=1000000000n,S=1000000n;
const V=[1505920,219498,484691,746981,1374788,401963,
 1427702,362627,602552,857597,837060,725673,1001639,
 205315,510357,426199,1148265,553792].map(BigInt);
const ids=Array(N).fill(-1),rs=[];
for(let i=1;i<M;i++)if(i%3){ids[i]=rs.length;rs.push(i)}
const pow=(n,k)=>n**BigInt(k),ceil=(a,b)=>(a+b-1n)/b;
function rootRound(n,d,up){
 let w=BigInt(Math.floor(Number(H)*(Number(n)/Number(d))**.4));
 const lhs=H**5n*n*n,rhs=d*d;
 while(w**5n*rhs>lhs)w--;
 while((w+1n)**5n*rhs<=lhs)w++;
 return up&&w**5n*rhs<lhs?w+1n:w;
}
const A=rootRound(2n,1n,true),U=p*A,W=q*H,DEN=pow(W,P)-pow(U,P);
function tail(C,e){
 return ceil(H*C*A*pow(U,e-1+P),H*H*pow(W,e-1)*DEN);
}
let max=0;
for(let i=0;i<rs.length;i++)for(let l=0;l<3;l++){
 let m=rs[i]+l*M;if(m%2===0)m+=N;while(m<11)m+=2*N;
 let x=m%N;
 const C=rootRound(BigInt(m),3n*BigInt(m-1),true);
 const down=rootRound(BigInt(m-1),1n,false);
 const tarNum=(q*q+p*p)*pow(q,4)*(m%3===1?1n:p);
 const tarDen=(pow(q,6)-pow(p,6))*(m%3===1?1n:q);
 let sum=ceil(H*H*tarNum,down*tarDen)*S;
 for(let e=1;e<=P;e++){
  x=x*2%N;
  if(x%3===2&&(x+1)%9!==0){
   const j=(x+1)/3%M;
   const re=rootRound(pow(2n,e)*BigInt(m)-2n,3n*BigInt(m-1),true);
   const first=ceil(re*pow(p,e-1),pow(q,e-1));
   sum+=(first+tail(C,e))*V[ids[j]];
  }
 }
 if(sum>H*V[i])throw Error("negative suffix envelope");
 max=Math.max(max,Number(sum)/Number(H*V[i]));
}
const C0=rootRound(1n,3n,true);
let x=2,first=0n;
for(let e=2;e<=P+1;e++){
 x=2*x%N;
 if(x%3===2&&(x+1)%9!==0){
  const j=(x+1)/3%M;
  const w=ceil(H*C0*A*pow(U,e-1)*pow(W,P),H*H*pow(W,e-1)*DEN);
  first+=w*V[ids[j]];
 }
}
const common=H*S*(q*q-p*p)*(q-p);
const total=first*(q*q-p*p)*(q-p)+p*H*S*(q*q-p*p)+p*p*H*S*(q-p);
if(total>=common)throw Error("segment bank");
console.log(max,Number(total)/Number(common));
```

The maximum verified row ratio is 0.998279200 (including terminal forcing) and the complete segment bound is 0.989376759. They are given numerically only for readability; the proof uses the raw integer inequalities. Using a smaller z only decreases the nonnegative word sum, so this single endpoint certifies the entire interval.

The mechanism keeps the actual negative unit descendant, a small residue register, and the terminal letter in the same inequality. It does not claim that the cutoff is optimal; stronger residue-dependent lower envelopes or other exact terminal-aware potentials may improve it.
