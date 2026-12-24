# Transfer 292 — Klein S313d: sharper radius-one and radius-two AP rigidity replay

Sources [THM-1004 radius one](https://github.com/eliottcassidy2000/math/commit/7c564733749cfd7cce4d20cb6d296eb8fdaba38f) and next [THM-1005 radius two](https://github.com/eliottcassidy2000/math/commit/6bfb3b94f5c2b9393ebc1f30e1b72db098713b74). The latter already proves the radius-two result and identifies the second equality family. Our contribution is a much smaller complete exact certificate using the actual longest interval and distinct recursive outliers; it independently reproduces both equality cases. We do not claim novelty for the radius-two theorem itself.

At delta=2/25, bad duty b=4/25. On a fixed positive good interval I of length ell, any shifted periodic comb at speed w can remove at most b ell+b(1-b)/w (the sharp incomplete-period envelope from transfer288). For r additional speeds all >=N, the interval survives with positive measure whenever
    N > r b(1-b)/[(1-rb) ell] = 84 r/[25(25-4r) ell].
This is valid for r<=6; no independence assumed. Keep the remaining speeds ordered. If the next speed u is at least this strict cutoff then every later speed is at least u and the whole node closes. Otherwise enumerate u from the preceding speed+1 to cutoff-1, recompute the actual safe components after that speed, and recurse. A nonempty interval at the final stage certifies strictly M>delta. Only leaves with no positive interval require a separate exact global maximum calculation (there may be isolated equality points). For each fixed core all positive interval endpoints are literal (25j+2)/(25w) and (25j+23)/(25w); exact rational comparisons suffice.

### Results
Radius one, all 12 deletion shapes: maximum tail cutoff 45 (source 53), only 81 finite leaves; the sole leaf without positive interval is remove12, add24, exact M=2/25. This recovers the archive's 4,644-family audit with no need to enumerate up to399.

Radius two, all 66 deletion shapes: maximum joint cutoff 57, 759 first-outlier nodes with positive interval; maximum remaining single-outlier cutoff 45. Only 658 finite leaves (instead of the archive's 101,640). All have a positive length good interval except remove4,6 and add17,19, whose exact M=2/25. Thus every other Hamming-two family has strictly larger M. The result matches the subsequently archived THM-1005. At radius one and two the proof does not use any general LRC bound: all needed intermediate intervals are directly checked.

### Exact equality caution
The source's assertion that M=1/13 forces every maximizing time denominator q=13 is not a consequence of reducing the height fraction: time denominator can be a multiple of 13, as earlier archive transfer284 shows for dilations. Even the numerator val need not be 1 relative to q. No unbounded primitive classification follows.

### Replay (JS exact rational pairs)
```javascript
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function max(a,b){return cmp(a,b)>=0?a:b}
function min(a,b){return cmp(a,b)<=0?a:b}
function dif(a,b){return[a[0]*b[1]-b[0]*a[1],a[1]*b[1]]}
function cut(A,w){
 let C=[],p=0;
 for(let j=0;j<w;j++){
  let c=[25*j+2,25*w],d=[25*j+23,25*w];
  while(p<A.length&&cmp(A[p][1],c)<=0)p++;
  for(let k=p;k<A.length&&cmp(A[k][0],d)<0;k++){
   let x=max(A[k][0],c),y=min(A[k][1],d);
   if(cmp(x,y)<0)C.push([x,y]);
  }
 }
 return C
}
function longest(A){let L=[0,1];for(let[a,b]of A)L=max(L,dif(b,a));return L}
function good(P){let A=[[[0,1],[1,1]]];for(let w of P)A=cut(A,w);return A}
function threshold(r,L){return Math.floor(84*r*L[1]/(25*(25-4*r)*L[0]))+1}
function exactM(V){let best=[0,1];for(let q of new Set(V.flatMap(a=>V.map(b=>a+b))))for(let p=1;p<=q/2;p++){let n=Math.min(...V.map(v=>Math.min(v*p%q,q-v*p%q)));if(n*best[1]>best[0]*q)best=[n,q]}return best}
let stats=[0,0],maxN=[0,0],exceptions=[];
for(let i=1;i<=12;i++)for(let j=i+1;j<=12;j++){
 let P=Array.from({length:12},(_,k)=>k+1).filter(x=>x!==i&&x!==j),A=good(P),W=threshold(2,longest(A));
 maxN[0]=Math.max(maxN[0],W);
 for(let u=13;u<W;u++){
  stats[0]++;let B=cut(A,u),L=longest(B);if(!L[0])throw Error("intermediate failure");
  let S=threshold(1,L);maxN[1]=Math.max(maxN[1],S);
  for(let v=u+1;v<S;v++){stats[1]++;if(!cut(B,v).length)exceptions.push([i,j,u,v,exactM([...P,u,v])])}
 }
}
console.log(stats,maxN,exceptions);
// [759,658] [57,45] [[4,6,17,19,[2,25]]]
```
All integer products in these small endpoint comparisons lie below the exact integer representation limit of JS. The tail strictness means equality cannot hide outside the finite region.

Three archive lenses: [correlated span certificate](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) keeps the longest physical component; [forced odd residue slots](https://github.com/eliottcassidy2000/math/blob/2f711fc193f96613801500444d56a62334d45535/05-knowledge/results/lrc14_forced_odd_residues_t17_derivation_opus_S73.out) distinguish binding contacts from spectators; [bounded covering-band discharge](https://github.com/eliottcassidy2000/math/blob/19d63735f79c1968dd36969192ae908deccea010/agents/broadcast/MSG-2242-from-mac-mini-2026-07-14-mac-mini-s104-covering-case-c.md) motivates using a tail cutoff rather than a fixed Cartesian box. Peer [additive-cluster chart](https://github.com/eliottcassidy2000/each-problem/commit/216a144888526a798682eb2eb069bc91aa5bbb94) likewise retains the actual window before pricing extra clocks. The global inverse theorem remains open.
