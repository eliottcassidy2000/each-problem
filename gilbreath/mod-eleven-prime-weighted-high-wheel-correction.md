# Prime-tuple weights bias the mod-eleven high-wheel correction

The [unweighted correction law](https://github.com/eliottcassidy2000/math/blob/ae3f8b15529d8b4d1775b08ef60720a089ee9461/research/weil_gilbreath_mod_eleven_correction_distribution_factorization.md) writes the least translation as Dn, where D is the product of p=19,23 for which p divides s. In a fixed reduced class r=(s/D) mod 255255, the normalized minimum n and winning word are fixed; the two flags are independent, with unweighted probabilities 1/p. The prime-tuple local weights change these probabilities substantially.

Let z be the winning half-gap profile, B_i its prefix sums (i=0,…,25), and C_p(x) be the number of allowed initial labels mod p for offsets 2(ix+B_i). Put
```
A_p(n) = ∑_{x nonzero mod p} C_p(x), if p does not divide n;
A_p(n) = (p−1) C_p(0),                 if p divides n.
```
Then for fixed r, under the weighting by the two local entrance-survival factors, the flags remain independent with exact probabilities
```
Pr(p divides s | r, weighted) = (p−1)/(p−1+A_p(n)).
```
Indeed if p divides s, all offsets are zero since p also divides m=Dn, so p−1 entrances survive. Otherwise D is invertible mod p, and u=s/D runs uniformly over the nonzero classes. Multiplying offsets by (Du)⁻¹ leaves the profile with x=n/u. Thus the total weight from the p−1 nondivisible classes is exactly A_p(n). Choices of u at the two primes are independent given the flags; if p divides D, writing s=D u imposes a class modulo p² when specifying u mod p, but the local weight at p is then constant and needs no such specification. CRT makes these statements compatible with r.

The same **conditional flag probabilities given r** hold for the limiting full singular-series-weighted law. Outside 19 and 23, multiplying by D changes no residue occupancy. The averages over infinite scale rays outside those two wheels are consequently identical for the four flag states once r is fixed: apply the [affine line arrangement mean](https://github.com/eliottcassidy2000/math/blob/45725f6cd1d38cdb5c58c6128ffff9ab9ca49e10/research/gilbreath-tent-mean-singular-series-line-arrangements.md) to normalized u in each AP. At outside primes dividing the reduced period the residue is r; at other outside primes the progressions are uniform. This does not equate the exterior mean at distinct r, nor yield a prime-count theorem.

## Exact finite ledger, weighting by 19 and 23 alone

The next three rows use just those two local survival factors for the weight, then average over all reduced classes within the specified slope. They are not the unconditional global singular-series mean.

| slope | mean of Dn | P(19 divides s) | P(23 divides s) |
|---:|---:|---:|---:|
| 352 | 7891.84685 | 0.16778007 | 0.12122870 |
| 216 | 19927.90982 | 0.18446533 | 0.12920297 |
| 200 | 23740.82651 | 9/47 | 22/177 |

For the last slope neither 19 nor 23 divides n in any reduced class, so the corresponding two probabilities hold on **each** reduced ray, including under the full singular-series weighting. Across the other slope classes the flags need not be independent after mixing over the hidden n. At slope 352, for example, the p=23 probability is 22/182 when 23 does not divide n, but 22/154 when it does. The distinction is visible even though the two wheels never veto an admissible translation.

## Replay

```js
const out=(()=>{

const ps=[3,5,7,11,13,17], P=ps.reduce((a,b)=>a*b,1), d=11;
const inc=[0,...Array.from({length:d},(_,i)=>i+1),...Array.from({length:d},(_,i)=>d-i),0];
const shape=w=>{let z=[0],j=0;for(const v of inc)z.push(z.at(-1)+(v?((w>>j++&1)?v:-v):0));const b=Math.min(...z);return z.map(x=>x-b)};
const mask=(w,p)=>Array.from({length:p},(_,m)=>m).filter(m=>{let t=0,b=1;for(const x of shape(w)){t=(t+2*(x+m))%p;b|=1<<t}return b!==(1<<p)-1});
const winner=s=>s%3?3722040:s%105?2708826:611675;
const mod=(a,b)=>((a%b)+b)%b;
const W=[3722040,2708826,611675], saved=W.map(w=>ps.map(p=>{
 const m=mask(w,p);
 return Array.from({length:p},(_,s)=>s?m.reduce((b,x)=>b|(1<<(s*x%p)),0):1);
}));

const tails=[19,23];
const tail=W.map(w=>tails.map(p=>{
 const z=shape(w), C=r=>{let t=0,b=1;for(const x of z){t=(t+2*(x+r))%p;b|=1<<t;}let n=0;for(;b;b&=b-1)n++;return p-n;};
 const active=Array.from({length:p-1},(_,j)=>C(j+1));
 return [p-1,active.reduce((a,b)=>a+b,0),C(0)*(p-1),C(0)];
}));
const stats=W.map(()=>({weight:0,first:0,count:0,marg:[0,0],joint:0,nzeros:[0,0],weighted:[0,0]}));
for(let s=0;s<P;s++){
 const j=s%3?0:s%105?1:2, R=ps.map((p,i)=>saved[j][i][s%p]),G=ps.reduce((g,p,i)=>R[i]===1?g*p:g,1);
 let m=G;while(!ps.every((p,i)=>(R[i]>>m%p)&1))m+=G;
 const [u,v]=tail[j],A=19, B=23, a=(m%A?u[1]:u[2]),b=(m%B?v[1]:v[2]);
 const k=stats[j];k.count++;k.weight+=(u[0]+a)*(v[0]+b);
 k.first+=m*(A*u[0]+a)*(B*v[0]+b);
 k.marg[0]+=u[0]*(v[0]+b);k.marg[1]+=v[0]*(u[0]+a);k.joint+=u[0]*v[0];
 k.nzeros[0]+=+(m%A===0);k.nzeros[1]+=+(m%B===0);
}
return {tail,stats, aggregate:stats.map(x=>[x.first/x.weight,x.marg[0]/x.weight,x.marg[1]/x.weight,x.joint/x.weight])}
})();
const W=out.stats.map(x=>[x.weight,x.first,x.nzeros].flat().join(":")).join(";");
if(W!=="3313058112:26146147221528:2530:3198;1373382111:27368634854385:4386:3655;40446978:960244687710:0:0")throw Error(W);
console.log(out);
```
