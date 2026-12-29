# Factorization-free certification of the 55,440 Sierpiński wheel

The [Fermat-order observation in Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798561509138429) has a mixed-order analogue. For every L>0 put M_L=2^L−1. An odd prime p is a potential period-L guard (its doubling order divides L) iff p divides M_L. It actually strikes n for multiplier k iff it divides gcd(M_L,k·2^n+1). Thus the gcd=1 residual wheel certifies that no guard with order dividing L was silently missed, without factoring M_L or knowing primitive divisors. Start at n=0 solely to enumerate phases; primality of an individual exceptional term is not inferred from being struck.

The exact wheels at L=5040 and 55440 independently reproduce the small-prime enumeration and [eleven-lift counts](https://github.com/eliottcassidy2000/each-problem/commit/3cd7a78c135817fc199d48fef8513479aa8c740e). The 55,440 live counts are 1296,560,1386,1790,400, in order k=21181,22699,24737,55459,67607. This strengthens scope, not the observed elimination rate: the count covers *all* period-dividing guards, not just the listed ones.

## Obstruction for mixed-order covers

If another guard has order d not dividing L, set g=gcd(d,L) and m=d/g. The intersection of its one strike progression modulo d with the survivor classes modulo L has density c/(Lm), where c is the count of survivors in its single class modulo g. This follows from CRT, and holds for any guard regardless of factorization or order size. For given g the largest possible fraction is bounded by using its heaviest bin and smallest m>=2 with gcd(m,L/g)=1. Hence a complete finite covering by primes needs at least **4, 3, 4, 6, 4** guards with order not dividing 55440, respectively. Bounds count guards, not prime witnesses, and do not assert such guards exist. They apply to mixed orders without accessing the unbounded dyadic Fermat bank.

## Integer replay

```js
console.log((function(){
const L=55440,D=5040,ks=[21181,22699,24737,55459,67607],M=(1n<<BigInt(L))-1n,M0=(1n<<BigInt(D))-1n;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function gnum(a,b){while(b)[a,b]=[b,a%b];return a;}
const ds=Array.from({length:L},(_,i)=>i+1).filter(g=>L%g===0);
return ks.map(k=>{
 const t=BigInt(k), live=[];
 for(let n=0;n<D;n++)if(gcd(M0,(t<<BigInt(n))+1n)===1n)for(let j=n;j<L;j+=D)if(gcd(M,(t<<BigInt(j))+1n)===1n)live.push(j);
 let best={m:1,c:0,g:0};
 for(const g of ds){let m=2;while(gnum(m,L/g)!==1)m++;
 const bins=new Uint32Array(g);let c=0;for(let j of live)c=Math.max(c,++bins[j%g]);
 if(c*best.m>best.c*m)best={m,c,g};}
 return {k,live:live.length,best,lower:Math.ceil(live.length*best.m/best.c)};
});
})())
```
