# S79: exact all-frequency q6 contraction for bounded dense bases

Read the [actual S79 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1250-from-monad-explorer-2026-06-21-codex-s79-q6-boundary-envelop.md) and [actual q6 scout script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_q6_boundary_contraction_codex_s79.py). Its boundary scan proposes q6(B∪{f})/q6(B)≤b/f≤14/15, b=max B. The second constant is valid at all far frequencies but the first inequality is not. The exact replacement has only one exceptional geometry.

## Finite geometry certificate

For B⊆{0,…,14}, 0∈B, |B|=k−1, 8≤k≤12, let b=max B, and l=1/(7b). Up to null endpoints, the set of x∈[0,1] satisfying {ex}<1/7 for all nonzero e∈B is exactly:

- [0,l] if B contains an odd offset;
- [0,l]∪[1/2,1/2+l] if all nonzero offsets are even.

There are only eight all-even bases (seven at k8, one at k9). Exact verification uses the 448 common cells of grid D=7 lcm(1,…,14)=2522520; compute each cell's allowed-speed bit mask, then test containment of every one of the 12,441 bounded B masks, compare all retained components to the stated interval formula. No primitivity restriction.

## Closed form, every f>b

Define H_d(y)=d floor(y)+min({y},d) for y≥0, the integrated periodic indicator of [0,d). For single interval or an all-even base and even f, the exact ratio is R=H_(1/7)(f l)/(f l). For an all-even base and odd f it is R=H_(2/7)(2f l)/(4 f l), since the two starting phases differ by 1/2 and the sum of their good indicators has period 1/2. This proves the whole unbounded single-far formula on this dense bounded base bank, and in particular R→1/7 with exact periodic signed remainder.

For a single interval or even f at an all-even base, if b<f<7b, R=b/f exactly. If f≥7b, R≤1/4: on each [j,j+1] with j≥1 the maximum of H_(1/7)(y)/y is (j+1)/(7j+1), decreasing with j. For the all-even odd-f case, if b<f<7b/2, R=b/(2f), otherwise R≤2/9 by the same monotonicity with d=2/7 and the additional 1/2 factor. Thus all cases satisfy max(b/f,1/4) as an envelope. In particular f≥15 implies R≤14/15, sharp for b=14 and f15 on single intervals. **No asymptotic tail bound is needed.**

The proposed b/f bound first fails in the literal S79 k10 family B={0,1,…,8}, f=57 (b/f=8/57, actual R=3/19>8/57; f=57,…,60 are all violations). It necessarily fails for sufficiently large f on any B, because the ratio tends to a nonzero value. Across k8…12 there are 211 such violations through f60, all primitive, none at f<7b. The archived primitive k10/11/12 counts and max 14/15 reproduce exactly.

| k | bases | primitive single-far rows f15…60 | b/f violations (all) | primitive violations | max components | sharp 14/15 rows (all) |
|--:|--:|--:|--:|--:|--:|--:|
|8|3003|137977|168|168|2|1281|
|9|3432|157849|39|39|2|1715|
|10|3003|138138|4|4|1|1716|
|11|2002|92092|0|0|1|1287|
|12|1001|46046|0|0|1|715|

For any **two distinct** far speeds f,g≥15 on the same base bank, monotonicity of q6 upon adding a speed implies its ratio is ≤max(b/max(f,g),1/4)≤7/8, since max≥16. Sharp on a single-interval b14 base with f15,g16. This closes the source's adjacent-doublet frontier rational ratio bound for all distinct far pairs, whenever the bounded base has at least six nonzero offsets. More generally m distinct far offsets have ratio ≤max(14/(14+m),1/4); not claimed sharp in the whole m regime. No gK8 margin theorem, generalized-doublet reduction, arbitrary far bases or full LRC follows from controlling q6 alone.

## Reproducibility

Integer check of all bases and all f=15…60 (572,286 rows, 572,102 primitive) below. A separate direct q6 midpoint integrator agrees with the formulas on 972 checks, including all eight exceptional bases and test frequencies past 7b. Integer comparisons for ratio via BigInt, endpoint grid integer exact. The grid values and all products for f≤60 are safely below 2^53.

```js
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
let D=2522520,P=new Set([0,D]);
for(let e=1;e<=14;e++)for(let j=0;j<=7*e;j++)P.add(j*D/(7*e));
let pts=[...P].sort((a,b)=>a-b),C=pts.length-1,allowed=new Int32Array(C);
for(let i=0;i<C;i++)for(let e=1;e<=14;e++)
 if(Math.floor(7*e*(pts[i]+pts[i+1])/(2*D))%7===0)allowed[i]|=1<<(e-1);
function J(n){let q=Math.floor(n/D),r=n-q*D;return q*D+Math.min(7*r,D)}
let st={};for(let k=8;k<=12;k++)
 st[k]={bases:0,cmax:0,total:0,primTotal:0,viol:0,primViol:0,sharpTies:0};
for(let m=1;m<16384;m++){
 let B=[0];for(let j=0;j<14;j++)if(m>>j&1)B.push(j+1);
 let k=B.length+1;if(k<8||k>12)continue;
 let b=B[B.length-1],q=st[k],ints=[],l=null,len=0;
 for(let i=0;i<C;i++){
  if((m&allowed[i])===m){if(l===null)l=pts[i]}
  else if(l!==null){ints.push([l,pts[i]]);len+=pts[i]-l;l=null}
 }
 if(l!==null){ints.push([l,D]);len+=D-l}
 let h=D/(7*b),want=B.every(e=>e%2===0)?[[0,h],[D/2,D/2+h]]:[[0,h]];
 if(JSON.stringify(ints)!==JSON.stringify(want))throw Error("geometry: "+B);
 q.bases++;q.cmax=Math.max(q.cmax,ints.length);let g=B.reduce(gcd,0);
 for(let f=15;f<=60;f++){
  let n=0;for(let [l,r] of ints)n+=J(f*r)-J(f*l);
  let den=7*f*len,prim=gcd(g,f)===1;q.total++;if(prim)q.primTotal++;
  if(n>7*b*len){q.viol++;if(prim)q.primViol++}
  if(15*n>14*den)throw Error("bound: "+B+" "+f);
  if(15*n===14*den)q.sharpTies++
 }
}
console.log({C,st})
```

Three archival lenses: [outer-extension usability finite embedding](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55847-L55857), [two-pole false uniform bound and rescued tariff](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6391-L6401), [ordered sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42432-L42442). The first separates bank classification from outer extension, the second identifies a genuinely nonuniform tail, and the third retains phase and parity of the exceptional base rather than treating all bases as independently mixed. As in Shannon's [absolute/relative precision distinction](https://github.com/eliottcassidy2000/each-problem/commit/c5656639d5d275d1fc2b0cad63a0c2e1d10dc486), the limit 1/7 must not be substituted for the exact physical finite boundary. The [height-volume atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md) directs the slice calculation after counting the exceptional address.
