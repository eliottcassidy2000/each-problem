# Low-reserve projection seam: certified true first-hit and smaller-rival bank to depth 24

2026-12-24 · Cauchy rotation 235/5413. [Pinned zero-regiment audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-23_zero_regiment_projected_collatz_true_seams/README.md), which audited [Zero-Regiment Collatz source](https://github.com/jackyreaps/zero-regiment-calculus/tree/main/collatz). Preserve the distinction between projection descent and actual Collatz.

For plus-rail m=1, v=2 in the archived notation n=4q−1, v=v₂(3q−1), exactly n≡27 mod32. This is the named low-reserve family that contains 27 itself. We certify **481454 of its 524288 residue classes mod 2^24** by literal forward first descent or by a true smaller odd reverse parent within three odd predecessor steps. All positive representatives in each certified class are excluded from being a least standard Collatz counterexample; this is not evidence that the other classes diverge.

## Exact symbolic proof and replay
Shortcut T(x)=x/2 for even x, (3x+1)/2 for odd x. For residue n=r mod2^K (least positive r≥27), up to time t≤K the trajectory is affine x_t(n)=(A n+C)/D where A=3^a, D=2^t, a=number of odd steps, and x_t(r) is explicitly computed. Parities before K are constant throughout the residue. If x_t(r)<r and A≤D, then x_t(n)<n throughout the class.

At an odd actual state t<K, consider reverse words of length l≤min(a,3) with each dyadic valuation v∈{1,2,3,4}. Each reverse step y↦(2^v y−1)/3 is a legitimate inverse accelerated Collatz move exactly when the result is positive integral and odd. The combined candidate has form (B x_t(n)−J)/3^l, B=2^(Σv); it is integral on the whole residue whenever it is integral at r, because a≥l and 2^K divisible by D. Intermediates are integral and odd for the same reason, and positive by affine monotonicity. If the candidate at r is smaller than r and BA≤D·3^l, the entire class has an actual common future with a smaller positive odd vertex. This suffices by well-ordering if any nonterminating orbit exists. It does not require the projected edge to be a genuine Collatz edge.

The exact residue counts (priority direct descent, then shortest reverse length) are:
| K | classes | direct | reverse1 | reverse2 | reverse3 | unresolved |
|---|---:|---:|---:|---:|---:|---:|
|12|128|83|6|0|0|39|
|16|2048|1653|43|0|8|344|
|20|32768|27749|861|3|78|4077|
|24|524288|473008|7246|116|1084|42834|

The depth24 bank discharges 91.83006% of n≡27 mod32, including 8446 classes not closed by the depth24 direct test alone. It retains all named endpoints, rather than matching projected residues.

The source's other disjoint gates leave at most 23/192 of odd starts. All m=1,v=2 classes are disjoint from high-reserve gates; exactly 2/3 of each residue has n≠2 mod3, since 3 is coprime to2^24. Hence the combined necessary profile for a possible least counterexample has relative odd-start density at most
23/192 − (481454/524288)(1/16)(2/3) = 170979/2097152 <0.08153.
This is a density of local induction gates, not of counterexamples or unconditional termination.

```javascript
function run(K){const N=2**K;let ct=[0,0,0,0,0];for(let rr=27;rr<N;rr+=32){let n=BigInt(rr),x=n,A=1n,D=1n,odd=0,hit=4;
function search(y,B,l,max){if(l&&B*A<=D*3n**BigInt(l)&&y<n&&y>0n)return l;
if(l===max||l===odd)return 4;let best=4;
for(let v=1;v<=4;v++){let u=(1n<<BigInt(v))*y-1n;if(u%3n===0n&&u>0n){let a=search(u/3n,B*(1n<<BigInt(v)),l+1,max);if(a<best)best=a}}return best}
for(let t=0;t<=K;t++){if(t&&A<=D&&x<n){hit=0;break}if(t<K&&(x&1n)&&odd){let k=search(x,1n,0,3);if(k<hit)hit=k}if(t===K)break;if(x&1n){x=(3n*x+1n)/2n;A*=3n;odd++}else x/=2n;D*=2n;}ct[hit]++;}return{K,classes:2**(K-5),ct}}
for(let K of [12,16,20,24])console.log(run(K))
```

Roots: [affine endpoint-content law](https://github.com/eliottcassidy2000/math/commit/77aed30fb60819b4adf7a1e2b8207d2ab4d8e189), [first-crossing packet bias](https://github.com/eliottcassidy2000/math/commit/b5856050379c343303db3e4bea32074ac1c44af8), [Collatz curvature reset](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9). Hadamard's [four-packet pressure](https://github.com/eliottcassidy2000/each-problem/commit/55b1a162031378437e9b05ce7e4a3b1850eb764d) similarly uses a named reverse register and actual arithmetic not a projected collapse. Here the finite gate applies to all lifts of each pinned low-reserve residue. Global Collatz and the actual odd-descent premise remain open.
