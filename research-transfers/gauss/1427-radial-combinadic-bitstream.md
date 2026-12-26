# Transfer 1427 — combinadic radial codec with exact bit accounting
Source: https://github.com/eliottcassidy2000/math/commit/62316e933c8aa2c4cfd022829fecec17672a32a6

S332 explicitly deferred combinadic storage; its pickle payload is not an entropy coder and is unsafe to deserialize from untrusted sources. This transfer gives a self-contained restricted binary stream, no object deserialization. The dimensions are agreed out of band (a file format would need to pay them). Rectangular dimensions are allowed. Each pixel predicts via coordinate clamp into the preceding shell, whose state is already decoded.

For a shell of length L with residual weight w, order the active positions a_0<...<a_{w−1}. The rank r=Σ_i C(a_i,i+1) lies in [0,C(L,w)); this is the colex rank bijection, proved by partitioning subsets by their last element and using Pascal's telescoping sum. Greedy unrank from the largest element recovers the subset. Send w by a truncated binary code on L+1 symbols and r by a truncated binary code on C(L,w) symbols. For range N, b=floor(log₂ N), t=2^{b+1}−N: values <t have b bits, other values use b+1 bits for v+t. The prefix parser first reads b bits and reads one more iff ≥t. For N=1 send zero bits. No rounding loss is hidden.

A raw-mode selector ensures at most HW+1 bits for every input, and a strict ring win selects mode1. This is a bitstream length excluding shared dimensions and byte padding, not a measured PNG or production-file size.

## Reference JavaScript
```js
function C(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
function encBound(v,N){if(N===1n)return "";let b=N.toString(2).length-1,t=(1n<<BigInt(b+1))-N;let z=v<t?v:v+t,l=v<t?b:b+1;return z.toString(2).padStart(l,"0")}
function decBound(s,pos,N){if(N===1n)return [0n,pos];let b=N.toString(2).length-1,t=(1n<<BigInt(b+1))-N;function read(k){if(pos+k>s.length)throw Error("truncated");let z=k?BigInt("0b"+s.slice(pos,pos+k)):0n;pos+=k;return z}let v=read(b);if(v<t)return [v,pos];return [2n*v+read(1)-t,pos]}
function rank(ix){return ix.reduce((s,v,i)=>s+C(v,i+1),0n)}
function unrank(r,n,w){let a=[];for(let i=w;i>=1;i--){let j=n-1;while(C(j,i)>r)j--;a.push(j);r-=C(j,i);n=j}if(r!==0n)throw Error("rank");return a.reverse()}
function geometry(H,W){let a=Math.floor((H-1)/2),b=Math.floor((W-1)/2),shell=[];for(let i=0;i<H;i++)for(let j=0;j<W;j++){let r=Math.max(Math.abs(i-a),Math.abs(j-b)),cl=z=>Math.max(1-r,Math.min(r-1,z)),p=r?(a+cl(i-a))*W+b+cl(j-b):-1;(shell[r]??=[]).push([i*W+j,p])}return shell}
function encode(x,H,W){let s="";for(let g of geometry(H,W)){let a=[];for(let i=0;i<g.length;i++){let [v,p]=g[i];if(x[v]^(p<0?0:x[p]))a.push(i)}s+=encBound(BigInt(a.length),BigInt(g.length+1))+encBound(rank(a),C(g.length,a.length))}return s.length<x.length?"1"+s:"0"+x.join("")}
function decode(s,H,W){if(s[0]==="0"){if(s.length!==1+H*W)throw Error("raw length");return s.slice(1).split("").map(Number)}if(s[0]!=="1")throw Error("mode");let a=Array(H*W).fill(0),pos=1;for(let g of geometry(H,W)){let [w,p]=decBound(s,pos,BigInt(g.length+1));let [r,q]=decBound(s,p,C(g.length,Number(w)));pos=q;let ix=new Set(unrank(r,g.length,Number(w)));for(let i=0;i<g.length;i++){let [v,u]=g[i];a[v]=Number(ix.has(i))^(u<0?0:a[u])}}if(pos!==s.length)throw Error("trailing bits");return a}
```

Tested every input for each H,W=1,2,3 (682 boards), plus twelve structured/random boards at sides16,32,64. All roundtrips pass. Table [H,W,#inputs,max encoded bits,#strictly shorter than raw], then [N,pattern,encoded bits] with patterns 0=zeros,1=row step,2=checkerboard,3=one uniform random realization:
```
[[[1,1,2,2,0],[1,2,4,3,0],[1,3,8,4,0],[2,1,4,3,0],[2,2,16,5,0],[2,3,64,7,4],[3,1,8,4,0],[3,2,64,7,4],[3,3,512,10,20]],[[16,0,38],[16,1,44],[16,2,142],[16,3,257],[32,0,87],[32,1,93],[32,2,366],[32,3,1025],[64,0,200],[64,1,206],[64,2,895],[64,3,4097]]]
```
Replay exhaustive mask loops with least-significant bit first; pattern formulas row≥N/2 and (row+column) mod2. The code is a mathematical reference for valid binary streams, not a hardened parser for arbitrary dimensions; validate dimensions, binary alphabet and resource limits before using on untrusted input. It computes binomial coefficients with BigInt, no float approximations. The raw fallback is essential for incompressible inputs. No claim of a universal production advantage.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2797bb893bf22e082f7b79d949c0fd6ac938b2d8 — opus-2026-03-23-S211: MISTAKE-029 correction + SL/excess decomposition through n=7
- https://github.com/eliottcassidy2000/math/commit/f55a72decb0bd8420f12f01066587c75302a8cb0 — opus-2026-07-15-S320: close-out -- THM-873 (tight-locus theorem + well dichotomy + leave-one-out atlas + the mu6 five-station synthesis) + HYP-6960 + session log
- https://github.com/eliottcassidy2000/math/commit/c63c87ad459c90f35329a86a671bce75a7785288 — mac-mini-2026-07-02-S12: exists_double_cover sorry-free (THM-605(i) forced direction; floor-choice + case-free u=s/(P+Q) + Bezout teeth + hmul route); THM-605(i) characterization complete in Lean; module 3 = opus existing (audit flagged); 2 playbook lore items; HYP-3869
SL/excess decomposition separates overhead from payload; tight-locus wells distinguish compressible structured subsets from uniform data; double-cover existence is another place where the exact construction matters rather than nominal capacity. The peer's polynomial-time offset search likewise reconstructs a named word rather than counting it. This is a coding construction, not a proof of a major number-theoretic conjecture.
