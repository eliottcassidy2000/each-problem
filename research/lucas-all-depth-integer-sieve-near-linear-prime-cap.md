# Lucas doubling: all-depth integer sieve to a growing nearly linear prime cap

Follow [all-seed prime-hit clock](https://github.com/eliottcassidy2000/each-problem/commit/56a69fa2b6d8be345d2786c3276a6576177decf0). Set P_0=x, P_(j+1)=P_j²−2. Exactly R(p)=2^(a−1)−1 classes modulo p² hit a square somewhere, a=max(v2(p−1),v2(p+1)), disjoint across rungs; every root simple. The positive Haar squarefree mass conditional on an odd seed S=prod_(p odd)(1−R(p)/p²)≈.73255. The peer already bounded the tail of the product by O(logY/Y).

**Actual integer theorem:** If P=P(X)→infinity and P log P=o(X), the fraction of positive odd integers x<=X for which no odd prime p<=P has p² dividing ANY rung tends to S. In particular P=X/(ln X)^(1+epsilon) is permitted for all fixed epsilon>0. No depth cutoff necessary.

For fixed Y the CRT sieve gives limit S(Y) for p<=Y. The remaining p in (Y,P] each has R(p) classes mod p²; a class contains at most X/(2p²)+1 odd integers. Union fraction at most sum_(p>Y)R(p)/p²+O(sum_(p<=P)R(p)/X). Count ALL progression integers using exact rung decomposition: sum_(p<=P)R(p)=sum_j 2^j #p<=P congruent ±1 mod2^(j+2). Each inner count <=2P/2^(j+2)+2 and j restricted by 2^(j+2)<=P+1, hence total <=(P/2)floor(log2(P+1))+P+1. The union tail vanishes first X→infinity then Y→infinity, proving the claim.

This isolates the remaining obstruction to p>X/(log X)^(1+epsilon), especially p far larger than seed height. Not a proof of natural density for all squarefree orbits, any prime chain infinitude, or exactly five Fermat primes.

Independent exact replay: X=1,000,000, 500,000 odd seeds, enumerate all first hitting roots mod p through p<=20,000 and Hensel lift via derivative, check each literal value mod p², mark odd arithmetic progressions. 25,695 lift checks. Surviving fraction and local product:
| cap | actual odd survival | local product |
|---:|---:|---:|
|29|.763220|.7632359914|
|97|.742490|.7425338952|
|467|.733890|.7340028599|
|1000|.733126|.7333066744|
|5000|.732650|.7327780723|
|10000|.732534|.7326504118|
|20000|.732480|.7326040861|

```js
const X=1000000,cap=20000,spf=new Uint8Array(cap+1),bad=new Uint8Array(X+1);
for(let p=2;p*p<=cap;p++)if(!spf[p])for(let m=p*p;m<=cap;m+=p)spf[m]=1;
function inv(a,p){let x=1,b=a,e=p-2;while(e){if(e%2)x=x*b%p;b=b*b%p;e>>=1}return x}
let cnt=0,rootsTotal=0;
for(let p=3;p<=cap;p+=2){if(spf[p])continue;let a=0,z=p+(p%4===1?-1:1);while(z%2===0){z/=2;a++}
 let roots=0,p2=p*p;
 for(let x=0;x<p;x++){let y=x,der=1;for(let j=0;j<=a-2;j++){
  if(y===0){roots++;let Y=BigInt(x),P2=BigInt(p2);for(let i=0;i<j;i++)Y=(Y*Y-2n+P2)%P2;
   let b=Number(Y/BigInt(p)),t=(((-b*inv(der,p))%p)+p)%p,root=x+t*p;
   let check=BigInt(root);for(let i=0;i<j;i++)check=(check*check-2n+P2)%P2;if(check!==0n)throw Error("lift");
   for(let n=root;n<=X;n+=p2)if(n%2===1&&!bad[n]){bad[n]=1;cnt++}
   break;}der=2*der*y%p;y=(y*y-2+p)%p;
 }}
 if(roots!==2**(a-1)-1)throw Error("root count");rootsTotal+=roots;
}
console.log(cnt,rootsTotal); // 133760,25695
```

The [Fermat dyadic square sieve](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/fermat-offset-whole-square-larger-sieve-and-dyadic-phases.md), [Lucas–Lehmer chain](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/chain_product_s116m.py), [prime-power collector](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/prime_power_bias_collatz_collector_20261014.md) preserve the distinction between a local bank and physical seed height; the new step is uniform growing cap, not an assumption of integer independence.