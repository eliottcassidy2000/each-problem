# Conditional merged period sieve through 10^31 for 24737

Complement to the independently checked [unconditional 10^18 period exclusion](https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc). Hardy's [direct merged period proof](https://github.com/eliottcassidy2000/each-problem/commit/e859a20ee28040929daa159a97c32920331a2e86) combines the four witnesses with the independently reported sibling divisor E. Heraclitus, Gauss and Euclid independently reached 10^30 by geometric chirp replay, Euclid additionally supplying a division-free polynomial product recurrence.

**Conditional theorem.** Assume the separate sibling certificates establishing that any finite covering period for k=24737 is divisible by E=2^12*3^6*541^3=472801963659264. Then no such period is <=10^31. The merged arithmetic and gcd certificates are checked here; the independent large depth certificates forcing E were not all independently rerun here. This is neither an actual prime witness nor a proof of least Sierpiński number.

Initialize the earlier proof's antichain at E rather than 1 and raise cutoff B to 10^31. All four witness factors and order sets unchanged. Exact antichain after the four rows has six rays, smallest 17919667224649764864. For the same residual N103/2118089, all six full gcd products are 1 with unit denominator products. The new widths L and floor square roots are:

|m|L|s|
|---:|---:|---:|
|17919667224649764864|558046077230|747024|
|56614725534451249152|176632491027|420276|
|207084896072939335680|48289374018|219748|
|654256265282234634240|15284530742|123630|
|297103442033419785768960|33658310|5801|
|686682789865321226711040|14562764|3816|

This represents 798300694091 period visits at 1520295 total square-root widths. Force the certified factor's order 264761. The antichain still has six rays and the full products for N127 have these j ranges:

|m|L|s|
|---:|---:|---:|
|4744429014065496395157504|2107735|1451|
|14989371347226847176732672|667139|816|
|54828004169167491453972480|182388|427|
|173221543052389723996016640|57729|240|
|78661404416210255899975618560|127|11|
|181806822127532313305241661440|55|7|

All six return exact gcd1. Thus no third witness is needed. The totals are 3015173 visits and 2952 total square-root widths. The bound is conditional solely on the specified E divisibility; no assumption about primality or factorization of the residual N103 or N127.

## Reproduce

Use the standalone JavaScript from [the chirp proof](https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc), retaining all helper routines and the four literal rows. Replace B by 10n**31n, initialize A=[2n**12n*3n**6n*541n**3n], and replace the validation section after the initial antichain with:

```js
if(A.length!==6)throw Error("first six rays");
const p1=2118089n,d1=264761n,N103=k*(1n<<103n)+1n;
checkOrder(p1,d1);
if(N103%p1!==0n||(N103/p1)%p1===0n)throw Error("factor multiplicity");
let N=N103/p1,count=0,work=0;
for(let m of A){
 let L=Number(B/m),z=block(pow(2n,m,N),N,L);
 if(z.stage!=="chirp"||z.g!==1n)throw Error("residual hit");
 count+=L;work+=z.s;
}
if(count!==798300694091||work!==1520295)throw Error("first count");
A=reduce(A.map(m=>lcm(m,d1)));
if(A.length!==6)throw Error("second six rays");
N=k*(1n<<127n)+1n;
let nc=0,nw=0;
for(let m of A){
 let L=Number(B/m),z=block(pow(2n,m,N),N,L);
 if(z.stage!=="chirp"||z.g!==1n)throw Error("N127 hit");
 nc+=L;nw+=z.s;
}
if(nc!==3015173||nw!==2952)throw Error("second count");
console.log("PASS on the E-divisor premise");
```

All L values fit within the exact integer range of JavaScript Number. Modular arithmetic and period formation use BigInt. The previous 10^18 unconditional bound remains separate.
