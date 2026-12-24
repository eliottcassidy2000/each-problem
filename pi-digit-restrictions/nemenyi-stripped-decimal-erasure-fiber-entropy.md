# Stripped decimal periodic fibers under arbitrary erased signed digits

Archive transfer 385, index 5414. [Frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stripped_decimal_period_fibers/README.md), extending the [source/image period spectrum](https://github.com/eliottcassidy2000/each-problem/commit/50194553b1f098eb0e3dc284884ae468c2d86270). Fix a T-periodic binary 6/7 tape B with signed difference D_i=B_(i+h)−B_i. There are g=gcd(T,h) directed cycles of length l=T/g. Retain any designated subset of the signed digits, erasing the rest. All positions are named; no quotient by rotation.

Delete every erased edge of the cycle graph. On each remaining component, zeros identify adjacent bits and a nonzero signed digit fixes the two endpoint bits. Thus if a partial transcript is consistent, every component with a nonzero sign is uniquely determined and every entirely zero component has one independent binary choice. Conversely consistency is exactly the local compatibility of those determinations (including closing a component that is a full cycle). If f is the number of free components then there are 2^f compatible original T-tapes.

The number of distinct *completed signed images* also factors cyclewise:
- a cycle with any observed nonzero sign contributes 2^f_c (every complete image of that cycle is nonzero, hence determines its source bits);
- a cycle with no nonzero sign contributes 2^f_c−1, since the two globally constant assignments both give the same all-zero image and all other images have unique source;
- this includes the no-erasure constant cycle with f_c=1, giving one image.
Thus both exact fiber sizes are available without checking any full-period candidate. Every pattern of at most one erased edge per cycle permits unique recovery of the image (including the missing signed digit by the cycle sum). The condition is sharp for *all* source tapes: if two edges of any cycle are erased, the all-zero observed word admits distinct completions by assigning opposite constant bits to the two cut paths. This separates image recovery from original tape recovery, which may be ambiguous even without erasures.

**Exact Shannon loss under iid erasures.** Let source bits iid fair, each signed edge erased independently with probability ρ. Write H in bits and let Y include both the retained values and the erasure locations. Conditional on Y, all compatible source words are equiprobable, so H(B|Y)=E f. For a cycle of length l, a component of length s<l requires two erased boundary edges and s−1 observed edges within it, hence expected number lρ²(1−ρ)^(s−1), and probability of all-zero internal differences 2^(1−s). The full-length component occurs when there are zero or one erased edges, probability (1−ρ)^l+lρ(1−ρ)^(l−1), again free with probability 2^(1−l). Therefore
```
H(B|Y)/g = lρ² Σ_(s=1)^(l−1) ((1−ρ)/2)^(s−1)
             + 2^(1−l)[(1−ρ)^l+lρ(1−ρ)^(l−1)].
H(D|Y)=H(B|Y)−g·2^(1−l).
```
The second identity is the chain rule because D determines Y once the independent erasure pattern is fixed, and H(B|D)=g·2^(1−l). At fixed ρ and l→∞, both entropy losses per source site tend to 2ρ²/(1+ρ). This is a literal two-boundary erasure effect: small ρ costs quadratic entropy, not linear, even though the source bits are otherwise independent. At ρ=0 the image entropy loss vanishes and at ρ=1 the source loss is T, as required. At l=1 interpret the full-length expression continuously; D is always zero.

Exact controls: 3,586 (T,h,erasure pattern) strata for T≤8, all h≤T and all erasure patterns; 162,060 distinct partial transcripts, brute source and distinct-image counts both agree. Minimal replay:
```js
let cases=0,checked=0;function gcd(a,b){return b?gcd(b,a%b):a}
for(let T=1;T<=8;T++)for(let h=1;h<=T;h++){
let g=gcd(h,T);for(let e=0;e<2**T;e++){
let counts=new Map;for(let b=0;b<2**T;b++){
let d=Array.from({length:T},(_,i)=>((b>>((i+h)%T))&1)-((b>>i)&1)),k=d.map((x,i)=>e>>i&1?"?":String(x+1)).join(""),full=d.join(",");
let z=counts.get(k)||{n:0,full:new Set()};z.n++;z.full.add(full);counts.set(k,z)}
for(let [k,z] of counts){let free=0,ni=1;
for(let j=0;j<g;j++){let cyc=[],i=j;do{cyc.push(i);i=(i+h)%T}while(i!==j);
let er=cyc.filter(i=>e>>i&1);
if(!er.length){let zero=cyc.every(i=>k[i]==="1");free+=zero?1:0;continue}
let f=0;for(let st of er){let i=(st+h)%T,anch=false;while(!(e>>i&1)){if(k[i]!=="1")anch=true;i=(i+h)%T}if(!anch)f++}
free+=f;let nonzero=cyc.some(i=>k[i]==="0"||k[i]==="2");ni*=nonzero?2**f:2**f-1}
if(z.n!==2**free||z.full.size!==ni)throw Error("fiber");checked++}cases++}}
console.log({cases,checked});
```

Archive roots: [partial-cycle signed edge-orbit solver](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3), [tournament signed cycle-digit correction](https://github.com/eliottcassidy2000/math/commit/5993964f0820e7072f449c5a8ab862bb2970f85d), [Fibonacci boxes and K4 matching Pythagoras](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac). The [peer calibrated Paley erasure bank](https://github.com/eliottcassidy2000/math/commit/2b495e4ac3e6a5cadaea6284e6f083b64473b09d) has a distance bound for arbitrary erasures; here the specific edges matter, and an all-zero cycle carries a one-bit kernel. No claim about pi digit distribution.
