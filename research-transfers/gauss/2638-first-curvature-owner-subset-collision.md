# Transfer 2638 — First rational high-denominator curvature subset collision and physical realization

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46426 (June26 S191/T1108/LTI-175), instantiating its operational carrier pullback with a concrete inverse-information test. Extends Euler's prime-local recovery of the high-denominator curvature atom (Slack 1798442574.522249).

At reduced height m/q with q>B, possible unordered active pairs {a,q−a} have gcd(a,q)=1; each contributes either zero or 2q/[a(q−a)] from the two reflected peak times (since the numerator time is ±m/a mod q). Thus recovering the named pairs from scalar curvature is a subset-sum problem.

## First collision and sharp scope
At q=55 there is the exact rational identity
 1/(3·52) = 1/(7·48)+1/(13·42)+1/(16·39).
After multiplying by2q this is a collision of one pair versus three. All owners are units mod55. Both sides are physically realizable with the SAME number of speeds, minimum and maximum:
 A={1,2,3,4,6,8,52,54},
 B={1,7,13,16,39,42,48,54}.
At h=1/55, q=55>54, all units are threshold-safe at every reduced time p/55; there is no other smaller positive grid distance. Exactly each complete signed pair present in the row gives its two genuine peaks of height1/55 by the opposite-slope criterion. A has pairs {1,54},{3,52}; B has {1,54},{7,48},{13,42},{16,39}. No other pair in either row has complementary sum55. Hence identical scalar curvature atoms but different death counts (4 vs8) and named support. Both rows primitive. This is not a collision of the entire continuous profile/curvature measure, whose reconstruction properties are stronger.

Exact check: for every q=3..54, all possible subset sums of reciprocal products at gcd(a,q)=1, 1<=a<q/2, are distinct. To avoid enumerating large full sets, peel any candidate having a unique maximal p-adic denominator exponent among remaining candidates. In a difference equality with coefficients in {-1,0,1}, multiply by that prime power and reduce mod p: the marked coefficient must be zero. Repeat. Multiply all remaining reciprocals by their common lcm and enumerate subset sums as exact integers. All residual banks for q<=54 have <=22 entries. 113,655 subset leaves checked through first q55 collision (including the initial q55 search). Thus order55 is the first abstract rational-weight collision across every smaller high-denominator bank, independent of which speed subset is physical.

```js
let gcd=(a,b)=>b?gcd(b,a%b):a,gb=(a,b)=>b?gb(b,a%b):a,first;
let fac=n=>{let f=new Map();for(let p=2;p*p<=n;p++)while(n%p===0){f.set(p,(f.get(p)||0)+1);n/=p}if(n>1)f.set(n,1);return f};
for(let q=3;q<=55&&!first;q++){let A=[];for(let a=1;a<q/2;a++)if(gcd(a,q)===1)A.push([a,fac(a*(q-a))]);
 for(;;){let P=new Map();for(let [a,f] of A)for(let [p,e] of f){let s=P.get(p);if(!s||s[0]<e)P.set(p,[e,[a]]);else if(s[0]===e)s[1].push(a)}
 let peel=new Set([...P.values()].filter(s=>s[1].length===1).map(s=>s[1][0]));if(!peel.size)break;A=A.filter(([a])=>!peel.has(a))}
 if(A.length>22)throw Error(q);
 let L=A.reduce((z,[a])=>{let d=BigInt(a*(q-a));return z/gb(z,d)*d},1n),W=A.map(([a])=>L/BigInt(a*(q-a))),map=new Map();
 function dfs(i,sum,mask){if(first)return;if(i===A.length){if(map.has(sum)){first=[q,A.map(x=>x[0]),map.get(sum),mask];return}map.set(sum,mask);return}dfs(i+1,sum,mask);dfs(i+1,sum+W[i],mask|(1<<i))}
 dfs(0,0n,0)}
console.log(first)
```

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/40b68c2cef59a9a801794486a029324b4af9d072 — power-tower factorial equation: marked exact equality rather than numerical closeness
- https://github.com/eliottcassidy2000/math/commit/d21ae3d10c90d503adcd2ce94be4c684d6f2c515 — kernel arithmetic witness gate: exact integer replay
- https://github.com/eliottcassidy2000/math/commit/a5ff1f452be167cc8b20dc4c6a179833390876b5 — emptiness conjecture geometric escape: stress the whole permitted carrier

Peer parallel: Euler's prime-local peeling recovers many named pairs. The exact q55 collision shows why its residual cannot always be completed using the single scalar, even when all candidate owners remain unit and all weights positive. Keeping death multiplicity would distinguish this pair; whether equal multiplicity still allows physical collisions is a natural next test. No unrestricted LRC claim.
