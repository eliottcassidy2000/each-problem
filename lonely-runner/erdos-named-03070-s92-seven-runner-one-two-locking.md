# Transfer 788: a seven-runner 1:2 locked resonance defeats the subcluster desert tariff

Archive [opus July 5 S92](https://github.com/eliottcassidy2000/math/commit/65d92d2fa3f4a05dffbf668a1a53417d4ab095b6), logical index 3070. The source's Lean telescope has explicit fixed-order gap hypotheses; I read its proof body but do not claim an independent Lean rebuild. Its S92 correction of the full-span bound using a covered seven-runner subcluster is valid as a counterexample to S88. However the proposed replacement bound
ell <= max_{C' subset C, 2|C'|/13>1} (2|C'|/13-1)/D(C') + C/W
is ALSO false, now with *exactly seven runners*, every runner essential in the displayed all-phase construction. This is a different mechanism from the S88 spectator: a rational 1:2 mean-clock relation.

## Literal construction

For integer W>=200, take the primitive speeds
```
W, W+46, W+65, W+111, 2W+28, 2W+46, 2W+64.
```
They are distinct, and gcd(46,65)=1 guarantees primitive. Their total span is W+64, so the ratio approaches two, within the source's 26/11 cap. Put t0=1/130 and x=Wt mod1. Four slow runners forbid x-intervals of radius 1/13 centered at -d_i*t mod1, d_i=0,46,65,111. The three fast runners forbid TWO intervals of radius 1/26 each, centered at -e_i*t/2 and -e_i*t/2+1/2, e_i=28,46,64.

At t0 the ten interval centers in units of 1/130, with their radii in the same units, are
```
center : 0  19 33 42 51 65 84 98 107 116
radius :10  10  5  5  5 10 10  5   5   5
```
For each consecutive pair including the wrap, gap = sum of radii MINUS 1/130. Thus the full circle is covered with strict overlap, independent of x. On this labeled chart the center slopes (with respect to t) in the displayed order are
```
0,-111,-32,-23,-14,-65,-46,-32,-23,-14 .
```
Their consecutive slope differences, including the wrap, are
```
-111,79,9,9,-51,19,14,9,9,14.
```
Hence every gap remains at most its adjoining radii sum whenever
  -1/14430 <= t-t0 <= 1/10270 .
The labeled order remains fixed there (the minimum initial gap is 9/130; all gap changes have magnitude below 111/10270). The slow/fast all-phase intervals therefore cover the entire circle throughout this time interval, and substituting the actual x=Wt proves literal physical coverage. The interval has width exactly 19/113997, independent of W. At t0 each interval center is covered by no other interval since neighboring center gaps exceed either individual radius; deleting any one of the seven runners destroys all-phase coverage there. This is not a seven-element subcluster hiding within a larger bank.

For seven runners the only subcluster with positive sigma=2c/13-1 is the whole bank. Its D=W+64. Consequently the proposed subcluster bound tends to zero as W grows, whereas this explicit interval does not. Its K=13D ell grows without bound, exceeding 4.47 already at W=2000 and 216 at W=100000. It is in the finite-ratio range complementary to our [sharp near-equal trimmed telescope](https://github.com/eliottcassidy2000/each-problem/commit/1ff66d6d3edc5cf127b801de31565ac626307e3b), which required F>39D and is not contradicted.

This establishes a missing resonance type: retain the integer frequency multiple (1 or 2) as well as the offset labels. A bounded chamber compiler organized only by seven fixed-offset phases cannot handle this range. It does not by itself refute a full LRC statement, which requires additional base runners and seeks just one good time anywhere.

## Exact sweep

The following independently sweeps actual teeth near the certified interval for four W values; integer endpoint order and BigInt containment checks.

```js
const d=[0,46,65,111],e=[28,46,64];
function chk(W){
 let V=[...d.map(x=>W+x),...e.map(x=>2*W+x)];
 const left=[14430-130,130*14430],right=[10270+130,130*10270];
 let s=[];for(let v of V)for(let j=Math.floor(left[0]*v/left[1])-2;j<=Math.ceil(right[0]*v/right[1])+2;j++)s.push([13*j-1,13*v,13*j+1,13*v]);
 s.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let merged=[],l=s[0].slice(0,2),r=s[0].slice(2);
 for(let z of s.slice(1)){if(z[0]*r[1]<=r[0]*z[1]){if(z[2]*r[1]>r[0]*z[3])r=z.slice(2)}else{merged.push([...l,...r]);l=z.slice(0,2);r=z.slice(2)}}
 merged.push([...l,...r]);
 let hit=merged.some(([a,b,c,d])=>BigInt(a)*BigInt(left[1])<=BigInt(b)*BigInt(left[0])&&BigInt(c)*BigInt(right[1])>=BigInt(d)*BigInt(right[0]));
 if(!hit)throw Error("physical");
}
for(let W of [200,2000,20000,100000])chk(W);
const centers=[0,19,33,42,51,65,84,98,107,116],radii=[10,10,5,5,5,10,10,5,5,5],slope=[0,-111,-32,-23,-14,-65,-46,-32,-23,-14];
for(let i=0;i<10;i++){let j=(i+1)%10,delta=slope[j]-slope[i],gap=centers[j]-centers[i]+(j===0?130:0);if(gap+radii[j]*0!==radii[i]+radii[j]-1||delta>79||delta< -111)throw Error("marked gap")}
console.log("PASS");
```

The [spectator obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6f976f881d3d6f64d371a023704923805ad10e21) was already enough to refute full D for eight runners. The present 1:2 locking disproves even the proposed S92 subcluster replacement under the source's finite-ratio cap. It resonates with [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [centered common-centre lifts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3461-literal-half-twist-common-centre-lifts-and-q83-rank-nine-boundary.md): the marked frequency sheet, rather than one spread scalar, is indispensable.
