# Transfer 2269: exact far-clock tariff for the all-missed sector with an AP spine

Source: [kind-pasteur S11 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1153-from-kind-pasteur-2026-06-19-kps-s11-lrc14-hyp-2607-fron.md) and [actual all-missed interval script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_p6_maximality_kps.py). The script explicitly scans finite primitive sets for k=6,7,8; its report about AP extremality is not by itself an all-height theorem. The following gives an all-height exact restricted-family result. It concerns p_(p-1), the event that all positive offsets visit sector zero, NOT p_0 (full sector coverage).

For integer p>=2, h>=1 let E contain {0,1,...,h} and define

    P(E)=meas{x in [0,1): frac(e x)<1/p for every e in E}.

The AP spine alone enforces the single interval [0,1/(ph)) exactly. Indeed x<1/p and if (j-1)x<1/p, then jx<2/p<=1; hence the next condition forces jx<1/p. Induct to j=h.

For a new positive clock v>h write v=ph q+r with 0<=r<ph. Exact integration on that AP interval gives

    P({0,...,h,v}) = [q h+min(r,h)]/(p h v).

The denominator p h v is the natural integer grid: the AP interval consists of v grid cells, and the new safe blocks have h cells out of each period ph. This proves the formula including endpoints up to null sets.

**Far maximum:** for ALL integers v>=ph,

    P({0,...,h,v}) <= 2/[p(p+1)h],

with equality exactly at v=(p+1)h.

Indeed on each real block ph q<=v<=ph(q+1), q>=1, as r rises to h the ratio in the exact formula strictly increases (p>=2); after that it strictly decreases. Its peak is (q+1)/[p h(pq+1)], strictly decreasing with q>=1. Thus the first complete wrap has exactly the largest peak. For h<v<ph there is no complete wrap and the formula is exactly 1/(pv), because r=v>h.

**All-height extremality with an arbitrary tail.** Let E have k=m+1 distinct offsets including {0,1,...,h}, and suppose m<= (p+1)h/2. Then P(E)<=1/(pm). If max E=v<ph, compare P(E) with 1/(pv), and v>=m. Equality forces v=m, hence E={0,...,m}. If v>=ph, use the far maximum, which is <=1/(pm); equality requires simultaneously m=(p+1)h/2 and v=(p+1)h. At this far maximum the second surviving interval is [1/v,1/(ph)). Any extra u with h<u<v cuts positive mass from this interval: u/v lies strictly between 0 and 1, and the interval cannot remain entirely in [0,1/p) modulo 1 because its upper endpoint u/(ph)>1/p. Continuity and interval length give a positive-length excluded portion. Thus equality at the far maximum is possible only if m=h+1, i.e. (p-1)h=2. In that exceptional case E={0,...,h,(p+1)h} ties the AP. The only exceptions are p=2,h=2 and p=3,h=1. In particular at seven sectors, every k-site bank containing the first h positive offsets with k-1<=4h has the consecutive AP as its UNIQUE maximum, regardless of how high other offsets may be. The proof is dilation-invariant if the entire bank is multiplied by a common positive integer.

This is distinct from the archived numerical all-set conjecture: banks missing a long initial AP need other arguments. At k=8,9,10 the result already covers every bank containing {0,1,2,3}. Neither the all-missed extremality nor this restricted-family proof certifies p_0, the moment dual or LRC(14).

## Exact replay

37,900 all-integer comparisons (p=2..11,h=1..20,h<v<=200), with literal cell counting and far inequality/equality checks:

```js
let checks=0;
for(let p=2;p<=11;p++)for(let h=1;h<=20;h++)for(let v=h+1;v<=200;v++){
  let actual=0; for(let i=0;i<v;i++) if(i%(p*h)<h) actual++;
  let predicted=Math.floor(v/(p*h))*h+Math.min(v%(p*h),h);
  if(actual!==predicted) throw Error("cell count");
  if(v>=p*h && actual*(p+1)>2*v) throw Error("far upper");
  if(v>=p*h && actual*(p+1)===2*v && v!==(p+1)*h) throw Error("far tie");
  checks++;
}
console.log(checks);
```

Connections: [first physical safe-cell rise](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [the common phase model](https://github.com/eliottcassidy2000/math/commit/92d39dc61f33418104df6e5d8e8f2a7805ccb2dc), and [fractional base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) keep the original named interval and the exact residual clock rather than an assumed product. The preceding [coupled Fourier tail transfer](https://github.com/eliottcassidy2000/each-problem/commit/9648f2ded007b160ffde4eac386a246c2049583e) handles a different part of the wide-spread problem.
