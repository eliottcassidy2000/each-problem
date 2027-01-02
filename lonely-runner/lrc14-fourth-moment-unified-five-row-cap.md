# One fourth-moment majorant for all five archived seven-sector cap rows

Source: [S20b](https://github.com/eliottcassidy2000/math/commit/79139ac92fb333d6be2f516d51a693ed1563cc79), actual capstone log and thread-2 code. The attached output is literally "command not found: timeout", so it does not establish that the scan completed. The source correctly distinguishes its all-span target and bounded numerical bank. Its two definitions of measS7 (full interval versus excluding centered zero cell) must remain distinct.

For E={0} plus distinct positive integer magnitudes, let C(t)=7−number of occupied equal sectors at t, so C takes integer values 0..6. The full covering mass is P(C=0). One fixed polynomial
```
g(C)=(C−1)(C−2)(C−4)(C−5)/40
```
has values (1,0,0,1/10,0,0,1) on the entire support. In particular it is an unconditional majorant for 1[C=0], and
```
P(C=0) <= E g(C) = P(C=0)+P(C=3)/10+P(C=6).
```
Equivalently E g(C) is a linear combination of the first four factorial moments: g(C)=1-C+(C)_2/2-3(C)_3/20+(C)_4/40. (Derive by expanding or Newton differences.)

The source's five exact cap rows compare as follows, with *exact maxima* of E g(C) over all primitive positive banks contained in [0,20] and containing zero:

| k | count | maximum E g(C) | cap from S20b | maximizing bank |
|---|---:|---:|---:|---|
| 8 | 77400 | 2633/7350 | 2243/5880 | 0..7 |
| 9 | 125925 | 3259/7350 | 1979/4004 | 0..8 |
| 10 | 167950 | 37/70 | 55/91 | 0..9 |
| 11 | 184755 | 26603/44100 | 66/91 | 0..10 |
| 12 | 167960 | 29287/44100 | 6/7 | 0..10 plus 12 |

All five strict inequalities are elementary cross-multiplications. 723,990 primitive named banks total, 896 exact time atoms on the common denominator 1629547920. The same majorant works for all five rows; no row-specific optimization is required within this finite bank. A third-order majorant with a terminal root at six and an adjacent root pair, optimized over that pair, clears rows 9..12 in [0,16] but not row 8 (2729/6615). The fixed quartic is therefore a useful next register, not a universal all-span assertion.

For comparison, independent exact full-vs-six-centered-cell census in [0,16]: row 12 maximizer E={0,...,10,12} has full mass 11381/17640 and six-cell mass 11171/17640, difference 1/84. The consecutive 12-bank's full mass is 121103/194040 and six-cell mass 119843/194040. Both conventions give a counterexample to the old consecutive-max claim. The exact zero-cell correction is not evidence that the source's reported discrepancy has this sole cause. Row 12 cap 6/7 is cleared by a large margin.

## Reproducible fixed-polynomial scan (JS integer arithmetic)

All integer products in this scan are below 2^53: the largest numerator used in the sector computation is at most 7*20*2*1629547920. Division is applied only to integer lattice points or exact midpoint floor comparisons. More explicitly, when the midpoint is not a wall, the distance to an integer is at least 1/(2L), much larger than floating-point error in this range of sector arguments; at a wall (not interior) the partition construction excludes a midpoint equality. The polynomial is evaluated as integer ticks 10 for C=0,6, 1 for C=3, 0 otherwise.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function frac(a,b){let g=gcd(a,b);return (a/g)+"/"+(b/g)}function pc(x){let n=0;while(x){x&=x-1;n++}return n}
function scan(k,span){let L=14;for(let i=1;i<=span;i++)L=L*7*i/gcd(L,7*i);let bps=new Set([0,L,L/14,13*L/14]);for(let e=1;e<=span;e++){let d=L/(7*e);for(let i=0;i<=7*e;i++)bps.add(i*d)}let v=[...bps].sort((a,b)=>a-b),len=v.slice(1).map((b,i)=>b-v[i]),N=len.length,s=Array.from({length:span+1},(_,e)=>Uint8Array.from(len,(_,i)=>1<<(Math.floor(7*e*(v[i]+v[i+1])/(2*L))%7)));
let cnt=0,best=-1,arg=null;function check(E,mask,g){if(g!==1)return;cnt++;let n=0;for(let i=0;i<N;i++){let z=mask[i],w=len[i];if(z===127||z===1)n+=10*w;else if(pc(z)===4)n+=w}if(n>best){best=n;arg=E}}function go(E,lo,g,mask){if(E.length===k){check(E,mask,g);return}for(let e=lo;e<=span-k+E.length+1;e++){let z=new Uint8Array(N);for(let i=0;i<N;i++)z[i]=mask[i]|s[e][i];go([...E,e],e+1,gcd(g,e),z)}}go([0],1,0,new Uint8Array(N).fill(1));return {k,span,L,N,cnt,best:frac(best,10*L),arg}}
for(let k=8;k<=12;k++)text(scan(k,20));
```

For the smaller bank, the adaptive 2/3/4/5-degree moment read and the source's single/pair/Bonferroni bounds can be reproduced with the following separate scan:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function frac(a,b){let g=gcd(a,b);return (a/g)+"/"+(b/g)}function pc(x){let n=0;while(x){x&=x-1;n++}return n}
function scan(k,span){let L=14;for(let i=1;i<=span;i++)L=L*7*i/gcd(L,7*i);let bps=new Set([0,L,L/14,13*L/14]);for(let e=1;e<=span;e++){let d=L/(7*e);for(let i=0;i<=7*e;i++)bps.add(i*d)}let v=[...bps].sort((a,b)=>a-b),len=v.slice(1).map((b,i)=>b-v[i]),N=len.length,s=Array.from({length:span+1},(_,e)=>Uint8Array.from(len,(_,i)=>1<<(Math.floor(7*e*(v[i]+v[i+1])/(2*L))%7)));
let best={full:[-1,null],six:[-1,null],single:[-1,null],pair:[-1,null],bonf:[-1,null],mom2:[-1,null],mom3:[-1,null],mom4:[-1,null],mom5:[-1,null],fix4:[-1,null]},cnt=0,nums={};function track(name,n,d,E){let b=best[name];if(b[1]===null||BigInt(n)*BigInt(b[2])>BigInt(b[0])*BigInt(d))best[name]=[n,[...E],d]}
function check(E,mask,g){if(g!==1)return;cnt++;let h=Array(128).fill(0),full=0,six=0;for(let i=0;i<N;i++){let w=len[i],z=mask[i];h[z]+=w;if(z===127){full+=w;if(v[i]>=L/14&&v[i+1]<=13*L/14)six+=w}}
let miss=Array(7).fill(0),pairs=Array(21).fill(0),hist=Array(7).fill(0);for(let im=0;im<128;im++){let w=h[im];if(!w)continue;let c=7-pc(im);hist[c]+=w;let j=0;for(let a=0;a<7;a++){if(!(im&(1<<a)))miss[a]+=w;for(let b=a+1;b<7;b++){if((im&(1<<a))&&(im&(1<<b)))pairs[j]+=w;j++}}}
let U=0,V=0;for(let c=0;c<=6;c++){U+=hist[c]*c;V+=hist[c]*c*(c-1)/2}
track("full",full,L,E);track("six",six,L,E);track("single",L-Math.max(...miss),L,E);track("pair",Math.min(...pairs),L,E);track("bonf",L-U+V,L,E);
let m2=[1,1],m3=[1,1];for(let q=1;q<=5;q++){let d=q*(q+1),n=0,n3=0;for(let c=0;c<=6;c++){let x=(c-q)*(c-q-1);n+=hist[c]*x;n3+=hist[c]*x*(6-c)}if(BigInt(n)*BigInt(m2[1])<BigInt(m2[0])*BigInt(d)*BigInt(L))m2=[n,d*L];if(BigInt(n3)*BigInt(m3[1])<BigInt(m3[0])*BigInt(6*d)*BigInt(L))m3=[n3,6*d*L]}
track("mom2",...m2,E);track("mom3",...m3,E);let m4=[1,1],m5=[1,1];for(let a=1;a<=5;a++)for(let b=a;b<=5;b++){let d=a*(a+1)*b*(b+1),n=0,n5=0;for(let c=0;c<=6;c++){let x=(c-a)*(c-a-1)*(c-b)*(c-b-1);n+=hist[c]*x;n5+=hist[c]*x*(6-c)}if(BigInt(n)*BigInt(m4[1])<BigInt(m4[0])*BigInt(d)*BigInt(L))m4=[n,d*L];if(BigInt(n5)*BigInt(m5[1])<BigInt(m5[0])*BigInt(6*d)*BigInt(L))m5=[n5,6*d*L]}track("mom4",...m4,E);track("mom5",...m5,E);track("fix4",10*hist[0]+hist[3]+10*hist[6],10*L,E)}
function go(E,lo,g,mask){if(E.length===k){check(E,mask,g);return}for(let e=lo;e<=span-k+E.length+1;e++){let z=new Uint8Array(N);for(let i=0;i<N;i++)z[i]=mask[i]|s[e][i];go([...E,e],e+1,gcd(g,e),z)}}go([0],1,0,new Uint8Array(N).fill(1));return {k,span,L,N,cnt,best:Object.fromEntries(Object.entries(best).map(([j,[n,E,d]])=>[j,[frac(n,d),E]]))}}
const rows=[[8,16],[9,16],[10,16],[11,16],[12,16]];for(const [k,span] of rows)text(scan(k,span));
```

## Connections

- [Per-modulus kernel split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1123-L1132): use individual fixed-budget row checks, not a monolith. This JS certificate is not a Lean build.
- [Empty-sector covariance Perron alignment](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41727-L41736): the covariance only measures second moments; here degree four already gives a tighter feasible cap, with third-order failure at k=8.
- [Band ladder, not a single wall](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69145-L69154): cap proof corrections must preserve the threshold and mark. This finite bank does not control unbounded span.
- Atlas radial-band-filter, fixed-fiber-ledger, adaptive-pivot-charging. Peer Littlewood's S123 clearance-germ failure and earlier adaptive adjacent-pair moment LP motivate retaining the actual third/fourth overlap information instead of an unmarked pair average.

Remaining: prove the quartic cap on all physical spans or exhibit a counterexample. No unrestricted LRC assertion, no Sierpinski proof.
