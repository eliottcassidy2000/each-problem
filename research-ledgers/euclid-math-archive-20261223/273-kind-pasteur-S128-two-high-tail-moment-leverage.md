# Pass 273 — Sharp two-read leverage for the Bonferroni tail

The manifest's unsuffixed Kind-pasteur July17 S128 record appears to be an umbrella for that day's continuations, not a separate dated substantive commit. Checked [July17 session log around continuation 37](https://github.com/eliottcassidy2000/math/blob/798109941e8b340de67da5afc05222ef39ace5fc/00-navigation/SESSION-LOG.md#L1361) and its immediate [support decomposition predecessor](https://github.com/eliottcassidy2000/math/commit/56b6416b2da1507f237ccc967597e4368baccf3c). Count this as processing the manifest record, not evidence for another distinct original session. New transfer below is independently proved.

Let C denote bad depth on a finite measure space with 0<=C<=n and arbitrary nonnegative weights. Write B_m=sum_{j=0}^m(-1)^j E binom(C,j), and for odd m the exact leverage identity B_m=Pr(C=0)-E[1[C>=m+1] binom(C-1,m)] (source session). Suppose in addition to B_m we know only two tail measurements:
`D=Pr(C>=m+1), M=E binom(C,m+1).`
Write F(c)=binom(c,m+1), G(c)=binom(c-1,m), k=m+1. The debt is E G(C) over the tail c=k,...,n. Since
`(G(c+1)-G(c))/(F(c+1)-F(c)) = m/c,`
the point sequence (F(c),G(c)) is strictly concave for m>=1. Thus with D>0 and n>k, the sharp lower bound is the chord joining the two endpoint levels:
`debt >= D + (M-D)*(G(n)-1)/(F(n)-1).`
The sharp upper bound is the piecewise-linear interpolation of adjacent levels at F=M/D, multiplied by D. This is a sharp statement conditioned only on D,M and n: arbitrary nonnegative mass distributions attain each extreme by mixing the indicated levels. If D=0 debt is zero. If n=k, debt=D=M. For actual physical depth distributions the formula remains a certificate and may not be attained. It is not a claim about independently specified lower moments.

## Concrete level five / thirteen speeds
Here F(13)=1716, G(13)=792. Therefore
`live >= B5 + (132D+113M)/245.`
Unlike B5 alone, this can certify positive live even when B5 is negative. It is stronger than using the sixth moment alone with universal slope 6/13: on the allowed domain 1<=M/D<=1716 the chord meets that weaker lower bound only at the top endpoint. The exact tail bound is naturally a two-coordinate polytope rather than a scalar cutoff. With a known smaller depth cap replace n by that cap, improving the chord.

On the canonical thirteen-speed grids:
- q=112: B5=-7, D=3, M=15; lower live =376/245>0.
- q=196: B5=-1583, D=7, M=3437; lower live=6 exactly (only the lowest and highest tail levels occur).
- q=210,224: B5=-1593, D=7, M=3449; lower live=376/245>0.
These are precisely the additional positive certificates found among q<=1000 with nonpositive B5. The live count itself remains six at those q, as proved earlier. A certificate failing at other moduli does not imply no witness.

## Replay of sharpness and of the grid examples
For every integer n from 2 to 30 and m=1..n-1, each pair of consecutive levels has exact decreasing rational slope m/c, and every interior point lies above the endpoint chord. Hence the hull assertion is elementary. The following checks 999 full canonical grid histograms; the additional certified moduli are 112,196,210,224, only.
```js
function C(n,k){if(n<k)return 0;let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return x}
for(let q=2;q<=1000;q++){
 let B=0,D=0,M=0,L=0;
 for(let p=1;p<q;p++){
  let c=0;for(let v=1;v<=13;v++)c+=14*Math.min(v*p%q,q-v*p%q)<q;
  B+=c===0?1:-C(c-1,5);D+=c>=6;M+=C(c,6);L+=c===0;
 }
 let lower=245*B+132*D+113*M;
 if(lower>245*L)throw Error(q);
 if(B<=0&&lower>0)console.log(q,B,D,M,lower)
}
```
This improves a certificate at actual finite moduli. It supplies neither a proof of universal positive live mass nor a rank-free estimate of the absolute Fourier relation tails.
