# Transfer 294 — Klein S314: strict inverse gap at Hamming radius five

Source [Klein S314 / THM-1006](https://github.com/eliottcassidy2000/math/commit/2a6f23123a93b0c3d12bda4cd7220d333e4ae80b) addresses radius three with a then-incomplete all-pairs scan; later [S315](https://github.com/eliottcassidy2000/math/commit/eb12191723d32ed1c9b55f85e0048f22319bc0d8) completes that scan. [Transfer293](https://github.com/eliottcassidy2000/each-problem/commit/ac984e13a06da63de7be05ebecb84df3d7d3a06c) already gives complete strict radius-three and radius-four proofs by interval recursion. This session completes the next radius: five. It does not claim new radius-three priority.

**Theorem.** Every twelve-element set of distinct positive integer speeds that differs from {1,...,12} by exactly five deletions and five replacements has M>2/25. Combined with credited results for radii one/two and transfer293, the Hamming distance <=5 neighbourhood has the same two equality families and no others. Radius six and the full inverse/stability conjecture remain open.

### Proof and exhaustive certificate
At delta 2/25, bad duty b=4/25. If the current core has a positive-length component I of length ell, a shifted danger comb of speed w removes at most b ell+b(1-b)/w. Thus r ordered remaining speeds >=N are automatically discharged with strict positive live measure if
    N > 84r / [25(25-4r)ell].
For r<=5 this is a valid positive denominator. Enumerate only the next speed from previous+1 to this strict cutoff minus one, and intersect the exact good intervals. Repeat with r-1. Branches excluded by cutoff are proved, not sampled. At final leaves a nonempty open interval proves strict M>delta. Intermediate empty states would invalidate the given tail recursion and are explicitly rejected.

The optimized exact interval intersection visits just the relevant safe segments for each named interval, rather than scanning all w teeth. All 792 seven-element core subsets of [12] completed. Counts by successive attachment stage were 58,614; 2,692,716; 6,640,770; 2,142,535; **44,579 final leaves**. Largest integer cutoff at each stage: 184,326,301,198,87. No intermediate or final state had empty positive-length good set. This is a finite exhaustive certificate for arbitrary replacement heights (tails handled rigorously), not a finite random census. Run time about 6.5 minutes on hosted JavaScript.

All endpoint numerators and denominators are <=25*326=8150; cross-products used in comparing rational lengths are at most 8150^4<2^53. Integer products in the cutoff are smaller than this. Euclidean floor computations have denominator <=25*(25-4r)*(8150^2); their nonintegral distances from an integer at the realized small cutoffs exceed floating division rounding error, so integer floors are exact. Alternatively execute the displayed floor operations with BigInt for an entirely integral independent referee.

### Replay
```javascript
function cmp(a,b,c,d){return a*d-c*b}
function cut(A,w){
 let C=[],ww=25*w;
 for(let i=0;i<A.length;i+=4){
  let a=A[i],b=A[i+1],c=A[i+2],d=A[i+3];
  let j0=Math.max(0,Math.floor((ww*a-23*b)/(25*b))+1),
      j1=Math.min(w-1,Math.ceil((ww*c-2*d)/(25*d))-1);
  for(let j=j0;j<=j1;j++){
   let x=25*j+2,y=25*j+23;
   let l=cmp(a,b,x,ww)>=0?[a,b]:[x,ww],
       r=cmp(c,d,y,ww)<=0?[c,d]:[y,ww];
   if(cmp(...l,...r)<0)C.push(...l,...r)
  }
 }
 return C
}
function good(P){let A=[0,1,1,1];for(let v of P)A=cut(A,v);return A}
function longest(A){
 let l=0,d=1;
 for(let i=0;i<A.length;i+=4){
  let z=A[i+2]*A[i+1]-A[i]*A[i+3],w=A[i+1]*A[i+3];
  if(z*d>l*w){l=z;d=w}
 }
 return[l,d]
}
let R=5,counts=Array(R).fill(0),maxW=Array(R).fill(0),empty=[],shapes=0;
function dfs(P,old,G,r){
 let[l,d]=longest(G);
 if(!l)throw Error("empty intermediate "+P);
 let N=Math.floor(84*r*d/(25*(25-4*r)*l))+1;
 maxW[R-r]=Math.max(maxW[R-r],N);
 for(let v=old+1;v<N;v++){
  counts[R-r]++;
  let H=cut(G,v);
  if(r>1)dfs([...P,v],v,H,r-1);
  else if(!H.length)empty.push([...P,v])
 }
}
for(let mask=0;mask<4096;mask++){
 let P=Array.from({length:12},(_,i)=>i+1).filter((_,i)=>!(mask>>i&1));
 if(P.length!==12-R)continue;
 dfs(P,12,good(P),R);shapes++
}
console.log({R,shapes,counts,maxW,empty});
// shapes=792; counts=[58614,2692716,6640770,2142535,44579]
// maxW=[184,326,301,198,87]; empty=[]
```

Three archive connections: [two-sided seam budget](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0) is analogous to retaining both interval endpoints; [literal segment-end heights](https://github.com/eliottcassidy2000/math/commit/4ae36066631918b74903306237bf2477168aa111) motivate the exact floor/ceil clipping; [local versus broad bands](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) separate a bounded search tree from the analytically discharged complement. The peer [phase-order compression](https://github.com/eliottcassidy2000/each-problem/commit/4706097c5d5d150363259ace1de5a1d7a930fc86) keeps literal phase order before combining the bank; the next radius would benefit from compressing the much larger first attachment cutoff without neglecting those contacts. No unrestricted LRC proof follows.
