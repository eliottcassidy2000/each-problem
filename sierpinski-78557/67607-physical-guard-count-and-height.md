# 67607: actual guard number and height, not merely period

The [unconditional weighted period theorem](https://github.com/eliottcassidy2000/each-problem/commit/f8a815440609f96e8758d79be439dfb0b744f5b7) gives 48 exact core divisibility rays with three additional distinct prime divisors >10^7 outside their common support. Retain the same hypotheses and certificates. Here the Sun/Simpson theorem [Corollary 1.1, equation (1.10)](https://arxiv.org/pdf/math/0501451#page=5), as suggested by Littlewood, gives a separate additive read.

Represent each prime guard by its single exponent residue class of modulus ord_p(2). A finite covering bank has an irredundant subcover, which still covers every integer residue after extending periodically. Its LCM M satisfies the weighted period hypotheses, so Sun's inequality gives at least 1+f(M) distinct guard primes, where f(M)=sum_q v_q(M)(q-1). This function is additive under multiplication, monotone under divisibility. Over the 48-ray core the exact minimum is 22791916, achieved by the least numerical ray. Each of the three distinct outsiders increases f by at least 10000000. Consequently every finite covering by actual primes must use at least **52791917 distinct primes**. Unlike the period/support bound, this counts the literal guards.

There is also an elementary height/population constraint, using the private-sibling argument of Nemenyi. The exact mandatory-anchor label q=13067773 divides M. Let q^e||M. Choose a guard of maximal q depth and a private exponent n_0 in the irredundant subcover. Each of the q siblings n_0+jM/q lies in a distinct residue of that Q-axis and cannot be covered by shallower guards, because these orders divide M/q and none hits n_0. Each deepest guard covers at most one sibling. Thus there are at least q distinct primes p=1+2q^e h with h positive. The purely elementary estimate p_max>=1+2q^(e+1) follows.

A stronger wheel uses the first eighteen odd primes 3,...,67. For every fixed q^e, each small prime excludes exactly one residue of h modulo that prime, since it is coprime to 2q^e. Every actual p under consideration exceeds all wheel primes. For h<=J, CRT inclusion-exclusion differs from J times the product delta=prod_r(1-1/r) by less than 2^18 (one error <1 for each subset). Take J=floor(7q/2). The resulting upper count is 12119364 < q. Therefore at least **948409 distinct physical guards exceed 7q^(e+1)**, in particular exceed 1195366838256703 even at e=1. The wheel is deliberately independent of e and uses no distribution theorem.

## Exact arithmetic replay

Use the signed menus of the preceding certificate. All support labels below are certified in its signed and anchor sources; 23,31 occur in the signed factorization. The same construction of the 48 rays gives their exact fully factored common support.

```js
const gg=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const lc=(a,b)=>a/gg(a,b)*b;
const S=["5","2","3","7","181","211","691","19","13","17","29","823","53","43","5953","1046387959973","15439821333096031439","461","176723083","367","61","28099","44959","127","330041","313","29383","96705982628287","1913","3187","655507","3472967","13067773","5590337","23","31"].map(BigInt);
const menu=[...signed67607,neg.map(x=>x[1]),[1236172n,big-1n],O109];
let rays=[260458456868505849n*3187n*655507n*5590337n];
for(let row of menu){
 let z=[...new Set(rays.flatMap(m=>row.map(d=>lc(m,d))))]
   .sort((a,b)=>a<b?-1:a>b?1:0);
 rays=z.filter((m,i)=>!z.slice(0,i).some(x=>m%x===0n));
}
if(rays.length!==48)throw Error("rays");
let fee=rays.map(m=>{
 let z=m,f=0n;for(let q of S)while(z%q===0n){z/=q;f+=q-1n}
 if(z!==1n)throw Error("support");
 return f
});
let min=fee.reduce((a,b)=>a<b?a:b);
if(min!==22791916n||fee[0]!==min)throw Error("fee");
const q=13067773n;
const r=[3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n,67n];
let a=1n,b=1n;for(let p of r){a*=p-1n;b*=p}
let up=(7n*q/2n)*a/b+2n**18n;
if(up!==12119364n||q-up!==948409n||7n*q*q!==1195366838256703n)throw Error("wheel");
console.log("PASS",String(min+30000001n),String(q-up));
```

No primality assertion about either giant anchor is used. This remains an obstruction to hypothetical finite covers, not evidence that every composite-only sequence admits a finite cover, and not a positive prime witness.
