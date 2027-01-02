# Transfer 787: an exact physical seven-comb bound at near-equal scale

Source [opus-2026-07-05-S91](https://github.com/eliottcassidy2000/math/commit/af32825912730b63d758e5bc9b5faeeae0c6c210), logical index 3069. The source attempts to bound the length of covered components using folded overlap income, which was not an exact per-period identity (S88 correction), and a swap-starvation argument with an unpriced stretch count. We can avoid all swaps on an explicitly trimmed physical interval, with a sharp leading constant, for seven near-equal speeds.

## The exact telescope in the frozen net

Let d_0=0<...<d_6=D, and g(t) be the largest circular gap of the seven offset phases d_i t. For a constant alpha<1/6, any connected interval J in {g<=alpha} contains no offset collision: at a collision at most six distinct phase positions would force a gap >=1/6. Thus the seven named phases have one fixed cyclic order on J, and the consecutive gaps are affine, with slopes delta_i=d_next-d_i and sum of gaps one. The total positive slope is at least D by walking from the minimum slope label 0 to the maximum D around the order. At the left endpoint the total slack sum(alpha-gap_i)=7alpha-1. For every positive-slope gap, |J| delta_i <= its endpoint slack. Adding yields

  |J| <= (7alpha-1)/D.

In particular at alpha=2/13, all exact frozen-net components have length <=1/(13D), with equality for seven consecutive offsets (D=6) at t=1/7. This holds at ALL D and at every rational or irrational phase, not just the q=7/14/21 strata. It uses no unproved localization to low denominators.

## Transfer to actual time

Take literal speeds W+d_i, F=W+D/2, rho=1/13, and any connected physical covered interval I, where at least one speed is within rho of an integer at each point. Trim 1/(2F) at each end. The common-phase midpoint argument of [S86's exact frozen-offset transfer](https://github.com/eliottcassidy2000/each-problem/commit/34746c6efa29083aaf8f3d541e5ccba306adb6a2) gives g(t)<=2rho+D/(2F) on the trimmed interval: otherwise place the fast common phase at the midpoint of the largest gap within half a turn each way; centered offset drift moves endpoints by at most D/(4F), contradicting coverage. If F>39D, alpha=2/13+D/(2F)<1/6. Therefore the entire trimmed interval lies in a SINGLE no-collision net chamber. Apply the exact telescope and restore the two trims:

  |I| <= (1/13+7D/(2F))/D + 1/F
      = **1/(13D)+9/(2F)**,  F>39D.

If the interval is shorter than the trim length it trivially satisfies the same bound. As W/D tends to infinity, the leading constant is exactly one; for fixed consecutive offsets the core net interval gives a matching lower bound 1/78. This is a genuine physical bound, not solely a free-phase net result. It also shows why trying to price swaps in untrimmed tiling rows is unnecessary in the high W/D regime: the eroded physical component forbids them outright.

The precise limitation matters. This proof does not cover F<=39D, c>=8, or justify S91's claim that a finite rational-zone list closes every base stratum. Generic strict net denominators include q20 and all q>=98 by [S89's correction](https://github.com/eliottcassidy2000/each-problem/commit/84578e6ffb308d3f437fe8460397bb55dd02b4be). No unrestricted LRC result is asserted.

## Exact independent physical-component sweep

15 configurations, five literal offset banks and three near-equal scales each. Integer endpoint ordering and BigInt cross-products verify 59,597 components intersecting [0,1], including an entire collar around each periodic boundary. The maximum lengths all satisfy the proved expression.

```js
let count=0;
function check(Ds,W){
 let D=Ds.at(-1);if(2*W+D<=78*D)throw Error("scale");
 let iv=[];for(let d of Ds){let v=W+d;for(let j=-1;j<=v+1;j++)iv.push([13*j-1,13*v,13*j+1,13*v])}
 iv.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let merged=[],L=iv[0].slice(0,2),R=iv[0].slice(2);
 for(let x of iv.slice(1)){if(x[0]*R[1]<=R[0]*x[1]){if(x[2]*R[1]>R[0]*x[3])R=x.slice(2)}else{merged.push([...L,...R]);L=x.slice(0,2);R=x.slice(2)}}
 merged.push([...L,...R]);let bn=BigInt(2*W+D+117*D),bd=BigInt(13*D*(2*W+D));
 for(let [a,b,c,d] of merged){if(c<0||a>b)continue;let n=BigInt(c)*BigInt(b)-BigInt(a)*BigInt(d),den=BigInt(b)*BigInt(d);if(n*bd>bn*den)throw Error("bound");count++;}
}
for(let ds of [[0,1,2,3,4,5,6],[0,2,5,8,11,14,17],[0,3,4,6,8,9,12],[0,1,4,7,8,12,20],[0,1,2,3,4,5,40]])for(let k of [40,80,120])check(ds,k*ds.at(-1)+1);
if(count!==59597)throw Error("count");
console.log("PASS");
```

The underlying geometry resembles the [arc-width discharge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-526-lrc-arc-width-lemma-large-stranger-discharge.md), [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), and [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): the actual boundary must be retained before a local-to-global rate is asserted.
