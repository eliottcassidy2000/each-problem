# Actual positive heptagon starts with all-depth smaller-rival exclusion on every named prefix

2026-12-30 — Kaczynski. The preceding [Haar survivor theorem](https://github.com/eliottcassidy2000/each-problem/commit/ecf5f6632d56c57eef6a6d5099441fc2fdc4f5d3) cannot by itself establish a single integer survivor, and Shannon's [all-seven proportions](https://github.com/eliottcassidy2000/each-problem/commit/613bc872a48b44ea626fa7f15ad4d58e5898a1e6) are also a ternary-space result. There is nonetheless a direct **finite certificate of actual integer examples**, proving exclusion at every inverse depth (including compensated slopes) for their finite heptagon prefixes.

For shortcut T and k=1, x=2048q−17, check every q=7,...,1300, every prefix y=T^L(x), L=0,...,11. Exactly 628 of the 1294 candidates have **no positive integer z<x, at any time, with T^j(z)=y for any of these named y**. Here are the first such x in each valuation and the full prefix. Counts are successes/total for that valuation.

|h=v₃(q)|q|x|successes|prefix L=0..11|
|---:|---:|---:|---:|:---|
|0|7|14319|380/863|14319, 21479, 32219, 48329, 72494, 36247, 54371, 81557, 122336, 61168, 30584, 15292|
|1|12|24559|137/287|24559, 36839, 55259, 82889, 124334, 62167, 93251, 139877, 209816, 104908, 52454, 26227|
|2|18|36847|85/96|36847, 55271, 82907, 124361, 186542, 93271, 139907, 209861, 314792, 157396, 78698, 39349|
|3|108|221167|11/32|221167, 331751, 497627, 746441, 1119662, 559831, 839747, 1259621, 1889432, 944716, 472358, 236179|
|4|81|165871|11/11|165871, 248807, 373211, 559817, 839726, 419863, 629795, 944693, 1417040, 708520, 354260, 177130|
|5|243|497647|3/4|497647, 746471, 1119707, 1679561, 2519342, 1259671, 1889507, 2834261, 4251392, 2125696, 1062848, 531424|
|6|729|1492975|1/1|1492975, 2239463, 3359195, 5038793, 7558190, 3779095, 5668643, 8502965, 12754448, 6377224, 3188612, 1594306|

For example x=14319 and all its first twelve marked endpoints are absent from every smaller seed's complete forward orbit. This is not a divergent trajectory assertion: these very starts can and do eventually reach 1 (all odd starts through 2,662,383 certified in the same scan). Nor is it a proof of infinitely many such starts, or an implication from positive Haar measure alone.

## Exact finite certification

Process odd seeds z in increasing order. Maintain Seen consisting of all forward points of processed odd seeds up until 1, plus 1. If new z is already marked, its remaining trajectory is already certified. Otherwise advance it until the first previously marked point, then mark the whole path. Every successful finite stopping event therefore proves convergence of z and establishes by induction that Seen covers all its future sites except possibly 2 in the 1↔2 shortcut loop. The latter exception is harmless because all candidates' named endpoints are >2. Before processing each candidate x, test whether any of its marked prefix sites lies in Seen. This checks **the entire future** of each smaller odd seed, not just a maximum time window. A smaller even seed either has a pure-halving prefix below x or reaches a smaller odd seed; since every marked y≥x, checking the smaller odd seeds is sufficient. No use of the Collatz conjecture for untested integers.

The scan bounds: maximum start 2,662,383, maximum intermediate 95,229,909,242 (<2^53), 3,727,683 newly inserted sites; longest new chain 210 steps. The following bounded, exact JS replay checks all counts and examples. It uses integer-valued Number operations only, checking every newly visited value is safe. The loop length assertion makes it a finite certificate and ensures a new unseen cycle cannot be silently accepted.

```js
const Q=1300,X=2048*Q-17,cap=5*X;
const seen=new Uint8Array(cap+1),high=new Set();seen[1]=1;
const has=a=>a<=cap?seen[a]!==0:high.has(a);
const add=a=>{if(a<=cap)seen[a]=1;else high.add(a)};
const T=a=>a%2?(3*a+1)/2:a/2;
let counts=Array(7).fill(0),wins=Array(7).fill(0),first=Array(7).fill(0);
let max=0,steps=0,longest=0;
for(let x=3;x<=X;x+=2){
  if((x+17)%2048===0){
    let q=(x+17)/2048;
    if(q>=7){
      let h=0,u=q;while(u%3===0){u/=3;h++}
      if(h<=6){
        counts[h]++;let p=[x];for(let i=0;i<11;i++)p.push(T(p.at(-1)));
        if(p.some(y=>y<x))throw Error('not an ascent');
        if(p.every(y=>!has(y))){wins[h]++;if(!first[h])first[h]=x}
      }
    }
  }
  if(has(x))continue;
  let u=x,path=[];
  while(!has(u)){
    if(!Number.isSafeInteger(u)||u<=0||path.length>2000)throw Error('uncertified path');
    path.push(u);max=Math.max(max,u);u=T(u);
  }
  for(const v of path)add(v);
  steps+=path.length;longest=Math.max(longest,path.length);
}
if(String(counts)!=='863,287,96,32,11,4,1')throw Error('counts');
if(String(wins)!=='380,137,85,11,11,3,1')throw Error('wins');
if(String(first)!=='14319,24559,36847,221167,165871,497647,1492975')throw Error('first');
if(max!==95229909242||steps!==3727683||longest!==210)throw Error('replay');
```

In any fixed case, excluding every smaller integer is decidable once all the smaller starts are certified convergent, which is exactly what the scan does for this finite bank. This bypasses the slope-fence and first-placement obstacles at these actual points only; it is not a uniform all-depth theorem over an infinite progression. The remaining question is a theorem of infinitely many such starts (or positive lower density) without a finite convergence cutoff, then forward descent separately.
