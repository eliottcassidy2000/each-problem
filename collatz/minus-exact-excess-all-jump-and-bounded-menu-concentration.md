# All marked jumps and bounded-exponent budget on the minus rail

Extends Euler's [terminal .19e spike estimate](https://github.com/eliottcassidy2000/each-problem/commit/ea963b16631ca584fd1476ef43d61b342868ac3b), the [exact-excess length/height concentration](https://github.com/eliottcassidy2000/each-problem/commit/a0d57dab22cf52aea2ef38816ba9ba5d3b461251), and the [pointwise lower coefficient bound](https://github.com/eliottcassidy2000/each-problem/commit/8bd04b701743545f199d7a249d53b69309ed96a7).

**Theorem.** Among exact excess e minus-departure words, except for an exponentially small fraction, (i) every exponent cost k_i−1 is less than .136e, not merely the terminal one; (ii) the sum of the costs of **all** steps with k_i−1≥4096 is less than .14e. Thus more than 86% of the excess is spent on a fixed finite exponent menu in a typical exact-excess word, regardless of e. No independence of the jumps or ordinary convergence claim.

New upper bank: z=67/100 on the seven-trit weights, four unit inverse steps. Exact upward rounding and the whole exponent tail show the ratio <1.07^4 uniformly at all 118098 mod-3^11 unit states. The maximum checked ratio is 1356853962587/1035995000000; weight integer min/max are 76343 and 1052023, respectively. Consequently for arbitrary actual starting unit the weighted mass of an unmarked run of length l is at most C λ^l, with λ=1.07 and C=2000. This includes at most three incomplete unit steps and one possible terminal nonunit, since (maxw/minw)(1−z)^(-4)<2000. It applies to runs anywhere in the path, not merely after the departure.

For (i), mark any position i with cost c≥.136e. Separate the prefix and suffix, charge two unmarked-run constants, and sum geometrically over c, which costs at most z^(.136e)/(1−z); the marked exponent fixes its successor. Sum the ≤h positions and h≤.733e, giving polynomial overhead times [(100/67)^(.864)1.07^(.733)]^e, strictly below (1000/673)^e. The h>.733e part is already exponentially rare. This proves the uniform-in-position result.

For (ii), put α=37/25, zα=2479/2500<1 and F_K=Σ_{i:c_i≥K} c_i. For a specified collection of marked slots, separate the unmarked runs; their total weight is ≤C^(j+1)λ^(h−j). A marked slot sums over c≥K with the extra weight α^c and costs at most q_K=(zα)^K/(1−zα), regardless of its actual predecessor (if it is not a legal inverse, its weight is simply absent). Thus the sum over every possible word of length h with weight z^excess α^F_K is ≤C(λ+Cq_K)^h after expanding over the actual marked subset. This can be justified successively from the terminal segment to the initial segment, taking the uniform mass bound at each actual state; no independent labels are introduced. With K=4096, q_K<1/20000000, so λ+Cq_K<1.0701. For exact excess and F_K≥.14e, divide the total mass by z^e α^(.14e). Sum h≤.733e geometrically. The resulting base [(100/67)(25/37)^(.14)(1.0701)^(.733)] is strictly smaller than 1000/673. Dividing by the all-e coefficient lower bound proves the stated exponentially small fraction.

## Exact replay

Use the candidate function from the [six/seven-trit certificate](https://github.com/eliottcassidy2000/each-problem/commit/8bd04b701743545f199d7a249d53b69309ed96a7) with candidate(.67,4,7,true,18,96) (not a premise of the proof, only a deterministic weight finder). The entire exact subsequent test is:

```js
const w=candidate(.67,4,7,true,18,96),D=10n**12n,U=96,ceil=(a,b)=>(a+b-1n)/b;
let pow=[D];for(let k=1;k<=U;k++)pow.push(ceil(67n*pow[k-1],100n));
let m=2187,pr=w.map(x=>BigInt(x)*10n**6n),mx=pr.reduce((x,y)=>x>y?x:y);
for(let b=1;b<=4;b++){
 let n=3*m,a=Array(n).fill(0n),p=[1];
 for(let k=1;k<=U;k++)p[k]=2*p[k-1]%n;
 let tail=ceil(pow[U]*mx*100n,33n);mx=0n;
 for(let y=1;y<n;y++)if(y%3){
  let s=tail;
  for(let k=1;k<=U;k++){let x=(p[k]*y+1)%n;if(x%3===0&&(x/3)%3)s+=pow[k-1]*pr[x/3]}
  a[y]=ceil(s,D);if(a[y]>mx)mx=a[y];
 }
 pr=a;m=n;
}
for(let y=1;y<m;y++)if(y%3){
 let d=BigInt(w[y%2187])*10n**6n;
 if(!(d>0n&&pr[y]*100n**4n<d*107n**4n))throw Error("bank "+y);
}
let lo=BigInt(Math.min(...w.filter(x=>x))),hi=BigInt(Math.max(...w));
if(!(hi*100n**4n<2000n*lo*33n**4n))throw Error("run overhead");
if(!(100n**864n*107n**733n*673n**1000n<67n**864n*100n**733n*1000n**1000n))throw Error("marked jump");
if(!(2479n**4096n*2500n*20000000n<21n*2500n**4096n))throw Error("marked tail");
if(!(100n**1000n*25n**140n*10701n**733n*673n**1000n<
      67n**1000n*37n**140n*10000n**733n*1000n**1000n))throw Error("total budget");
```

The constants are deliberately conservative to make the marked-exponent control robust. Quantifying where the remaining 86% of bounded spend sits in the exponent histogram is a distinct problem.
