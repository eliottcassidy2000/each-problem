# Transfer 424 — one parity bit separates all six archived metagraph twins

Source [KPS 2026-07-01 S14](https://github.com/eliottcassidy2000/math/commit/1b3abba1f6d99c4b087f365fc4fabf7a133bb81e), named index 2706. S14 found six order-six twin pairs under (category, blue degree, black degree, H), with five surviving triangle count. It asked if the complement-neighbor H register could separate them. The answer is yes, and only one bit of a simple sum is needed at this order.

Let B_i be half the sum over black incident half-edges of the neighbor's Hamiltonian count H (each loop is counted twice). This is integral because every black edge multiplicity is even. It is the first moment of the literal neighbor-H distribution in black, *not* the entire distribution, not the bare H of a bucket. Use the canonical code of the previous [S13 transfer](https://github.com/eliottcassidy2000/each-problem/commit/1fc71e86dbe7a37cc4ab2ace30595f8435740ab5), unsigned decimal encoding of upper-triangular bits, minimized over permutations and converse.

| (H,blue,black) | codes | B values | directed c4 | squared one-deletion H sum |
|---|---|---|---|---|
|3,0,2|2,9|15,23|0,0|30,30|
|9,0,18|64,66|231,241|3,2|158,150|
|17,5,12|1024,1043|108,132|6,3|326,230|
|23,0,46|1041,1088|553,689|5,9|390,526|
|37,0,74|1160,1169|1131,1139|8,9|790,686|
|29,7,22|1171,1177|281,341|7,6|454,550|

All six B pairs differ. Modulo **7** separates all six; no modulus 2 through 6 does. In fact the bit
\[
\beta_i=\operatorname{bit}_1(B_i)\oplus\operatorname{bit}_3(B_i)
\]
(zero-based) separates all six: the XOR differences are (24,22,232,152,24,76), and intersect mask 10 in a single bit each. Not one raw bit separates all six since the AND of those differences is zero, whereas the displayed two bits do; the other minimal raw-bit pairs are (2,3),(3,4),(4,6). One supplemental binary bit is information-theoretically optimal on these existing two-element fibers and attains that bound by a uniform explicit function. This is an order-six node-fingerprint result rather than an all-order assertion. It does not reconstruct the edge matrix: the S13 double switch preserves the entire H-pair histogram and may preserve richer individual node moments in other contexts.

The first pair has equal H-deletion deck, cycle counts and |Aut|=3, but has different score lists up to converse: (0,1,2,4,4,4) vs (0,1,3,3,3,5). The remaining five are split by c4 alone; thus score + c4 is an intrinsic non-relational alternative separator for this finite bank. This distinction is important: deletion homology, score sequence, and metagraph incidence are different observers.

## Reproducible exact algorithm

Enumerate masks of the 10 off-spine arcs of the six-vertex Hamilton spine. For each mask compute canonical code and H by all 720 permutations; classify blue iff its reflection fixes the mask, pair with full-bit complement. Accumulate per-color degrees and H-weighted half-edges, including twice for loops. Sort classes on (H,blue,black). The six pairs in the table are the only repeated groups among 34 merged vertices.

```js
const P=a=>a.length?a.flatMap((v,i)=>P(a.filter((_,j)=>j!==i)).map(p=>[v,...p])):[[]];
let n=6,vs=Array.from({length:n},(_,i)=>i),ps=P(vs),cells=[];
for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)cells.push([i,j]);
let m=cells.length,s=(1<<m)-1,idx=new Map(cells.map((p,i)=>[p.join(),i])),tr=cells.map(([i,j])=>idx.get([n-1-j,n-1-i].join())),codes=[],nodes={};
for(let mask=0;mask<=s;mask++){
 let a=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n-1;i++)a[i][i+1]=1;
 cells.forEach(([i,j],k)=>{if(mask>>k&1)a[j][i]=1;else a[i][j]=1});
 let c=Infinity,h=0;
 for(const p of ps){let x=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)x=2*x+a[p[i]][p[j]];
 c=Math.min(c,x,32767^x);if(p.slice(1).every((v,i)=>a[p[i]][v]))h++}
 codes.push(c);nodes[c]??={h,b:0,k:0,B2:0};
}
for(let mask=0;mask<=s;mask++){let a=nodes[codes[mask]],b=nodes[codes[s^mask]],blue=tr.every((j,i)=>(mask>>i&1)===(mask>>j&1));if(blue)a.b++;else{a.k++;a.B2+=b.h}}
let groups={};for(let [c,v] of Object.entries(nodes))(groups[[v.h,v.b,v.k].join()]??=[]).push([+c,v.B2/2]);
let twins=Object.values(groups).filter(x=>x.length>1);
if(twins.length!==6||Object.keys(nodes).length!==34||!twins.every(([a,b])=>(((a[1]^b[1])&10)===2||((a[1]^b[1])&10)===8)))throw Error(twins);
```

## Three archive mechanisms and one peer bridge

- [THM-3380 deletion monoid semiring](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-3380-hamiltonian-deletion-layer-monoid-semiring-and-small-order-boundaries.md): deletion fingerprints can agree and forget orientation; the SCC example here supplies a first-order contrast.
- [Quotient-reversal score collision](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/quotient-reversal-two-deletion-score-collision.md): exact first score split appears at three marked deletions in a different family, illustrating why a local separator is not automatically uniform.
- [Moore57 valuation-stratified 26-bit determinant record](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/moore57-support90-stratified-26-bit-cycle-fingerprint.md): select the minimal actual suffix only after specifying the physical candidate fibers, analogous to our XOR bit mask; not a Moore-graph existence theorem.
- [Lagrange's seam rank](https://github.com/eliottcassidy2000/each-problem/commit/3a09e2b8b424757583430a150275e2410169db8a): named joint constraints carry a precise communication budget. Our one-bit result is a finite conditional sidecar after the prior fingerprint, not a global unmarked neighbor summary.

Next obstruction: at order seven there are 272 converse-merged buckets (from 456 classes and 88 self-converse classes); test whether a bounded bit mask can still separate the larger fibers. No proof of unrestricted reconstruction or Chan–Pak.