# Transfer 295 — Klein S315: six-outlier far-tail at strict 2/25, cutoff 471

Source [Klein S315](https://github.com/eliottcassidy2000/math/commit/25e5f65d1e74931996358c6e34b3dfbbc580f8b4) documents the failed coarse fixed-grid degree-sum criterion and exactly identifies the union-tail ceiling r<=6 at delta=2/25. Its later [radius-three closeout](https://github.com/eliottcassidy2000/math/commit/eb12191723d32ed1c9b55f85e0048f22319bc0d8) is credited. Previous transfers now prove radius four and five via exact recursive interval certificates. The sixth radius is near saturation (six times bad duty 4/25=24/25). Here is an improved certified first-cutoff for that remaining radius, not a complete proof.

**Theorem (large six-outlier tail).** For every six-element P⊆{1,...,12}, and six distinct positive integer replacements all >=471, M(P∪D)>2/25. This is an unshifted-speed result; arbitrary outlier phases satisfy a weaker certified cutoff 866. All 924 core shapes tested. The previous simple longest-component envelope gives maximum cutoff 956; retaining actual absolute phase on one selected longest interval reduces this to 726, and retaining the whole physical good set reduces to 491. Choose the better certificate for each shape: maximum 471. There are 698 shapes with certified threshold <=300 and 181 with threshold <=200. The two hardest initial shapes under this rule are {1,7,8,9,10,11} and {1,4,8,10,11,12}. No proof for smaller/mixed replacements follows.

## Exact unshifted capacity

Use L=25*lcm(1,...,12)=693000. Core good intervals have endpoints a,b in [0,L] as exact integers. Set b0=4/25. Let
    F(x) = 4L floor(x/L) + min(2L,25(x mod L)) + max(0,25(x mod L)-23L).
Then the exact danger mass of a speed w on an interval [a/L,b/L] is [F(wb)-F(wa)]/(25Lw). This is just the primitive of an arc at both ends of the unit period; endpoint inclusions do not affect measure. For any collection of r0 disjoint core intervals A, let M denote their total length in lattice units. A speed removes exact mass D(w)=sum(F(wb)-F(wa))/(25Lw), and universally
    D(w) <= b0*M/L + r0*b0(1-b0)/w.
For six distinct w>=N, the union mass is bounded by the sum of six largest D(w). To make a finite certificate, scan down from W=2*N_raw+10 to N, where N_raw=floor(84*6*L*r0/(25*(25-24)*M))+1. Initialize the six-place maximum bank with six copies of the envelope at W+1, bounding all unscanned frequencies. Insert exact values D(w) keeping the largest six. If their sum < M/L then every six-tail choice survives with positive measure. The monotone descending scan directly yields the smallest N certified by this bank until 13. N_raw itself is an independent sufficient bound even if the truncated top bank fails to certify it. Use the longest interval with either arbitrary-phase or actual-phase capacity, and compare with the whole good set using actual-phase capacity. This is a rigorous upper envelope; it need not be the true optimum under correlated phases.

Data: 924 shapes; max scanned w=3734. Each endpoint and scan arithmetic integer product used to rank two exact capacities is <2^53, and final sum comparisons are BigInt. The entire-set window improves the actual-phase longest-window bound on 340 shapes. No assertion of absolute optimality at 471, only this certified universal upper threshold.

### Replay
```javascript
const L=693000;
function good(P){let A=[[0,L]];for(let w of P){let B=Array.from({length:w},(_,i)=>[(25*i+2)*(L/(25*w)),(25*i+23)*(L/(25*w))]);A=A.flatMap(([a,b])=>B.map(([c,d])=>[Math.max(a,c),Math.min(b,d)]).filter(([a,b])=>a<b))}return A}
function makeBank(A,r,phase){
 let M=A.reduce((s,[a,b])=>s+b-a,0),raw=Math.max(13,Math.floor(84*r*L*A.length/(25*(25-4*r)*M))+1),W=2*raw+10;
 let top=Array.from({length:r},()=>[100*M*(W+1)+84*L*A.length,25*(W+1)]);
 function F(x){let q=Math.floor(x/L),u=x%L;return 4*L*q+Math.min(2*L,25*u)+Math.max(0,25*u-23*L)}
 function insert(t){if(t[0]*top[r-1][1]<=top[r-1][0]*t[1])return;let pos=r-1;while(pos>0&&t[0]*top[pos-1][1]>top[pos-1][0]*t[1]){top[pos]=top[pos-1];pos--}top[pos]=t}
 function gate(){let n=0n,d=1n;for(let[a,b]of top){n=n*BigInt(b)+BigInt(a)*d;d*=BigInt(b)}return n<25n*BigInt(M)*d}
 let threshold=raw;
 for(let w=W;w>=13;w--){let n;if(phase)n=A.reduce((s,[a,b])=>s+F(w*b)-F(w*a),0);else{let z=w*M;n=4*L*Math.floor(z/L)+Math.min(4*L,25*(z%L))}insert([n,w]);if(w<=raw&&gate())threshold=w}
 return{raw,threshold,W}
}
let rows=[];
for(let mask=0;mask<4096;mask++){
 let P=Array.from({length:12},(_,i)=>i+1).filter((_,i)=>mask>>i&1);
 if(P.length!==6)continue;
 let A=good(P),long=A.reduce((best,x)=>x[1]-x[0]>best[1]-best[0]?x:best);
 let ar=makeBank([long],6,false),lr=makeBank([long],6,true),al=makeBank(A,6,true);
 rows.push({P,raw:ar.raw,ar:ar.threshold,lr:lr.threshold,al:al.threshold,best:Math.min(lr.threshold,al.threshold)})
}
console.log(rows.length,...["raw","ar","lr","al","best"].map(k=>Math.max(...rows.map(x=>x[k]))));
// 924 956 866 726 491 471
```

## Archive connections
- [signed drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) keeps phase-specific boundary cancellation after folding, as does F(wb)-F(wa).
- [fixed versus varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) distinguishes a single fixed physical support from a bound uniform in each shifted copy.
- [simultaneous sheet coverage](https://github.com/eliottcassidy2000/math/commit/fbce2bf7c8988a9e739845df2f5ce0b5b752c664) suggests the next refinement: bound overlaps on the SAME core components rather than summing individual masses.
- Peer [Bernoulli vertex sum](https://github.com/eliottcassidy2000/each-problem/commit/65ee5a7f0f688ee07fcccf252d0ea2e583decc90) has a similar exact primitive, but retaining two-scale correlations could improve the high-cutoff window.

The six-replacement radius is not settled; the large-tail threshold simply makes the first explicit search region smaller.
