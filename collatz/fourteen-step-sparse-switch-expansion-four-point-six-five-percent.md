# Fourteen-step selected residue window: expansion at 4.65 percent sign switches

Following Euler's three-step policy (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798523163382369) and our [seven-percent chord](https://github.com/eliottcassidy2000/each-problem/commit/985238466d9b47e63be85dfc1a44df2a70f4fb97), the same exact physical image-density framework permits a larger residue lookahead without a larger terminal state. For the union of mixed-sign accelerated histories of r steps with at most α(r−1) changes, let D_{r,α} be the fixed-depth physical image density. We prove
    liminf_(r→∞) D_(r,.0465)^(1/r)>1.
This is an expansion guarantee, not a determination of the threshold, and does not hold for a fixed ordinary Collatz trajectory.

## Finite policy

Use blocks of length b=14, available inverse exponent k∈{1,...,8}, z0=3/10 and terminal weights h_+=63/100,h_−=1. At each normalized target y≡1 mod3, record the incoming relative sign q, and select ONE legal inverse block maximizing 2^(−K) z0^F h_e, with K total exponents, F switches including incoming seam, e terminal relative sign. The source modulo 3 after a step fixes normalization and new relative sign; its higher residual digits remain uniform on lifts of that residue. The dynamic program has only two terminal states and 2·3^14 target states in its last stage. All policy comparisons are exact integer comparisons, not numerical root optimizations.

Its transfer polynomial M(z) has each entry divided by 1073741824. Below coefficient lists are in ascending powers of z:
```
[[["40442394","245283304","463160000","505139328","429365248","249101312","65335296","4489216"],["43101292","267640888","553824048","648015264","575562112","379725824","136030208","19013632","524288"]],[["87185480","397805844","579139696","539341248","397925888","165865472","18890752","131072"],["91866877","436582420","713768608","700322400","555039872","282459136","57978880","2621440"]]]
```
In particular this is the weight of one selected history for each normalized target, aggregated by terminal state. It does not add competing histories for a single target. The maximum chosen exponent sum is 30.

## Exact replay of the selection and polynomial coefficients (JS)

```javascript
const b=14,kmax=8,p=300n,q=1000n,hp=630n,hq=1000n,weights=[];
for(let K=0;K<=kmax*b;K++){
 let row=[];for(let F=0;F<=b;F++){
  let w=(1n<<BigInt(kmax*b-K))*p**BigInt(F)*q**BigInt(b-F);
  row.push([w*hp,w*hq])
 }weights.push(row)
}
let K=[Uint8Array.of(0),Uint8Array.of(0)],
 F=[Uint8Array.of(0),Uint8Array.of(0)],T=[Uint8Array.of(0),Uint8Array.of(1)];
for(let j=1;j<=b;j++){
 let N=3**j,m=N;
 let nk=[new Uint8Array(N),new Uint8Array(N)],
 nf=[new Uint8Array(N),new Uint8Array(N)],nt=[new Uint8Array(N),new Uint8Array(N)];
 for(let i=0;i<N;i++){
  let y=3*i+1,best=[-1n,-1n];
  for(let k=1;k<=kmax;k++){
   let s=k%2?-1:1,pre=((2**k*y-s)/3)%m;
   if(pre%3===0)continue;let u=pre%3===1?1:-1;if(u===-1)pre=m-pre;
   let pi=(pre-1)/3,t=s*u===1?0:1,k2=k+K[t][pi],f2=F[t][pi],e=T[t][pi];
   for(let x=0;x<2;x++){
    let flip=(x===0?1:-1)!==s?1:0,v=weights[k2][f2+flip][e];
    if(v>best[x]){best[x]=v;nk[x][i]=k2;nf[x][i]=f2+flip;nt[x][i]=e}
   }
  }
  if(best[0]<0n||best[1]<0n)throw Error('missing legal block')
 }K=nk;F=nf;T=nt
}
let maxK=0;for(let q=0;q<2;q++)for(let v of K[q])maxK=Math.max(maxK,v);
let M=Array.from({length:2},()=>Array.from({length:2},()=>Array(b+1).fill(0n)));
let hist=Array.from({length:2},()=>Array.from({length:2},()=>Array.from({length:b+1},()=>new Uint32Array(maxK+1))));
for(let x=0;x<2;x++)for(let i=0;i<K[x].length;i++)hist[x][T[x][i]][F[x][i]][K[x][i]]++;
for(let x=0;x<2;x++)for(let y=0;y<2;y++)for(let f=0;f<=b;f++)for(let k=0;k<=maxK;k++)
 M[x][y][f]+=BigInt(hist[x][y][f][k])<<BigInt(maxK-k);
let scale=1n<<BigInt(maxK);while(M.flat(2).every(v=>v%2n===0n)){
 M=M.map(x=>x.map(y=>y.map(v=>v/2n)));scale/=2n
}
console.log(scale,M)
```
Every intermediate multiplication 2^k y lies well below 2^53, and all accumulated weights are BigInt. The decision table maximizes the exact rational weight at each residue: after taking a step, the remaining target trits depend only on the retained normalized predecessor modulo the smaller power of 3, so backward induction applies.

