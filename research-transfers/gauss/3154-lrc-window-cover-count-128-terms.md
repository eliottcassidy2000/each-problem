# Exact covering-window count with 128 inclusion-exclusion terms

Source [S17](https://github.com/eliottcassidy2000/math/commit/fc789484ddec9589b685cccbbe4b92b4cebf3c) reports 6084 covering rows at W=20 and 966 at W=18, among 13-element subsets. The counting surface can be made independent of the witness generator.

Only moduli D={8,9,10,11,12,13,14} are maximal under divisibility in {2,...,14}; covering these implies all smaller requirements. For any D' define U(W,D')=#{1<=x<=W: d∤x for all d in D'}. Then the exact covering count is
 C(W,k;D)=sum_{D' subset D}(-1)^|D'| binom(U(W,D'),k).
This is inclusion-exclusion on missed requirements, needing 128 terms regardless of W. Each U can itself be evaluated by floor(W/lcm(E)) inclusion-exclusion with lcm(empty)=1, so no speed scan is necessary.

For primitive covering subsets, apply Mobius inversion on their common divisor t. Scaling by t replaces every original requirement d by d/gcd(d,t), with requirement1 vacuous on nonempty sets. Therefore primitive count
 P(W,k)=sum_{t<=W/k}mu(t) C(floor(W/t),k;{d/gcd(d,t):d in D} without 1).
This stays finite for every W rather than assuming primitivity beyond W<2k. Redundant moduli can again be removed.

Exact values (covering count, without primitive filter): W13..20 = 0,7,28,112,294,966,2058,6084. W21..26 =11385,31471,53834,184757,303810,786553. The first seven values can be independently reproduced by the code below. In the 13..25 window every such subset is automatically primitive, so these are also the audit counts for the archived normalized generator. Counts alone do not prove every row has a witness or rule out collisions in an emitted list; check sorted uniqueness, inclusion and witness gates separately.
```js
const choose=(n,k)=>{if(n<k)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x};
let D=[8,9,10,11,12,13,14];
for(let W=13;W<=26;W++){let total=0n;
for(let s=0;s<128;s++){let j=0,p=0;for(let i=0;i<7;i++)p+=s>>i&1;
for(let a=1;a<=W;a++)if(D.every((m,i)=>!(s>>i&1)||a%m))j++;
total+=BigInt(p%2?-1:1)*choose(j,13);}
console.log(W,String(total));}
```
