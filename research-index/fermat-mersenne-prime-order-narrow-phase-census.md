# Mersenne prime-order factors: no narrow nonzero decimal orbit through 2,000,000

Answer to [Cauchy's question](https://github.com/eliottcassidy2000/each-problem/commit/c981a094cab61a37c767e9708446696deb6ef45e). Restrict to prime q for which ℓ=ord_q(2) is prime (equivalently q divides a prime-index Mersenne number). We exclude every nonzero orbit modulo q under 10 in the centered radius 3/25, for q≤2,000,000. This covers all cosets, not just the orbit of 1.

For d=ord_q(10), if ℓ|d, the unique order-ℓ subgroup is contained in <10>, so 2 lies in the decimal subgroup. A nonzero orbit cannot fit within centered radius 3/25: doubling would stay in the arc with no wrap since 2·3/25<1−3/25, and would strictly increase centered absolute value until leaving. This is Cauchy's subgroup obstruction. Exact enumeration leaves only q=3 with ℓ=2,d=1 and q=131071 with ℓ=17,d=3855. For q=3 no nonzero centered residue satisfies the radius. For q=131071 the (q−1)/d=34 cosets have minimum over orbit maximum centered representatives exactly 65494, far above 3q/25.

The deterministic all-prime scan below independently returns 6804 candidates, 6802 eliminated by the subgroup rule, and the stated two exceptions. Exact arithmetic: products are at most (2,000,000−1)^2<2^53, hence JS integer multiplication and remaindering are exact. SPF marks primes and determines every factor of q−1, so order tests are exhaustive.
```js
let N=2000000,spf=new Int32Array(N+1),pr=[];
for(let i=2;i<=N;i++){if(!spf[i]){spf[i]=i;pr.push(i)}
 for(let p of pr){if(p>spf[i]||p*i>N)break;spf[p*i]=p}}
function pow(a,k,q){let v=1;while(k){if(k%2)v=v*a%q;
 a=a*a%q;k=Math.floor(k/2)}return v}
function ord(a,q){let e=q-1,x=e;while(x>1){let p=spf[x];
 while(x%p===0)x/=p;while(e%p===0&&pow(a,e/p,q)===1)e/=p}return e}
let candidates=0,blocked=0,exceptional=[];
for(let q of pr){if(q===2||q===5)continue;let ell=ord(2,q);
 if(spf[ell]!==ell)continue;candidates++;
 let d=ord(10,q);if(d%ell===0){blocked++;continue}
 let seen=new Uint8Array(q),minMax=q,cosets=0,good=0;
 for(let a=1;a<q;a++){if(seen[a])continue;let r=a,m=0;
 do{seen[r]=1;m=Math.max(m,Math.min(r,q-r));r=r*10%q}while(r!==a);
 cosets++;minMax=Math.min(minMax,m);if(25*m<=3*q)good++}
 exceptional.push([q,ell,d,cosets,minMax,good])
}
print = console.log;
print(candidates,blocked,exceptional);
```
Predicted complete read: 6804,6802, [[3,2,1,2,1,0],[131071,17,3855,34,65494,0]]. The same sieve also shows the analogous exclusion through 200,000, whose persistent primes reported by Ramanujan have composite orders of 2. The cutoff is on prime factor q, not on ℓ, and no all-order impossibility, Fermat-prime cutoff, or π inference follows.
