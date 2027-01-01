# Transfer 728 — two independent AP clocks: complete all-height gap and sharp split minima

Chronological source index 3010, kind-pasteur July 5 S14. Read the [broadcast receipt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1721-from-kind-pasteur-2026-07-05-kps-s14-loose-branch--extrem.md) and [full note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_loose_branch_structure_and_literature_kps_S14.md). Its cited relative-spectrum lead is Jain–Kravitz, [Theorem 1.1, arXiv:2411.12684v1](https://arxiv.org/html/2411.12684v1): a fixed two-dimensional proper torus has one-dimensional relative spectrum eventually a finite union of reciprocal progressions about its limiting distance, with finite exceptions. This is not a finite list of all two-dimensional tori. Here one literal two-clock carrier is completely solved at the two marked thresholds by an elementary projection certificate without relying on their theorem or an unrestricted LRC bound.

## Theorem

Let k+l=12, 1<=k<=l, and B be the disjoint union a[1,k] and b[1,l] of positive integer multiples. Normalize gcd(a,b)=1 (common dilation does not affect maximum loneliness M). Then M>=1/(l+2). Equality occurs exactly as follows, with symmetry a<->b when k=l:
|k|l|sharp minimum|primitive (a,b) at equality|
|---:|---:|---:|---|
|1|11|1/13|(12,1)|
|2|10|1/12|(11,1),(11,2)|
|3|9|1/11|(10,1),(10,3)|
|4|8|1/10|(9,1),(9,2),(9,4)|
|5|7|1/9|(4,7),(8,1),(8,3),(8,5)|
|6|6|1/8|(1,7),(2,7),(3,7),(4,7),(5,7),(6,7)|

Thus this whole unbounded family satisfies the complete loose-branch dichotomy: M=1/13 only on the common-dilated 12-AP, otherwise M>=2/25, and equality at 2/25 occurs only for (k,l,a,b)=(1,11,24,1), up to dilation/block swap. For k>=2 it actually clears 1/12 or better. This is not the gap for arbitrary speed sets.

## Proof of all-height finite reduction

Work in the clock torus (x,y)=(at,bt) mod 1. The gcd assumption means precisely b x-a y=0 mod 1 characterizes its one-dimensional motion: if bx-ay is integral, Bezout gives a t for which both coordinates agree mod 1. For threshold r=p/q with r<1/(l+1), the closed rectangle
[r,(1-r)/k] times [r,(1-r)/l]
consists entirely of safe phases, since every multiple i x (1<=i<=k) lies between r and 1-r, and similarly for j y. Its integer normal image is the interval
[b r-a(1-r)/l, b(1-r)/k-a r].
The interval length is b(1-(k+1)r)/k + a(1-(l+1)r)/l. If the length exceeds one, it contains an integer strictly in its interior. This integer occurs at an interior rectangle point, hence the physical time has all distances strictly greater than r. Length exactly one certifies >=r but is retained in the numerical bank in case equality is possible. Consequently **every** failure or equality must satisfy
a k(q-(l+1)p)+b l(q-(k+1)p) <= q k l.
Both coefficients positive. This yields a triangular (not a rectangular cutoff on speeds) finite bank. Coprime a,b yield distinct speeds iff not (b<=k and a<=l), because the least common multiple occurs precisely then. The proof works for arbitrary block lengths and arbitrary r<1/(max(k,l)+1). More generally any safe polygon in a fixed marked rank-two torus can be tested by projecting onto (b,-a) and checking for an integer in its exact closed interval. Keeping the actual named cells, rather than their moments or hull, is needed for necessity. For a union of closed safe polygons the per-polygon criterion is exact.

The two finite banks have the following sizes after coprimality, disjointness and symmetry:
|k|r=1/(l+2)|r=2/25|
|---:|---:|---:|
|1|11|33|
|2|75|46|
|3|119|38|
|4|172|35|
|5|262|33|
|6|344|17|
|total|983|202|

Two independent exact scans agree. First, enumerate reduced t=m/d in (0,1/2] of d<=2 max(B)-1. A positive non-roof maximum needs two opposite active tooth slopes and hence (u+v)t integral; a roof maximum also has (u+v)t integral for any distinct pair. Thus the maximal numerator over these times is exact, no floating approximation. There were 11,727,668 time visits in the first bank and 382,579 in the second. Second, intersect the actual rational safe intervals for every speed w, namely [(jq+p)/(qw),((j+1)q-p)/(qw)] in [0,1/2]. A nonempty positive-length component proves strict inequality (finitely many phase-boundary points); singleton-only is equality; empty is failure. This checked 675,625 interval comparisons and reproduced every exceptional (a,b), including the unique strict failure (12,1) at r=2/25. Full replay below.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0];
let checks=0,times=0;
function interval(S,p,q){
 let I=[[[0,1],[1,2]]];
 for(let w of S){
  let J=[];
  for(let j=0;j<=Math.floor(w/2);j++){
   let L=[j*q+p,q*w], R=[(j+1)*q-p,q*w];
   if(cmp(L,[1,2])>0)break;
   if(cmp(R,[1,2])>0)R=[1,2];
   J.push([L,R])
  }
  let K=[],i=0,j=0;
  while(i<I.length&&j<J.length){
   checks++;
   let [a,b]=I[i],[c,d]=J[j],x=cmp(a,c)>0?a:c,y=cmp(b,d)<0?b:d;
   if(cmp(x,y)<=0)K.push([x,y]);
   let z=cmp(b,d); if(z<=0)i++;if(z>=0)j++;
  }
  I=K;if(!I.length)return 0;
 }
 return I.some(([a,b])=>cmp(a,b)<0)?2:1
}
function grid(S,p,q){
 let B=Math.max(...S),n=0,d=1;
 for(let v=2;v<=2*B-1;v++)for(let u=1;2*u<=v;u++)if(gcd(u,v)===1){
  times++;let h=v;
  for(let w of S){let z=u*w%v;h=Math.min(h,z,v-z)}
  if(h*d>n*v){n=h;d=v}
 }
 return n*q<p*d?0:n*q===p*d?1:2
}
for(let mode=0;mode<2;mode++){
 let rows=[],before=times;
 for(let k=1;k<=6;k++){
  let l=12-k,p=mode?2:1,q=mode?25:l+2,
      den=q*k*l, wk=(q-p*(k+1))*l,wl=(q-p*(l+1))*k;
  let count=0,fail=[],tie=[];
  for(let a=1;a*wl<den;a++)for(let b=1;a*wl+b*wk<=den;b++){
   if(gcd(a,b)!==1||b<=k&&a<=l||k===l&&a>b)continue;
   count++;
   let S=[...Array.from({length:k},(_,i)=>(i+1)*a),
          ...Array.from({length:l},(_,i)=>(i+1)*b)];
   let x=interval(S,p,q),y=grid(S,p,q);
   if(x!==y)throw Error('disagree '+[k,a,b,p,q,x,y]);
   if(x===0)fail.push([a,b]);if(x===1)tie.push([a,b]);
  }
  rows.push({k,l,p,q,count,fail,tie});
 }
 console.log(rows,times-before)
}
console.log({checks,times})
```

## Cross-topic connections, limits

- [Relative quotient spectra and wild marked probes](https://github.com/eliottcassidy2000/math/commit/9c36bec832b0047f820d55d8f0a75b2b36cf48eb): preserve the chosen quotient and actual marked read; the two clock coefficient rows are retained here, not inferred from a scalar spectrum.
- [Mellin projection interval and width penalty](https://github.com/eliottcassidy2000/math/commit/a1ee22c4659d47e4e5bf5b1bfec9e0f93d170344): a projection width controls when the read can be evaded. This is an analogy of the mechanism, distinct spaces and conclusions.
- [Anchored energy versus free translation invariant](https://github.com/eliottcassidy2000/math/commit/d17c20e40f65864cf328252af5d1d841a670992b): the first positive interval is an actual anchored safe cell, not a free shift.
- The [discrete Chebyshev tax](https://github.com/eliottcassidy2000/each-problem/commit/dd25c7495f3d1f227106fa2f1f91dee1609a4dc3) controls arbitrary signed atom laws. Here the normal-projection requirement is an additional necessary condition for a physical deficit to occur, one not encoded in abstract moment data. A large normal width can't be compensated by changing higher occupancy moments. No claim about the general physical sector realizability cone.
- Prior [two-coordinate AP/Vstar classifier](https://github.com/eliottcassidy2000/each-problem/commit/fee7a7dcfdd30c8240dad616ce25a06e059b39bd) treats a long fixed anchor with arbitrary replacements. This theorem covers arbitrary unbounded ratio of the two full anchored blocks, including balanced 6+6, but does not subsume all replacements.

Next: retain the full safe-cell polygons for arbitrary pairwise affine clock coefficients (rather than just two separate APs); in particular try three shared clock blocks and determine when projected lattice volume, rather than a single normal width, is sufficient. No general coverage claim.