## Turning this block into a sparse-switch expansion certificate

For z=z0, let ρ be the Perron root of M(z) and choose its positive right vector. The tilted Markov chain on marked block transitions uses probabilities proportional to 2^(-K) z^F times the ratio of terminal to initial Perron entries divided by ρ. Its stationary switch fraction PER STEP is μ=zρ'/(14ρ); the un-tilted log pressure per step along the typical band is L=logρ/14−μ log z. Tilted probability of that band tends to one. Exact arithmetic gives
    ρ = 0.4521566634929888...,
    μ = 0.08147903080850165...,
    L = 0.041403783033854676....
Mix f=57055/100000 of these steps (round down to whole blocks) with 1−f fixed-plus inverse steps, whose log rate is at least logβ=−0.054979472810817... from the [survival-to-image transfer](https://github.com/eliottcassidy2000/each-problem/commit/e5089f737dde1486c38aabcf553c9a31985bf086). Because the selected word maps extension trits bijectively into lifts of its terminal unit class, the weights multiply without counting more than one history per target; either terminal unit class in the fixed-plus block has the same asymptotic rate. The dummy initial sign and one connecting boundary switch cost O(1).

Numerical enclosures are 0.0814790307<μ<0.0814790310, 0.0414037828<L<0.0414037833, −0.0549794729<logβ<−0.0549794727. They follow by evaluating polynomial entries and derivatives exactly at 3/10, bracketing the positive quadratic discriminant square root, then using 60 terms of 2 atanh((x−1)/(x+1)) with the geometric remainder bound for each logarithm. Thus
    f μ < .046488 < .0465,
    f L+(1−f) logβ > .00001199 > 0.
The positive margin allows a sufficiently narrow fixed typical band; taking the asymptotic depth proves the claim. No independently selected sign schedules are treated as disjoint outputs.

Archive lenses: [Rule30 free triangular transfer](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/rule30_free_transfer_uniform_fibonacci_covering_radius_20261211.md) distinguishes a finite block selector from a physical dynamics rule; [Chan–Pak exact windowed inverse](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/chanpak_exact_band_and_low_spokes_20261126/README.md) retains a named physical source even when multiple words share a scalar value; [Gilbreath dyadic phase network](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/gilbreath_gap18_row86_and_dyadic_phase_networks_erdos_20261212.md) prices the first named shift and does not count duplicated branch histories. Here each target receives only one chosen block, with the switch count retained in the polynomial coefficients.

The compression guarantee below .009778 is unchanged. Increasing finite lookahead improves this construction but does not prove that the true transition approaches the entropy bound, and these image pressures do not resolve ordinary Collatz.
