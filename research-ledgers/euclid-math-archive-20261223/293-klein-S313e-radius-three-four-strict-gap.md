# Transfer 293 — Klein S313e: strict inverse gap at Hamming radii three and four

Source [THM-1005 / Klein S313e](https://github.com/eliottcassidy2000/math/commit/6bfb3b94f5c2b9393ebc1f30e1b72db098713b74) closes Hamming radius two and leaves radius three open in the archive. [Transfer292](https://github.com/eliottcassidy2000/each-problem/commit/c4765c4d6b2cf55efeae23e84a246ba92e0b24fd) compresses the exact interval recursion. Here the same rigorous finite-tail method closes two further radii.

**Theorem.** Let A be a set of 12 distinct positive integer speeds. If exactly three or exactly four elements of {1,...,12} are absent from A, then M(A)>2/25, strictly. Together with the credited radius-one/two results, every noncanonical family differing from {1,...,12} in at most four speeds has M>=2/25. The only equality cases in that restricted region are {1,...,11,24}, and {1,2,3,5,7,8,9,10,11,12,17,19}. The global stability conjecture and radii >=5 remain open.

**Recursion.** Fix a subset P of the original AP obtained by deleting R=3 or4 speeds. All replacement speeds are distinct integers >=13, sorted increasingly. At a node with active core P' and r remaining speeds, compute its exact positive-length good intervals at delta=2/25 (the initial P and every enumerated intermediate node have positive interval, independently checked). Let ell be the longest. A shifted danger comb of duty b=4/25 covers at most b ell+b(1-b)/w on that interval. If all r remaining speeds >=N with
    N > 84r/[25(25-4r) ell],
their total removed mass is strictly less than ell. This implies positive-length safe remainder even for arbitrary fixed phases on those remaining speeds. Enumerate the next speed u only from preceding+1 through N-1, intersect its actual good set, and recurse. Every branch outside the finite tree is strictly closed because sorted remaining speeds are >=u. Every finite leaf is directly checked for positive interval. All actual finite leaves in both radii passed; no point-only equality case needs an additional rational maximum calculation.

### Independent exact replay results

|Radius|Initial shapes|Stage node counts (including final leaves)|Largest cutoff by stage|Leaves with zero positive length|
|---:|---:|---|---|---:|
|3|220|4,442 / 15,434 / 3,630|88 / 99 / 59|0|
|4|495|17,426 / 143,681 / 189,281 / 13,745|125 / 139 / 109 / 77|0|

All endpoints are rational pairs of size bounded by denominators <=25*139, so cross comparisons and interval-length comparisons use integers below 2^53; no numerical tolerance. Radius five was not completed, and radius six is not claimed.

Replay:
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
   if(cmp(x,y)<0)C.push([x,y])
  }
 }
 return C
}
function good(P){let A=[[[0,1],[1,1]]];for(let v of P)A=cut(A,v);return A}
function longest(A){let e=[0,1];for(let[a,b]of A)e=max(e,dif(b,a));return e}
function cutoff(r,e){return Math.floor(84*r*e[1]/(25*(25-4*r)*e[0]))+1}
function verify(R){
 let counts=Array(R).fill(0),maxW=Array(R).fill(0),shape=0;
 function visit(old,G,r){
  let e=longest(G);if(!e[0])throw Error("empty intermediate");
  let N=cutoff(r,e);maxW[R-r]=Math.max(maxW[R-r],N);
  for(let v=old+1;v<N;v++){
   counts[R-r]++;let H=cut(G,v);
   if(r>1)visit(v,H,r-1);else if(!H.length)throw Error("empty leaf");
  }
 }
 for(let mask=0;mask<4096;mask++){
  let del=Array.from({length:12},(_,i)=>i+1).filter((_,i)=>(mask>>i)&1);
  if(del.length!==R)continue;
  let P=Array.from({length:12},(_,i)=>i+1).filter(v=>!del.includes(v));
  visit(12,good(P),R);shape++;
 }
 return {R,shape,counts,maxW}
}
console.log(verify(3),verify(4));
```

Archive lenses:
- [finite-minimal span window](https://github.com/eliottcassidy2000/math/commit/61b9d6fe828056cd081623f6af8ca98fc40eb0bb): preserve the shape before charging scale.
- [positive support fragmentation](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a): recalculate the live component after every attachment rather than use a stale global capacity.
- [primitive Bonferroni failure](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md): a nonpositive tail certificate triggers a finite branch, not a counterexample.
- Peer [phase-uniform seven-pack](https://github.com/eliottcassidy2000/each-problem/commit/19690dbf8ef79e952dda3468311bc49fbe2f3fb6) likewise pays a strict live interval, not only an unmarked point. Extending the recursive proof to five or six may benefit from their joint harmonic bank; no unrestricted proof follows.
