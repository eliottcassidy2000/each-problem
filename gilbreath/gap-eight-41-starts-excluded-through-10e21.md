# Gap cap eight: 41 consecutive primes cannot start through 10^21

The [six 41-site extremizers](https://github.com/eliottcassidy2000/math/blob/895ba0cf7955d91e13cfff5edd2a602f886d9796/research/gilbreath-gap-eight-six-extremizers-and-sharp-wheel-spacing.md) give a forced CRT address mod 23# for each template. Keeping the same named template throughout, I extended the starting-height exclusion from the simple 19,384,481 threshold to 10^21. Thus the actual-prime ceiling is **40** for starts at most 10^21 (the endpoint need not also be below that height). The global wheel ceiling remains 41.

After filtering through prime 317, only these three named candidates survive:
```
template 3  446887396749361002131   offset 48   divisor 353
template 3  321740034341442191171   offset 188  divisor 337
template 4  783285953681516049881   offset 6    divisor 349
```
All displayed divisors are smaller than the respective term and all offsets are in the named template. Checking just the template unions or only one representative from each reflection pair would not suffice.

## Exact replay, integer CRT rather than prime enumeration

```js
const assert=require("node:assert/strict");
const T=[[0,2,6,8,12,20,26,30,32,36,42,48,50,56,60,68,72,78,86,90,92,98,102,110,116,120,126,132,138,140,146,152,156,158,162,168,170,176,182,186,188],[0,2,6,8,12,20,26,30,32,36,42,48,50,56,60,68,72,78,86,92,98,102,110,116,120,126,132,138,140,146,152,156,158,162,168,170,176,180,182,186,188],[0,2,6,12,20,26,30,32,36,42,48,50,56,60,68,72,78,86,90,92,98,102,110,116,120,126,132,138,140,146,152,156,158,162,168,170,176,180,182,186,188],[0,2,6,8,12,18,20,26,30,32,36,42,48,50,56,62,68,72,78,86,90,96,98,102,110,116,120,128,132,138,140,146,152,156,158,162,168,176,182,186,188],[0,2,6,8,12,18,20,26,30,32,36,42,48,50,56,62,68,72,78,86,90,96,102,110,116,120,128,132,138,140,146,152,156,158,162,168,176,180,182,186,188],[0,2,6,12,18,20,26,30,32,36,42,48,50,56,62,68,72,78,86,90,96,98,102,110,116,120,128,132,138,140,146,152,156,158,162,168,176,180,182,186,188]];
const R=[133257821,203708201,74549171,148543511,19384481,89834861];
const MAX=10n**21n, M=223092870n;
const prime=p=>{for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true};
const ps=Array.from({length:317-29+1},(_,i)=>i+29).filter(prime);
for(let j=0;j<T.length;j++){
 let roots=[BigInt(R[j])], P=M;
 for(let p of ps){
   const b=BigInt(p), good=new Set(Array.from({length:p},(_,x)=>x));
   for(let off of T[j])good.delete((p-off%p)%p);
   if(P>MAX) roots=roots.filter(a=>good.has(Number(a%b)));
   else{
     const next=[];let inv=1;
     while((inv*Number(P%b))%p!==1)inv++;
     for(let a of roots){
       const r=Number(a%b);
       for(let v of good){
         const k=(v-r+p)*inv%p, z=a+P*BigInt(k);
         if(z<=MAX)next.push(z);
       }
     }
     roots=next;P*=b;
   }
   if(!roots.length)break;
 }
 const end=j===2?[446887396749361002131n,321740034341442191171n]:
           j===3?[783285953681516049881n]:[];
 assert.deepEqual(roots,end);
 for(let a of roots){
   const [q,o]=a===446887396749361002131n?[353,48]:
               a===321740034341442191171n?[337,188]:[349,6];
   assert(T[j].includes(o)&&(a+BigInt(o))%BigInt(q)===0n);
 }
}
```
Small starts at which a term could equal a wheel divisor are covered independently by the initial small-prime check in the cited cap-eight certificate. The published six-template list and forced addresses are the only precomputed inputs. Once the current CRT modulus exceeds MAX, every residue generates at most one address in range, so further primes simply delete addresses; no heuristic on independence is used.

- [Marked patch extension costs](https://github.com/eliottcassidy2000/math/blob/e2c57c2791c0b1726fc6e7bbf87d2152f15f34e1/research/gilbreath-gap-eight-retaining-optimal-quintet-and-sextet.md): retaining optimal five or six wheel runs gives exact subsequent minimum spans. These do not improve the single-start finite height sieve or determine unrestricted seven-run spacing.
