# A third atomic receiver: rational dyadic-shell weights of exponent log2(8/3)

Scope: different normalized atomic measure, so numerical comparison of coefficients is not a comparison at fixed computational cost or fixed weights. Extends [the quadratic bank](https://github.com/eliottcassidy2000/each-problem/commit/d7e7bda2ddcb7c45dbc41aa4b5904e03f98631ca) and [monotone terminal bits](https://github.com/eliottcassidy2000/each-problem/commit/3b738d87e2ac348035a06aed1fa7f38d118e3ef8). Actual vanishing is not established.

Define an exactly rational probability distribution on positive integers:
```
h(n)=floor(log2 n), w(n)=(1/4)*(3/8)^h(n).
```
The total mass of shell h is (1/4)*(3/4)^h, so the tail at n>=2^H is exactly (3/4)^H. Set mu_w(S)=sum_(n in S) w(n), nu_w(S)=sum_(2000i in S) w(i). Also let mu(S)=sum_(n in S)1/[n(n+1)] be the original quadratic measure.

**Theorem.** For any outcome-invariant S avoiding [1,2000000], in particular the actual failure set after the verified finite base,
```
nu_w(S) >= (1/4600) mu_w(S).
mu(S) <= 14 nu_w(S).
```
The canonical geometric decomposition costs exactly the bound 512/275 rather than the square-weight factor 64/45. At any monotone terminal-bit stage and cutoff 2^H−1,
```
U_w(m,H)=sum_(1<=i<2^H) w(i) a_m(i)+(3/4)^H
```
is an upper bound for nu_w(actual failures), hence 14 U_w bounds the original failure mass. It decreases as m,H increase; along m=H->infty it converges to nu_w. Its tail decays slower than the earlier quadratic tail, so do NOT interpret 14 versus 72000 as a cost-free speed-up. It is a different resource tradeoff.

## Proof

Write s=log2(8/3) and beta=3/8. Exactly
```
(1/4)n^(-s) <= w(n) < (1/4) beta^(-1)n^(-s).
```
Use the depth-ten physical disjoint route bank Q=10, A-prefix j<=15, delays e<=32, tag 2^(Q-q). Its slope is alpha, output y=125i<=alpha(n+1/3). Therefore for n>2000000,
```
w(i)/w(n) >= beta (125/alpha)^s (n/(n+1/3))^s
          >= beta *900*(99/100)*alpha^(-s).
```
The bounds are rationally certified: s>99/70 by 8^70>3^70*2^99; 125^s>900 by 125^99>900^70; s<3/2, by (8/3)^2<2^3. In particular the endpoint ratio exceeds .99.

For each canonical n, use a lower bound on sum alpha^(-s) over named legal routes. The delay factors are 3^s beta^e, with 3^s>47/10 because 47^70<10^70*3^99. The tag factor beta^(Q-q); A-prefix cost beta^(2j). Apply the same geometric doubling of the modular orbit as in the earlier receivers, with the rational lower factor 47/10 and rounding downward to units of 2^-38. Exact computation gives minimum lower mass 335247/2^38 among all 7,381,125 residue classes. In particular we need no distribution of S among those residues.

Every positive integer is uniquely x=2^a A^j(n) with n canonical. Since x>=2^(a+2j)n, floor-log heights give w(x)<=beta^(a+2j)w(n). Sum over a,j to get mu_w<=512/275*mu_w_can. Summing the disjoint output weight inequality yields
```
nu_w >= (3/8)*900*(99/100)*(335247/2^38)*(275/512)*mu_w
     = .000218875307678... * mu_w > mu_w/4600
```
The strict rational numerical comparison is verified below. Finally w(n)/[1/(n(n+1))] >= n^(2-s)/4 > sqrt(2000000)/4 >350 on S. Thus mu <= mu_w/350 <=(4600/350) nu_w <14 nu_w. Monotone convergence of U_w follows by increasing the certified prefix and refining the pointwise decreasing bits exactly as in the quadratic case.

## Replay

The finite base [peer proof](https://github.com/eliottcassidy2000/each-problem/commit/d7e7bda2ddcb7c45dbc41aa4b5904e03f98631ca) was independently replayed: every n<=2,000,000 hits a previously verified orbit, peak 78457189112. The modular arithmetic products are below 2^53. For multiplication by a binary fraction beta^k (k<=16), the factor is exactly representable. The computed product is within <1 of the exact product since all operands are safe integers and the factor is <=1. Subtracting one after floor (clipped at 0) therefore bounds it below even if the product rounded upwards. The 141/80 initial factor is evaluated using quotient/remainder to avoid overflow. All accumulated integers are checked exact.

```js
const M=125,S=2**38,Q=10,power=3/8;
if(8n**70n<=3n**70n*2n**99n||47n**70n>=10n**70n*3n**99n||125n**99n<=900n**70n)throw Error("rational bounds");
const down=(x,r)=>Math.max(0,Math.floor(x*r)-1);
let f=Float64Array.from({length:M},(_,r)=>r===0?S:0),h=f;
for(let q=1;q<=Q;q++){
 const d=f.length*3,p=f.length;let a=new Float64Array(d),b=new Float64Array(d);
 for(let r=0;r<d;r++){const v=2*r%d;if(v%3===1){let val=f[(v-1)/3];a[r]=141*Math.floor(val/80)+Math.floor(141*(val%80)/80);if(!Number.isSafeInteger(a[r]))throw Error("overflow")}}
 for(let k=1;k<32;k*=2){const t=power**k,mod=2**k%d;for(let r=0;r<d;r++){b[r]=a[r]+down(a[(mod*r)%d],t);if(!Number.isSafeInteger(b[r]))throw Error("overflow")}[a,b]=[b,a]}
 f=a;for(let r=0;r<d;r++){b[r]=a[r]+down(h[r%p],power);if(!Number.isSafeInteger(b[r]))throw Error("overflow")}h=b;
 if(q>=8){
 let a=h,b=new Float64Array(d),c=new Float64Array(d);
 for(let k=1;k<16;k*=2){const t=power**(2*k),mod=4**k%d,off=(4**k-1)/3%d;for(let r=0;r<d;r++){b[r]=a[r]+down(a[(mod*r+off)%d],t);if(!Number.isSafeInteger(b[r]))throw Error("overflow")}a=b;b=b===c?new Float64Array(d):c}
 let min=Infinity,root=-1,max=0;for(let r=0;r<d;r++){if(a[r]<min){min=a[r];root=r}max=Math.max(max,a[r]);}
 if(q===10&&(min!==335247||root!==6646284||max!==79511961151833))throw Error("bank");console.log(q,min,root,max);
 }
}
if(4600n*3n*900n*99n*275n*335247n<=8n*100n*512n*2n**38n)throw Error("coefficient");
```

Computed minima at q=8,9,10: 158701,235554,335247. The q=10 minimum is at residue 6646284, maximum 79511961151833. The finite checker does not assert a limit in depth, nor that the actual U_w tends to zero. The main benefit of the shell law is that any chosen beta gives rational block masses and an explicit tail without needing to evaluate irrational power weights; the actual physical tradeoff between heavier atomic tails and less expensive receiver loss can now be optimized.
