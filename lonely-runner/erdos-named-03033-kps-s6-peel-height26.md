# Transfer 751: all-height top-speed peel, second-largest height 26
Logical index 3033, kps:2026-07-05:S6. [Session receipt](https://github.com/eliottcassidy2000/math/commit/0f60645e2b9f3aa63237cd636a3c65a4158e26d2). The archived completed LRCPeelCompression.lean separates its 24B top-speed compression from the lower-order LRC citation. This is an independent exact interval census extending [Transfer 720](https://github.com/eliottcassidy2000/each-problem/blob/4cc90fb8fcdf1c13905d9a969367f16a7557333a/lonely-runner/erdos-named-03002-kps-s6-peel-harmonic-window-height24.md), not a Lean replay.

**Theorem (finite retained height, unbounded peeled height).** For any 12 distinct positive integer speeds with second-largest at most 26, either the set is {1,...,12} or {2,4,...,24}, or its maximum clearance is at least 2/25. Both exceptions attain exactly 1/13 (pigeonhole on 0,t,...,12t, dilation invariant). No bound on largest speed is assumed and the lower-order citation is not used.

Proof: write beta=2/25. For each retained speed v, intersect the closed safe intervals [(25k+2)/(25v),(25k+23)/(25v)] with [0,1/2]. A bad tooth is open; if w destroys every safe time it must cover every closed component in a single tooth. For component [a/b,c/d], with width N/D=(cb-ad)/(bd)>0, this requires 25wN<4D. If c/d=1/2 the physical width doubles by reflection. Hence w <= floor((4D-1)/(25N)) for every such component (double N in the central case). Take minimum of these bounds, then check every integer w above the biggest retained speed and below the cap. Endpoint tests in the same open tooth are equivalent to coverage; with k=floor(wa/b+1/2), require 25|wa-kb|<2b and 25|wc-kd|<2d. Retain point components and test them too. All comparison cross-products are exact integers below 2^53.

Completed exact in-place recursion at B=26:
- Retained 11-sets: 7,726,160 = binom(26,11).
- Increasing recursion nodes: 13,037,895.
- Candidate peeled speeds tested: 314,335.
- Largest upper cap across the census: 87.
- Empty safe banks: 0; entirely zero-width banks: 0.
- Exceptions: precisely the two stated APs.
The previous B=24 census involved 2,496,144 retained sets. The new scope adds 5,230,016 retained sets with no new exception. Higher-height runs are not claimed here.

Standalone replay: the previous published code, replacing scan(24) by scan(26), gives the same enumeration; in-place recursion only changes allocation, not visit order. Explicit code:
```js
function scan(B){
 const I=Array.from({length:B+1},(_,v)=>{
  const x=[];if(v)for(let k=0;2*k<v;k++){
   let a=25*k+2,b=25*v,c=25*k+23,d=b;
   if(2*a>b)continue;if(2*c>b){c=1;d=2}
   x.push([a,b,c,d]);
  }return x;
 });
 function inter(A,B){let i=0,j=0,out=[];
  while(i<A.length&&j<B.length){
   let x=A[i],y=B[j],l=x[0]*y[1]>=y[0]*x[1]?x:y,r=x[2]*y[3]<=y[2]*x[3]?x:y;
   if(l[0]*r[3]<=r[2]*l[1])out.push([l[0],l[1],r[2],r[3]]);
   let z=x[2]*y[3]-y[2]*x[3];if(z<=0)i++;if(z>=0)j++;
  }return out;
 }
 let nodes=0,count=0,trials=0,maxW=0,empty=0,zerow=0,out=[],s=[];
 function rec(i,A){nodes++;
  if(s.length===11){count++;if(!A.length){empty++;return}
   let W=Infinity;
   for(let [a,b,c,d] of A){let N=c*b-a*d,D=b*d;if(2*c===d)N*=2;
    if(N>0)W=Math.min(W,Math.floor((4*D-1)/(25*N)));
   }
   if(!Number.isFinite(W)){zerow++;return}
   maxW=Math.max(maxW,W);
   for(let w=s.at(-1)+1;w<=W;w++){trials++;
    if(A.every(([a,b,c,d])=>{let k=Math.floor((2*w*a+b)/(2*b));
     return 25*Math.abs(w*a-k*b)<2*b&&25*Math.abs(w*c-k*d)<2*d;
    }))out.push([...s,w]);
   }return;
  }
  for(let v=i;v<=B-10+s.length;v++){s.push(v);rec(v+1,inter(A,I[v]));s.pop()}
 }
 rec(1,[[0,1,1,2]]);return {B,count,nodes,trials,maxW,empty,zerow,out};
}
console.log(scan(26))
```

Archive lenses, actual commit diffs read:
- [Named per-tooth clip and residue-wrap walk](https://github.com/eliottcassidy2000/math/commit/38bf103295074c2fb5a6c53c53bd666b83e065b5): physical endpoints, not average tooth count.
- [Singleton component count in width-two known-span banks](https://github.com/eliottcassidy2000/math/commit/feb66dbe98df471083c08b5ef25ea142469eda55): an isolated marked component can obstruct coverage even when aggregate size is small.
- [Near-orthogonal component cancellation via graph clique and antichain width](https://github.com/eliottcassidy2000/math/commit/495fcccb8cb4b41e76c831600902edd0226ab6c5): structure of overlaps can improve a crude global bound.

Compare Littlewood's [strict-rho obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f07a1d854b7aa9c6b55b7705d0c2b86e3cd8c33e): zero strict density need not mean there is no legal witness. Closed endpoints must survive the compiler. Can interval-owner masks avoid enumerating every retained 11-set beyond this height? No unrestricted LRC theorem follows.
