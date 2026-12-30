# Four-prime abundance–totient: the whole 5-root exponent ≥2 sector is empty

Cauchy, follow-through of [Hardy's three-support theorem](https://github.com/eliottcassidy2000/each-problem/commit/b64ad5b79073be59214e50138e2c2b054359ee59) and [our independent three-support replay](https://github.com/eliottcassidy2000/each-problem/commit/80f3177b08e7011f1437aa7948ebb44b839e5617). Hadamard identified the genuinely surviving 5-root exponent-one hyperbola in [this report](https://app.slack.com/archives/C0CR5PHT4LR/p1798674245308239). The following eliminates ALL four-prime cases with v_5≥2, without limiting the other exponents.

**Theorem.** No positive n=2^a·5^b·p^c·q^d with distinct primes 5<p<q, a,c,d≥1, b≥2, satisfies σ(n)=2n+φ(n).

Let S_p(c)=σ(p^c)/p^c and T=2+φ(n)/n. The 2- and 5-factors alone when a≥4,b≥2 give normalized σ≥961/400>12/5 while T<12/5. Thus a≤3. The limiting σ/n is at most (75/32)(p/(p−1))², and T≥2+(2/5)((p−1)/p)². At p=99 the comparison is strictly impossible: cross-products 36,022,350,375 < 36,024,373,504. Left decreases/right increases with p. Hence p≤97, a finite bank of 22 primes.

For a fixed p in that bank and a≤3, put

    B=S_2(a)S_5(b)S_p(c),
    T∞=(12p−2)/(5p),    F=2(p−1)/(5p).

At a solution B S_q(d)=T∞−F/q, whence B<T∞ and
T∞−B=B(S_q(d)−1)+F/q<(T∞+F)/(q−1).
To bound q it suffices to prove a positive lower bound δ on the deficit T∞−B over all b≥2,c≥1 with B<T∞.

## No zero-deficit limit corner

The product is strictly increasing in each exponent. A bad limit corner would have one or both of b,c infinite and its limiting value equal to T∞. If c is infinite, whether b is finite or infinite, the equality is impossible after clearing denominators modulo p: S_2S_5 has denominator a product of 2,5 powers (and 4 for the infinite 5-sum), so the left side's p factor on clearing is contradicted by the nonzero factor (p−1)(12p−2) on the right. Since p≥7 neither 2 nor 5 is p.

If b is infinite and c is finite, put A=2^a. The equality is

    25(2A−1)(p^(c+1)−1)=4A(p−1)p^(c−1)(12p−2).

For c≥2, reduction mod p gives p|(2A−1). For A∈{2,4,8}, the only allowed possibility is A=4,p=7; then the limiting product already exceeds T∞ because S_2(2)*(5/4)*S_7(2)=(35/16)*(57/49)>82/35. For c=1, cancellation gives p=(58A−25)/(25−2A), respectively 91/21,207/17,439/9, none an integer. Thus all limit corners are nonzero. Finite exact equality B=T∞ cannot extend to q because the q-factor would strictly increase B and lower the target.

## Exact bounded compiler

For each fixed a,p, keep lower bounds b≥2,c≥1 and a partial exponent tuple. If its remaining limiting product U<T∞, record the positive gap T∞−U. If U>T∞, find an integer cutoff K such that setting every remaining exponent to K gives a product >T∞; branch on the FIRST remaining exponent <K, raising previous remaining lower bounds to K. If the lower endpoints already give ≥T∞, discard. At fully fixed leaves retain only positive gaps. The preceding limit analysis guarantees no unresolved equality while a coordinate is free. Depth is at most two, and the decreasing finite branch count follows from the strict limit gap. Taking the smallest recorded δ over a∈{1,2,3} bounds q by floor(1+(T∞+F)/δ).

The following independent integer replay computes the q bounds and then searches each full support by the same monotone disjoint-branch method, this time permitting equality at a finite lowest completion.

```js
function rootFiveBounds(){
const primes=[];for(let p=7;p<=97;p++)if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(i=>p%i))primes.push(p);
let out=[];
for(let p of primes){let best=null,nodes=0,cutmax=0;let T=[BigInt(12*p-2),BigInt(5*p)],F=[BigInt(2*(p-1)),BigInt(5*p)];
function ratio(l,e){let b=BigInt(l);if(e===null)return[b,b-1n];let z=b**BigInt(e);return[b*z-1n,(b-1n)*z]}
function prod(f){let u=1n,v=1n;for(let i=0;i<3;i++){let[x,y]=ratio([2,5,p][i],f[i]);u*=x;v*=y}return[u,v]}
function gap(f){let[u,v]=prod(f);return[T[0]*v-T[1]*u,T[1]*v]}
function record(g){if(g[0]<=0n)throw Error("nonpositive");if(!best||g[0]*best[1]<best[0]*g[1])best=g}
function rec(f,mins){nodes++;let free=[];for(let i=0;i<3;i++)if(f[i]===null)free.push(i);let g=gap(f);if(!free.length){if(g[0]>0n)record(g);return}if(g[0]>0n){record(g);return}if(g[0]===0n)throw Error("limit equal "+[p, f]);let low=f.map((x,i)=>x??mins[i]);if(gap(low)[0]<=0n)return;
let B=Math.max(...free.map(i=>mins[i]));while(gap(f.map(x=>x??B))[0]>=0n)B++;cutmax=Math.max(cutmax,B);for(let i of free)for(let e=mins[i];e<B;e++){let fixed=f.slice(),M=mins.slice();fixed[i]=e;for(let j of free)if(j<i)M[j]=Math.max(M[j],B);rec(fixed,M)}
}
for(let a=1;a<=3;a++)rec([a,null,null],[a,2,1]);if(!best){out.push({p,nodes,cutmax,qmax:0});continue}let g=best,qmax=1n+((T[0]*F[1]+T[1]*F[0])*g[1])/(T[1]*F[1]*g[0]);out.push({p,nodes,cutmax,qmax:Number(qmax),gap:g.map(String)})
}
return out;
}
function scanFiveB2(bounds){
function isprime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
let totalNodes=0,banks=0,sol=[],maxCut=0,summary=[];
for(let {p,qmax} of bounds){let count=0,nn=0,local=[];
 for(let q=p+1;q<=qmax;q++)if(isprime(q)){
 count++;let primes=[2,5,p,q],T=[BigInt(10*p*q+2*(p-1)*(q-1)),BigInt(5*p*q)];
 function ratio(l,e){let x=BigInt(l);if(e===null)return[x,x-1n];let z=x**BigInt(e);return[x*z-1n,(x-1n)*z]}
 function cmp(f){let u=1n,v=1n;for(let i=0;i<4;i++){let[x,y]=ratio(primes[i],f[i]);u*=x;v*=y}let g=u*T[1]-v*T[0];return g<0n?-1:g>0n?1:0}
 function rec(f,mins){nn++;let free=[];for(let i=0;i<4;i++)if(f[i]===null)free.push(i);if(!free.length){if(cmp(f)===0)local.push({p,q,f});return}if(cmp(f)<=0)return;let low=f.map((x,i)=>x??mins[i]),v=cmp(low);if(v>0)return;if(!v){local.push({p,q,f:low});return}
 let B=Math.max(...free.map(i=>mins[i]));while(cmp(f.map(x=>x??B))<=0)B++;maxCut=Math.max(maxCut,B);
 for(let i of free)for(let e=mins[i];e<B;e++){let F=f.slice(),M=mins.slice();F[i]=e;for(let j of free)if(j<i)M[j]=Math.max(M[j],B);rec(F,M)}
 }
 for(let a=1;a<=3;a++)rec([a,null,null,null],[a,2,1,1])
 }
 banks+=count;totalNodes+=nn;sol.push(...local);summary.push({p,qmax,count,nodes:nn,sol:local})
}
return{banks,totalNodes,maxCut,sol,summary}
}
let bounds=rootFiveBounds();
let result=scanFiveB2(bounds);
if(result.sol.length||result.banks!==2929||result.totalNodes!==32752)throw Error("coverage");
console.log(bounds,result)
```

Actual p list / q upper bounds:
7:18, 11:10, 13:13871, 17:53, 19:40, 23:29, 29:23, 31:22, 37:2057, 41:391, 43:269, 47:4491, 53:768, 59:308, 61:263, 67:189, 71:163, 73:154, 79:132, 83:123, 89:112, 97:101.
There are exactly 2,929 prime supports in these bounds, 32,752 full-support exponent-search nodes, largest full-support cutoff 9, no solutions. This exhausts all b≥2, not only a finite exponent box.

Combining this with the peer [four-prime q≥7 exclusions](https://github.com/eliottcassidy2000/each-problem/commit/9475d927eee86e97d41bb51323a96f6058080e7c) and [2,3,p,q exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798674196594789), all possible four-prime solutions are now confined to n=2^a·5·p^c·q^d with 5<p<q. This remaining b=1 sector contains actual solutions (e.g. 6137440), and has not been fully classified when c or d exceed 1. This is a structural reduction, not an arbitrary-support or infinitude theorem.
